/* Bundled offline from IcestoneTech/video-studio-core@ab7c70970dbef4d90a68ebcf34ae83ac0dc6039b (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { X as as, z as ye, x as ai, Y as Os, o as Fo, u as Oo, createRationalTime as xn, B as qr, v as ks, getProjectTimelines as si, getActiveTimelineId as ii, Z as va, _ as Bo, $ as Po, createTimeRange as Gi, a0 as Ns, a1 as Xi, a2 as Ji, a3 as zo, AESTHETIC_DIMENSION_KEYS as Lo, AESTHETIC_DIMENSION_SPECS as Ho, a4 as Uo, a5 as Yi, a6 as Wo, BROADCAST_MENTION_ALIASES as Zo, a7 as Vo, a8 as Ko, a9 as qo, isBuiltinDirectorSkillId as Qi, aa as Go, y as sn, ab as Xo, ac as Jo, ad as Yo, D as er, getMathExplainerTemplate as tr, e as Qo, d as ec, ae as tc, af as nc, H as nr, i as ar } from "./core-schema.js";
import { A as ac, s as sc, C as ic, a as rc, b as oc, c as cc, M as lc } from "./workbench-modals.js";
import { c as dc, a as uc, e as Gr, N as mc, r as Bs, C as hc, b as Ps, W as pc, p as fc, d as bc, f as vs, g as gc, h as vc, i as xc, j as sr, k as yc, l as kc, m as Nc, n as Cc } from "./ovs-engines.js";
const Ic = dc();
function Cs(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Ic])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function ir(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Gr(e) };
  } catch (n) {
    return n instanceof mc ? {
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
function rr() {
  return new pc();
}
function jd(e) {
  return fc(e);
}
function Xr(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function ri(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = uc(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const c = r.createImageData(n, s);
  c.data.set(a.data), r.putImageData(c, 0, 0);
  const o = n * 0.075, p = n - 2 * o, g = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(o, 0, p, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${g * 0.036}px monospace`, r.fillText(`STORYBOARD · ${as(e.timelineStart)} · ${ye(e.sourceRange.duration).toFixed(2)}s`, o, s * 0.14, p), r.fillStyle = "#f1ede7", r.font = `600 ${g * 0.08}px system-ui`;
  const f = [""];
  for (const { segment: m } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const v = f.length - 1, b = f[v] + m;
    if (r.measureText(b).width <= p) f[v] = b;
    else if (v === 0 && f[v] && r.measureText(m).width <= p) f.push(m.trimStart());
    else {
      let N = f[v].trimEnd();
      for (; N.includes(" ") && r.measureText(N + "…").width > p; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const I = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (C) => C.segment);
      for (; I.length && r.measureText(I.join("") + "…").width > p; ) I.pop();
      f[v] = I.join("") + "…";
      break;
    }
  }
  return f.forEach((m, v) => r.fillText(m, o, s * (0.25 + v * 0.092), p)), r.fillStyle = "#c3bbb1", r.font = `${g * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", o, s * (0.26 + f.length * 0.092), p), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function or(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = Xr(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : ri(e.activeClip, n, s);
  if (r) {
    const p = { graph: e.graph, sourceFrame: r, luts: Cs(e.luts) };
    return e.renderer?.renderFrame(p) ?? Bs(p, e.capability);
  }
  if (!i)
    return {
      frame: Ps(n, s, [10, 14, 24, 255]),
      plan: Gr(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? hc,
      renderTimeMs: 0
    };
  const { source: c } = i, o = Cs(e.luts);
  if (a) {
    const p = i.from && !a.fadeFromBlack ? i.from : Ps(n, s, [10, 14, 24, 255]), g = i.to && !a.fadeToBlack ? i.to : Ps(n, s, [10, 14, 24, 255]), f = e.graph.nodes.find((v) => v.kind === "output"), m = f ? e.graph.edges.find((v) => v.toNodeId === f.id) : void 0;
    if (f && m) {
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
            position: { x: f.position.x - 120, y: f.position.y },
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
            toNodeId: f.id,
            toPort: m.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: v,
        sourceFrame: p,
        secondarySources: { secondary: g },
        luts: o
      }) : Bs(
        {
          graph: v,
          sourceFrame: p,
          secondarySources: { secondary: g },
          luts: o
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: c,
    luts: o
  }) : Bs(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: o
    },
    e.capability
  );
}
function Jr(e) {
  return ai(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Td(e, n) {
  const [s, a] = d.useState();
  d.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let o = !0;
    const p = ai(e.tracks).all, g = /* @__PURE__ */ new Set();
    return Promise.all(p.map(async (f) => {
      if (f.mediaRef.kind === "missing") g.add(f.id);
      else try {
        await n(f.mediaRef.uri);
      } catch {
        g.add(f.id);
      }
    })).then(() => {
      o && a({ project: e, ids: g });
    }), () => {
      o = !1;
    };
  }, [e, n]);
  const { video: i, all: r } = ai(e.tracks), c = n && s?.project === e ? r.filter((o) => s.ids.has(o.id)) : Jr(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const _d = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let gi = null;
function vi(e, n = {}) {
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
function Sc(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (m) => m.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, c = i.reduce(
    (m, v) => m + v.clips.length,
    0
  ), o = e.tracks.reduce((m, v) => m + v.clips.length, 0);
  if (n === "otio") {
    const m = cr(e, "otio", s);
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
          manifest: m,
          summary: {
            projectId: e.id,
            revision: e.revision,
            tracks: e.tracks.length,
            clips: o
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
        { label: "Clips", value: String(o) },
        { label: "Schema", value: `OTIO ${m.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const m = cr(e, "fcpxml", s);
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
          manifest: m,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: c,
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
        { label: "Committed Clips", value: String(c) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const p = vi(e, s.localRender), g = s.alphaMode ?? "none", f = s.outputDir ?? ".work/renders";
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
        outputDir: f,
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
function zs(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : gi;
  if (!a)
    return Sc(e, n, s);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const m = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), v = a.validateOtioDocument(m.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: m.json,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: m.warnings,
      metrics: [
        { label: "Tracks", value: String(v.summary.trackCount) },
        { label: "Clips", value: String(v.summary.clipCount) },
        { label: "Gaps", value: String(v.summary.gapCount) },
        { label: "Markers", value: String(v.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const m = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), v = a.validateFcpxmlDocument(
      m.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: m.xml,
      validationValid: v.valid,
      validationIssues: v.issues.map((b) => `${b.path}: ${b.message}`),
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
  ), c = s.outputDir ?? ".work/renders";
  let o = s.overlayAssets;
  if (!o && s.captureOverlayAssets) {
    const m = s.captureOverlayAssets(e, r, { outputDir: c });
    m && typeof m == "object" && !("then" in m && typeof m.then == "function") && (o = m);
  }
  const p = o !== void 0 && Object.keys(o).length > 0, g = a.planFfmpegRender(e, r, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...p ? { commercialMotionOverlayMap: o } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), f = [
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
    content: f.join(`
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
async function $d(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return zs(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : gi, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : vi(e, s.localRender), r = s.outputDir ?? ".work/renders", o = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return zs(e, n, {
      ...s,
      overlayAssets: o
    });
  }
  return zs(e, n, s);
}
function cr(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Os.parse({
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
    return Os.parse({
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
  const r = s.provider !== void 0 ? s.provider : gi, c = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : vi(e, s.localRender);
  return Os.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const $a = 0.25, Ra = 8, Ls = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function wc(e, n) {
  const s = ks(e), a = ks(n);
  return s.num === a.num && s.den === a.den;
}
function oi(e, n) {
  return wc(e.rate, n) ? { value: e.value, rate: n } : qr(e, n, "nearest");
}
function Rd(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function na(e, n) {
  return oi(e.sourceRange.duration, n).value;
}
function Mc(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const c of r.clips) {
      const o = c.timelineStart.value + na(c, s);
      o > i && (i = o);
    }
  return Math.max(a, i);
}
function lr(e, n) {
  if (n === "in")
    return Ls.find((a) => a > e + 1e-6) ?? Ra;
  for (let s = Ls.length - 1; s >= 0; s--) {
    const a = Ls[s];
    if (a < e - 1e-6)
      return a;
  }
  return $a;
}
function jc(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = oi(i.time, n);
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
        const r = oi(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Fo(c.time, r) > 0) continue;
          const o = Oo(i.timelineStart, c.time, n);
          o.value >= 0 && s.push({
            id: c.id,
            frame: o.value,
            time: o,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: a.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((a, i) => a.frame !== i.frame ? a.frame - i.frame : a.isDownbeat !== i.isDownbeat ? a.isDownbeat ? -1 : 1 : a.strength !== i.strength ? i.strength - a.strength : a.id.localeCompare(i.id)), s;
}
function Tc(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, o = Math.max(1, Math.round(r * c)), p = [4, 5, 3, 2].find(
    (v) => o >= v && o % v === 0
  ), g = p ?? (o >= 4 ? 4 : Math.max(1, o)), f = [];
  let m = -1;
  for (let v = 0; v <= a; v += o) {
    v !== m && (f.push({
      frame: v,
      pct: Math.min(100, v / i * 100),
      label: as(xn(v, n)),
      isMajor: !0
    }), m = v);
    for (let b = 1; b < g; b += 1) {
      const N = p ? v + o / p * b : v + Math.round(o * b / g);
      N <= m || N >= v + o || N > a || (f.push({
        frame: N,
        pct: Math.min(100, N / i * 100),
        label: "",
        isMajor: !1
      }), m = N);
    }
  }
  return f;
}
function _c(e, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, o = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), p = 0.2 + (0.45 * c + 0.3 * o);
    a.push(Number(Math.min(0.95, Math.max(0.18, p)).toFixed(3)));
  }
  return a;
}
const $c = 550, Rc = 320, Hs = 1800, dr = 8e3, ci = 40, Us = 864e5, xs = 9e4, ur = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Aa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Ws = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function xi(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Ec(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function Yr(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Qr(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Zs(e, n) {
  if (Qr(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : ur[xi(e) % ur.length];
}
function Vs(e) {
  return Qr(e) ? va[e].colorHex : Aa[xi(e) % Aa.length];
}
const mr = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function eo(e) {
  let n = e.trim().toLowerCase();
  for (; mr.test(n); )
    n = n.replace(mr, "");
  return n;
}
const li = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Ac = {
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
}, Dc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Fc = /* @__PURE__ */ new Set([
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
]), di = [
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
], Oc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Bc = /(https?:\/\/)[^/@\s]+@/gi, Pc = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, Ks = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function zc(e) {
  Ks.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = Ks.exec(e)) !== null; ) {
    const r = n.index;
    let c = r + n[0].length;
    if (c < e.length) {
      const o = e[c];
      if (o === '"' || o === "'")
        for (c += 1; c < e.length; ) {
          const p = e[c];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            c += c + 1 < e.length && e[c + 1] !== "\r" && e[c + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (c += 1, p === o) break;
        }
      else
        for (; c < e.length; ) {
          const p = e[c];
          if (/[\s,;}\]"']/.test(p)) break;
          c += 1;
        }
    }
    s.push({ start: r, end: c }), Ks.lastIndex = c;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function ui(e) {
  return zc(
    e.replace(Bc, "$1[redacted]@").replace(Oc, "[redacted]")
  ).replace(Pc, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function to(e, n, s = 0) {
  for (const a of di) {
    const i = e[a];
    if (typeof i == "string") {
      const r = ui(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && to(
        i,
        n,
        s + 1
      );
    }
}
function mi(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (to(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const c = {};
    for (const p of di) {
      if (i[p] === void 0) continue;
      JSON.stringify({ ...c, [p]: i[p] }).length <= 200 && (c[p] = i[p]);
    }
    const o = JSON.stringify(c);
    return o === "{}" ? "" : o;
  }
  if (typeof e != "string") return "";
  const n = e.trim();
  if (!n) return "";
  if (n.startsWith("{"))
    try {
      const i = JSON.parse(n);
      if (i && typeof i == "object" && !Array.isArray(i))
        return mi(i);
    } catch {
    }
  const s = {}, a = li.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of di) {
    const c = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (c && c[2]) {
      const o = ui(c[2]);
      o && (s[i] = o);
    }
  }
  return Object.keys(s).length > 0 ? mi(s) : n.startsWith("{") || n.startsWith("[") ? "" : ui(n).slice(0, 200);
}
function Lc(e) {
  if (!e) return null;
  const n = li.exec(e);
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
  if (r && li.test(r))
    return r;
  const c = i("cueId");
  if (c) return `clip:${c}`;
  const o = i("clipId");
  if (o) return `clip:${o}`;
  const p = i("trackCode");
  if (p && /^[VAST][1-9]\d*$/i.test(p))
    return `track:${p.toUpperCase()}`;
  const g = i("trackId");
  if (g) {
    const v = /^trk_?([VAST][1-9]\d*)$/i.exec(g);
    if (v) return `track:${v[1].toUpperCase()}`;
    if (/sub|caption/i.test(g)) return "track:S1";
    if (/audio|bgm|sfx/i.test(g)) return "track:A1";
    if (/take|candidate/i.test(g)) return "track:T1";
    if (/video|main/i.test(g)) return "track:V1";
  }
  const f = i("zone");
  return f === "preview" || f === "split_compare" || f === "pro_inspector" || f === "timeline_tabs" ? `zone:${f}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function hr(e, n) {
  if (!e) return null;
  const s = eo(e);
  if (!s || Fc.has(s))
    return null;
  const a = Lc(n), i = Ac[s];
  if (i)
    return a ?? i;
  if (!Dc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Rn(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function pr(e, n, s) {
  const a = s ? eo(s) : void 0, i = {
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
    const c = r.split(/[。；;\n]/)[0]?.trim() || r;
    return Rn(c, 16);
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
function Hc(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, c) => Yr(r.botId, c.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const c = xi(r.botId) % Aa.length;
    let o = r.colorHex;
    for (let p = 0; p < Aa.length; p++) {
      const g = Aa[(c + p) % Aa.length];
      if (!s.has(g)) {
        o = g;
        break;
      }
    }
    s.add(o), a.set(r.botId, o);
  }
  return e.map((r) => {
    const c = a.get(r.botId) ?? r.colorHex;
    return c === r.colorHex ? r : { ...r, colorHex: c };
  });
}
function Uc(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Wc(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Uc(s.botId)}`
  });
}
function ts(e) {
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
      (r, c) => Yr(e[r].botId, e[c].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const c = e[a[r]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let o = r + 1; o < a.length; o++) {
        const p = e[a[o]].relativeOffset;
        if (!p || Math.abs(c.x - p.x) < 0.16 && Math.abs(c.y - p.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, c) => {
      const o = Ws[c % Ws.length], p = Math.floor(c / Ws.length), g = Math.min(0.92, Math.max(0.08, o.x + p * 0.04)), f = Math.min(0.88, Math.max(0.12, o.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(g.toFixed(2)), y: Number(f.toFixed(2)) }
      };
    });
  }
  return Wc(Hc(s));
}
const Zc = {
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
function Is(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Vc(e, n, s, a, i) {
  const r = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Is(360 + n * 110 + r * 80, 555 + c * 24, s, a);
  const o = Zc[e] ?? { x: 480 + n * 90, y: 260 };
  return Is(o.x + (r - 0.5) * 90, o.y + (c - 0.5) * 40, s, a);
}
function Kc(e, n, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (c) {
      const o = e.getBoundingClientRect(), p = c.getBoundingClientRect();
      if (p.width > 0 && p.height > 0) {
        const g = n.relativeOffset?.x ?? 0.5, f = n.relativeOffset?.y ?? 0.5;
        let m = p.left - o.left + p.width * g, v = p.top - o.top + p.height * f;
        const b = typeof c.closest == "function" ? c.closest(".aio-tracks-scroll") : null;
        if (b) {
          const N = b.getBoundingClientRect();
          if (N.width > 0 && N.height > 0) {
            const I = N.left - o.left + 12, C = Math.max(
              I,
              N.right - o.left - 36
            );
            m = Math.max(I, Math.min(C, m));
            const S = N.top - o.top + 8, F = Math.max(
              S,
              N.bottom - o.top - 24
            );
            v = Math.max(S, Math.min(F, v));
          }
        }
        return Is(m, v, a, i);
      }
    }
  }
  return Vc(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function no(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function qc(e, n, s) {
  const a = ts(
    e.filter((f) => no(f, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, o = Math.max(24, r - 320), p = Math.max(24, c - 88), g = [];
  for (let f = 0; f < a.length; f++) {
    const m = a[f];
    let { x: v, y: b } = Kc(n, m, f, r, c);
    for (let N = 0; N < 6 && g.some(
      (S) => Math.abs(S.point.x - v) < 156 && Math.abs(S.point.y - b) < 42
    ); N++) {
      const C = v + 164;
      C <= o ? v = C : (v = Math.max(12, v - 164), b = Math.min(p, Math.max(12, b + (N % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: Is(v, b, r, c) });
  }
  return g;
}
function Ed(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ts(s);
  if (s.length === 0) return ts(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return ts(Array.from(i.values()));
}
function fr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const Gc = [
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
], Xc = [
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
function br(e, n, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function Ad(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = si(e), c = si(n), o = new Map(r.map((y) => [y.id, y])), p = new Map(c.map((y) => [y.id, y])), g = ii(e), f = ii(n), m = g !== f;
  let v = !1;
  for (const y of c) {
    const A = o.get(y.id);
    A ? A.name !== y.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Rn(y.name, 8)}`
    }) : (y.id === f && (v = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Rn(y.name, 8)}`
    }));
  }
  for (const y of r)
    p.has(y.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Rn(y.name, 8)}`
    });
  if (m && !v) {
    const y = p.get(f);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Rn(y?.name ?? f, 8)}`
    });
  }
  const b = m ? o.get(f) : void 0, N = m ? b?.tracks ?? [] : e.tracks, I = e.nodeGraphs, C = new Map(
    N.map((y) => [y.id, y])
  ), S = /* @__PURE__ */ new Map();
  for (const y of N)
    for (const A of y.clips)
      S.set(A.id, A);
  const F = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Set();
  for (const y of n.tracks)
    for (const A of y.clips) {
      F.set(A.id, A);
      for (const M of A.subtitleCues)
        O.add(M.id);
    }
  const Z = fr(n.tracks), V = fr(N), k = new Map(
    I.map((y) => [y.id, y])
  ), P = new Map(
    n.nodeGraphs.map((y) => [y.id, y])
  );
  for (const y of n.tracks) {
    const A = C.get(y.id), M = Z.get(y.id) ?? "V1", G = `track:${M}`;
    !A && y.clips.length === 0 && (a[y.id] = i++, s.push({
      targetId: y.id,
      maskTargetId: y.id,
      targetAnchor: G,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${M}`
    }));
    for (const E of y.clips) {
      const H = S.get(E.id);
      if (y.kind === "subtitle") {
        const Ne = new Map(
          (H?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of E.subtitleCues) {
          const Ae = Ne.get(xe.id);
          !H || !Ae ? (a[xe.id] = i++, s.push({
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
        if (H)
          for (const xe of H.subtitleCues)
            O.has(xe.id) || s.push({
              targetId: `deleted:${xe.id}`,
              targetAnchor: G,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Rn(xe.text, 8)}`
            });
        continue;
      }
      if (!H) {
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
      const T = Rn(E.name, 10), K = JSON.stringify(E.mediaRef) !== JSON.stringify(H.mediaRef) || E.activeTakeId !== H.activeTakeId || JSON.stringify(E.takes) !== JSON.stringify(H.takes), le = JSON.stringify(E.transitionIn) !== JSON.stringify(H.transitionIn) || JSON.stringify(E.transitionOut) !== JSON.stringify(H.transitionOut), ce = JSON.stringify(E.motion3D) !== JSON.stringify(H.motion3D) || JSON.stringify(E.metadata?.commercialMotion) !== JSON.stringify(H.metadata?.commercialMotion) || JSON.stringify(E.metadata?.programmaticMotion) !== JSON.stringify(H.metadata?.programmaticMotion), se = br(
        H.metadata,
        E.metadata,
        Gc
      ) || JSON.stringify(E.beatMarkers) !== JSON.stringify(H.beatMarkers), re = (Ne) => Ne ? Ne.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, pe = E.nodeGraphId !== H.nodeGraphId || JSON.stringify(
        H.nodeGraphId ? re(k.get(H.nodeGraphId)) : null
      ) !== JSON.stringify(
        E.nodeGraphId ? re(P.get(E.nodeGraphId)) : null
      ), q = JSON.stringify(E.postprocessing) !== JSON.stringify(H.postprocessing) || JSON.stringify(E.mathExplainer) !== JSON.stringify(H.mathExplainer) || br(
        H.metadata,
        E.metadata,
        Xc
      ) || pe, be = E.name !== H.name, $e = JSON.stringify(E.timelineStart) !== JSON.stringify(H.timelineStart) || JSON.stringify(E.sourceRange) !== JSON.stringify(H.sourceRange) || E.enabled !== H.enabled || JSON.stringify(E.markers) !== JSON.stringify(H.markers);
      if (K || le || ce || se || q || be || $e) {
        let Ne = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${T}`;
        K ? (Ne = y.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${T}`) : le ? (Ne = "edit-export-bot", xe = "添加转场动效") : ce ? (Ne = "edit-export-bot", xe = "应用动效参数") : se ? (Ne = "audio-beat-bot", xe = `调整音频 ${T}`) : q ? (Ne = "visual-grade-bot", xe = `调整效果 ${T}`) : be && (Ne = "director-bot", xe = `重命名 ${T}`), s.push({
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
    const A = Z.get(y.id) ?? V.get(y.id) ?? "V1";
    for (const M of y.clips)
      F.has(M.id) || s.push({
        targetId: `deleted:${M.id}`,
        targetAnchor: `track:${A}`,
        role: y.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Rn(M.name, 10)}`
      });
  }
  const L = /* @__PURE__ */ new Map();
  for (const y of I)
    for (const A of y.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && L.set(`${y.id}:${A.id}`, A.params);
  let z = !1, J = JSON.stringify(e.luts) !== JSON.stringify(n.luts), w = J ? "应用 LUT 调色" : "更新调色";
  for (const y of n.nodeGraphs)
    for (const A of y.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const M = L.get(`${y.id}:${A.id}`);
      if (JSON.stringify(M) !== JSON.stringify(A.params)) {
        if (z = !0, A.kind === "lut_3d")
          J = !0, w = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const G = Number(A.params.temperature ?? 0), E = Number(M?.temperature ?? 0);
          G > E ? w = "应用暖色调" : G < E ? w = "应用冷色调" : J || (w = "调整调色参数");
        }
      }
    }
  return (z || J) && s.push({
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
function Ya(e, n, s, a) {
  const i = a?.find((p) => p.botId === e)?.displayName, r = s?.trim(), o = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return o && o !== e ? o : va[n].displayNameZh;
}
function gr(e) {
  const n = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${Rn(n, 12)}` : "✓ 已落轨";
}
function vr(e, n = ci) {
  if (e.length <= n) return e;
  const s = n - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], c = [];
  for (const o of i)
    o.maskTargetIds ? c.push(...o.maskTargetIds) : o.maskTargetId && c.push(o.maskTargetId);
  return a.push({
    ...r,
    ...c.length > 0 ? { maskTargetIds: c } : {}
  }), a;
}
class Dd {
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
    const i = mi(
      n.argsPreview ?? n.detail
    ), r = i || n.label, c = hr(n.toolName, r);
    if (!c) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const o = this.discoveredBots.find((m) => m.botId === a), p = o ? `${o.role ?? ""} ${o.displayName}` : void 0, g = Zs(a, p), f = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: g,
      targetAnchor: c,
      actionBubbleZh: pr(
        n.label ?? i,
        g,
        n.toolName
      ),
      timestampMs: n.timestampMs ?? f
    }), this.recompute(f, s);
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(n.steps, s);
    if (this.activeChoreo) {
      const f = this.activeChoreo;
      s?.bots?.length && (f.actor = {
        ...f.actor ?? {},
        bots: s.bots
      });
      const m = f.phase === "dwelling", v = f.steps.length, b = [...f.steps];
      let N = Object.keys(f.enteringTargets).length;
      for (const I of r) {
        const S = (I.maskTargetIds ?? (I.maskTargetId ? [I.maskTargetId] : [])).filter(
          (O) => !f.revealedSet.has(O) && f.activeTargetId !== O
        );
        if (!(b.slice(f.stepIndex).some(
          (O) => O.targetId === I.targetId && O.kind === I.kind && O.actionBubbleZh === I.actionBubbleZh
        ) && S.length === 0)) {
          for (const O of S)
            f.pendingSet.add(O), f.enteringTargets[O] === void 0 && (f.enteringTargets[O] = N++);
          b.push({
            ...I,
            maskTargetId: S[0],
            maskTargetIds: S.length > 0 ? S : void 0
          });
        }
      }
      if (b.length === v)
        return;
      if (b.length > ci) {
        const I = b.slice(0, f.stepIndex + 1), C = vr(
          b.slice(f.stepIndex + 1),
          Math.max(1, ci - I.length)
        );
        f.steps = [...I, ...C];
      } else
        f.steps = b;
      m && v < f.steps.length && (f.phase = "stepping", f.dwellStartedAtMs = void 0, f.stepIndex = v, this.activateCurrentStep(f), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const c = vr([...r]), o = { ...n.enteringTargets }, p = /* @__PURE__ */ new Set();
    for (const f of c) {
      const m = f.maskTargetIds ?? (f.maskTargetId ? [f.maskTargetId] : []);
      for (const v of m)
        p.add(v);
    }
    const g = {
      steps: c,
      enteringTargets: o,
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
    return n.map((c) => {
      if (c.actorBotId) return c;
      if (i && (n.length === 1 || c.role === a))
        return {
          ...c,
          actorBotId: i,
          actorDisplayName: Ya(
            i,
            c.role,
            s.displayName,
            r
          )
        };
      const o = s.roleActors?.[c.role];
      if (o && o.botId !== "bot")
        return {
          ...c,
          actorBotId: o.botId,
          actorDisplayName: o.displayName ?? Ya(o.botId, c.role, void 0, r)
        };
      const p = r.find(
        (g) => g.origin === "orca_real_bot" && Zs(g.botId, `${g.role ?? ""} ${g.displayName}`) === c.role
      );
      return p ? {
        ...c,
        actorBotId: p.botId,
        actorDisplayName: p.displayName
      } : c;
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
      const g = Math.max(120, dr - i);
      return Math.min(Hs, g);
    }
    const r = Math.max(1, a - n.stepIndex), c = Math.max(
      r * 40,
      dr - Hs - i
    ), o = Math.floor(c / r), p = a > 8 ? Rc : $c;
    return Math.max(40, Math.min(p, o));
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
    for (const c of this.roomMessages)
      c.senderType === "bot" && s.set(c.senderId, c);
    const a = /* @__PURE__ */ new Map();
    for (const c of this.teamLiveStatus)
      a.set(c.botId, c);
    const i = new Map(
      this.discoveredBots.map((c) => [c.botId, c])
    ), r = /* @__PURE__ */ new Map();
    for (const [c, o] of s.entries()) {
      const p = a.get(c);
      if (p && p.state !== "working") continue;
      const g = o.turnTrace?.state;
      if (g !== "working" && g !== "thinking") continue;
      const f = o.turnTrace?.activitySteps ?? [], m = o.turnTrace?.toolCalls ?? [], v = [...f].reverse().find((P) => P.kind === "tool" && P.state === "running"), b = [...m].reverse().find((P) => P.status === "running");
      if (!v && !b) continue;
      const N = v?.toolName ?? b?.toolName, I = v?.detail ?? b?.argsPreview ?? v?.label ?? b?.outputSummary, C = hr(N, I);
      if (!C) continue;
      const S = Ec(o);
      if (S === void 0) continue;
      const F = Math.min(S, n);
      if (!p && n - F > xs) continue;
      const O = i.get(c), Z = O ? `${O.role ?? ""} ${O.displayName}` : void 0, V = Zs(c, Z), k = p?.state === "working";
      r.set(c, {
        botId: c,
        role: V,
        displayNameZh: Ya(
          c,
          V,
          o.senderName,
          this.discoveredBots
        ),
        colorHex: Vs(c),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: pr(
          v?.label ?? I,
          V,
          N
        ),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(F).toISOString(),
        ttlMs: k ? Us : xs
      });
    }
    for (const [c, o] of this.liveToolEvents.entries()) {
      const p = a.get(c);
      p && p.state !== "working" || n - o.timestampMs > xs || r.set(c, {
        botId: c,
        role: o.role,
        displayNameZh: Ya(
          c,
          o.role,
          o.displayName,
          this.discoveredBots
        ),
        colorHex: Vs(c),
        status: "working",
        targetAnchor: o.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: o.actionBubbleZh,
        updatedAtIso: new Date(Math.min(o.timestampMs, n)).toISOString(),
        ttlMs: p?.state === "working" ? Us : xs
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? n : n
    ).toISOString(), c = s.actor?.botId, o = s.actor?.bots ?? this.discoveredBots, p = s.steps[0].role, g = /* @__PURE__ */ new Map();
    for (let v = 0; v <= s.stepIndex; v++) {
      const b = s.steps[v], N = !!c && c !== "bot" && (b.role === p || s.steps.length === 1), I = b.actorBotId ?? (N ? c : b.role);
      g.set(I, b);
    }
    const f = a.actorBotId ?? (c && c !== "bot" && (a.role === p || s.steps.length === 1) ? c : a.role), m = [];
    for (const [v, b] of g.entries()) {
      const N = Ya(
        v,
        b.role,
        b.actorDisplayName ?? (v === c ? s.actor?.displayName : void 0),
        o
      ), I = v === f, C = i && I || i ? gr(b.actionBubbleZh) : b.actionBubbleZh;
      m.push({
        botId: v,
        role: b.role,
        displayNameZh: N,
        colorHex: Vs(v),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: I && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? Hs : Us
      });
    }
    return m;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const v of a) r.set(v.botId, v);
    for (const v of i) r.set(v.botId, v);
    const c = ts(Array.from(r.values())), o = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, p = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], g = this.activeChoreo ? this.activeChoreo.activeTargetId : null, f = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], m = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(o) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(p) || this.cachedActiveTargetId !== g || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(f);
    this.cachedPresence = c, this.cachedEnteringTargets = o, this.cachedPendingTargetIds = p, this.cachedActiveTargetId = g, this.cachedRevealedTargetIds = f, s && m && this.onChange();
  }
}
const ao = "ovs.workbench.layout.v1", so = 356, fa = 304, Jc = 580, io = 312, ba = 240, Yc = 540, ro = 260, qs = 168, Qc = 52, ns = 8, oo = 42, el = 360, tl = 260, nl = 300, co = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Wt(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function lo(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function al(e, n, s) {
  const a = (n ? ns : 0) + (s ? ns : 0), c = (n ? fa : 0) + (s ? ba : oo) + a, o = Math.min(
    el,
    Math.max(tl, e - c)
  );
  return e < 480 ? Math.min(o, Math.max(180, Math.floor(e * 0.45))) : o;
}
function Gs(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, c = a?.leftHubActive ?? !0, o = a?.rightDrawerOpen ?? !0, p = (c ? ns : 0) + (o ? ns : 0), g = al(
    i,
    c,
    o
  ), f = Math.max(
    180,
    Math.min(Jc, Math.floor(i * 0.45))
  ), m = Math.max(
    180,
    Math.min(Yc, Math.floor(i * 0.4))
  );
  let v, b, N, I, C, S;
  if (c && o) {
    const L = Math.max(
      0,
      Math.floor(i - p - g)
    ), z = Math.min(fa, f), J = Math.min(ba, m);
    v = Wt(s.leftHubWidth, z, f), b = Wt(
      s.rightDrawerWidth,
      J,
      m
    );
    let w = v + b - L;
    if (w > 0) {
      const M = Math.max(0, b - J), G = Math.min(w, M);
      b -= G, w -= G;
    }
    if (w > 0) {
      const M = Math.max(0, v - z), G = Math.min(w, M);
      v -= G, w -= G;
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
      Math.floor(i - b - p - g)
    ), A = Math.max(
      0,
      Math.floor(i - v - p - g)
    );
    I = Math.max(v, Math.min(f, y)), N = Math.min(fa, I), S = Math.max(b, Math.min(m, A)), C = Math.min(ba, S);
  } else if (c) {
    const L = Math.max(
      0,
      Math.floor(
        i - oo - p - g
      )
    );
    I = Math.max(
      Math.min(fa, L),
      Math.min(f, L)
    ), N = Math.min(fa, I), v = Wt(s.leftHubWidth, N, I), S = m, C = Math.min(ba, S), b = Wt(s.rightDrawerWidth, C, S);
  } else if (o) {
    const L = Math.max(
      0,
      Math.floor(i - p - g)
    );
    S = Math.max(
      Math.min(ba, L),
      Math.min(m, L)
    ), C = Math.min(ba, S), b = Wt(s.rightDrawerWidth, C, S), I = f, N = Math.min(fa, I), v = Wt(s.leftHubWidth, N, I);
  } else
    I = f, N = Math.min(fa, I), v = Wt(s.leftHubWidth, N, I), S = m, C = Math.min(ba, S), b = Wt(s.rightDrawerWidth, C, S);
  const F = Qc + ns, O = Math.max(
    0,
    Math.floor(r - F - qs)
  ), Z = Math.min(
    nl,
    O
  ), V = Math.max(
    qs,
    Math.floor(r - F - Z)
  ), k = Math.min(qs, V), P = Wt(
    s.timelineHeight,
    k,
    V
  );
  return {
    leftHubWidth: v,
    rightDrawerWidth: b,
    timelineHeight: P,
    bounds: {
      leftMin: N,
      leftMax: I,
      rightMin: C,
      rightMax: S,
      timelineMin: k,
      timelineMax: V
    }
  };
}
function sl() {
  const e = {
    leftHubWidth: so,
    rightDrawerWidth: io,
    timelineHeight: ro,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(ao);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, c = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, o = lo(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: c,
      trackDensity: o
    };
  } catch {
    return e;
  }
}
function il(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ao,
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
function xr() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Fd(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => sl()
  ), [c, o] = d.useState(() => xr()), [p, g] = d.useState("none"), [f, m] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const T = e.current?.getBoundingClientRect(), K = xr(), le = T && Number.isFinite(T.width) && T.width > 0 ? Math.round(T.width) : K.width, ce = T && Number.isFinite(T.height) && T.height > 0 ? Math.round(T.height) : K.height;
      o(
        (se) => se.width === le && se.height === ce ? se : { width: le, height: ce }
      );
    };
    G(), window.addEventListener("resize", G);
    let E = null;
    return typeof ResizeObserver < "u" && e.current && (E = new ResizeObserver((H) => {
      const T = H[0];
      if (!T) return;
      const { width: K, height: le } = T.contentRect;
      if (K > 0 && le > 0) {
        const ce = Math.round(K), se = Math.round(le);
        o(
          (re) => re.width === ce && re.height === se ? re : { width: ce, height: se }
        );
      }
    }), E.observe(e.current)), () => {
      window.removeEventListener("resize", G), E?.disconnect();
    };
  }, [e]);
  const v = d.useMemo(
    () => Gs(
      c.width,
      c.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: a }
    ),
    [
      c.width,
      c.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      a
    ]
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: I, timelineHeight: C } = v, S = i.trackDensity, F = co[S], O = d.useCallback(
    (G) => {
      r((E) => {
        const H = G(E);
        return il(H), H;
      });
    },
    []
  ), Z = d.useCallback(
    (G) => {
      Number.isFinite(G) && O((E) => {
        const H = Gs(
          c.width,
          c.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Wt(
          G,
          H.bounds.leftMin,
          H.bounds.leftMax
        ), K = s && a && E.rightDrawerWidth > H.rightDrawerWidth ? H.rightDrawerWidth : E.rightDrawerWidth;
        return E.leftHubWidth === T && E.rightDrawerWidth === K ? E : { ...E, leftHubWidth: T, rightDrawerWidth: K };
      });
    },
    [c.width, c.height, s, a, O]
  ), V = d.useCallback(() => {
    Z(so);
  }, [Z]), k = d.useCallback(
    (G) => {
      Number.isFinite(G) && O((E) => {
        const H = Gs(
          c.width,
          c.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Wt(
          G,
          H.bounds.rightMin,
          H.bounds.rightMax
        ), K = s && a && E.leftHubWidth > H.leftHubWidth ? H.leftHubWidth : E.leftHubWidth;
        return E.rightDrawerWidth === T && E.leftHubWidth === K ? E : { ...E, leftHubWidth: K, rightDrawerWidth: T };
      });
    },
    [c.width, c.height, s, a, O]
  ), P = d.useCallback(() => {
    k(io);
  }, [k]), L = d.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const E = Wt(
        G,
        b.timelineMin,
        b.timelineMax
      );
      O(
        (H) => H.timelineHeight === E ? H : { ...H, timelineHeight: E }
      );
    },
    [b.timelineMin, b.timelineMax, O]
  ), z = d.useCallback(() => {
    const G = Wt(
      ro,
      b.timelineMin,
      b.timelineMax
    );
    O((E) => ({ ...E, timelineHeight: G }));
  }, [b.timelineMin, b.timelineMax, O]), J = d.useCallback(
    (G) => {
      lo(G) && O(
        (E) => E.trackDensity === G ? E : { ...E, trackDensity: G }
      );
    },
    [O]
  ), w = d.useCallback(() => {
    g((G) => G === "preview" ? "none" : "preview");
  }, []), y = d.useCallback(() => {
    g((G) => G === "timeline" ? "none" : "timeline");
  }, []), A = d.useCallback(() => {
    g("none");
  }, []), M = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${I}px`,
      "--aio-timeline-height": `${C}px`,
      "--aio-track-row-height": `${F}px`
    }),
    [N, I, C, F]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: I,
    timelineHeight: C,
    trackDensity: S,
    trackRowHeight: F,
    bounds: b,
    expandedZone: p,
    isResizing: f,
    layoutStyle: M,
    setLeftHubWidth: Z,
    resetLeftHubWidth: V,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: P,
    setTimelineHeight: L,
    resetTimelineHeight: z,
    setTrackDensity: J,
    toggleExpandPreview: w,
    toggleExpandTimeline: y,
    restoreExpandedZone: A,
    setIsResizing: m
  };
}
const yr = 8, kr = 10, Ss = "data-ovs-preview-media-host";
function rl() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Ss}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Ss, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function ga(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = rl();
  i && e.parentElement !== i && i.appendChild(e);
}
function ol(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(Ss) === "true" && n.childElementCount === 0 && n.remove());
}
function hi(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function ta(e) {
  hi(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  ol(e);
}
function Nr(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class cl {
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
    const i = this.entries.filter((r) => r.kind === n && r.ownerId === null && r.pinnedBy.size === 0).sort((r, c) => r.lastUsedSeq - c.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === n && r.ownerId === null).sort((r, c) => r.lastUsedSeq - c.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), ta(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((m) => m.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), ta(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ga(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const c = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, v) => v.lastUsedSeq - m.lastUsedSeq);
    for (const m of c)
      m.element.error !== null && (this.entries = this.entries.filter((v) => v.id !== m.id), ta(m.element));
    const o = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, v) => v.lastUsedSeq - m.lastUsedSeq)[0];
    if (o)
      return this.poolHits += 1, o.ownerId = n, o.lastUsedSeq = ++this.seqCounter, hi(o.element), o.element.playbackRate = 1, ga(o.element, a, i?.clipId, i?.role), { entry: o, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const p = a === "video" ? yr : kr;
    for (; this.countKind(a) >= p && this.evictOne(a, !0); )
      ;
    const g = document.createElement(a);
    g.crossOrigin = "anonymous", g.preload = "auto", g.playbackRate = 1, a === "video" && (g.playsInline = !0), ga(g, a, i?.clipId, i?.role);
    const f = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: g,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(f), g.src = s, { entry: f, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      hi(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ga(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((f) => f.kind === a && f.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((f) => f.id !== r.id), ta(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const f = Nr(r.element, i);
          Math.abs(r.element.currentTime - f) > 0.05 && (r.element.currentTime = f);
        }
        return;
      }
    const c = a === "video" ? yr : kr;
    if (this.countKind(a) >= c && !this.evictOne(a, !1))
      return;
    const o = document.createElement(a);
    o.crossOrigin = "anonymous", o.preload = "auto", o.muted = !0, o.playbackRate = 1, a === "video" && (o.playsInline = !0), ga(o, a, void 0, "lookahead");
    const p = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: o,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(p);
    const g = () => {
      if (p.ownerId === null && o.readyState >= 1) {
        const f = Nr(o, i);
        Math.abs(o.currentTime - f) > 2e-3 && (o.currentTime = f);
      }
    };
    o.onloadedmetadata = g, o.src = s, o.readyState >= 1 && g();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && ga(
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
      i.url === n ? (ta(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (ta(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? ta(a.element) : s.push(a);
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
      ta(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Ss}="true"]`).forEach((n) => n.remove());
  }
}
const je = new cl();
function yi(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const aa = /^ovs-media:\/\/local\/[a-f0-9]+$/, uo = [400, 1200, 2500], ll = uo.length;
function dl(e) {
  if (typeof e == "string")
    return aa.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const n = e, s = typeof n.playbackUrl == "string" && aa.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function ki(e, n, s, a) {
  const i = d.useRef(/* @__PURE__ */ new Map()), r = d.useRef(!0), c = d.useRef(a), [o, p] = d.useState({}), g = d.useRef({ invalidateFn: e, resolveFn: n });
  g.current = { invalidateFn: e, resolveFn: n };
  const f = d.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  d.useEffect(() => (r.current = !0, () => {
    r.current = !1, f();
  }), [f]), d.useEffect(() => {
    c.current !== a && (c.current = a, f(), p({}), s({}));
  }, [a, f, s]);
  const m = d.useCallback(
    (C) => {
      const S = /* @__PURE__ */ new Set();
      for (const F of C) {
        if (!F.uri) continue;
        const O = `${F.clipId}\0${F.uri}`;
        S.add(O);
        let Z = i.current.get(O);
        Z || (Z = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(O, Z)), F.url && aa.test(F.url) && (Z.lastNonEmptyUrl !== void 0 && Z.lastNonEmptyUrl !== F.url ? Z.autoRetryResolvedUrl === F.url ? (Z.autoRetryResolvedUrl = void 0, Z.lastNonEmptyUrl = F.url) : (Z.timer !== null && (clearTimeout(Z.timer), Z.timer = null), Z.gen += 1, Z.attempt = 0, Z.inFlight = !1, Z.exhausted = !1, Z.autoRetryResolvedUrl = void 0, Z.lastNonEmptyUrl = F.url) : Z.lastNonEmptyUrl === void 0 && (Z.lastNonEmptyUrl = F.url));
      }
      for (const [F, O] of i.current.entries())
        S.has(F) || (O.timer !== null && (clearTimeout(O.timer), O.timer = null), O.gen += 1, O.inFlight = !1, i.current.delete(F));
    },
    []
  ), v = d.useCallback((C, S) => {
    if (!S) return !1;
    const F = i.current.get(`${C}\0${S}`);
    return F ? F.timer !== null || F.inFlight || F.exhausted : !1;
  }, []), b = d.useCallback((C, S) => {
    if (!S) return;
    const F = i.current.get(`${C}\0${S}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), N = d.useCallback((C, S) => {
    if (!S) return;
    const F = i.current.get(`${C}\0${S}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.gen += 1, F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), I = d.useCallback(
    (C, S, F, O, Z) => {
      if (!S) {
        Z?.();
        return;
      }
      const V = `${C}\0${S}`;
      let k = i.current.get(V);
      if (k || (k = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(V, k)), k.timer !== null || k.inFlight) return;
      if (k.exhausted || k.attempt >= ll) {
        k.exhausted = !0, Z?.();
        return;
      }
      const { invalidateFn: P, resolveFn: L } = g.current;
      if (!P && !L) {
        k.exhausted = !0, Z?.();
        return;
      }
      const z = uo[k.attempt];
      k.attempt += 1;
      const J = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== J) return;
        const { invalidateFn: w, resolveFn: y } = g.current, A = w ? w(S, { forceRefresh: !0 }) : y ? y(S) : null;
        if (!A) {
          k.exhausted = !0, Z?.();
          return;
        }
        k.inFlight = !0, A.then(
          (M) => {
            if (!r.current || k.gen !== J) return;
            k.inFlight = !1;
            const G = dl(M);
            if (G.playbackUrl) {
              k.autoRetryResolvedUrl = G.playbackUrl, (!O || !w) && s(
                (E) => E[F] === G.playbackUrl ? E : { ...E, [F]: G.playbackUrl }
              ), p((E) => ({ ...E, [C]: (E[C] ?? 0) + 1 }));
              return;
            }
            if (G.cause === "unauthorized") {
              k.exhausted = !0, Z?.();
              return;
            }
            G.cause !== "transcoding" && I(C, S, F, O, Z);
          },
          () => {
            !r.current || k.gen !== J || (k.inFlight = !1, I(C, S, F, O, Z));
          }
        );
      }, z);
    },
    [s]
  );
  return {
    reloadNonces: o,
    syncSpecs: m,
    isRetryingOrExhausted: v,
    markSuccess: b,
    resetForManualRetry: N,
    scheduleRetry: I
  };
}
function Ni(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function ul(e) {
  const n = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Cr(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function mo(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Cr(a));
      }
    );
  } catch (a) {
    s && n?.(Cr(a));
  }
}
function Ci(e, n) {
  return e ? ye(e.sourceRange.startTime) + Math.min(Math.max(0, ye(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Ir(e, n, s, a, i, r, c, o, p, g = !1, f) {
  const m = `decoded_${d.useId()}`, v = yi(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", N = v ? c?.[v] : void 0, [I, C] = d.useState(), S = N ?? (I?.uri === v && I?.projectFilePath === p ? I?.url : void 0), [F, O] = d.useState(), Z = d.useRef(null), V = Ci(e, n), k = f?.volume ?? 1, P = f?.onAudioStatus, L = f?.retrySignal ?? 0, z = f?.mediaReloadSignal ?? 0, J = f?.suppressAutoResolve === !0, w = f?.zeroCopy === !0, y = d.useRef({
    sourceTime: V,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: P,
    onReadyChange: f?.onReadyChange,
    onFrameAvailable: f?.onFrameAvailable,
    onError: f?.onError,
    onGetImageDataCall: f?.onGetImageDataCall,
    liveHandleRef: f?.liveHandleRef,
    clipId: e?.id
  });
  return y.current = {
    sourceTime: V,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: P,
    onReadyChange: f?.onReadyChange,
    onFrameAvailable: f?.onFrameAvailable,
    onError: f?.onError,
    onGetImageDataCall: f?.onGetImageDataCall,
    liveHandleRef: f?.liveHandleRef,
    clipId: e?.id
  }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []), d.useEffect(() => {
    if (!v || N || !o || J) return;
    let A = !0;
    return o(v).then((M) => {
      if (A) {
        if (!M || !aa.test(M)) {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
            uri: v,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: v, url: M, projectFilePath: p });
      }
    }).catch((M) => {
      A && (C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
        uri: v,
        kind: b ? "image" : "video",
        cause: ul(M),
        message: M instanceof Error ? M.message : String(M)
      }));
    }), () => {
      A = !1;
    };
  }, [v, N, o, p, J, b]), d.useEffect(() => {
    if (!S || !aa.test(S)) {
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
        let q = !1;
        const be = () => {
          q || se.naturalWidth > 0 && se.naturalHeight > 0 && (q = !0, y.current.liveHandleRef && (y.current.liveHandleRef.current = {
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
      const re = document.createElement("canvas");
      re.width = i, re.height = r;
      const pe = re.getContext("2d", { willReadFrequently: !0 });
      return pe ? (se.onload = () => {
        const q = se.naturalWidth, be = se.naturalHeight;
        if (!q || !be) return;
        const $e = Math.min(i / q, r / be);
        g ? pe.clearRect(0, 0, i, r) : (pe.fillStyle = "#000", pe.fillRect(0, 0, i, r)), pe.drawImage(se, (i - q * $e) / 2, (r - be * $e) / 2, q * $e, be * $e), y.current.onGetImageDataCall?.(), O({ url: S, frame: pe.getImageData(0, 0, i, r) });
      }, se.onerror = () => {
        C(void 0), y.current.onError?.({ uri: v, url: S, kind: "image", cause: "decode_failed" });
      }, se.src = S, () => {
        se.onload = null, se.onerror = null, se.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = je.acquire(m, S, "video", {
      clipId: y.current.clipId,
      role: g ? "overlay" : "primary"
    }), M = A.element;
    if (Z.current = M, w) {
      let se = !1;
      const re = (q = !1) => {
        const be = M.readyState >= 2 && !M.seeking;
        y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: S,
          kind: "video",
          element: M,
          ready: be
        }), be && !se && (se = !0, y.current.onReadyChange?.(!0)), q && be && y.current.onFrameAvailable?.();
      }, pe = () => {
        re(!0), y.current.playing && M.paused && Et(M, y.current);
      };
      return M.onloadedmetadata = () => {
        Et(M, y.current, !0), re(!1);
      }, M.onloadeddata = pe, M.oncanplay = pe, M.onseeked = () => re(!0), M.onerror = () => {
        se = !1, je.evictByUrl(S), C(void 0), y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: v, url: S, kind: "video", cause: "decode_failed" });
      }, Et(M, y.current, !0), re(!1), se || y.current.onReadyChange?.(!1), () => {
        Z.current = null, y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), je.release(m), y.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const G = document.createElement("canvas");
    G.width = i, G.height = r;
    const E = G.getContext("2d", { willReadFrequently: !0 });
    if (!E) {
      je.release(m);
      return;
    }
    const H = (se, re, pe) => {
      if (!re || !pe) return;
      const q = Math.min(i / re, r / pe);
      g ? E.clearRect(0, 0, i, r) : (E.fillStyle = "#000", E.fillRect(0, 0, i, r)), E.drawImage(se, (i - re * q) / 2, (r - pe * q) / 2, re * q, pe * q), y.current.onGetImageDataCall?.(), O({ url: S, frame: E.getImageData(0, 0, i, r) });
    };
    let T;
    const K = () => {
      !M.seeking && M.readyState >= 2 && (H(M, M.videoWidth, M.videoHeight), y.current.onFrameAvailable?.());
    }, le = () => {
      Z.current === M && (K(), T = M.requestVideoFrameCallback(le));
    }, ce = () => {
      y.current.playing && M.paused && Et(M, y.current);
    };
    return M.onloadedmetadata = () => Et(M, y.current, !0), M.onloadeddata = () => {
      K(), ce();
    }, M.oncanplay = () => {
      K(), ce();
    }, M.onseeked = K, M.onerror = () => {
      je.evictByUrl(S), C(void 0), y.current.onError?.({ uri: v, url: S, kind: "video", cause: "decode_failed" });
    }, M.requestVideoFrameCallback ? T = M.requestVideoFrameCallback(le) : M.ontimeupdate = K, Et(M, y.current, !0), M.readyState >= 2 && K(), () => {
      Z.current = null, T !== void 0 && M.cancelVideoFrameCallback(T), je.release(m), y.current.onAudioStatus?.({ status: "idle" });
    };
  }, [m, S, b, i, r, g, w, z]), d.useEffect(() => {
    Z.current && (e?.id && ga(Z.current, "video", e.id, g ? "overlay" : "primary"), w && y.current.liveHandleRef?.current?.element === Z.current && (y.current.liveHandleRef.current = {
      ...y.current.liveHandleRef.current,
      clipId: e?.id,
      ready: Z.current.readyState >= 2
    }), Et(Z.current, y.current));
  }, [S, e?.id, V, s, a, k, L, g, w]), w ? void 0 : F?.url === S ? F?.frame : void 0;
}
function ml(e, n, s, a, i, r = !0, c, o, p, g) {
  const f = d.useId(), [m, v] = d.useState({}), b = ki(
    p,
    a,
    v,
    g ?? i ?? ""
  ), N = d.useRef([]), I = d.useRef(/* @__PURE__ */ new Map()), C = d.useRef({ playing: n, onAnyReady: c, onFrameAvailable: o, onInvalidatePlaybackUrl: p });
  C.current = { playing: n, onAnyReady: c, onFrameAvailable: o, onInvalidatePlaybackUrl: p }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const S = r ? e.map((k) => {
    const P = yi(k.clip) ? k.clip.mediaRef.uri : Ni(k.clip, s), L = `${i ?? ""}::${P ?? ""}`, z = P ? s?.[P] ?? m[L] : void 0, J = Ci(k.clip, k.sourceOffset), w = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: P, cacheKey: L, url: z, sourceTime: J, reloadNonce: w };
  }) : [], F = S.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(S);
  }, [F, b.syncSpecs]);
  const O = S.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !O) return;
    let k = !0;
    for (const P of S) {
      if (!P.uri || P.url || b.isRetryingOrExhausted(P.clipId, P.uri)) continue;
      const { uri: L, cacheKey: z } = P;
      a(L).then((J) => {
        !k || !J || v((w) => w[z] === J ? w : { ...w, [z]: J });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, O]);
  const Z = S.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), V = () => {
    const k = [];
    for (const P of S) {
      const L = I.current.get(P.clip.id);
      L && k.push({
        clipId: P.clip.id,
        url: L.url,
        kind: L.kind,
        element: L.element,
        ready: L.ready
      });
    }
    N.current = k;
  };
  return d.useEffect(() => {
    const k = I.current, P = /* @__PURE__ */ new Set();
    for (const L of S) {
      if (!L.url || !aa.test(L.url)) continue;
      P.add(L.clip.id);
      const z = k.get(L.clip.id);
      if (z && z.url === L.url && z.reloadNonce === L.reloadNonce) {
        z.sync(L.sourceTime, C.current.playing);
        continue;
      }
      z && (z.cleanup(), k.delete(L.clip.id));
      const { url: J, clip: w, uri: y, cacheKey: A, reloadNonce: M } = L, G = w.mediaRef.kind === "image", E = `overlay_zc_${f}_${w.id}`;
      if (G) {
        const H = new Image();
        H.crossOrigin = "anonymous";
        const T = {
          ownerId: E,
          url: J,
          reloadNonce: M,
          kind: "image",
          element: H,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            H.onload = null, H.onerror = null, H.removeAttribute("src");
          }
        };
        H.onload = () => {
          H.naturalWidth > 0 && H.naturalHeight > 0 && (b.markSuccess(w.id, y), T.ready = !0, V(), C.current.onAnyReady?.());
        }, H.onerror = () => {
          T.ready = !1, b.scheduleRetry(w.id, y, A, !!(y && s?.[y]));
        }, k.set(w.id, T), H.src = J, H.complete && H.naturalWidth > 0 && (b.markSuccess(w.id, y), T.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: H } = je.acquire(E, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), T = H.element;
        let K = { sourceTime: L.sourceTime, playing: C.current.playing, muted: !0 };
        const le = {
          ownerId: E,
          url: J,
          reloadNonce: M,
          kind: "video",
          element: T,
          ready: T.readyState >= 2,
          sync: (re, pe) => {
            K = { sourceTime: re, playing: pe, muted: !0 }, Et(T, K);
          },
          cleanup: () => {
            je.release(E);
          }
        }, ce = (re = !1) => {
          const pe = T.readyState >= 2 && !T.seeking, q = le.ready;
          le.ready = pe, pe && (b.markSuccess(w.id, y), V(), q || C.current.onAnyReady?.(), re && C.current.onFrameAvailable?.()), K.playing && T.paused && Et(T, K);
        }, se = () => ce(!0);
        T.onloadedmetadata = () => {
          Et(T, K, !0), ce(!1);
        }, T.onloadeddata = se, T.oncanplay = se, T.onseeked = se, T.onerror = () => {
          le.ready = !1, je.evictByUrl(J), b.scheduleRetry(w.id, y, A, !!(y && s?.[y]));
        }, k.set(w.id, le), Et(T, K, !0);
      }
    }
    for (const [L, z] of k.entries())
      P.has(L) || (z.cleanup(), k.delete(L));
    V();
  }, [Z, r]), d.useEffect(() => {
    for (const k of S)
      I.current.get(k.clip.id)?.sync(k.sourceTime, n);
    V();
  }, [n, e, Z]), d.useEffect(() => () => {
    for (const k of I.current.values())
      k.cleanup();
    I.current.clear(), N.current = [];
  }, []), N;
}
function hl(e, n, s, a, i, r, c, o, p, g) {
  const f = d.useId(), [m, v] = d.useState({}), b = ki(
    p,
    r,
    v,
    g ?? c ?? ""
  ), [N, I] = d.useState({}), C = d.useRef(/* @__PURE__ */ new Map()), S = d.useRef({ playing: n, width: s, height: a, onGetImageDataCall: o, onInvalidatePlaybackUrl: p });
  S.current = { playing: n, width: s, height: a, onGetImageDataCall: o, onInvalidatePlaybackUrl: p }, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const F = e.map((k) => {
    const P = yi(k.clip) ? k.clip.mediaRef.uri : Ni(k.clip, i), L = `${c ?? ""}::${P ?? ""}`, z = P ? i?.[P] ?? m[L] : void 0, J = Ci(k.clip, k.sourceOffset), w = b.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: P, cacheKey: L, url: z, sourceTime: J, reloadNonce: w };
  }), O = F.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  d.useEffect(() => {
    b.syncSpecs(F);
  }, [O, b.syncSpecs]);
  const Z = F.filter((k) => k.uri && !k.url && !b.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!r || !Z) return;
    let k = !0;
    for (const P of F) {
      if (!P.uri || P.url || b.isRetryingOrExhausted(P.clipId, P.uri)) continue;
      const { uri: L, cacheKey: z } = P;
      r(L).then((J) => {
        !k || !J || v((w) => w[z] === J ? w : { ...w, [z]: J });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, Z]);
  const V = F.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return d.useEffect(() => {
    const k = C.current, P = /* @__PURE__ */ new Set();
    for (const L of F) {
      if (!L.url || !aa.test(L.url)) continue;
      P.add(L.clip.id);
      const z = k.get(L.clip.id);
      if (z && z.url === L.url && z.reloadNonce === L.reloadNonce) {
        z.sync(L.sourceTime, S.current.playing);
        continue;
      }
      z && (z.cleanup(), k.delete(L.clip.id));
      const { url: J, clip: w, uri: y, cacheKey: A, reloadNonce: M } = L, G = w.mediaRef.kind === "image", E = document.createElement("canvas");
      E.width = s, E.height = a;
      const H = E.getContext("2d", { willReadFrequently: !0 });
      if (!H) continue;
      const T = (K, le, ce) => {
        if (!le || !ce) return;
        const se = Math.min(s / le, a / ce);
        H.clearRect(0, 0, s, a), H.drawImage(K, (s - le * se) / 2, (a - ce * se) / 2, le * se, ce * se), S.current.onGetImageDataCall?.();
        const re = H.getImageData(0, 0, s, a);
        I((pe) => ({ ...pe, [w.id]: re }));
      };
      if (G) {
        const K = new Image();
        K.crossOrigin = "anonymous", K.onload = () => {
          b.markSuccess(w.id, y), T(K, K.naturalWidth, K.naturalHeight);
        }, K.onerror = () => {
          b.scheduleRetry(w.id, y, A, !!(y && i?.[y]));
        }, K.src = J, k.set(w.id, {
          url: J,
          reloadNonce: M,
          sync: () => {
          },
          cleanup: () => {
            K.onload = null, K.onerror = null, K.removeAttribute("src");
          }
        });
      } else {
        const K = `overlay_rgba_${f}_${w.id}`, { entry: le } = je.acquire(K, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), ce = le.element;
        let se = { sourceTime: L.sourceTime, playing: S.current.playing, muted: !0 }, re;
        const pe = () => {
          !ce.seeking && ce.readyState >= 2 && (b.markSuccess(w.id, y), T(ce, ce.videoWidth, ce.videoHeight));
        }, q = () => {
          k.has(w.id) && (pe(), re = ce.requestVideoFrameCallback(q));
        };
        ce.onloadedmetadata = () => Et(ce, se, !0), ce.onloadeddata = pe, ce.oncanplay = pe, ce.onseeked = pe, ce.onerror = () => {
          je.evictByUrl(J), b.scheduleRetry(w.id, y, A, !!(y && i?.[y]));
        }, ce.requestVideoFrameCallback ? re = ce.requestVideoFrameCallback(q) : ce.ontimeupdate = pe, Et(ce, se, !0), ce.readyState >= 2 && pe(), k.set(w.id, {
          url: J,
          reloadNonce: M,
          sync: (be, $e) => {
            se = { sourceTime: be, playing: $e, muted: !0 }, Et(ce, se);
          },
          cleanup: () => {
            re !== void 0 && ce.cancelVideoFrameCallback(re), je.release(K);
          }
        });
      }
    }
    for (const [L, z] of k.entries())
      P.has(L) || (z.cleanup(), k.delete(L), I((J) => {
        if (!(L in J)) return J;
        const w = { ...J };
        return delete w[L], w;
      }));
  }, [V, s, a]), d.useEffect(() => {
    for (const k of F)
      C.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, V]), d.useEffect(() => () => {
    for (const k of C.current.values())
      k.cleanup();
    C.current.clear();
  }, []), N;
}
function pl(e, n, s, a, i, r, c) {
  const o = d.useId(), [p, g] = d.useState({}), f = ki(
    r,
    a,
    g,
    c ?? i ?? ""
  ), [m, v] = d.useState({}), b = d.useRef(/* @__PURE__ */ new Map()), N = d.useRef({ clips: [], playing: n }), I = d.useRef(r);
  I.current = r, d.useEffect(() => (je.retainConsumer(), () => {
    je.releaseConsumer();
  }), []);
  const C = e.map((w) => {
    const y = Ni(w.clip, s), A = `${i ?? ""}::${y ?? ""}`, M = y ? s?.[y] ?? p[A] : void 0, G = f.reloadNonces[w.clip.id] ?? 0;
    return {
      clipId: w.clip.id,
      uri: y,
      cacheKey: A,
      url: M,
      reloadNonce: G,
      sourceTimeSec: w.sourceTimeSec,
      elementVolume: w.elementVolume
    };
  });
  N.current = { clips: C, playing: n };
  const S = C.map((w) => `${w.clipId}:${w.uri ?? ""}:${w.url ?? ""}`).join("|");
  d.useEffect(() => {
    f.syncSpecs(C);
  }, [S, f.syncSpecs]);
  const F = d.useCallback((w, y) => {
    v((A) => {
      const M = A[w];
      return M?.status === y.status && M?.message === y.message ? A : { ...A, [w]: y };
    });
  }, []), O = C.filter((w) => w.uri && !w.url && !f.isRetryingOrExhausted(w.clipId, w.uri)).map((w) => w.cacheKey).join("|");
  d.useEffect(() => {
    if (!a || !O) return;
    let w = !0;
    for (const y of C) {
      if (!y.uri || y.url || f.isRetryingOrExhausted(y.clipId, y.uri)) continue;
      const { uri: A, cacheKey: M } = y;
      a(A).then((G) => {
        !w || !G || g((E) => E[M] === G ? E : { ...E, [M]: G });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [a, O]);
  const Z = C.map((w) => `${w.clipId}:${w.url ?? ""}:${w.reloadNonce}`).join("|"), V = C.map((w) => `${w.clipId}:${w.sourceTimeSec.toFixed(3)}:${w.elementVolume.toFixed(4)}`).join("|");
  d.useEffect(() => {
    const w = b.current, y = /* @__PURE__ */ new Set();
    for (const A of N.current.clips) {
      if (!A.url || !aa.test(A.url)) continue;
      y.add(A.clipId);
      let M = w.get(A.clipId);
      if (M && (M.url !== A.url || M.reloadNonce !== A.reloadNonce) && (je.release(M.ownerId), w.delete(A.clipId), M = void 0), !M) {
        const G = `audio_${o}_${A.clipId}`, { entry: E } = je.acquire(G, A.url, "audio", {
          clipId: A.clipId
        }), H = E.element, T = A.clipId, K = (pe) => {
          const q = N.current.clips.find((be) => be.clipId === T);
          q && Xs(
            H,
            q.sourceTimeSec,
            q.elementVolume,
            N.current.playing,
            pe,
            (be) => F(T, be)
          );
        }, le = A.url, ce = A.uri, se = A.cacheKey, re = () => {
          f.markSuccess(T, ce), N.current.playing && H.paused ? K(!1) : N.current.playing || F(T, { status: "idle" });
        };
        H.onloadedmetadata = () => K(!0), H.onloadeddata = re, H.oncanplay = re, H.onerror = () => {
          je.evictByUrl(le), F(T, { status: "error", message: "音频加载失败，请检查素材文件" }), f.scheduleRetry(T, ce, se, !!(ce && s?.[ce]), () => {
            F(T, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, K(!0), M = { url: A.url, reloadNonce: A.reloadNonce, ownerId: G, element: H }, w.set(A.clipId, M);
      }
    }
    for (const [A, M] of w.entries())
      y.has(A) || (je.release(M.ownerId), w.delete(A));
    v((A) => {
      let M = !1;
      const G = {};
      for (const E of y)
        A[E] && (G[E] = A[E]);
      for (const E of Object.keys(A))
        y.has(E) || (M = !0);
      return M ? G : A;
    });
  }, [Z, o, F]), d.useEffect(() => {
    for (const w of N.current.clips) {
      const y = b.current.get(w.clipId);
      y && Xs(
        y.element,
        w.sourceTimeSec,
        w.elementVolume,
        n,
        !1,
        (A) => F(w.clipId, A)
      );
    }
  }, [Z, n, V, F]), d.useEffect(() => () => {
    for (const w of b.current.values())
      je.release(w.ownerId);
    b.current.clear();
  }, []);
  const k = d.useCallback(() => {
    for (const [w, y] of b.current.entries()) {
      const A = N.current.clips.find((M) => M.clipId === w);
      A && (f.resetForManualRetry(w, A.uri), A.uri && y.element.error && (je.evictByUrl(y.url), I.current?.(A.uri, { forceRefresh: !0 })), Xs(
        y.element,
        A.sourceTimeSec,
        A.elementVolume,
        N.current.playing,
        !1,
        (M) => F(w, M)
      ));
    }
  }, [F, f.resetForManualRetry]), P = Object.values(m), L = P.find((w) => w.status === "error");
  if (L) return { ...L, retryAudioPlayback: k };
  const z = P.find((w) => w.status === "blocked");
  return z ? { ...z, retryAudioPlayback: k } : {
    status: n && P.some((w) => w.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function Xs(e, n, s, a, i = !1, r) {
  const c = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = c <= 0, e.volume = c, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const o = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), o);
    Number.isFinite(p) && (!a || i || !e.seeking) && Math.abs(e.currentTime - p) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = p);
  }
  a && e.paused ? mo(e, r, c > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Et(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, c = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const o = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, p = Math.min(Math.max(0, n), o);
  Number.isFinite(p) && (!s || c || !e.seeking) && Math.abs(e.currentTime - p) > (s && !c ? 0.35 : 2e-3) && (e.currentTime = p), s && e.paused ? mo(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const fl = 16;
function Od({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: c = !1,
  stepPx: o = fl,
  title: p,
  onResizeStart: g,
  onResize: f,
  onResizeEnd: m,
  onReset: v
}) {
  const [b, N] = d.useState(!1), I = d.useRef(null), C = d.useRef(null), S = d.useRef({
    min: i,
    max: r,
    reverseDelta: c,
    orientation: n,
    onResize: f,
    onResizeEnd: m
  });
  S.current = {
    min: i,
    max: r,
    reverseDelta: c,
    orientation: n,
    onResize: f,
    onResizeEnd: m
  };
  const F = d.useCallback(() => {
    const V = I.current;
    if (V) {
      if (I.current = null, C.current = null, V.cleanup(), V.captureElement && typeof V.captureElement.releasePointerCapture == "function")
        try {
          V.captureElement.releasePointerCapture(V.pointerId);
        } catch {
        }
      N(!1), S.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    F();
  }, [F]);
  const O = (V) => {
    if (typeof V.button == "number" && V.button !== 0) return;
    V.preventDefault(), V.stopPropagation(), F();
    const k = V.currentTarget, P = V.pointerId;
    if (C.current = P, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(P);
      } catch {
      }
    const L = n === "vertical" ? V.clientX : V.clientY, z = a, J = (y) => {
      const A = y;
      if (C.current !== null && typeof A.pointerId == "number" && A.pointerId !== C.current)
        return;
      const M = S.current, G = M.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const E = G - L, H = M.reverseDelta ? -E : E, T = Math.max(
        M.min,
        Math.min(Math.max(M.min, M.max), Math.round(z + H))
      );
      M.onResize(T);
    }, w = (y) => {
      y.type !== "blur" && C.current !== null && typeof y.pointerId == "number" && y.pointerId !== C.current || F();
    };
    typeof window < "u" && (window.addEventListener("pointermove", J), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), I.current = {
      startPos: L,
      startValue: z,
      pointerId: V.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", J), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, N(!0), g?.();
  }, Z = (V) => {
    let k = 0;
    if (n === "vertical" ? V.key === "ArrowRight" ? k = 1 : V.key === "ArrowLeft" && (k = -1) : V.key === "ArrowDown" ? k = 1 : V.key === "ArrowUp" && (k = -1), k === 0) return;
    V.preventDefault();
    const P = (c ? -k : k) * o, L = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + P))
    );
    f(L);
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
      onPointerDown: O,
      onKeyDown: Z,
      onDoubleClick: (V) => {
        V.preventDefault(), V.stopPropagation(), v();
      }
    }
  );
}
function bl(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function gl(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function vl(e, n) {
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", c = n?.pendingChangeSummary?.length ?? 0, o = n?.behindCount ?? 0, p = n?.aheadCount ?? 0, g = !!n?.diverged;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : o > 0 ? e === "zh-CN" ? `${i} · 云端有新版本` : `${i} · Cloud Updates` : `${i} · ${r}`,
        dotClass: g || o > 0 ? "dot-warn" : "dot-ok",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: c > 0 ? `${i} · ${c} 待同步` : g ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : p > 0 ? e === "zh-CN" ? `${i} · ${p} 待上传` : `${i} · ${p} Ahead` : `${i} · 待同步`,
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
function xl() {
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
function yl() {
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
function kl() {
  return /* @__PURE__ */ t.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Bd = d.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: c = !1,
  pluginProposalsOpen: o = !1,
  orcaConnection: p,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: m,
  pendingNeedsMeCount: v = 0,
  githubBinding: b,
  orcaPopoverOpen: N,
  githubPopoverOpen: I,
  systemPopoverOpen: C,
  projectMenuOpen: S = !1,
  onRenameProject: F,
  onToggleProjectMenu: O,
  onToggleOrcaPopover: Z,
  onToggleGitHubPopover: V,
  onToggleSplitCompare: k,
  onTogglePluginProposals: P,
  onOpenExportModal: L,
  onToggleLocale: z,
  onToggleSystemPopover: J
}) {
  const [w, y] = d.useState(!1), [A, M] = d.useState(n), G = () => {
    y(!1);
    const le = A.trim();
    le && le !== n ? F(le) : M(n);
  }, E = bl(g, p), H = gl(
    s,
    g,
    p,
    f,
    m,
    v
  ), T = vl(s, b), K = m + v;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ t.jsx(xl, {}) }),
          w ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: A,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (le) => M(le.target.value),
              onBlur: G,
              onKeyDown: (le) => {
                le.key === "Enter" && G(), le.key === "Escape" && (M(n), y(!1));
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
              onClick: O,
              children: [
                /* @__PURE__ */ t.jsx(yl, {}),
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
              className: `aio-pill-btn ${o ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": o,
              "aria-haspopup": "dialog",
              onClick: P,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${K})` : `Proposals / Needs Me (${K})` })
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": c,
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
              onClick: L,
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
              onClick: Z,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: H })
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
              onClick: V,
              children: [
                /* @__PURE__ */ t.jsx(kl, {}),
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
              onClick: L,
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
function Nl(e, n) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Cl(e, n) {
  const s = Nl(e, n);
  return `${Math.round(e / s)}:${Math.round(n / s)}`;
}
function Il(e) {
  let n = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ye(a.timelineStart) + ye(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const Sl = d.memo(function({
  locale: n,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: c,
  onRenameTimeline: o,
  onDeleteTimeline: p,
  onImportProjectAsTimeline: g,
  onMultiAspectReframe: f,
  reframingTimeline: m = !1,
  onScoreTimelineSfx: v,
  scoringTimelineSfx: b = !1
}) {
  const N = si(s), I = ii(s), [C, S] = d.useState(null), [F, O] = d.useState(""), Z = d.useRef(!1), V = (z) => {
    o && (Z.current = !1, S(z.id), O(z.name));
  }, k = (z) => {
    if (Z.current) return;
    Z.current = !0;
    const J = F.trim();
    S(null), J && J !== z.name && o && o(z.id, J);
  }, P = () => {
    Z.current || (Z.current = !0, S(null));
  }, L = N.length > 1 && !!p;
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
          const J = z.id === I, w = C === z.id, y = Il(z), A = Cl(z.settings.width, z.settings.height);
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": J,
              tabIndex: 0,
              className: `aio-tl-tab ${J ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${z.id}`,
              onClick: () => {
                w || i?.(z.id);
              },
              onKeyDown: (M) => {
                !w && (M.key === "Enter" || M.key === " ") && (M.preventDefault(), i?.(z.id));
              },
              onDoubleClick: (M) => {
                M.stopPropagation(), V(z);
              },
              children: [
                w ? /* @__PURE__ */ t.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${z.id}`,
                    value: F,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (M) => M.stopPropagation(),
                    onChange: (M) => O(M.target.value),
                    onBlur: () => k(z),
                    onKeyDown: (M) => {
                      M.key === "Enter" ? (M.preventDefault(), k(z)) : M.key === "Escape" && (M.preventDefault(), M.stopPropagation(), P());
                    }
                  }
                ) : /* @__PURE__ */ t.jsx("span", { className: "aio-tl-tab-name", title: `${z.name} (${A}, ${z.settings.fps}fps)`, children: z.name }),
                /* @__PURE__ */ t.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  A,
                  " · ",
                  y.toFixed(1),
                  "s"
                ] }),
                o && !w && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${z.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${z.name}` : `Rename ${z.name}`,
                    onClick: (M) => {
                      M.stopPropagation(), V(z);
                    },
                    children: "✎"
                  }
                ),
                c && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${z.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${z.name}` : `Duplicate ${z.name}`,
                    onClick: (M) => {
                      M.stopPropagation(), c(z.id);
                    },
                    children: "⧉"
                  }
                ),
                L && /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${z.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${z.name}` : `Delete ${z.name}`,
                    onClick: (M) => {
                      M.stopPropagation(), p?.(z.id);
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
          c && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-duplicate-btn",
              onClick: () => c(I),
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
          f && /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: m,
              onClick: f,
              children: m ? n === "zh-CN" ? "重构中…" : "Reframing…" : n === "zh-CN" ? "多画幅" : "Multi-Aspect"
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
function Pd({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [c, o] = d.useState(
    () => a ?? Date.now()
  ), [p, g] = d.useState(0), f = a ?? c, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    o(Date.now());
    const b = setInterval(() => {
      o(Date.now());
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
    () => s ? [] : qc(e, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, f, n, p, s]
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
        const I = b.actionBubbleZh.startsWith("✓"), C = !m && !I, S = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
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
              transition: m ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: m ? "auto" : "transform"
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
const wl = 8, Qa = 0.05, Js = 184;
function Sr(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (p) => {
    n && e.onMove(p);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", o), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, r();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, o = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", o), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Ml() {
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
function jl(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Tl(e, n) {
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
      const c = `V${r}`;
      a.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? r === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (i.kind === "take-candidates") {
      const c = `T${r}`;
      a.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (i.kind === "audio") {
      const c = `A${r}`;
      a.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? r === 1 ? i.markers.some((o) => o.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${r}`;
      a.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 字幕` : `${c} Captions`
      });
    }
  }
  return a;
}
function _l(e) {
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
function $l(e, n) {
  const s = Math.max(1, na(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Rl(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function wr(e) {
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
const El = (e) => () => {
};
function Ii(e, n, s) {
  const a = d.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return d.useSyncExternalStore(
    n ?? El,
    a,
    () => e
  );
}
const Al = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: c
}) {
  const o = Ii(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: as(o)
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
        value: o.value,
        onChange: (p) => c(xn(Number(p.target.value), r))
      }
    )
  ] });
}), Dl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const c = Ii(n, s, a), o = Math.min(100, Math.max(0, c.value / Math.max(1, i) * 100));
  return d.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(c.value));
  }, [c.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${o}%` },
      title: as(c)
    }
  );
}), Fl = d.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Ii(n, s, a), c = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${c}%` },
      "aria-hidden": "true"
    }
  );
}), zd = d.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: c,
  subscribePlayhead: o,
  getPlayhead: p,
  selectedClipId: g,
  botPresence: f,
  botActions: m,
  choreoEnteringTargets: v,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: N = null,
  choreoRevealedTargetIds: I,
  isPlaying: C = !1,
  isHumanTimelineDragging: S = !1,
  cursorsHidden: F = !1,
  onFlushBotChoreography: O,
  canUndo: Z = !1,
  canRedo: V = !1,
  lastTimelineError: k = null,
  nowMs: P,
  onSelectClip: L,
  onScrubPlayhead: z,
  onSplitAtPlayhead: J,
  onSplitClipAtFrame: w,
  onMoveClip: y,
  onTrimClip: A,
  onRippleDeleteClip: M,
  onCloseTrackGaps: G,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: H,
  onToggleTrackMute: T,
  onToggleTrackLock: K,
  onAddVideoTrack: le,
  onAddAudioTrack: ce,
  onInsertMediaClip: se,
  onUpsertSubtitleCue: re,
  onUndo: pe,
  onRedo: q,
  onBeginTimelineTransaction: be,
  onEndTimelineTransaction: $e,
  trackDensity: Ne,
  onChangeTrackDensity: xe,
  isExpanded: Ae = !1,
  onToggleExpand: Zt,
  onSwitchTimeline: yn,
  onCreateTimeline: En,
  onDuplicateTimeline: xa,
  onRenameTimeline: Un,
  onDeleteTimeline: st,
  onImportProjectAsTimeline: Wn,
  importingTimelineProject: sa = !1,
  onCutDeadAir: ia,
  cuttingDeadAir: An = !1,
  onMultiAspectReframe: kn,
  reframingTimeline: Zn = !1,
  onScoreTimelineSfx: Nn,
  scoringTimelineSfx: Cn = !1
}) {
  const [He, Ct] = d.useState("select"), [pt, rn] = d.useState(!0), [nt, Dn] = d.useState(1), [At, Oa] = d.useState("standard"), on = Ne ?? At, ya = d.useCallback(
    (u) => {
      xe ? xe(u) : Oa(u);
    },
    [xe]
  ), cn = d.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const $ = Math.max($a, Math.min(Ra, u)), R = Math.round($ / Qa) * Qa, B = Math.max($a, Math.min(Ra, R));
    return Number(B.toFixed(2));
  }, []), [In, Ba] = d.useState(!1), [Vt, ln] = d.useState(null), [It, Kt] = d.useState(
    null
  ), [Ke, Xe] = d.useState(null), [qt, Je] = d.useState(null), [Dt, ze] = d.useState(null), [St, ra] = d.useState(
    () => P ?? Date.now()
  ), vt = d.useRef(null), Te = d.useRef(null), Fn = d.useRef(null), wt = d.useCallback(
    () => p ? p() : c,
    [p, c]
  ), oa = d.useRef({ zoom: 1, displayTotalFrames: 1 }), Sn = d.useRef(null), Ft = d.useRef(null), qe = d.useRef(null);
  qe.current = Ke;
  const at = d.useRef(null);
  at.current = qt;
  const it = d.useRef(
    Ml()
  ), dt = d.useRef(null), Ot = d.useRef(null), ka = P ?? St;
  d.useEffect(() => {
    if (P !== void 0 || f.length === 0) return;
    ra(Date.now());
    const u = setInterval(() => {
      ra(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [P, f]), d.useEffect(() => () => {
    dt.current?.dispose(), dt.current = null, Sn.current && clearTimeout(Sn.current), Ft.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ft.current);
  }, []);
  const rt = d.useCallback((u) => {
    ze(u), Sn.current && clearTimeout(Sn.current), Sn.current = setTimeout(() => {
      ze(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!k) {
      Ot.current = null;
      return;
    }
    k !== Ot.current && (Ot.current = k, rt(k));
  }, [k, rt]);
  const ve = i.settings.fps, Mt = Mc(i, 15), ke = nt < 1 ? Math.max(Mt, Math.round(Mt / nt)) : Mt, dn = d.useMemo(
    () => r.reduce((u, $) => u + $.clips.length, 0),
    [r]
  ) === 0, On = d.useMemo(
    () => Tl(r, a),
    [r, a]
  ), ot = d.useMemo(() => jc(i), [i]), un = d.useMemo(
    () => ot.filter((u) => u.isDownbeat).map((u) => u.frame),
    [ot]
  ), Vn = d.useMemo(
    () => Bo(i),
    [i]
  ), Gt = d.useMemo(
    () => Tc(ke, ve, nt),
    [ke, ve, nt]
  );
  oa.current = { zoom: nt, displayTotalFrames: ke };
  const Bt = d.useCallback(
    (u, $) => {
      const R = u.getBoundingClientRect(), B = vt.current?.getBoundingClientRect() ?? null, ee = u.scrollLeft, ae = u.clientWidth > 0 ? u.clientWidth : R.width, te = B && B.width > 0 ? Math.max(0, B.left - R.left + ee) : Js, he = B && B.width > 0 ? B.width : u.scrollWidth > te ? u.scrollWidth - te : ae > te ? Math.max(
        1,
        ($ > 1 ? ae * $ : ae) - te
      ) : 0, ne = u.scrollWidth > ae ? u.scrollWidth - ae : $ > 1 && ae > 0 ? Math.max(0, Math.round(ae * $) - ae) : 0;
      return {
        scrollRect: R,
        rulerRect: B,
        oldScrollLeft: ee,
        viewportWidth: ae,
        gutterWidth: te,
        trackWidth: he,
        maxScrollLeft: ne
      };
    },
    []
  ), Kn = d.useCallback(
    (u) => {
      const $ = Te.current;
      if (!$) return;
      const R = oa.current, B = Bt($, R.zoom);
      if (B.trackWidth <= 0) return;
      let ee;
      if (typeof u == "number" && Number.isFinite(u))
        ee = u;
      else {
        const ne = Math.min(
          100,
          Math.max(0, wt().value / Math.max(1, R.displayTotalFrames) * 100)
        ), me = B.scrollRect.left + B.gutterWidth - B.oldScrollLeft + ne / 100 * B.trackWidth, Se = B.scrollRect.left + B.gutterWidth, et = B.scrollRect.left + B.viewportWidth;
        me >= Se && me <= et ? ee = me : ee = Se + Math.max(0, et - Se) / 2;
      }
      const ae = ee - B.scrollRect.left - B.gutterWidth, he = (B.oldScrollLeft + ae) / B.trackWidth * Math.max(1, R.displayTotalFrames);
      Fn.current = {
        anchorFrame: he,
        anchorViewportOffset: ae,
        gutterWidth: B.gutterWidth
      };
    },
    [Bt, wt]
  ), jt = d.useCallback(
    (u, $) => {
      Fn.current || Kn($), Dn((R) => {
        const B = typeof u == "function" ? u(R) : u;
        return cn(B);
      });
    },
    [Kn, cn]
  );
  d.useLayoutEffect(() => {
    const u = Fn.current;
    if (!u) return;
    Fn.current = null;
    const $ = Te.current;
    if (!$) return;
    const R = Bt($, nt);
    if (R.trackWidth <= 0) return;
    const ee = u.anchorFrame / Math.max(1, ke) * R.trackWidth - u.anchorViewportOffset, ae = Math.max(
      0,
      Math.min(R.maxScrollLeft, Math.round(ee))
    );
    $.scrollLeft = ae;
  }, [nt, ke, Bt]), d.useEffect(() => {
    const u = Te.current;
    if (!u) return;
    const $ = (R) => {
      if (!(R.ctrlKey || R.metaKey)) return;
      R.preventDefault();
      const B = R.deltaY < 0, ee = B ? 1.2 : 1 / 1.2;
      jt((ae) => {
        let te = cn(ae * ee);
        return B && te <= ae && ae < Ra ? te = cn(ae + Qa) : !B && te >= ae && ae > $a && (te = cn(ae - Qa)), te;
      }, R.clientX);
    };
    return u.addEventListener("wheel", $, { passive: !1 }), () => {
      u.removeEventListener("wheel", $);
    };
  }, [cn, jt]);
  const Bn = d.useCallback(
    (u) => {
      const $ = u && u > 0 ? u : vt.current?.getBoundingClientRect().width || 960, R = Math.max(1, ke / Math.max(1, ve));
      return Math.max(10, $ / R);
    },
    [ke, ve]
  ), Pn = d.useCallback(
    (u) => {
      const $ = [];
      for (const R of r)
        for (const B of R.clips) {
          if (u && B.id === u) continue;
          const ee = B.timelineStart.value, ae = ee + na(B, ve);
          $.push(ee, ae);
        }
      return $;
    },
    [r, ve]
  ), Tt = d.useCallback(
    (u, $) => Po({
      rawFrame: u,
      snappingEnabled: pt,
      snapTolerancePx: wl,
      zoomPxPerSec: Bn($?.laneWidthPx),
      fps: ve,
      playheadFrame: $?.excludePlayhead ? -1 : wt().value,
      clipEdgeFrames: Pn($?.excludeClipId),
      downbeatFrames: un
    }),
    [
      pt,
      Bn,
      ve,
      wt,
      Pn,
      un
    ]
  ), Xt = d.useCallback(
    (u) => u ? r.find(($) => $.clips.some((R) => R.id === u)) ?? null : null,
    [r]
  ), Pe = d.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const R = On.get(u.id)?.shortLabel ?? u.name;
      return rt(
        a === "zh-CN" ? `「${R}」轨道已锁定，请先解锁后再编辑` : `Track "${R}" is locked. Unlock it before editing.`
      ), !0;
    },
    [On, rt, a]
  ), wn = d.useCallback(() => {
    if (!g) return;
    const u = Xt(g);
    Pe(u) || J(g);
  }, [g, Xt, Pe, J]), Mn = d.useCallback(() => {
    if (!g || !M) return;
    const u = Xt(g);
    Pe(u) || (M(g), rt(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    g,
    M,
    Xt,
    Pe,
    rt,
    a
  ]), Ca = d.useCallback(() => {
    const u = Xt(g), $ = u && u.kind === "video" ? u : r.find((R) => R.kind === "video") ?? r[0];
    $ && (Pe($) || G($.id));
  }, [g, Xt, r, Pe, G]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const u = ($) => {
      if (jl($.target)) return;
      const R = $.key.toLowerCase();
      if (($.metaKey || $.ctrlKey) && R === "b") {
        $.preventDefault(), wn();
        return;
      }
      if (!($.metaKey || $.ctrlKey || $.altKey)) {
        if ($.shiftKey && R === "z") {
          $.preventDefault(), Dn(1);
          return;
        }
        if (R === "a" || R === "v") {
          $.preventDefault(), Ct("select"), ln(null);
          return;
        }
        if (R === "b") {
          $.preventDefault(), Ct("blade");
          return;
        }
        if (R === "n") {
          $.preventDefault(), rn((B) => !B);
          return;
        }
        ($.key === "Delete" || $.key === "Backspace") && g && M && ($.preventDefault(), Mn());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    wn,
    Mn,
    g,
    M
  ]);
  const mn = d.useCallback(
    (u, $) => {
      const R = Math.max(1, $.width), B = Math.min(1, Math.max(0, (u - $.left) / R)), ee = Math.min(Mt, Math.round(B * ke)), ae = Tt(ee, {
        excludePlayhead: !0,
        laneWidthPx: R
      });
      Kt(ae.guideFrame), z(xn(ae.frame, ve));
    },
    [Mt, ke, Tt, z, ve]
  ), ca = (u) => {
    if (u.button !== 0) return;
    const $ = vt.current;
    if (!$) return;
    u.preventDefault(), dt.current?.dispose(), dt.current = null;
    let R = null;
    const B = () => {
      Ft.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ft.current), Ft.current = null), R = null;
    }, ee = () => {
      Ft.current = null, !(R === null || !vt.current) && (mn(R, vt.current.getBoundingClientRect()), R = null);
    }, ae = Sr({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        dt.current = null, $e?.();
      },
      onMove: (te) => {
        R = te.clientX, typeof requestAnimationFrame == "function" ? Ft.current === null && (Ft.current = requestAnimationFrame(ee)) : ee();
      },
      onCommit: () => {
        const te = R;
        B(), te !== null && vt.current && mn(te, vt.current.getBoundingClientRect()), Kt(null);
      },
      onAbort: () => {
        B(), Kt(null);
      },
      onCommitError: (te) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", te);
      }
    });
    dt.current = ae;
    try {
      const te = $.getBoundingClientRect();
      mn(u.clientX, te);
    } catch (te) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", te), ae.dispose();
    }
  }, Ye = (u, $, R, B) => {
    if (u.button !== 0 || He === "blade" && $ === "move" || (u.stopPropagation(), Pe(R))) return;
    dt.current?.dispose(), dt.current = null;
    const ae = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), te = Math.max(1, ae?.width ?? 960), he = B.timelineStart.value, ne = Math.max(1, na(B, ve)), me = he + ne, Se = Math.max(0, B.sourceRange.startTime.value), et = $l(B, ve);
    let Qt = 0, yt;
    if (R.kind === "video" || R.kind === "subtitle")
      for (const fe of R.clips) {
        if (fe.id === B.id) continue;
        const de = fe.timelineStart.value, ue = de + na(fe, ve);
        ue <= he && ue > Qt && (Qt = ue), de >= me && (yt === void 0 || de < yt) && (yt = de);
      }
    L(B.id);
    const zt = {
      kind: $,
      clipId: B.id,
      sourceTrackId: R.id,
      sourceTrackKind: R.kind,
      startClientX: u.clientX,
      origStartFrame: he,
      origDurationFrames: ne,
      origSourceInFrame: Se,
      mediaDurationFrames: et,
      minNeighborStartFrame: Qt,
      maxNeighborEndFrame: yt,
      laneWidthPx: te,
      currentStartFrame: he,
      currentDurationFrames: ne,
      targetTrackId: R.id,
      targetTrackKind: R.kind,
      deltaFrames: 0
    };
    Xe(zt), qe.current = zt;
    const _t = (fe) => {
      const de = qe.current;
      if (!de) return;
      const ue = fe.clientX - de.startClientX, Le = Math.round(ue / de.laneWidthPx * ke);
      if (de.kind === "move") {
        const We = Math.max(0, de.origStartFrame + Le), Ze = Tt(We, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        });
        Kt(Ze.guideFrame);
        let bt = de.targetTrackId, gt = de.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const _n = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const Ln of _n) {
            const en = Ln.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (en) {
              const tn = r.find(($t) => $t.id === en);
              tn && (bt = tn.id, gt = tn.kind);
              break;
            }
          }
        }
        const Tn = {
          ...de,
          currentStartFrame: Ze.frame,
          targetTrackId: bt,
          targetTrackKind: gt,
          deltaFrames: Ze.frame - de.origStartFrame
        };
        qe.current = Tn, Xe(Tn);
      } else if (de.kind === "trim-in") {
        const We = de.origStartFrame + Le, Ze = Tt(We, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), bt = Ji({
          edge: "in",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: de.origStartFrame + de.origDurationFrames,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: Ze.frame,
          fps: ve,
          minStartFrame: de.minNeighborStartFrame
        });
        Kt(Ze.snapped ? bt.clampedFrame : null);
        const gt = {
          ...de,
          currentStartFrame: bt.nextStartFrame,
          currentDurationFrames: bt.nextEndFrame - bt.nextStartFrame,
          deltaFrames: bt.nextStartFrame - de.origStartFrame
        };
        qe.current = gt, Xe(gt);
      } else {
        const We = de.origStartFrame + de.origDurationFrames, Ze = We + Le, bt = Tt(Ze, {
          excludeClipId: de.clipId,
          laneWidthPx: de.laneWidthPx
        }), gt = Ji({
          edge: "out",
          currentStartFrame: de.origStartFrame,
          currentEndFrame: We,
          currentSourceInFrame: de.origSourceInFrame,
          currentSourceOutFrame: de.origSourceInFrame + de.origDurationFrames,
          mediaDurationFrames: de.mediaDurationFrames,
          requestedFrame: bt.frame,
          fps: ve,
          maxEndFrame: de.maxNeighborEndFrame
        });
        Kt(bt.snapped ? gt.clampedFrame : null);
        const Tn = {
          ...de,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - We
        };
        qe.current = Tn, Xe(Tn);
      }
    }, ut = Sr({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        dt.current = null, $e?.();
      },
      onMove: _t,
      onAbort: () => {
        qe.current = null, Xe(null), Kt(null);
      },
      onCommit: () => {
        const fe = qe.current;
        if (qe.current = null, Xe(null), Kt(null), !!fe)
          if (fe.kind === "move") {
            const de = r.find(
              (ue) => ue.id === fe.targetTrackId
            );
            de && de.kind !== fe.sourceTrackKind ? rt(
              a === "zh-CN" ? `「${wr(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${de.kind} track`
            ) : de && de.locked ? Pe(de) : y && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && y(
              fe.clipId,
              fe.targetTrackId,
              xn(fe.currentStartFrame, ve)
            );
          } else fe.kind === "trim-in" && A ? fe.deltaFrames !== 0 && A(
            fe.clipId,
            "in",
            xn(fe.deltaFrames, ve)
          ) : fe.kind === "trim-out" && A && fe.deltaFrames !== 0 && A(
            fe.clipId,
            "out",
            xn(fe.deltaFrames, ve)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), rt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    dt.current = ut;
  }, qn = (u, $) => {
    const R = $.timelineStart.value, B = Math.max(1, na($, ve)), ee = R + B, te = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let he;
    if (te && te.width > 0) {
      const Se = Math.min(
        1,
        Math.max(0, (u.clientX - te.left) / te.width)
      );
      he = Math.round(Se * ke);
    } else
      he = Math.round(R + B / 2);
    const ne = Tt(he, {
      excludeClipId: $.id,
      laneWidthPx: te?.width
    }), me = Xi(ve);
    return B >= me * 2 ? Math.min(ee - me, Math.max(R + me, ne.frame)) : Math.min(ee - 1, Math.max(R + 1, ne.frame));
  }, jn = (u, $, R) => {
    if (He === "blade") {
      if (u.stopPropagation(), Pe($)) return;
      const B = R.timelineStart.value, ee = Math.max(1, na(R, ve)), ae = B + ee, te = Xi(ve), he = Vt && Vt.clipId === R.id ? Vt.frame : qn(u, R);
      if (ee < te * 2 || he - B < te || ae - he < te) {
        rt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${te} 帧` : `Cannot split: both resulting segments must be at least ${te} frames`
        ), ln(null);
        return;
      }
      w ? w(R.id, he) : (z(xn(he, ve)), J(R.id)), ln(null);
      return;
    }
    L(R.id);
  }, hn = (u, $, R) => {
    if (!se) return;
    const B = u.kind === "audio" ? "audio" : "video", ee = $ ? r.find((te) => te.id === $) : (() => {
      const te = r.filter((ne) => ne.kind === B);
      return te.find((ne) => !ne.locked) ?? te[0];
    })();
    if (!ee) return;
    if (ee.kind !== B) {
      rt(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${wr(ee.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (Pe(ee)) return;
    se(ee.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: R ?? wt().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ve * 4)),
      mode: "insert"
    });
    const ae = On.get(ee.id);
    rt(
      a === "zh-CN" ? `已将素材插入到 ${ae?.shortLabel ?? ee.name}` : `Inserted media onto ${ae?.shortLabel ?? ee.name}`
    );
  }, W = (u, $) => {
    u.preventDefault();
    const R = u.dataTransfer?.getData("application/x-ovs-media");
    if (R)
      try {
        const B = JSON.parse(R), ee = u.currentTarget.getBoundingClientRect(), ae = ee.width > 0 ? Math.min(1, Math.max(0, (u.clientX - ee.left) / ee.width)) : 0, te = Math.round(ae * ke);
        hn(B, $.id, te);
      } catch {
      }
  }, Ue = d.useCallback(() => {
    const u = at.current;
    if (!u || !re) {
      at.current = null, Je(null);
      return;
    }
    const $ = u.text.trim();
    if (!$) {
      at.current = null, Je(null);
      return;
    }
    const R = Math.max(0, Math.round(u.startFrame)), B = Math.max(R + 1, Math.round(u.endFrame));
    at.current = null, Je(null), re(u.trackId, u.clipId, {
      id: u.cueId,
      range: Gi(
        xn(R, ve),
        xn(B - R, ve)
      ),
      text: $
    });
  }, [re, ve]), ft = d.useCallback(() => {
    at.current = null, Je(null);
  }, []), zn = (u) => {
    if (Pe(u) || !re) return;
    const $ = u.clips[0];
    if (!$) return;
    const R = Math.max(0, wt().value), B = Math.max(12, Math.round(ve * 2)), ee = `cue_custom_${Date.now().toString(36).slice(-5)}`, ae = {
      id: ee,
      range: Gi(
        xn(R, ve),
        xn(B, ve)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    re(u.id, $.id, ae), it.current.open();
    const te = {
      trackId: u.id,
      clipId: $.id,
      cueId: ee,
      text: ae.text,
      startFrame: R,
      endFrame: R + B
    };
    at.current = te, Je(te);
  }, Pt = f.filter(
    (u) => no(u, ka)
  ), pn = d.useMemo(
    () => new Set(b ?? []),
    [b]
  ), De = d.useMemo(
    () => new Set(I ?? []),
    [I]
  ), Jt = (u, $) => {
    if (F)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const R = pn.has(u), B = N === u, ee = De.has(u);
    return R && !B && !ee ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : B ? {
      choreoState: "active",
      choreoClass: $ ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : ee ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : $ ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, Yt = N ? N.startsWith("clip:") || N.startsWith("track:") || N.startsWith("zone:") ? N : `clip:${N}` : Pt.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  d.useEffect(() => {
    if (F || C || S || Ke !== null)
      return;
    const u = Te.current;
    if (!u || !Yt || !Yt.startsWith("clip:")) return;
    const $ = Yt.replace(/"/g, '\\"'), R = u.querySelector(
      `[data-ovs-target="${$}"]`
    );
    if (!R) return;
    const B = u.getBoundingClientRect(), ee = R.getBoundingClientRect();
    if (B.width <= 0 || ee.width <= 0) return;
    const ae = B.left + Js + 12, te = B.right - 12;
    if (ee.left >= ae && ee.right <= te)
      return;
    const he = Math.max(
      80,
      B.width - Js
    ), ne = ee.left < ae ? ee.left - ae - he * 0.2 : ee.right - te + he * 0.2, me = Math.max(0, u.scrollLeft + ne);
    if (typeof u.scrollTo == "function") {
      const Se = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: me,
        behavior: Se ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = me;
  }, [
    Yt,
    F,
    C,
    S,
    Ke
  ]);
  const Qe = m.slice(-3).reverse(), ct = Qe.length > 0 ? Qe.map((u) => ({
    id: u.id,
    name: va[u.role].displayNameZh,
    color: va[u.role].colorHex,
    text: u.summaryZh
  })) : Pt.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), xt = (u) => Pt.find(($) => $.targetAnchor === u) ?? null, Gn = (u) => {
    const $ = _c(u.id, 36), R = $.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${R} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: $.map((B, ee) => {
          const ae = Math.max(2, B * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: ee * 4 + 0.5,
              y: (14 - ae) / 2,
              width: 2.5,
              height: ae,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ee
          );
        })
      }
    );
  }, Ce = d.useCallback(() => {
    (pn.size > 0 || N !== null || De.size > 0 || Object.keys(v ?? {}).length > 0) && O?.();
  }, [
    pn,
    N,
    De,
    v,
    O
  ]);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${He === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": He,
      "data-snapping-enabled": pt ? "true" : "false",
      "data-track-density": on,
      onPointerDownCapture: Ce,
      onMouseDownCapture: Ce,
      style: {
        "--aio-track-row-height": `${co[on]}px`
      },
      children: [
        /* @__PURE__ */ t.jsx(
          Sl,
          {
            locale: a,
            project: i,
            importingProject: sa,
            onSwitchTimeline: yn,
            onCreateTimeline: En,
            onDuplicateTimeline: xa,
            onRenameTimeline: Un,
            onDeleteTimeline: st,
            onImportProjectAsTimeline: Wn,
            onMultiAspectReframe: kn,
            reframingTimeline: Zn,
            onScoreTimelineSfx: Nn,
            scoringTimelineSfx: Cn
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: ct.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : ct.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Dt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Dt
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
                  className: `aio-tool-btn ${He === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": He === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Ct("select"), ln(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${He === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": He === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => Ct("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${pt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": pt,
                title: "磁吸对齐开关 (N)",
                onClick: () => rn((u) => !u),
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
                disabled: dn || !g,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: wn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: dn || !g || !M,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Mn,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: dn,
                onClick: Ca,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: dn,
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
                disabled: !!An || !ia || !r.some(
                  (u) => (u.kind === "audio" || u.kind === "video") && u.clips.some(
                    ($) => $.enabled && $.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test($.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => ia?.(),
                children: An ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !Z || !pe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => pe?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !V || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${In ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": In,
                onClick: () => Ba((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Al,
              {
                fallbackPlayhead: c,
                subscribePlayhead: o,
                getPlayhead: p,
                totalFrames: Mt,
                fps: ve,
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
                ].map((u) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${on === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": on === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => ya(u.id),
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
                  disabled: nt <= $a,
                  onClick: () => jt((u) => lr(u, "out")),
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
                  min: $a,
                  max: Ra,
                  step: Qa,
                  value: nt,
                  onChange: (u) => jt(Number(u.target.value))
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
                  disabled: nt >= Ra,
                  onClick: () => jt((u) => lr(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(nt * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Dn(1),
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
                onClick: () => Zt?.(),
                children: Ae ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        In && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: Vn.map((u) => {
            const $ = Ns(u.label), R = (u.durationFrames / Math.max(1, ve)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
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
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: $ }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    R,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => hn(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        dn && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Te, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: nt > 1 ? `${Math.round(nt * 100)}%` : "100%" },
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
                      disabled: !ce,
                      onClick: () => ce?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: vt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Mt,
                    "aria-valuenow": c.value,
                    tabIndex: 0,
                    onPointerDown: ca,
                    children: [
                      Gt.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      It !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, It / Math.max(1, ke) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        Dl,
                        {
                          fallbackPlayhead: c,
                          subscribePlayhead: o,
                          getPlayhead: p,
                          displayTotalFrames: ke,
                          rulerRef: vt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const $ = On.get(u.id), R = $?.anchor ?? `track:${u.id}`, B = $?.shortLabel ?? u.name, ee = xt(R), ae = Ke !== null && Ke.kind === "move" && Ke.targetTrackId === u.id && Ke.sourceTrackId !== u.id, te = v?.[u.id], he = Jt(
                  u.id,
                  te !== void 0
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ae ? "aio-track-drop-target" : ""} ${he.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": R,
                    "data-choreo-state": he.choreoState,
                    "data-ovs-choreo-entering": te !== void 0 ? "true" : void 0,
                    style: ee || te !== void 0 || he.isMaskedPending ? {
                      ...he.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...ee ? {
                        boxShadow: `inset 0 0 0 1.5px ${ee.colorHex}`,
                        background: `${ee.colorHex}12`
                      } : {},
                      ...te !== void 0 ? { "--stagger-index": te } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: B }),
                          ee && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${R}`,
                              style: { background: ee.colorHex },
                              children: ee.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && re && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => zn(u),
                              children: "+字幕"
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
                              onClick: () => H?.(u.id),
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
                              onClick: () => T(u.id),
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
                              onClick: () => K(u.id),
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
                          onDrop: (ne) => W(ne, u),
                          onMouseLeave: () => {
                            Vt?.trackId === u.id && ln(null);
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
                            ot.filter((ne) => ne.isDownbeat).map((ne) => {
                              const me = Math.min(
                                100,
                                ne.frame / Math.max(1, ke) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${me}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${ne.id}`
                              );
                            }),
                            It !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, It / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Vt && Vt.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Vt.frame / Math.max(1, ke) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              Fl,
                              {
                                fallbackPlayhead: c,
                                subscribePlayhead: o,
                                getPlayhead: p,
                                displayTotalFrames: ke
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (ne) => ne.subtitleCues.map((me) => {
                                const Se = me.range.startTime.value, et = Math.max(1, me.range.duration.value), Qt = Se / Math.max(1, ke) * 100, yt = Math.max(
                                  8,
                                  et / Math.max(1, ke) * 100
                                ), zt = qt !== null && qt.cueId === me.id, _t = v?.[me.id], ut = `clip:${me.id}`, fe = xt(ut), de = Jt(
                                  me.id,
                                  _t !== void 0
                                );
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${zt ? "aio-subtitle-editing" : ""} ${de.choreoClass}`,
                                    "data-testid": `subtitle-cue-${me.id}`,
                                    "data-ovs-target": ut,
                                    "data-choreo-state": de.choreoState,
                                    "data-ovs-choreo-entering": _t !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Qt}%`,
                                      width: `${yt}%`,
                                      opacity: de.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                      ...de.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...fe ? {
                                        borderColor: fe.colorHex,
                                        boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                      } : {},
                                      ..._t !== void 0 ? { "--stagger-index": _t } : {}
                                    },
                                    onClick: () => L(ne.id),
                                    onDoubleClick: (ue) => {
                                      if (ue.stopPropagation(), Pe(u)) return;
                                      it.current.open();
                                      const Le = {
                                        trackId: u.id,
                                        clipId: ne.id,
                                        cueId: me.id,
                                        text: me.text,
                                        startFrame: Se,
                                        endFrame: Se + et
                                      };
                                      at.current = Le, Je(Le);
                                    },
                                    children: zt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (ue) => ue.stopPropagation(),
                                        onPointerDown: (ue) => ue.stopPropagation(),
                                        onBlur: (ue) => {
                                          const Le = ue.relatedTarget, We = !!(Le && ue.currentTarget.contains(Le));
                                          it.current.handleBlur(
                                            We,
                                            Ue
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
                                              value: qt.text,
                                              onChange: (ue) => {
                                                const Le = ue.target.value;
                                                Je((We) => {
                                                  const Ze = We ? { ...We, text: Le } : null;
                                                  return at.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), it.current.handleKeyDown(
                                                  ue.key,
                                                  Ue,
                                                  ft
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
                                              value: qt.startFrame,
                                              onChange: (ue) => {
                                                const Le = Number(ue.target.value);
                                                Je((We) => {
                                                  const Ze = We ? { ...We, startFrame: Le } : null;
                                                  return at.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), it.current.handleKeyDown(
                                                  ue.key,
                                                  Ue,
                                                  ft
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
                                              value: qt.endFrame,
                                              onChange: (ue) => {
                                                const Le = Number(ue.target.value);
                                                Je((We) => {
                                                  const Ze = We ? { ...We, endFrame: Le } : null;
                                                  return at.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (ue) => {
                                                (ue.key === "Enter" || ue.key === "Escape") && (ue.preventDefault(), it.current.handleKeyDown(
                                                  ue.key,
                                                  Ue,
                                                  ft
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
                                                it.current.handleExplicitSave(
                                                  Ue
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
                                        children: me.text
                                      }
                                    )
                                  },
                                  me.id
                                );
                              })
                            ) : u.clips.map((ne) => {
                              const me = Ke?.clipId === ne.id, Se = me ? Ke.currentStartFrame : ne.timelineStart.value, et = me ? Ke.currentDurationFrames : Math.max(1, na(ne, ve)), Qt = Se / Math.max(1, ke) * 100, yt = Math.max(
                                4,
                                et / Math.max(1, ke) * 100
                              ), zt = ne.id === g, _t = `clip:${ne.id}`, ut = xt(_t), fe = v?.[ne.id], de = Jt(
                                ne.id,
                                fe !== void 0
                              );
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": zt,
                                  "data-testid": `timeline-clip-${ne.id}`,
                                  "data-clip-start-frame": Se,
                                  "data-clip-duration-frames": et,
                                  "data-ovs-target": _t,
                                  "data-choreo-state": de.choreoState,
                                  "data-ovs-choreo-entering": fe !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${_l(u.kind)} ${zt ? "clip-selected" : ""} ${me ? "clip-dragging" : ""} ${de.choreoClass}`,
                                  style: {
                                    left: `${Qt}%`,
                                    width: `${yt}%`,
                                    opacity: de.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                    ...de.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...ut ? {
                                      borderColor: ut.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ut.colorHex}`
                                    } : {},
                                    ...fe !== void 0 ? { "--stagger-index": fe } : {}
                                  },
                                  onPointerDown: (ue) => Ye(ue, "move", u, ne),
                                  onMouseMove: (ue) => {
                                    if (He !== "blade" || u.locked) return;
                                    const Le = qn(ue, ne);
                                    ln({
                                      trackId: u.id,
                                      clipId: ne.id,
                                      frame: Le
                                    });
                                  },
                                  onClick: (ue) => jn(ue, u, ne),
                                  onKeyDown: (ue) => {
                                    (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), L(ne.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${ne.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (ue) => Ye(ue, "trim-in", u, ne)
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
                                      ut && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${ne.id}`,
                                          style: { background: ut.colorHex },
                                          children: ut.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && Gn(ne),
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
                                    me && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Rl(Ke.deltaFrames, ve)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${ne.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (ue) => Ye(ue, "trim-out", u, ne)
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
}), Ol = [0.5, 1, 1.5];
function Bl({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(s) && s > 0 ? s : r, [o, p] = d.useState(() => c.toFixed(2)), [g, f] = d.useState(!1);
  return d.useEffect(() => {
    g || p(c.toFixed(2));
  }, [c, g]), /* @__PURE__ */ t.jsxs(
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
                value: o,
                onFocus: () => f(!0),
                onChange: (m) => {
                  const v = m.target.value;
                  p(v);
                  const b = Number.parseFloat(v);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  f(!1);
                  const m = Number.parseFloat(o);
                  if (Number.isFinite(m) && m > 0) {
                    const v = Math.min(1e3, Math.max(0.01, m));
                    a(v), p(v.toFixed(2));
                  } else
                    p(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Ol.map((m) => {
            const v = Math.abs(c - m) < 1e-3, b = Math.abs(m - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${v ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${m.toFixed(2)}`,
                onClick: () => {
                  f(!1), p(m.toFixed(2)), a(m);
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
const Pl = {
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
function zl(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Ll({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: o,
  errorMessage: p,
  actionPending: g = !1,
  onSelectOption: f,
  onFreeformReply: m,
  onToggleSplitComparePatch: v,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: N
}) {
  const [I, C] = d.useState(""), [S, F] = d.useState({}), [O, Z] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), V = d.useRef(!0), k = d.useRef(!1), [P, L] = d.useState(!1);
  d.useEffect(() => (V.current = !0, () => {
    V.current = !1;
  }), []);
  const z = Pl[n.triggerKind], J = i ?? zo, w = [...n.options].sort((T, K) => T.recommended && !K.recommended ? -1 : !T.recommended && K.recommended ? 1 : 0), y = s ? Math.round(
    s.steps.reduce((T, K) => {
      const le = S[K.stepId], ce = le?.enabledByUser ?? K.enabledByUser, se = !!le?.downgradeToLocal;
      return !ce || se || K.routeTier !== "external_paid_hero" ? T : T + K.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (T) => {
    T.preventDefault();
    const K = I.trim();
    K && (m(n, K), C(""));
  }, M = a?.candidates[0] ?? null, G = Ns(n.pausedNodeId), E = new Set(c), H = (r ?? []).filter(
    (T) => !E.has(T.auditId)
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
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${G}` : `Paused: ${G}` })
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
                const K = S[T.stepId], le = K?.enabledByUser ?? T.enabledByUser, ce = !!K?.downgradeToLocal, se = zl(T, ce);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${le ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${T.stepId}`,
                    "data-route-tier": ce ? "local_zero_cost" : T.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: le,
                            onChange: (re) => F((pe) => ({
                              ...pe,
                              [T.stepId]: {
                                ...pe[T.stepId],
                                enabledByUser: re.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: T.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${se.cls}`, children: se.label }),
                        T.routeTier === "external_paid_hero" && !ce && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${T.stepId}`,
                            onClick: () => F((re) => ({
                              ...re,
                              [T.stepId]: {
                                ...re[T.stepId],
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
          Bl,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: O,
            onChangeCeilingUsd: Z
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
                      className: `btn btn-secondary btn-compact ${o === M.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => v(
                        M.candidateId,
                        M.patchPayload
                      ),
                      children: o === M.candidateId ? "退出分屏对比" : "分屏对比"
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
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((T, K) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${T.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      K + 1,
                      " ",
                      T.origin === "hybrid_merged" ? "融合最优" : T.authorBotIds.map((le) => Ns(le)).join(" + "),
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
              H.length > 0 && N && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: H.slice(-2).map((T, K) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  K + 1,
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
        p && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: p
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: w.map((T) => {
          const K = n.providerBudgetRequest, ce = !!K && T.actionType === "approve_plan" ? K?.pricingUnknown ? `允许并预留 $${O.toFixed(2)} 上限${T.recommended ? "（推荐）" : ""}` : Math.abs(O - (K?.recommendedCeilingUsd ?? 0)) < 1e-3 ? T.labelZh : `确认生成（上限 $${O.toFixed(2)}）${T.recommended ? "（推荐）" : ""}` : T.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${T.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${T.optionId}`,
              "data-action-type": T.actionType,
              disabled: !!(g || P),
              "aria-busy": !!(g || P),
              onClick: () => {
                if (g || k.current) return;
                const se = n.providerBudgetRequest && T.actionType === "approve_plan" ? {
                  ...T,
                  payload: {
                    ...T.payload,
                    maxBudgetCeilingUsd: O
                  }
                } : T;
                k.current = !0;
                const re = f(
                  n,
                  se,
                  S
                );
                re && typeof re.then == "function" ? (L(!0), re.finally(() => {
                  k.current = !1, V.current && L(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: ce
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
function Hl(e) {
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
const Ys = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Mr({
  locale: e,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, c] = d.useState([]), [o, p] = d.useState(""), [g, f] = d.useState(!1), m = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", v = s || g;
  if (n.status === "resolved") {
    const I = Hl(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${m}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: Ys[n.source] }),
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
              "data-testid": `native-needs-me-lock-${m}`,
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
      f(!0);
      try {
        await i(n, S, C);
      } finally {
        f(!1);
      }
    }
  }, N = [...n.options ?? []].sort((I, C) => I.recommended && !C.recommended ? -1 : !I.recommended && C.recommended ? 1 : 0);
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${m}`,
      "data-needme-source": n.source,
      "aria-label": Ys[n.source],
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: Ys[n.source] }),
          (n.botName || n.botId || n.itemId) && /* @__PURE__ */ t.jsxs("span", { className: "needs-me-paused-pill", children: [
            [n.botName ?? n.botId, n.itemId ? `#${n.itemId}` : ""].filter(Boolean).join(" · "),
            n.version !== void 0 ? ` v${n.version}` : ""
          ] })
        ] }),
        n.title && /* @__PURE__ */ t.jsx("div", { className: "needs-me-native-title", children: n.title }),
        n.context && /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${m}`, children: n.context }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${m}`, children: n.question }),
        a && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${m}`,
            children: a
          }
        ),
        N.length > 0 && n.multiSelect ? /* @__PURE__ */ t.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${m}`, children: [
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
                    const F = S.target.checked;
                    c(
                      (O) => F ? [...O, I.optionId] : O.filter((Z) => Z !== I.optionId)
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
              "data-testid": `native-needs-me-multi-submit-${m}`,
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
              const C = o.trim();
              C && (p(""), b(C));
            },
            children: [
              /* @__PURE__ */ t.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${m}`,
                  placeholder: e === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: o,
                  disabled: v,
                  onChange: (I) => p(I.target.value)
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "submit",
                  className: "btn btn-secondary btn-compact",
                  disabled: v || !o.trim(),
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
function Ul(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Si(e) {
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
function Fa(e, n = 0, s) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? r.push(m) : e[m] === ")" && r.length && (i[r.pop()] = m);
  const c = new Int32Array(e.length + 1), o = new Int32Array(e.length + 1), p = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    c[m] = e[m] === "`" ? m : c[m + 1], o[m] = !a[m] && e[m] === "*" ? m : o[m + 1], p[m] = !a[m] && e[m] === "]" ? m : p[m + 1];
  const g = [];
  let f = 0;
  for (let m = 0; m < e.length; m++) {
    let v, b;
    if (a[m + 1])
      b = m + 1, v = e[b];
    else if (e[m] === "`" && c[m + 1] > m + 1)
      b = c[m + 1], v = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, b) }, m);
    else if (e[m] === "!" && e[m + 1] === "[") {
      const N = p[m + 2];
      if (N <= m + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const I = e.slice(m + 2, N).trim();
      let C = e.slice(N + 2, b).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const F = /\s+["']/.exec(C);
        F && (C = C.slice(0, F.index).trim());
      }
      const S = Si(C);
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
          m
        );
      else {
        const F = s?.resolveLocalImage?.(C, I);
        v = F !== void 0 ? /* @__PURE__ */ t.jsx(d.Fragment, { children: F }, m) : /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-md-blocked-img", children: I || "未授权媒体" }, m);
      }
    } else if (e[m] === "[") {
      const N = p[m + 1];
      if (N <= m + 1 || e[N + 1] !== "(" || (b = i[N + 1], b <= N + 2)) continue;
      const I = Ul(e.slice(N + 2, b)), C = Fa(e.slice(m + 1, N), n + 1, s);
      v = I ? /* @__PURE__ */ t.jsx("a", { href: I, target: "_blank", rel: "noopener noreferrer", children: C }, m) : /* @__PURE__ */ t.jsx(d.Fragment, { children: C }, m);
    } else if (e[m] === "*") {
      const N = e[m + 1] === "*", I = m + (N ? 2 : 1), C = o[I] ?? 0;
      if (C <= I || N && e[C + 1] !== "*") continue;
      const S = Fa(e.slice(I, C), n + 1, s);
      b = C + (N ? 1 : 0), v = N ? /* @__PURE__ */ t.jsx("strong", { children: S }, m) : /* @__PURE__ */ t.jsx("em", { children: S }, m);
    } else continue;
    g.push(e.slice(f, m), v), f = b + 1, m = b;
  }
  return g.push(e.slice(f)), g;
}
const ho = /^\s*```/, po = /^\s*(#{1,6})\s+(.+)$/, pi = /^\s*([-*]|(\d+)\.)\s+(.+)$/, es = /^\s*>\s?/, jr = (e) => ho.test(e) || po.test(e) || pi.test(e) || es.test(e);
function fi(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Wl(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = fi(e), a = fi(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Tr = (e, n) => Fa(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function _r(e, n) {
  return e.map((s, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Fa(s, 0, n)
  ] }, a));
}
function bi({
  text: e,
  onImageClick: n,
  resolveLocalImage: s,
  className: a
}) {
  const i = n || s ? { onImageClick: n, resolveLocalImage: s } : void 0, r = e.split(/\r\n?|\n/), c = [];
  let o = 0;
  for (; o < r.length; ) {
    const p = o, g = r[o++];
    if (!g.trim()) continue;
    const f = g.match(po), m = g.match(pi), v = Wl(g, r[o]);
    if (ho.test(g)) {
      const b = [];
      for (; o < r.length && !/^\s*```\s*$/.test(r[o]); ) b.push(r[o++]);
      o < r.length && o++, c.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, p));
    } else if (f) {
      const b = f[1].length === 1 ? "h1" : f[1].length === 2 ? "h2" : "h3";
      c.push(/* @__PURE__ */ t.jsx(b, { children: Fa(f[2], 0, i) }, p));
    } else if (m) {
      const b = m[2] !== void 0, N = [m[3]];
      for (; ; ) {
        const C = r[o]?.match(pi);
        if (!C || b !== (C[2] !== void 0)) break;
        N.push(C[3]), o++;
      }
      const I = b ? "ol" : "ul";
      c.push(/* @__PURE__ */ t.jsx(I, { start: b ? Number(m[2]) : void 0, children: N.map((C, S) => /* @__PURE__ */ t.jsx("li", { children: Fa(C, 0, i) }, S)) }, p));
    } else if (es.test(g)) {
      const b = [g.replace(es, "")];
      for (; o < r.length && es.test(r[o]); ) b.push(r[o++].replace(es, ""));
      c.push(/* @__PURE__ */ t.jsx("blockquote", { children: _r(b, i) }, p));
    } else if (v) {
      o++;
      const b = [];
      for (; o < r.length && r[o].trim() && !jr(r[o]); )
        b.push(fi(r[o++]));
      c.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((N, I) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[I] }, children: Tr(N, i) }, I)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((N, I) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((C, S) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[S] }, children: Tr(N[S] ?? "", i) }, S)) }, I)) })
      ] }) }, p));
    } else {
      const b = [g];
      for (; o < r.length && r[o].trim() && !jr(r[o]); ) b.push(r[o++]);
      c.push(/* @__PURE__ */ t.jsx("p", { children: _r(b, i) }, p));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${a ? ` ${a}` : ""}`, children: c });
}
function Zl({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i,
  onLocalizedClipRedo: r
}) {
  const { report: c } = e, [o, p] = d.useState(!1), [g, f] = d.useState(!1), [m, v] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [b, N] = d.useState(!1), [I, C] = d.useState(null), S = m ?? e.contactSheetPreviewDataUrl, F = async () => {
    const k = !o;
    if (p(k), C(null), k && !S && s && (e.videoPath || e.contactSheetPngPath)) {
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
  }, O = c.gradeTier === "S" ? "ovs-tier-s" : c.gradeTier === "A" ? "ovs-tier-a" : c.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", Z = c.purityHardGatePassed ? c.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${c.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", V = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${c.totalScore} 分 ${c.gradeTier} 级`,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${O}`,
                "data-testid": "aesthetic-grade-tier",
                children: c.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              c.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: Z })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            c.round
          ] })
        ] }),
        c.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: c.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Lo.map((k) => {
          const P = Ho[k], L = c.dimensions[k];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${L.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: P.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  L.earnedPoints,
                  "/",
                  L.maxPoints
                ] })
              ]
            },
            k
          );
        }) }),
        c.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: c.purityViolationReasonsZh.map((k, P) => /* @__PURE__ */ t.jsx("li", { children: k }, P)) }),
        (c.telemetry.plasticAiLookDetected || c.telemetry.collageStyleMismatchDetected || c.continuityWarningsZh && c.continuityWarningsZh.length > 0) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          c.telemetry.plasticAiLookDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          c.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          c.continuityWarningsZh?.map((k, P) => /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: k }, P))
        ] }),
        c.surgicalCritiques.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-critique-list", children: c.surgicalCritiques.map((k, P) => /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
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
              "aria-expanded": o,
              onClick: () => void F(),
              children: o ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": g,
              onClick: () => f((k) => !k),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "aesthetic-direct-export-btn",
              onClick: () => i?.(c),
              children: "直接导出成片"
            }
          )
        ] }),
        o && /* @__PURE__ */ t.jsxs(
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
              ) : !b && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: V ? `已生成本地 1920x1080 接触表（${V}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          ac,
          {
            open: g,
            report: c,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => f(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Vl({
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
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((r, c) => {
            const o = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
            return /* @__PURE__ */ t.jsx("li", { children: o }, c);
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
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((r, c) => /* @__PURE__ */ t.jsx("li", { children: r }, c)) })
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
function Kl({
  visibleMembers: e,
  totalMessageCount: n,
  botMessageCountById: s,
  liveByBot: a,
  selectedBotId: i,
  sessionsForSelectedBot: r,
  loadingSessions: c = !1,
  activeInspectSessionId: o,
  activeInspectSessionTitle: p,
  onSelectAll: g,
  onSelectBot: f,
  onOpenBotSessions: m,
  onSelectInspectSession: v,
  onQuickMentionBot: b
}) {
  const [N, I] = d.useState(!1), C = i ? e.find((O) => O.botId === i) ?? null : null, S = o ? r.find((O) => O.sessionId === o) ?? null : null, F = o ? S?.title || p || o : "当前项目合并流";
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
          e.map((O) => {
            const Z = i === O.botId, V = a.get(O.botId), k = s.get(O.botId) ?? 0, P = V?.state === "working" ? "dot-working" : V?.state === "waiting" ? "dot-warn" : V?.state === "offline" || O.paused ? "dot-muted" : "dot-ok";
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": Z,
                className: `ovs-filter-pill ${Z ? "ovs-filter-pill-active" : ""}`,
                "data-testid": `bots-filter-member-${O.botId}`,
                title: `${O.displayName} (${k})`,
                onClick: () => {
                  I(!1), Z ? g() : f(O.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${P}`, "aria-hidden": "true" }),
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-filter-name", children: O.displayName }),
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-filter-count", children: [
                    "(",
                    k,
                    ")"
                  ] })
                ]
              },
              O.botId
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
                  const O = !N;
                  I(O), O && m?.(C.botId);
                },
                children: [
                  /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-label", children: [
                    "当前会话: ",
                    F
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
                      "aria-selected": o === null,
                      className: `ovs-inline-session-option ${o === null ? "ovs-inline-session-option-active" : ""}`,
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
                  c && r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "正在读取会话列表…" }) : r.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "ovs-inline-session-empty", children: "暂无其他会话" }) : r.map((O) => {
                    const Z = o === O.sessionId;
                    return /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        "aria-selected": Z,
                        className: `ovs-inline-session-option ${Z ? "ovs-inline-session-option-active" : ""}`,
                        "data-testid": `inline-session-option-${O.sessionId}`,
                        onClick: () => {
                          I(!1), v(C.botId, O.sessionId);
                        },
                        children: [
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-inline-session-opt-title", children: O.title }),
                          /* @__PURE__ */ t.jsxs("span", { className: "ovs-inline-session-opt-badges", children: [
                            O.isHome && /* @__PURE__ */ t.jsx("small", { children: "Home" }),
                            !O.isHome && !O.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "协作" }),
                            O.isGroupReadonlyProxy && /* @__PURE__ */ t.jsx("small", { children: "群只读" }),
                            O.state === "closed" && /* @__PURE__ */ t.jsx("small", { children: "历史" }),
                            O.modelId && /* @__PURE__ */ t.jsx("small", { children: O.modelId })
                          ] })
                        ]
                      },
                      O.sessionId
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
const ql = /(https?:\/\/)[^/@\s]+@/gi, Gl = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Qs = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, Xl = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Da(e) {
  if (!e) return;
  let n = e.replace(ql, "$1[redacted]@").replace(Gl, "[redacted]");
  Qs.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = Qs.exec(n)) !== null; ) {
    const r = s.index;
    let c = r + s[0].length;
    if (c < n.length) {
      const o = n[c];
      if (o === '"' || o === "'")
        for (c += 1; c < n.length; ) {
          const p = n[c];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            c += c + 1 < n.length && n[c + 1] !== "\r" && n[c + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (c += 1, p === o) break;
        }
      else
        for (; c < n.length && !/[\s,;}\]"']/.test(n[c]); ) c += 1;
    }
    a.push({ start: r, end: c }), Qs.lastIndex = c;
  }
  if (a.length > 0) {
    const r = [];
    let c = 0;
    for (const o of a)
      o.start > c && r.push(n.slice(c, o.start)), r.push("[redacted]"), c = o.end;
    c < n.length && r.push(n.slice(c)), n = r.join("");
  }
  return n.replace(Xl, "[path]").replace(/\0/g, "").trim() || void 0;
}
function _a(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function $r(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function fo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const Jl = d.memo(function({
  startedAtMs: n
}) {
  const [s, a] = d.useState(Date.now);
  d.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = fo(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${i}s` }) : null;
});
function Yl(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function Ql({ messageId: e, steps: n, live: s }) {
  const a = d.useRef(null);
  return d.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => {
    const r = Yl(i.durationMs), c = Da(i.argsPreview), o = Da(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), p = (c && c !== "[path]" ? c : o) || c, g = Da(i.outputPreview);
    return /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ t.jsx(bi, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ t.jsxs("span", { children: [
          Da(i.label) ?? i.label,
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
function Ea(e) {
  const n = e.trim().replace(/\/+/g, "/");
  return n.startsWith("/private/tmp/") || n.startsWith("/private/var/") ? n.slice(8) : n;
}
function ei(e) {
  return e.trim().replace(/^(?:\.\/)+/, "").replace(/\/+/g, "/");
}
function ed(e) {
  if (!e) return null;
  const n = Ea(e), s = n.lastIndexOf("/");
  return s > 0 ? n.slice(0, s) : null;
}
function td(e, n, s) {
  const a = e.trim();
  if (!a || /^(?:file|javascript|vbscript|data):/i.test(a) || a.includes("\\"))
    return;
  const i = n.find(
    (o) => o.sourceUriOrPath === a || o.playbackUrl === a
  );
  if (i) return i;
  const r = Ea(a), c = n.find(
    (o) => Ea(o.sourceUriOrPath) === r
  );
  if (c) return c;
  if (!a.startsWith("/") && !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(a)) {
    const o = ei(a);
    if (!o || o.split("/").includes("..")) return;
    if (s) {
      const p = Ea(`${s}/${o}`);
      return n.find(
        (g) => Ea(g.sourceUriOrPath) === p || ei(g.sourceUriOrPath) === o
      );
    }
    return n.find(
      (p) => ei(p.sourceUriOrPath) === o || p.sourceUriOrPath.startsWith("/") && Ea(p.sourceUriOrPath).endsWith(`/${o}`)
    );
  }
}
function Rr(e, n) {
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
      const { playbackUrl: r, ...c } = a;
      return { ...c, authorized: !1 };
    }
    return a;
  };
  return e.map((a) => {
    const i = a.turnTrace;
    if (!i) return a;
    const r = !!i.intermediateMedia?.length, c = !!i.activitySteps?.some((o) => o.mediaItems?.length);
    return !r && !c ? a : {
      ...a,
      turnTrace: {
        ...i,
        ...r ? { intermediateMedia: i.intermediateMedia.map(s) } : {},
        ...c ? {
          activitySteps: i.activitySteps.map(
            (o) => o.mediaItems?.length ? { ...o, mediaItems: o.mediaItems.map(s) } : o
          )
        } : {}
      }
    };
  });
}
function nd(e) {
  return e === "video" ? "🎞️" : e === "audio" ? "🎵" : e === "image" ? "🖼️" : "📄";
}
function ad(e, n) {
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
function sd({
  messageId: e,
  items: n,
  isUnavailable: s,
  onOpenLightbox: a,
  onAuthorizeMedia: i,
  onAddToTimeline: r,
  onMediaError: c
}) {
  return n.length === 0 ? null : /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "ovs-intermediate-media-gallery",
      "data-testid": `intermediate-media-gallery-${e}`,
      children: n.map((o) => {
        if (!!s?.(e, o))
          return /* @__PURE__ */ t.jsx(
            "div",
            {
              className: "ovs-intermediate-media-card ovs-intermediate-media-unavailable",
              "data-testid": `intermediate-media-card-${o.mediaId}`,
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-intermediate-media-unavailable-body",
                  "data-testid": `intermediate-media-unavailable-${o.mediaId}`,
                  children: [
                    /* @__PURE__ */ t.jsx("span", { className: "ovs-intermediate-media-unavailable-icon", "aria-hidden": "true", children: "🗂️" }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: o.displayName }),
                      o.caption && /* @__PURE__ */ t.jsx("small", { children: o.caption }),
                      /* @__PURE__ */ t.jsx("small", { children: "预览资源已移动或清理" })
                    ] })
                  ]
                }
              )
            },
            o.mediaId
          );
        const g = o.authorized && o.playbackUrl ? Si(o.playbackUrl) : void 0;
        return !o.authorized || !g ? /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${o.mediaId}`,
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ t.jsx("strong", { children: o.displayName }),
                o.caption && /* @__PURE__ */ t.jsx("small", { children: o.caption }),
                /* @__PURE__ */ t.jsxs("small", { title: o.sourceUriOrPath, children: [
                  "待用户确认访问本机素材：",
                  o.sourceUriOrPath
                ] })
              ] }),
              i && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": `authorize-intermediate-media-${o.mediaId}`,
                  onClick: () => void i(e, o),
                  children: "授权并预览"
                }
              )
            ]
          },
          o.mediaId
        ) : /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-card",
            "data-testid": `intermediate-media-card-${o.mediaId}`,
            children: [
              o.kind === "image" ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  src: g,
                  alt: o.caption || o.displayName,
                  className: "ovs-intermediate-media-thumb",
                  loading: "lazy",
                  onClick: () => a(g, o.caption || o.displayName, o),
                  onError: () => c?.(e, o, g)
                }
              ) : o.kind === "video" ? /* @__PURE__ */ t.jsx(
                "video",
                {
                  src: g,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-video",
                  onError: () => c?.(e, o, g)
                }
              ) : o.kind === "audio" ? /* @__PURE__ */ t.jsx(
                "audio",
                {
                  src: g,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-audio",
                  onError: () => c?.(e, o, g)
                }
              ) : /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-file", children: [
                "📄 ",
                o.displayName
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-footer", children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-intermediate-media-name", title: o.caption || o.displayName, children: o.caption || o.displayName }),
                /* @__PURE__ */ t.jsxs("div", { className: "ovs-intermediate-media-actions", children: [
                  (o.kind === "image" || o.kind === "video") && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `preview-intermediate-media-${o.mediaId}`,
                      onClick: () => a(g, o.caption || o.displayName, o),
                      children: "放大预览"
                    }
                  ),
                  r && (o.kind === "image" || o.kind === "video" || o.kind === "audio") && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `add-intermediate-media-timeline-${o.mediaId}`,
                      onClick: () => void r(o),
                      children: "添加到时间轴"
                    }
                  )
                ] })
              ] })
            ]
          },
          o.mediaId
        );
      })
    }
  );
}
function id(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, c]) => c > 1 ? `${r} ×${c}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const rd = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ti = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, od = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function cd(e) {
  return va[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function ld(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Ld = d.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: c,
  activeCompareCandidateId: o = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = Ko,
  costLedger: m = [],
  vaultRecords: v = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: N = null,
  pendingNeedsMeCards: I = [],
  conflictSessions: C = [],
  autoApprovePolicy: S,
  conflictAuditLog: F = [],
  rolledBackAuditIds: O = [],
  initialCostLedgerOpen: Z = !1,
  roomTitle: V = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: P,
  orcaConnected: L = !1,
  discoveredBots: z,
  defaultResponderBotId: J = "director-bot",
  roomMessages: w = [],
  harnessManifest: y,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: M,
  projectName: G = "未命名工程",
  environments: E = [],
  activeEnvironmentId: H = "local",
  onSelectEnvironment: T,
  installedEngines: K = [],
  loadingEngines: le = !1,
  engineModels: ce = [],
  loadingModels: se = !1,
  selectedAgentId: re = null,
  selectedModelId: pe = null,
  selectedEffort: q = null,
  onSelectEngine: be,
  onSelectModel: $e,
  onSelectEffort: Ne,
  memberSessions: xe = [],
  memberSessionsByBot: Ae,
  inspectedSessionBotId: Zt = null,
  activeSessionId: yn = null,
  loadingSessions: En = !1,
  onOpenSessionsPopover: xa,
  onSelectSessionMember: Un,
  onLoadMemberSessions: st,
  onReadMemberSessionHistory: Wn,
  onSelectSession: sa,
  onCreateNewSession: ia,
  onRenameSession: An,
  mentionOnlyMode: kn = !1,
  onToggleMentionOnlyMode: Zn,
  onSteerNowMessage: Nn,
  onResolveRuntimeApproval: Cn,
  onRecoverFailedMessage: He,
  onOpenRoleSoulEditor: Ct,
  queuedFollowUps: pt = [],
  nativeFollowUp: rn = !1,
  canRetryOrcaReply: nt,
  onRetryOrcaReply: Dn,
  canUndoChatActions: At,
  onUndoChatActions: Oa,
  onAdoptChatActions: on,
  onConfirmChatMedia: ya,
  onConfirmAllChatMedia: cn,
  teamLiveStatus: In = [],
  initialTeamMenuOpen: Ba = !1,
  initialMoreMenuOpen: Vt = !1,
  initialMembersPopoverOpen: ln = !1,
  onSetDefaultResponderBotId: It,
  onOpenManageBotsDrawer: Kt,
  onOpenImportOrcaGroupWizard: Ke,
  onOpenCreateTeamTemplateWizard: Xe,
  onRetryOrcaDispatch: qt,
  onPickAttachments: Je,
  onDropAttachments: Dt,
  onSendRoomMessage: ze,
  onInterruptTurn: St,
  onQueueFollowUp: ra,
  onRunFourBotDemo: vt,
  onSendInstruction: Te,
  onAcceptPatch: Fn,
  onRetryPatch: wt,
  onRejectPatch: oa,
  onToggleComparePatch: Sn,
  onPromoteTakeProposal: Ft,
  onChangePermissionMode: qe,
  onUpdateBudgetCap: at,
  onSelectNeedsMeOption: it,
  onFreeformNeedsMeReply: dt,
  onToggleSplitCompareCandidate: Ot,
  onToggleAutoApprovePolicy: ka,
  onRollbackConflictAudit: rt,
  shotRoutingPreview: ve = null,
  onOpenModelSettings: Mt,
  virtualGroupRelayStatus: ke = null,
  onStopTeamCollaboration: Na,
  defaultAestheticScopeTag: dn,
  onLoadContactSheetPreview: On,
  onSubmitTasteCorrection: ot,
  onDirectExportFromAesthetic: un,
  onLocalizedClipRedo: Vn,
  hostAdapter: Gt,
  onProviderNeedsMeCard: Bt,
  onApproveUniversalProviderBudget: Kn,
  onRejectUniversalProviderBudget: jt,
  onUpsertNeedsMeCard: Bn,
  onDismissNeedsMeCard: Pn,
  disableProviderNeedsMeSubscription: Tt = !1,
  pendingNeedsMeDecisionIds: Xt,
  onResumeApprovedProviderTurn: Pe,
  nativeNeedMeSnapshots: wn = [],
  nativeNeedMeErrors: Mn,
  onResolveNativeNeedMe: Ca,
  onAuthorizeIntermediateMedia: mn,
  onAddIntermediateMediaToTimeline: ca,
  projectFilePath: Ye = null,
  unavailableIntermediateMediaKeys: qn,
  onResolveIntermediateMedia: jn,
  onRefreshBrokenMedia: hn
}) {
  const W = d.useRef(0);
  d.useEffect(() => {
    W.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = W.current);
  });
  const [Ue, ft] = d.useState(""), [zn, Pt] = d.useState(Ba), [pn, De] = d.useState(Vt), [Jt, Yt] = d.useState(
    ln
  ), [Qe, ct] = d.useState(Z), [xt, Gn] = d.useState(!1), [Ce, u] = d.useState(!1), [$, R] = d.useState(!1), [B, ee] = d.useState(!1), [ae, te] = d.useState(null), [he, ne] = d.useState({}), [me, Se] = d.useState(null), et = d.useRef(0), [Qt, yt] = d.useState(() => /* @__PURE__ */ new Set()), zt = d.useRef(/* @__PURE__ */ new Set()), _t = d.useRef(/* @__PURE__ */ new Map()), ut = d.useMemo(() => ed(Ye), [Ye]), [fe, de] = d.useState({}), [ue, Le] = d.useState([]), [We, Ze] = d.useState(null), [bt, gt] = d.useState(!1), [Tn, _n] = d.useState(!1), [Ln, mt] = d.useState(!1), [en, tn] = d.useState(null), [$t, nn] = d.useState(), [fn, Lt] = d.useState(-1), [bn, Ht] = d.useState([]), kt = d.useRef(), [la, Xn] = d.useState({}), [da, Pa] = d.useState({}), [lt, $n] = d.useState(null);
  d.useEffect(() => {
    if (!lt) return;
    const l = (x) => {
      x.key === "Escape" && $n(null);
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [lt]);
  const [ss, Ia] = d.useState([]), [ws, an] = d.useState(null), [za, Ms] = d.useState({}), Nt = d.useRef(/* @__PURE__ */ new Set()), [Sa, Jn] = d.useState(() => /* @__PURE__ */ new Set()), La = d.useRef(Bn);
  La.current = Bn;
  const Ha = Tt ? void 0 : Gt?.onProviderNeedsMeCard ?? Bt;
  d.useEffect(() => {
    if (!Ha) return;
    const l = Ha((x) => {
      if (La.current) {
        La.current(x);
        return;
      }
      Ia((D) => {
        const Q = D.findIndex((j) => j.decisionId === x.decisionId);
        return Q >= 0 ? D.map((j, X) => X === Q ? x : j) : [...D, x];
      });
    });
    return () => {
      l?.();
    };
  }, [Ha]);
  const gn = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of I)
      l.set(x.decisionId, x);
    for (const x of ss)
      l.has(x.decisionId) || l.set(x.decisionId, x);
    return Array.from(l.values());
  }, [I, ss]), js = async (l, x, D) => {
    if (Nt.current.has(l.decisionId))
      return;
    if (an(null), it) {
      Nt.current.add(l.decisionId), Jn(new Set(Nt.current));
      try {
        await it(l, x, D);
      } finally {
        Nt.current.delete(l.decisionId), Jn(new Set(Nt.current));
      }
      return;
    }
    if (!l.providerBudgetRequest) return;
    const Q = l.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const j = Gt?.rejectUniversalProviderBudget ?? jt;
      Nt.current.add(l.decisionId), Jn(new Set(Nt.current));
      try {
        j && await Promise.resolve(j({ decisionId: l.decisionId })).catch(
          () => {
          }
        );
      } finally {
        Nt.current.delete(l.decisionId), Jn(new Set(Nt.current)), Ia(
          (X) => X.filter((Oe) => Oe.decisionId !== l.decisionId)
        ), Pn?.(l.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const j = Gt?.approveUniversalProviderBudget ?? Kn;
      if (!j) {
        an(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const X = x.payload?.maxBudgetCeilingUsd, Oe = typeof X == "number" && Number.isFinite(X) && X > 0 ? X : Q.recommendedCeilingUsd;
      Nt.current.add(l.decisionId), Jn(new Set(Nt.current));
      try {
        const ge = await j({
          projectId: Q.projectId,
          providerId: Q.providerId,
          modelId: Q.modelId,
          inputSha256: Q.inputSha256,
          maxBudgetCeilingUsd: Oe,
          decisionId: l.decisionId
        });
        if (!ge.ok) {
          an(ge.messageZh);
          return;
        }
        Ia((Ee) => Ee.filter((tt) => tt.decisionId !== l.decisionId)), Pn?.(l.decisionId), Pe?.({
          card: l,
          approvalToken: ge.approvalToken,
          maxBudgetCeilingUsd: ge.maxBudgetCeilingUsd
        }), ze?.({
          content: `已批准 ${Q.modelId} 单次预算上限 $${ge.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${ge.approvalToken} 继续执行。`
        });
      } catch (ge) {
        an(
          ge instanceof Error ? ge.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        Nt.current.delete(l.decisionId), Jn(new Set(Nt.current));
      }
    }
  }, is = d.useRef(null), rs = d.useRef(null), h = d.useRef(null), _ = d.useRef(null), U = d.useRef(!0), ie = d.useRef(0), Y = d.useRef(null), Fe = d.useRef(null), Ie = Uo(m);
  d.useEffect(() => {
    const l = _.current;
    l && U.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [w]), d.useEffect(() => {
    const l = _.current;
    if (!l || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      U.current && (l.scrollTop = l.scrollHeight);
    });
    return x.observe(l), () => x.disconnect();
  }, []);
  const _e = z?.filter((l) => l.origin === "orca_real_bot") ?? [], Re = k === "orca_linked_group" ? _e.filter(Yi) : [], Ge = Re.length > 0 ? Re : Wo(J), vn = $t?.query ?? "", Hn = Re.filter(({ displayName: l }) => l.toLowerCase().includes(vn)), os = /* @__PURE__ */ new Set([...bn, ...[...w].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), Ti = [
    ...Zo.some((l) => l.includes(vn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(os).flatMap((l) => Hn.filter(({ botId: x }) => x === l))
  ], _i = Hn.filter(({ botId: l }) => !os.has(l)), wa = [...Ti, ..._i], Ua = !!($t && wa.length);
  d.useEffect(() => {
    if (kt.current === void 0 || !Y.current) return;
    const l = kt.current;
    kt.current = void 0, Y.current.focus(), Y.current.setSelectionRange(l, l);
  }, [Ue]);
  const Wa = Re.filter((l) => !l.paused).length, ua = Re.length > 0 ? "orca_linked_group" : "local_builtin_studio", $i = ua === "local_builtin_studio" && _e.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    _e.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Ke, children: "导入已有团队" })
  ] }), Yn = Ge.find((l) => l.botId === J) ?? Ge[0] ?? null, Za = y ?? Vo({
    roomMode: ua,
    orcaConnected: L,
    linkedBotCount: Wa
  }), Ma = [...w].reverse().find(
    (l) => !l.readOnlySideChat && l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), ma = () => {
    Pt(!1), De(!1), Yt(!1);
  }, ht = () => {
    nn(void 0), _n(!1), mt(!1), ct(!1), Gn(!1), u(!1), R(!1), ee(!1);
  }, Ri = zn || pn || Jt || Ua || Tn || Ln || Qe || xt || Ce || $ || B;
  d.useEffect(() => {
    if (!Ri) return;
    const l = (D) => {
      D.key === "Escape" && (ma(), ht());
    }, x = (D) => {
      const Q = D.target;
      if (Q instanceof Node) {
        if (!is.current?.contains(Q)) {
          ma(), ht();
          return;
        }
        rs.current?.contains(Q) || ma(), h.current?.contains(Q) || ht();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", x);
    };
  }, [Ri]);
  const ko = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, Ts = (l, x) => {
    const D = l.slice(0, x), Q = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(D), j = Q?.[1]?.toLowerCase();
    if (j === void 0 || j.includes(" ") && !Re.some(({ displayName: ge }) => ge.toLowerCase().startsWith(j))) {
      nn(void 0);
      return;
    }
    const X = x - (Q?.[1]?.length ?? 0) - 1, Oe = l[X - 1];
    if (Oe && /[._%+@-]/.test(Oe)) {
      nn(void 0);
      return;
    }
    $t?.start === X && $t.end === x && $t.query === j || (nn({ start: X, end: x, query: j }), Lt(-1), mt(!1), ct(!1));
  }, No = (l, x) => {
    ft(l), l.startsWith("/") ? (_n(!0), nn(void 0), mt(!1), ct(!1)) : (_n(!1), Ts(l, x));
  }, _s = async (l) => {
    Ze(null);
    try {
      const x = await l();
      Le((D) => [...new Map(
        [...D, ...x].map((Q) => [Q.filePath, Q])
      ).values()].slice(0, 16));
    } catch (x) {
      Ze(x instanceof Error ? x.message : String(x));
    }
  }, Ei = (l) => _s(
    async () => l.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Go(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Co = (l) => {
    l.preventDefault(), gt(!1);
    const x = Array.from(l.dataTransfer.files);
    x.length && (Dt ? _s(() => Dt(x)) : Ei(x));
  }, cs = (l = "idle") => {
    const x = Ue.trim();
    if (!(!x && ue.length === 0)) {
      if (l === "steer_now" && Nn) {
        Nn({
          content: x,
          ...ue.length > 0 ? { attachments: ue } : {},
          ...en ? { selectedSkillId: en } : {}
        }), ft(""), Le([]), tn(null), ht(), Y.current && (Y.current.style.height = "auto");
        return;
      }
      if (l === "queue" && !rn && ra) {
        ra(x), ft(""), tn(null), Y.current && (Y.current.style.height = "auto");
        return;
      }
      ze ? ze({
        content: x,
        ...ue.length > 0 ? { attachments: ue } : {},
        ...en ? { selectedSkillId: en } : {}
      }) : Te(x), ft(""), Le([]), tn(null), ht(), Y.current && (Y.current.style.height = "auto");
    }
  }, Io = (l) => {
    l.preventDefault(), cs(Ma ? "queue" : "idle");
  }, So = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (Ua) {
        if (l.key === "Escape") {
          l.preventDefault(), nn(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const x = wa.length, D = fn < 0 ? l.key === "ArrowDown" ? 0 : x - 1 : (fn + (l.key === "ArrowDown" ? 1 : -1) + x) % x;
          Lt(D), document.getElementById(`mention-option-${wa[D]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const x = wa[Math.max(fn, 0)];
          x && Ai(x);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), cs(Ma ? "queue" : "idle"));
    }
  }, Ai = (l) => {
    if (!$t) return;
    const x = `@${l.displayName} `, D = Ue.slice($t.end).replace(/^ +/, "");
    kt.current = $t.start + x.length, ft(Ue.slice(0, $t.start) + x + D), l.botId !== "everyone" && Ht((Q) => [l.botId, ...Q.filter((j) => j !== l.botId)]), nn(void 0);
  }, wo = (l) => {
    Xn((x) => ({
      ...x,
      [l]: !x[l]
    }));
  }, Qn = Yn ? Yn.displayName : "分镜导演", $s = K.find((l) => l.agentId === re) ?? K.find((l) => l.isDefault) ?? K[0] ?? null, ha = ce.find((l) => l.modelId === pe) ?? ce.find((l) => l.isDefault) ?? ce[0] ?? null, Mo = E.find((l) => l.id === H) ?? E[0] ?? { label: "本机" }, ls = xe.find((l) => l.sessionId === yn) ?? null, ds = L && K.length > 0, Di = ds ? [
    $s?.displayName ?? $s?.agentId,
    ha?.label ?? ha?.modelId,
    ha && ha.effortsKnown !== !1 && ha.efforts.length > 0 ? q ?? ha.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", us = new Map(In.map((l) => [l.botId, l])), jo = In.filter(({ state: l }) => l === "working").length, To = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of w)
      x.senderType === "bot" && l.set(x.senderId, (l.get(x.senderId) ?? 0) + 1);
    return l;
  }, [w]), ms = d.useMemo(
    () => new Map(Ge.map((l) => [l.botId, l.displayName])),
    [Ge]
  ), Fi = d.useMemo(() => {
    const l = /* @__PURE__ */ new Map();
    for (const x of xe)
      x.title && l.set(x.sessionId, x.title);
    if (Ae)
      for (const x of Object.values(Ae))
        for (const D of x)
          D.title && l.set(D.sessionId, D.title);
    return l;
  }, [xe, Ae]), Rs = ae ? he[ae] ?? null : null, _o = ae ? Ae?.[ae] ?? (Zt === ae ? xe : []) : [], Oi = () => {
    te(null), Se(null);
  }, Bi = (l) => {
    te(l), Un?.(l), st?.(l);
    const x = he[l] ?? null;
    x ? (me?.botId !== l || me?.sessionId !== x) && As(l, x) : Se(null);
  }, Va = (l, x) => {
    yt((D) => {
      const Q = `${l}\0${x.sourceUriOrPath}`, j = `${l}\0${x.mediaId}`;
      if (D.has(Q) && D.has(j)) return D;
      const X = new Set(D);
      return X.add(Q), X.add(j), X;
    });
  }, Pi = (l, x) => {
    yt((D) => {
      const Q = `${l}\0${x.sourceUriOrPath}`, j = `${l}\0${x.mediaId}`;
      if (!D.has(Q) && !D.has(j)) return D;
      const X = new Set(D);
      return X.delete(Q), X.delete(j), X;
    });
  }, zi = (l, x) => !!(qn?.has(`${l}\0${x.sourceUriOrPath}`) || Qt.has(`${l}\0${x.sourceUriOrPath}`) || Qt.has(`${l}\0${x.mediaId}`)), Es = (l, x) => {
    Pi(l, x);
    const D = /* @__PURE__ */ new Map([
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
    Se((Q) => Q && {
      ...Q,
      messages: Q.messages.map(
        (j) => j.messageId === l ? Rr([j], D)[0] : j
      )
    });
  }, As = async (l, x) => {
    if (ne((j) => ({ ...j, [l]: x })), !x) {
      Se(null);
      return;
    }
    if (!Wn) {
      Se(null);
      return;
    }
    const D = ++et.current, Q = Ae?.[l]?.find((j) => j.sessionId === x)?.title ?? Fi.get(x);
    Se({
      botId: l,
      sessionId: x,
      sessionTitle: Q,
      loading: !0,
      messages: []
    });
    try {
      const j = await Wn({
        memberId: l,
        sessionId: x,
        limit: 60
      });
      if (et.current !== D) return;
      if (!j.ok) {
        Se({
          botId: l,
          sessionId: x,
          sessionTitle: Q,
          loading: !1,
          error: j.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const X = ms.get(l), Oe = j.messages.map(
        (ge) => ge.senderType === "bot" && ge.senderId === l && X ? { ...ge, senderName: X } : ge
      );
      if (Se({
        botId: l,
        sessionId: x,
        sessionTitle: j.sessionTitle ?? Q,
        loading: !1,
        messages: Oe
      }), jn) {
        const ge = /* @__PURE__ */ new Map();
        for (const Ee of Oe) {
          const tt = [
            ...Ee.turnTrace?.intermediateMedia ?? [],
            ...Ee.turnTrace?.activitySteps?.flatMap((Ve) => Ve.mediaItems ?? []) ?? []
          ];
          for (const Ve of tt) {
            if (Ve.sourceUriOrPath.startsWith(("https:"+"//")) || Ve.sourceUriOrPath.startsWith(("http:"+"//")) || Ve.authorized && Ve.playbackUrl?.startsWith(("https:"+"//")))
              continue;
            let we = ge.get(Ve.sourceUriOrPath);
            we || (we = { item: Ve, messageIds: /* @__PURE__ */ new Set() }, ge.set(Ve.sourceUriOrPath, we)), we.messageIds.add(Ee.messageId);
          }
        }
        if (ge.size > 0) {
          const Ee = [...ge.entries()], tt = await Promise.all(
            Ee.map(async ([we, { item: Ut }]) => {
              try {
                const ea = await jn({
                  mediaPathOrUri: we,
                  displayName: Ut.displayName,
                  caption: Ut.caption,
                  kind: Ut.kind,
                  projectFilePath: Ye ?? void 0
                });
                return [we, ea];
              } catch {
                return [
                  we,
                  {
                    ok: !1,
                    authorized: !1,
                    sourceUriOrPath: we,
                    displayName: Ut.displayName,
                    kind: Ut.kind
                  }
                ];
              }
            })
          );
          if (et.current !== D) return;
          const Ve = new Map(tt);
          yt((we) => {
            const Ut = new Set(we);
            let ea = !1;
            for (const [Ta, Fs] of Ve) {
              const fs = ge.get(Ta)?.messageIds;
              if (fs)
                for (const bs of fs) {
                  const pa = `${bs}\0${Ta}`;
                  Fs.ok ? Ut.delete(pa) && (ea = !0) : Ut.has(pa) || (Ut.add(pa), ea = !0);
                }
            }
            return ea ? Ut : we;
          }), Se((we) => !we || we.botId !== l || we.sessionId !== x || et.current !== D ? we : {
            ...we,
            messages: Rr(we.messages, Ve)
          });
        }
      }
    } catch (j) {
      if (et.current !== D) return;
      Se({
        botId: l,
        sessionId: x,
        sessionTitle: Q,
        loading: !1,
        error: j instanceof Error ? j.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, Li = async (l, x) => {
    if (!mn) return;
    const D = await mn(l, x);
    if (D && typeof D == "object" && "ok" in D) {
      D.ok && D.authorized && D.playbackUrl ? Es(l, {
        ...x,
        authorized: !0,
        playbackUrl: D.playbackUrl,
        mimeType: D.mimeType ?? x.mimeType,
        sizeBytes: D.sizeBytes ?? x.sizeBytes
      }) : D.ok || Va(l, x);
      return;
    }
    if (ja && jn) {
      const Q = await jn({
        mediaPathOrUri: x.sourceUriOrPath,
        displayName: x.displayName,
        caption: x.caption,
        kind: x.kind,
        projectFilePath: Ye ?? void 0
      }).catch(() => null);
      Q?.ok && Q.authorized && Q.playbackUrl ? Es(l, {
        ...x,
        authorized: !0,
        playbackUrl: Q.playbackUrl,
        mimeType: Q.mimeType ?? x.mimeType,
        sizeBytes: Q.sizeBytes ?? x.sizeBytes
      }) : Q && !Q.ok && Va(l, x);
    }
  }, $o = async (l, x, D) => {
    const Q = `${l}\0${x.mediaId}\0${D}`, j = `${l}\0${x.mediaId}`, X = _t.current.get(j) ?? 0;
    if (zt.current.has(Q) || X >= 1) {
      Va(l, x);
      return;
    }
    zt.current.add(Q), _t.current.set(j, X + 1);
    const Oe = hn ?? (jn ? async (ge, Ee) => await jn({
      mediaPathOrUri: Ee.sourceUriOrPath,
      displayName: Ee.displayName,
      caption: Ee.caption,
      kind: Ee.kind,
      projectFilePath: Ye ?? void 0
    }) : void 0);
    if (!Oe) {
      Va(l, x);
      return;
    }
    try {
      const ge = await Oe(l, x);
      if (ge && ge.ok && ge.authorized && ge.playbackUrl && ge.playbackUrl !== D) {
        Pi(l, x), ja && Es(l, {
          ...x,
          authorized: !0,
          playbackUrl: ge.playbackUrl,
          mimeType: ge.mimeType ?? x.mimeType,
          sizeBytes: ge.sizeBytes ?? x.sizeBytes
        });
        return;
      }
    } catch {
    }
    Va(l, x);
  }, Ro = (l) => {
    const x = `@${l.displayName} `;
    ft((D) => D.trimStart().startsWith(`@${l.displayName}`) ? D : `${x}${D}`), Ht((D) => [l.botId, ...D.filter((Q) => Q !== l.botId)]), Y.current?.focus();
  }, ja = !!(ae && Rs && me && me.botId === ae && me.sessionId === Rs), hs = d.useMemo(() => ae ? ja && me ? me.messages : w.filter(
    (l) => l.senderType === "bot" && l.senderId === ae
  ) : w, [ae, w, ja, me]), Ka = Za.mcpServers[0], Ds = V?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), qa = ua === "orca_linked_group" ? `${Wa} 位真实 Bot 已连接 · ${jo} 位工作中 · 默认负责人：${Qn}` : `本地协作模式 · 默认负责人：${Qn}（连接 Orca 后可切换真实团队）`, Eo = new Set(O), Ga = [...F].reverse().find((l) => !Eo.has(l.auditId)), Ao = i.length > 0 || r.length > 0, Hi = ae !== null || w.length > 0 || gn.length > 0 || !!(ve && ve.length > 0) || !!(Ga && rt), ps = f.projectCostCapUsd <= 0 || f.runCostCapUsd <= 0, Xa = ps ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Ie.toFixed(2)}/$${ld(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: is,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ua,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: rs,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Wa > 0 && L ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Wa > 0 && L ? "green" : "muted",
                    title: P ? `${P} · ${qa}` : qa,
                    "aria-label": P ? `${P} · ${qa}` : qa
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": P ? !0 : void 0, title: P ?? Ds, children: P ? `Orca Group · ${P}` : Ds }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Jt,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Qn}）`,
                    onClick: () => {
                      const l = !Jt;
                      ma(), Yt(l);
                    },
                    children: [
                      ua === "local_builtin_studio" ? "内置预览 · " : "",
                      Ge.length,
                      " 人"
                    ]
                  }
                ),
                gn.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      gn.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${zn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": zn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !zn;
                      ma(), Pt(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${pn ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": pn,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !pn;
                      ma(), De(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              Jt && /* @__PURE__ */ t.jsxs(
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
                        Qn,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ua === "orca_linked_group" ? `${Wa} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ge.map((l) => {
                      const x = l.botId === Yn?.botId, D = L && l.origin === "orca_real_bot" && Yi(l) && !l.paused, Q = us.get(l.botId), j = Q?.state === "waiting" ? "dot-warn" : Q?.state === "offline" ? "dot-muted" : D ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": D ? "green" : "muted",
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
                                l.paused ? "暂停" : Q ? ti[Q.state] : D ? "在线" : "待命"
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
                                  It?.(l.botId), Yt(!1);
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
              zn && /* @__PURE__ */ t.jsxs(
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
                          Pt(!1), Ke?.();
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
                          Pt(!1), Xe?.();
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
                          Pt(!1), Kt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Ct && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Pt(!1), Ct(Yn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Ka && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ka.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Ka.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              pn && /* @__PURE__ */ t.jsxs(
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
                          De(!1), vt("brand-15s-flagship");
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
                          De(!1), vt("tech-unboxing-15s");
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
                          De(!1), vt("mood-color-demo");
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
                          De(!1), ht(), ct((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Xa,
                          "）"
                        ]
                      }
                    ),
                    Mt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          De(!1), Mt();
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
        In.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Ge.map(({ botId: l, displayName: x }) => {
          const D = us.get(l), Q = D ? `${x} · ${ti[D.state]}` : "", j = ae === l;
          return D && /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${j ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${l}`,
              "data-state": D.state,
              "data-active-chat-id": D.activeChatId,
              "aria-pressed": j,
              title: `${Q}${D.activeSummary ? ` — ${D.activeSummary}` : ""}`,
              onClick: () => {
                j ? Oi() : Bi(l);
              },
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "ovs-team-live-head", title: Q, children: [
                  /* @__PURE__ */ t.jsx("strong", { className: "ovs-team-live-label", children: x }),
                  " ",
                  /* @__PURE__ */ t.jsx("span", { className: "ovs-team-live-status", children: `· ${ti[D.state]}` })
                ] }),
                D.activeSummary && /* @__PURE__ */ t.jsx("small", { className: "ovs-team-live-summary", children: D.activeSummary })
              ]
            },
            l
          );
        }) }),
        Ge.length > 0 && (ua === "orca_linked_group" || w.length > 0 || In.length > 0) && /* @__PURE__ */ t.jsx(
          Kl,
          {
            visibleMembers: Ge,
            totalMessageCount: w.length,
            botMessageCountById: To,
            liveByBot: us,
            selectedBotId: ae,
            sessionsForSelectedBot: _o,
            loadingSessions: En,
            activeInspectSessionId: Rs,
            activeInspectSessionTitle: me?.sessionTitle,
            onSelectAll: Oi,
            onSelectBot: Bi,
            onOpenBotSessions: (l) => {
              Un?.(l), st?.(l);
            },
            onSelectInspectSession: (l, x) => {
              As(l, x);
            },
            onQuickMentionBot: Ro
          }
        ),
        $i,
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
              Na && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Na,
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
            ref: _,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? U.current = !0 : l.scrollTop < ie.current && (U.current = !1), ie.current = l.scrollTop;
            },
            onClick: ma,
            children: [
              P && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${P}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${P}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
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
              p && !gn.some(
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
              !Hi && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                $i,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: rd.map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ze ? ze({ content: l }) : Te(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              ja && me?.loading && /* @__PURE__ */ t.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              ja && me?.error && /* @__PURE__ */ t.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: me.error }),
              ae && !me?.loading && !me?.error && hs.length === 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                ms.get(ae) ?? ae,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                ms.get(ae) ?? ae,
                "」。"
              ] }),
              (() => {
                const l = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
                for (const j of hs)
                  j.senderType === "bot" && x.set(j.senderId, j.messageId);
                const D = /* @__PURE__ */ new Map();
                for (const j of hs) {
                  const X = j.turnTrace, Oe = X?.activitySteps?.length ? X.activitySteps : X ? $r(X) : [], ge = /* @__PURE__ */ new Map();
                  for (const Ee of Oe)
                    if (Ee.kind === "need_me" && Ee.needMeSnapshot) {
                      const tt = _a(Ee.needMeSnapshot);
                      ge.set(tt, Ee.needMeSnapshot), l.add(tt);
                    }
                  for (const Ee of X?.needMeSnapshots ?? []) {
                    const tt = _a(Ee);
                    ge.set(tt, Ee), l.add(tt);
                  }
                  if (j.senderType === "bot" && x.get(j.senderId) === j.messageId) {
                    for (const Ee of wn)
                      if (Ee.botId && Ee.botId === j.senderId) {
                        const tt = _a(Ee);
                        !l.has(tt) && !ge.has(tt) && (ge.set(tt, Ee), l.add(tt));
                      }
                  }
                  ge.size > 0 && D.set(j.messageId, [...ge.values()]);
                }
                const Q = [];
                for (const j of wn) {
                  const X = _a(j);
                  l.has(X) || (l.add(X), Q.push(j));
                }
                return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                  hs.map((j) => {
                    const X = j.turnTrace, Oe = X?.actionExecution, ge = M?.[j.messageId], Ee = !!la[j.messageId], tt = !!da[j.messageId], Ve = X?.state === "working", we = X?.activitySteps?.length ? X.activitySteps : X ? $r(X) : [], Ut = [...we].reverse().find((oe) => oe.kind === "tool" && oe.state === "running"), ea = [...we].reverse().find((oe) => oe.kind === "assistant_note"), Ta = Ve && X.agentStatusDetail === "waiting_approval", Fs = Ve ? void 0 : fo(X?.startedAtMs, X?.completedAtMs), fs = Ta ? "等待确认中" : Ut ? `正在执行：${Ut.label}` : "思考中", bs = j.orcaChatId ?? X?.orcaChatId, pa = j.readOnlySideChat && j.senderType === "bot" ? X?.orcaChatTitle ?? (bs ? Fi.get(bs) : void 0) ?? us.get(j.senderId)?.activeSummary ?? "侧聊协同" : void 0, Ui = !Ve || j.content !== ea?.label && j.content !== ea?.detail && !(X.orcaChatId && we.length && j.content.startsWith("已发送给「")), gs = we.filter(
                      (oe) => oe.kind === "assistant_note" && (Ve || !Ui || oe.label.trim() !== j.content.trim())
                    ), Do = !Ve && gs.length > 0 && (gs.length > 1 || gs.some(
                      (oe) => oe.state === "info" || !!oe.timestampIso || !!oe.mediaItems?.length || /[#*\n`![|]/.test(oe.label)
                    )), Ja = we.filter((oe) => oe.kind === "thinking"), Wi = ad(X, we), Zi = (oe, Be) => {
                      const Me = td(oe, Wi, ut);
                      if (!Me) return;
                      const Rt = Be || Me.displayName, Ki = nd(Me.kind);
                      if (zi(j.messageId, Me))
                        return /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-unavailable",
                            "data-testid": "chat-md-resolved-media-chip",
                            "data-media-status": "unavailable",
                            title: Me.sourceUriOrPath,
                            children: [
                              Ki,
                              " ",
                              Rt,
                              " · 资源已移动或清理"
                            ]
                          }
                        );
                      const qi = Me.authorized && Me.playbackUrl ? Si(Me.playbackUrl) : void 0;
                      return qi ? /* @__PURE__ */ t.jsxs(
                        "button",
                        {
                          type: "button",
                          className: "ovs-chat-md-resolved-chip ovs-chat-md-resolved-chip-authorized",
                          "data-testid": "chat-md-resolved-media-chip",
                          "data-media-status": "authorized",
                          title: Be || Me.caption || Me.displayName,
                          onClick: () => $n({
                            src: qi,
                            alt: Be || Me.caption || Me.displayName,
                            media: Me
                          }),
                          children: [
                            Ki,
                            " ",
                            Rt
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
                          onClick: () => void Li(j.messageId, Me),
                          children: [
                            "🔒 ",
                            Rt,
                            " · 待授权预览"
                          ]
                        }
                      );
                    }, Vi = D.get(j.messageId) ?? [];
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${j.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${j.messageId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ t.jsx("strong", { children: j.senderName }),
                            pa && /* @__PURE__ */ t.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${j.messageId}`,
                                title: pa,
                                children: [
                                  "协作会话 · ",
                                  pa
                                ]
                              }
                            ),
                            X && /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${X.state}`,
                                "data-testid": `turn-state-pill-${j.messageId}`,
                                children: od[X.state]
                              }
                            )
                          ] }),
                          Ve && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${j.messageId}`, title: X.thinkingSummary, children: [
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              fs,
                              we.length > 0 && ` · ${we.length} 步`,
                              X?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(Jl, { startedAtMs: X.startedAtMs })
                            ] }),
                            St && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${j.messageId}`,
                                onClick: () => St(j.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          we.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !Ve && /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${j.messageId}`,
                                "aria-expanded": Ee,
                                onClick: () => wo(j.messageId),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: Ee ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsx("span", { children: id(we, Fs) })
                                ]
                              }
                            ),
                            (Ve || Ee) && /* @__PURE__ */ t.jsx(Ql, { messageId: j.messageId, steps: we, live: Ve })
                          ] }),
                          Do && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${j.messageId}`,
                              children: gs.map((oe, Be) => /* @__PURE__ */ t.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${j.messageId}-${Be}`,
                                  children: /* @__PURE__ */ t.jsx(
                                    bi,
                                    {
                                      text: oe.label,
                                      onImageClick: (Me, Rt) => $n({ src: Me, alt: Rt }),
                                      resolveLocalImage: Zi
                                    }
                                  )
                                },
                                oe.stepId
                              ))
                            }
                          ),
                          Vi.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${j.messageId}`,
                              children: Vi.map((oe) => {
                                const Be = _a(oe);
                                return /* @__PURE__ */ t.jsx(
                                  Mr,
                                  {
                                    locale: n,
                                    snapshot: oe,
                                    errorMessage: Mn?.[Be] ?? null,
                                    onResolve: Ca
                                  },
                                  Be
                                );
                              })
                            }
                          ),
                          Ui && (j.senderType === "bot" && (X?.state === "done" || !X) ? sc(j.content).map((oe, Be) => {
                            if (oe.kind === "treatment") {
                              const Me = (Rt) => {
                                ze ? ze({ content: Rt }) : Te(Rt);
                              };
                              return /* @__PURE__ */ t.jsx(
                                Vl,
                                {
                                  data: oe.data,
                                  onStartShoot: (Rt) => Me(`按视觉方案「${Rt.title}」立即按此开拍执行`),
                                  onSwitchLook: (Rt) => Me(`保留「${Rt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${j.messageId}_t_${Be}`
                              );
                            }
                            return oe.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                              Zl,
                              {
                                data: oe.data,
                                defaultScopeTag: dn,
                                onLoadContactSheetPreview: On,
                                onSubmitTasteCorrection: ot,
                                onDirectExport: un,
                                onLocalizedClipRedo: Vn
                              },
                              `${j.messageId}_r_${Be}`
                            ) : /* @__PURE__ */ t.jsx(
                              bi,
                              {
                                text: oe.text,
                                onImageClick: (Me, Rt) => $n({ src: Me, alt: Rt }),
                                resolveLocalImage: Zi
                              },
                              `${j.messageId}_m_${Be}`
                            );
                          }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: j.content })),
                          /* @__PURE__ */ t.jsx(
                            sd,
                            {
                              messageId: j.messageId,
                              items: Wi,
                              isUnavailable: zi,
                              onOpenLightbox: (oe, Be, Me) => $n({ src: oe, alt: Be, media: Me }),
                              onAuthorizeMedia: mn ? Li : void 0,
                              onAddToTimeline: ca,
                              onMediaError: (oe, Be, Me) => void $o(oe, Be, Me)
                            }
                          ),
                          Oe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ t.jsx("span", { children: Oe.summaryZh }),
                            Oe.status === "applied" && At?.(Oe.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Oa?.(j.messageId), children: "撤销" }),
                            Oe.pendingActions?.some((oe) => oe.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => on?.(j.messageId), children: "采纳到时间轴" }),
                            Oe.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Oe.skippedCount,
                              " 项：",
                              Oe.warnings?.at(-1)
                            ] }),
                            Oe.pendingMediaAuthorizations && Oe.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!za[j.messageId],
                                    onChange: (oe) => {
                                      const Be = oe.currentTarget.checked;
                                      Ms((Me) => ({ ...Me, [j.messageId]: Be }));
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
                                  disabled: !cn,
                                  onClick: () => cn?.(j.messageId, !!za[j.messageId]),
                                  children: `全部上轨（共 ${Oe.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Oe.pendingMediaAuthorizations?.map((oe) => /* @__PURE__ */ t.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Be) => {
                                  Be.preventDefault(), ya?.(j.messageId, oe.requestId, new FormData(Be.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: oe.title ?? oe.fileName }),
                                  /* @__PURE__ */ t.jsx("small", { title: oe.filePath, children: oe.filePath }),
                                  /* @__PURE__ */ t.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[oe.mediaKind],
                                    " · ",
                                    oe.sizeBytes.toLocaleString(),
                                    " B · ",
                                    oe.targetTrack ?? (oe.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    oe.startFrame !== void 0 ? `${oe.startFrame} 帧` : oe.startSec !== void 0 ? `${oe.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ t.jsxs("label", { children: [
                                    /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ya, children: "确认授权并导入时间轴" })
                                ]
                              },
                              oe.requestId
                            )),
                            Oe.pendingActions?.map((oe, Be) => oe.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              oe.prompt
                            ] }, Be))
                          ] }),
                          j.senderType === "system" && j.content === qo && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: Ke,
                              children: "导入已有团队"
                            }
                          ),
                          (j.orcaChatId ?? X?.orcaChatId) && (Ta || X?.state === "blocked" && nt?.(j.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Ta && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ t.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${j.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: fe[j.messageId] ?? "",
                                    onChange: (oe) => {
                                      const Be = oe.target.value;
                                      de((Me) => ({ ...Me, [j.messageId]: Be }));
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
                                      const oe = j.orcaChatId ?? X?.orcaChatId ?? "", Be = (fe[j.messageId] ?? "").trim() || "同意继续";
                                      Cn && oe ? Cn({
                                        kind: "chat_waiting_reply",
                                        environmentId: X?.orcaChatEnvironment ?? H,
                                        sessionId: oe,
                                        replyText: Be
                                      }) : ze && ze({ content: Be }), de((Me) => ({ ...Me, [j.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            X?.state === "blocked" && nt?.(j.messageId) && /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => Dn?.(j.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          ge && /* @__PURE__ */ t.jsxs("div", { role: "error" in ge ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in ge ? `未能投递至执行引擎：${ge.error}` : `已投递 · 回执：${ge.messageId}`,
                            "error" in ge && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ t.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    He ? He(j, { kind: "retry", labelZh: "一键重试投递" }) : qt?.(j);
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
                                    He ? He(j, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : qt?.(j);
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
                                    He ? He(j, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (ht(), R(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          j.attachments && j.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: j.attachments.map((oe) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            oe.displayName
                          ] }, oe.attachmentId)) }),
                          (X?.thinkingSummary || Ja.length > 0) && !Ve && /* @__PURE__ */ t.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${j.messageId}`,
                                "aria-expanded": tt,
                                onClick: () => Pa((oe) => ({
                                  ...oe,
                                  [j.messageId]: !oe[j.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: tt ? "▾" : "▸" }),
                                  /* @__PURE__ */ t.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${j.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        Ja.length > 0 ? `（${Ja.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            tt && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${j.messageId}`,
                                children: Ja.length > 0 ? Ja.map((oe) => /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Da(oe.label) ?? oe.label }, oe.stepId)) : /* @__PURE__ */ t.jsx("div", { className: "ovs-thinking-detail-item", children: Da(X?.thinkingSummary) ?? X?.thinkingSummary })
                              }
                            )
                          ] }),
                          X?.artifactLinks && X.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${j.messageId}`,
                              children: X.artifactLinks.map((oe) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                                oe.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                oe.labelZh
                              ] }, oe.artifactId))
                            }
                          ),
                          X && !X.orcaChatId && (X.state === "working" || X.state === "thinking" || X.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${j.messageId}`,
                              onClick: () => St?.(j.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      j.messageId
                    );
                  }),
                  Q.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: Q.map((j) => {
                    const X = _a(j);
                    return /* @__PURE__ */ t.jsx(
                      Mr,
                      {
                        locale: n,
                        snapshot: j,
                        errorMessage: Mn?.[X] ?? null,
                        onResolve: Ca
                      },
                      X
                    );
                  }) })
                ] });
              })(),
              ve && ve.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ve.reduce((l, x) => l + x.estimatedCostUsd, 0).toFixed(2),
                        ve.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: ve.map((l, x) => {
                      const D = l.chosenChannel === "local_motion_graphic_ae";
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
                                className: D ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: D ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((Q) => Ns(Q)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              gn.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: gn.map((l) => {
                const x = l.conflictId ? C.find(
                  (Q) => Q.conflictId === l.conflictId
                ) ?? null : null, D = (l.planId && N?.planId === l.planId, N);
                return /* @__PURE__ */ t.jsx(
                  Ll,
                  {
                    locale: n,
                    card: l,
                    activePlan: D,
                    conflictSession: x,
                    autoApprovePolicy: S,
                    conflictAuditLog: F,
                    rolledBackAuditIds: O,
                    activeCompareCandidateId: o,
                    errorMessage: l.providerBudgetRequest ? ws ?? p : null,
                    actionPending: !!(Xt?.has(l.decisionId) || Sa.has(l.decisionId)),
                    onSelectOption: (Q, j, X) => js(Q, j, X),
                    onFreeformReply: (Q, j) => dt?.(Q, j),
                    onToggleSplitComparePatch: Ot,
                    onToggleAutoApprovePolicy: ka,
                    onRollbackConflictAudit: rt
                  },
                  l.decisionId
                );
              }) }),
              Ga && rt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ga.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ga.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => rt(Ga.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Hi && Ao && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((l) => {
                    const x = cd(l.authorBotId), D = c === l.patchId;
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
                                onClick: () => Fn(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => Sn(l.patchId),
                                children: D ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => wt(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => oa(l.patchId),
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
                        borderLeftColor: va["director-bot"].colorHex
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
                              children: va["director-bot"].displayNameZh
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
                            onClick: () => Ft(l.clipId, l.takeId),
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
            ref: h,
            className: `ovs-composer-dock${bt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Io,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), gt(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && gt(!1);
            },
            onDrop: Co,
            children: [
              /* @__PURE__ */ t.jsx(
                ic,
                {
                  open: Qe,
                  locale: n,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: Ie,
                  costLedger: m,
                  vaultRecords: v,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: qe,
                  onUpdateBudgetCap: at,
                  onOpenModelSettings: Mt
                }
              ),
              /* @__PURE__ */ t.jsx(
                rc,
                {
                  open: xt,
                  locale: n,
                  onPickAttachment: () => {
                    ht(), Je ? _s(Je) : Fe.current?.click();
                  },
                  onTriggerMention: () => {
                    const l = Y.current;
                    if (ht(), !l) return;
                    l.focus();
                    const { selectionStart: x, selectionEnd: D } = l, Q = Ue.slice(0, x), j = Q + (Q && !/[\s\p{P}]$/u.test(Q) ? " @" : "@"), X = j + Ue.slice(D);
                    kt.current = j.length, ft(X), Ts(X, j.length);
                  },
                  onTriggerSlash: () => {
                    ht(), _n(!0);
                  },
                  onTriggerSkills: () => {
                    ht(), mt(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                oc,
                {
                  open: Ce,
                  locale: n,
                  members: Ge,
                  defaultResponderBotId: Yn?.botId ?? null,
                  mentionOnly: kn,
                  onSelectResponder: (l) => {
                    Zn?.(!1), It?.(l), u(!1);
                  },
                  onSelectMentionOnly: () => {
                    Zn?.(!0), u(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                cc,
                {
                  open: $,
                  locale: n,
                  orcaConnected: L,
                  loadingEngines: le,
                  loadingModels: se,
                  engines: K,
                  models: ce,
                  selectedAgentId: $s?.agentId ?? null,
                  selectedModelId: ha?.modelId ?? null,
                  selectedEffort: q,
                  hasActiveSession: !!(yn || w.some((l) => l.orcaChatId || l.turnTrace?.orcaChatId)),
                  onSelectEngine: (l) => be?.(l),
                  onSelectModel: (l, x) => {
                    $e?.(l, x), R(!1);
                  },
                  onSelectEffort: (l) => {
                    Ne?.(l), R(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                lc,
                {
                  open: B,
                  locale: n,
                  memberName: ms.get(Zt ?? Yn?.botId ?? "") ?? Qn,
                  members: Ge,
                  selectedMemberId: Zt ?? Yn?.botId ?? null,
                  onSelectMember: (l) => {
                    Un?.(l), st?.(l);
                  },
                  environments: E,
                  activeEnvironmentId: H,
                  sessions: Zt && Ae ? Ae[Zt] ?? [] : xe,
                  activeSessionId: yn,
                  loading: En,
                  onClose: () => ee(!1),
                  onSelectEnvironment: T,
                  onSelectSession: (l) => {
                    sa?.(l), ee(!1);
                  },
                  onInspectSession: Wn ? (l) => {
                    const x = Zt ?? Yn?.botId ?? null;
                    ee(!1), x && (te(x), As(x, l));
                  } : void 0,
                  onCreateNewSession: () => {
                    ia?.(), ee(!1);
                  },
                  onRenameSession: (l, x) => An?.(l, x)
                }
              ),
              !Je && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Fe,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Ei(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              We && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                We
              ] }),
              Ua && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Ti], ["BOTS", _i]].map(([l, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: l }),
                    x.map((D, Q) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${D.botId}`,
                        "data-testid": `mention-option-${D.botId}`,
                        "aria-selected": wa[Math.max(fn, 0)]?.botId === D.botId,
                        onMouseDown: (j) => j.preventDefault(),
                        onClick: () => Ai(D),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Q % 3}`, children: D.botId === "everyone" ? "👥" : D.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: D.displayName }),
                          D.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      D.botId
                    ))
                  ] }, l))
                }
              ),
              Tn && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Za.slashCommands.map((l) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        ft(`${l.command} `), _n(!1);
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
              Ln && (() => {
                const l = Za.installedSkills.filter(
                  (D) => D.category !== "director" && !Qi(D.skillId)
                ), x = Za.installedSkills.filter(
                  (D) => D.category === "director" || Qi(D.skillId)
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
                            l.map((D) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${D.skillId}`,
                                onClick: () => {
                                  ft(D.triggerPromptZh), tn(null), mt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: D.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: D.descriptionZh })
                                ]
                              },
                              D.skillId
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
                            x.map((D) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${D.skillId}`,
                                onClick: () => {
                                  ft(D.triggerPromptZh), tn(D.skillId), mt(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: D.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: D.descriptionZh })
                                ]
                              },
                              D.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                en && (() => {
                  const l = Za.installedSkills.find(
                    (x) => x.skillId === en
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
                              l?.labelZh ?? en
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => tn(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                ue.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ue.map((l) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => Le(
                                (x) => x.filter(
                                  (D) => D.attachmentId !== l.attachmentId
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
                pt.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      pt.length,
                      "）：",
                      pt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Y,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Qn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ue,
                    "aria-autocomplete": "list",
                    "aria-controls": Ua ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ua && fn >= 0 ? `mention-option-${wa[fn]?.botId}` : void 0,
                    onChange: (l) => {
                      No(l.target.value, l.target.selectionStart), ko(l.target);
                    },
                    onSelect: (l) => {
                      const x = l.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ts(x.value, x.selectionStart) : nn(void 0);
                    },
                    onKeyDown: So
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
                            className: `ovs-composer-icon-btn ${xt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": xt,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const l = !xt;
                              ht(), Gn(l);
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
                              ht(), u(l);
                            },
                            children: n === "zh-CN" ? `回复：${kn ? "仅 @" : Qn} ▾` : `Replies: ${kn ? "Mentions" : Qn} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${ps ? "ovs-composer-budget-local" : ""} ${Qe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": ps ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${Xa}` : `Guardrail & budget: ${Xa}`,
                            "aria-expanded": Qe,
                            title: ps ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${f.runCostCapUsd.toFixed(2)} · 工程 ${Xa}）`,
                            onClick: () => {
                              const l = !Qe;
                              ht(), ct(l);
                            },
                            children: [
                              "🛡 ",
                              Xa
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${$ ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ds,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": $,
                            title: Di,
                            onClick: () => {
                              if (!ds) return;
                              const l = !$;
                              ht(), R(l);
                            },
                            children: [
                              Di,
                              ds ? " ▾" : ""
                            ]
                          }
                        ),
                        Ma ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Ma.turnTrace?.workerLinks?.length || !Ma.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => St?.(Ma.messageId),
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
                              onClick: () => cs("queue"),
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
                              onClick: () => cs("steer_now"),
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
                        "aria-expanded": B,
                        onClick: () => {
                          const l = !B;
                          ht(), l && xa?.(), ee(l);
                        },
                        children: [
                          "🖥 ",
                          Mo.label,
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
                        "aria-expanded": B,
                        onClick: () => {
                          const l = !B;
                          ht(), l && xa?.(), ee(l);
                        },
                        children: [
                          "👥 ",
                          P || G || Ds,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ls ? ls.title : qa,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ka?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ls ? ls.title : Ka?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        lt && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": lt.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => $n(null),
            children: /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (l) => l.stopPropagation(),
                children: [
                  /* @__PURE__ */ t.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ t.jsx("strong", { children: lt.alt }),
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      lt.media && ca && (lt.media.kind === "image" || lt.media.kind === "video" || lt.media.kind === "audio") && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            ca(lt.media), $n(null);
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
                          onClick: () => $n(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "ovs-media-lightbox-body", children: lt.media?.kind === "video" ? /* @__PURE__ */ t.jsx(
                    "video",
                    {
                      src: lt.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": lt.alt
                    }
                  ) : /* @__PURE__ */ t.jsx("img", { src: lt.src, alt: lt.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), bo = [400, 1200, 2500], ys = bo.length;
function dd(e) {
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
function ud(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const wi = 0.25, Mi = 4, ni = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Er = [0.5, 1, 1.5, 2, 3], md = 960, hd = 540, go = 480, vo = 270, Ar = go, Dr = vo, xo = 4;
function pd(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const n = e.size, s = Math.max(1, n - 1);
  let a = 0;
  for (let i = 0; i < n; i++)
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++)
        if (Math.abs((e.data[a++] ?? 0) - c / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - r / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function fd(e, n) {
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
            if (!pd(a)) return !1;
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
function bd(e, n, s = xo) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !sn(r)))
      for (const c of r.clips) {
        if (!c.enabled || c.mediaRef.kind === "missing" || c.mediaRef.kind === "image" || c.metadata?.storyboard === !0)
          continue;
        const o = ye(c.timelineStart);
        o > n && o <= i && a.push({
          pinId: `${r.id}:${c.id}`,
          uri: c.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, ye(c.sourceRange.startTime)),
          timelineStartSec: o
        });
      }
  return a.sort((r, c) => r.timelineStartSec - c.timelineStartSec), a;
}
function gd(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, c = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !c) return !1;
  const o = Math.min(s / r, a / c), p = r * o, g = c * o, f = (s - p) / 2, m = (a - g) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, f, m, p, g), !0;
}
function vd({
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
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: as(e && n ? i : s) });
}
function Fr(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(wi, Math.min(Mi, e));
  return Math.round(n * 100) / 100;
}
function Or(e, n) {
  if (n === "in")
    return ni.find((a) => a > e + 1e-4) ?? Mi;
  for (let s = ni.length - 1; s >= 0; s -= 1) {
    const a = ni[s];
    if (a < e - 1e-4)
      return a;
  }
  return wi;
}
function xd(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function yd(e, n) {
  const s = ks(e.rate), a = ks(n);
  return s.num === a.num && s.den === a.den ? e.value : qr(e, n, "nearest").value;
}
function Br(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, yd(n, a));
  return Yo(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function kd(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Pr(e, n) {
  const s = Math.max(0, ye(n)), a = e.tracks.filter(
    (o) => o.kind === "video" && sn(o)
  ), i = a.some((o) => o.solo), r = a.filter((o) => !i || o.solo), c = [];
  for (const o of r) {
    const p = o.clips.find((g) => {
      if (!g.enabled || kd(g)) return !1;
      const f = s - ye(g.timelineStart);
      return f >= 0 && f < ye(g.sourceRange.duration);
    });
    p && c.push({
      track: o,
      clip: p,
      sourceOffset: s - ye(p.timelineStart)
    });
  }
  return c;
}
function Nd(e, n, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const r of a) {
    const c = r.data;
    for (let o = 0; o < i.length; o += 4) {
      const p = c[o + 3] ?? 0;
      if (p === 0) continue;
      if (p === 255) {
        i[o] = c[o], i[o + 1] = c[o + 1], i[o + 2] = c[o + 2], i[o + 3] = 255;
        continue;
      }
      const g = p / 255, f = (i[o + 3] ?? 0) / 255, m = g + f * (1 - g);
      m <= 0 || (i[o] = Math.round((c[o] * g + i[o] * f * (1 - g)) / m), i[o + 1] = Math.round((c[o + 1] * g + i[o + 1] * f * (1 - g)) / m), i[o + 2] = Math.round((c[o + 2] * g + i[o + 2] * f * (1 - g)) / m), i[o + 3] = Math.round(m * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function yo(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function zr(e, n) {
  const s = Math.max(0, ye(n)), a = e.filter(
    (o) => o.kind === "audio" && sn(o)
  ), i = a.some((o) => o.solo), r = a.filter((o) => !o.muted && (!i || o.solo)), c = [];
  for (const o of r) {
    const p = typeof o.volumeDb == "number" ? o.volumeDb : typeof o.metadata?.volumeDb == "number" ? o.metadata.volumeDb : void 0, g = yo(p), f = Math.max(0, Math.min(1, g));
    for (const m of o.clips) {
      if (!m.enabled || m.mediaRef.kind === "missing") continue;
      const v = ye(m.timelineStart), b = ye(m.sourceRange.duration), N = s - v;
      if (N < 0 || N >= b) continue;
      const I = ye(m.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, N));
      c.push({
        track: o,
        clip: m,
        sourceTimeSec: I,
        gain: g,
        elementVolume: f
      });
    }
  }
  return c;
}
function Lr(e, n, s) {
  const a = Math.max(0, ye(s));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !sn(b))) {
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
  const r = ye(i.timelineStart), c = Math.max(0.04, ye(i.sourceRange.duration)), o = r + c;
  if (a < r - 1e-4 || a > o + 1e-4)
    return null;
  const p = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), g = p ? [...p.clips].sort(
    (b, N) => ye(b.timelineStart) - ye(N.timelineStart)
  ) : [], f = g.findIndex((b) => b.id === i.id), m = f > 0 ? g[f - 1] ?? null : null, v = f >= 0 && f < g.length - 1 ? g[f + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), I = a - r;
    if (I >= -1e-4 && I <= N + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, I / N)), S = er(b.presetId);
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
          fromSeed: m?.id,
          toSeed: i.id,
          fadeFromBlack: m === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), I = o - N;
    if (a >= I - 1e-4 && a <= o + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, (a - I) / N)), S = er(b.presetId);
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
function Hr(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = yc.safeParse(s.templateId);
  if (!a.success) return null;
  const i = kc(a.data), r = Nc.safeParse({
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
function Ur(e, n, s, a) {
  const i = Math.max(0, ye(s));
  let r = null, c = null;
  for (const g of e.tracks)
    if (!(g.kind !== "video" || !sn(g))) {
      for (const f of g.clips) {
        if (!f.enabled) continue;
        const m = ye(f.timelineStart), v = Math.max(0.04, ye(f.sourceRange.duration)), b = m + v;
        if (i >= m - 1e-4 && i <= b + 1e-4) {
          const N = Hr(f);
          if (N) {
            r = f, c = N;
            break;
          }
        }
      }
      if (r && c)
        break;
    }
  if (r && c) {
    const g = ye(r.timelineStart), f = Math.max(0, i - g), m = Math.min(c.params.durationSec, f);
    return {
      ...c,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: m
    };
  }
  if (a)
    return null;
  const o = Hr(n);
  if (!n || !o)
    return null;
  const p = Math.min(
    o.params.durationSec,
    Math.max(0.35, o.params.durationSec * 0.35)
  );
  return {
    ...o,
    clipId: n.id,
    mode: "audition",
    localTimeSec: p
  };
}
function Wr(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Qo.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Cc(a.data), r = ec.safeParse({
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
function Zr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !sn(c)))
      for (const o of c.clips) {
        if (!o.enabled || !o.mathExplainer) continue;
        const p = ye(o.timelineStart), g = Math.max(0.04, ye(o.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + g + 1e-4) {
          const f = tr(o.mathExplainer.templateId);
          return {
            clipId: o.id,
            scene: o.mathExplainer,
            titleZh: f.title,
            titleEn: f.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              o.mathExplainer.durationSec,
              Math.max(0, i - p)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const r = tr(n.mathExplainer.templateId);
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
function Vr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !sn(c)))
      for (const o of c.clips) {
        if (!o.enabled || !o.motion3D) continue;
        const p = ye(o.timelineStart), g = Math.max(0.04, ye(o.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + g + 1e-4) {
          const f = sr(o.motion3D.presetId);
          return {
            clipId: o.id,
            scene: o.motion3D,
            titleZh: f.title,
            titleEn: f.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(o.motion3D.durationSec, Math.max(0, i - p))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const r = sr(n.motion3D.presetId);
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
function Kr(e, n, s, a) {
  const i = Math.max(0, ye(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !sn(c)))
      for (const o of c.clips) {
        if (!o.enabled) continue;
        const p = ye(o.timelineStart), g = Math.max(0.04, ye(o.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + g + 1e-4) {
          const f = Wr(o);
          if (f)
            return {
              clipId: o.id,
              ...f,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(f.params.durationSec, Math.max(0, i - p))
            };
        }
      }
  if (a) return null;
  const r = Wr(n);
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
const Hd = d.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: c,
  playbackUrls: o,
  resolveMediaPlaybackUrl: p,
  resolveMediaPlaybackUrlDetail: g,
  onInvalidatePlaybackUrl: f,
  previewProxyStatusByUri: m,
  projectFilePath: v,
  luts: b,
  playhead: N,
  subscribePlayhead: I,
  getPlayhead: C,
  isPlaying: S,
  canUndo: F,
  canRedo: O,
  cursorsHidden: Z,
  splitCompareOpen: V,
  splitPositionPct: k,
  comparePatch: P,
  isExpanded: L = !1,
  onToggleExpand: z,
  onImportMedia: J,
  onOpenProject: w,
  onGenerateFirstShot: y,
  onTogglePlay: A,
  onUndo: M,
  onRedo: G,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: H,
  onChangeSplitPosition: T,
  onOpenEditingRoom: K,
  viralityReport: le = null,
  viralityOverlayOpen: ce,
  onToggleViralityOverlay: se
}) {
  const re = i?.enabled && !a.tracks.some((h) => !sn(h) && h.clips.some((_) => _.id === i.id)) ? i : null, [pe, q] = d.useState("16:9"), [be, $e] = d.useState(!1), [Ne, xe] = d.useState("fit"), [Ae, Zt] = d.useState(1), [yn, En] = d.useState({
    x: 0,
    y: 0
  }), [xa, Un] = d.useState(!1), [st, Wn] = d.useState({ width: 0, height: 0 }), sa = d.useRef(null), ia = d.useRef(null), An = d.useRef(null), kn = d.useRef(null), Zn = d.useRef(null), Nn = d.useRef(null), Cn = d.useRef(null), He = d.useRef(null), Ct = d.useRef(null), pt = d.useRef(null), rn = d.useRef(null), [nt, Dn] = d.useState(!1), [At, Oa] = d.useState(!1), [on, ya] = d.useState({ status: "idle" }), [cn, In] = d.useState(0), [Ba, Vt] = d.useState(0), [ln, It] = d.useState({}), [Kt, Ke] = d.useState({}), [Xe, qt] = d.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Je = d.useRef(null), Dt = d.useRef(0), ze = d.useMemo(() => {
    const h = Object.entries(ln);
    if (h.length === 0) return o;
    const _ = { ...o ?? {} };
    for (const [U, ie] of h) {
      const Y = o?.[U];
      Y && Y !== ie.baseUrl || (ie.url ? _[U] = ie.url : delete _[U]);
    }
    return _;
  }, [o, ln]), St = d.useRef({
    key: "",
    time: N
  }), ra = d.useCallback((h) => () => {
  }, []), vt = d.useCallback(() => {
    const h = C ? C() : N;
    if (!S) {
      const Re = `paused:${h.value}:${h.rate}`;
      return St.current.key !== Re && (St.current = { key: Re, time: h }), St.current.time;
    }
    const _ = Math.max(0, ye(h)), U = Pr(a, h).map((Re) => `${Re.track.id}:${Re.clip.id}`).join(","), ie = zr(a.tracks, h).map((Re) => `${Re.track.id}:${Re.clip.id}`).join(","), Y = Br(a.tracks, h, a.settings.fps).map((Re) => Re.id).join(","), Fe = Lr(a, re, h), Ie = !!(Ur(a, re, h, !0) || Vr(a, re, h, !0) || Zr(a, re, h, !0) || Kr(a, re, h, !0)), _e = Fe || Ie ? `dyn:${h.value}:${h.rate}` : `play:${U}|${ie}|${Y}|${Math.floor(_)}`;
    return St.current.key !== _e && (St.current = { key: _e, time: h }), St.current.time;
  }, [C, N, S, a, re]), Te = d.useSyncExternalStore(
    I ?? ra,
    vt,
    () => N
  ), Fn = d.useRef(Te);
  Fn.current = C ? C() : N;
  const wt = d.useRef(null), [oa, Sn] = d.useState(!1), [Ft, qe] = d.useState(null), at = d.useRef(!1), it = d.useRef(null), dt = d.useRef(void 0), Ot = `${a.id}\0${v ?? ""}\0${a.activeTimelineId ?? ""}`, ka = d.useRef(Ot), [rt, ve] = d.useState(0), Mt = d.useRef(S);
  Mt.current = S;
  const ke = d.useRef(() => {
  }), Na = d.useRef(() => {
  }), dn = d.useRef(!0), On = d.useRef(!0);
  ka.current !== Ot && (ka.current = Ot, at.current = !1, wt.current = null, it.current = null, dt.current = void 0, St.current = { key: "", time: N });
  const ot = d.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  d.useEffect(() => {
    const h = sa.current;
    if (!h) return;
    (() => {
      const ie = h.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const Y = Math.floor(ie.width), Fe = Math.floor(ie.height);
        Wn(
          (Ie) => Ie.width === Y && Ie.height === Fe ? Ie : { width: Y, height: Fe }
        );
      }
    })();
    let U = null;
    return typeof ResizeObserver < "u" && (U = new ResizeObserver((ie) => {
      const Y = ie[0];
      if (!Y) return;
      const Fe = Math.floor(Y.contentRect.width), Ie = Math.floor(Y.contentRect.height);
      Fe > 0 && Ie > 0 && Wn(
        (_e) => _e.width === Fe && _e.height === Ie ? _e : { width: Fe, height: Ie }
      );
    }), U.observe(h)), () => {
      U?.disconnect();
    };
  }, []);
  const un = d.useMemo(() => {
    if (st.width <= 0 || st.height <= 0) return null;
    const h = xd(pe), _ = Math.max(1, st.width - 4), U = Math.max(1, st.height - 4), ie = Math.max(1, Math.floor(Math.min(_, U * h))), Y = Math.max(1, Math.floor(ie / h));
    return { width: ie, height: Y };
  }, [st.width, st.height, pe]), Vn = Ne === "fit" ? 1 : Ae, Gt = Ne === "custom" && Ae > 1, Bt = d.useMemo(() => {
    if (!Gt) return { maxX: 0, maxY: 0 };
    const h = un?.width ?? Ar, _ = un?.height ?? Dr, U = st.width > 0 ? st.width : h, ie = st.height > 0 ? st.height : _;
    return {
      maxX: Math.max(0, Math.round((h * Ae - U) / 2)),
      maxY: Math.max(0, Math.round((_ * Ae - ie) / 2))
    };
  }, [Gt, un, st.width, st.height, Ae]), Kn = d.useCallback(
    (h, _) => ({
      x: Math.max(-Bt.maxX, Math.min(Bt.maxX, Math.round(h))),
      y: Math.max(-Bt.maxY, Math.min(Bt.maxY, Math.round(_)))
    }),
    [Bt.maxX, Bt.maxY]
  ), jt = d.useMemo(
    () => Gt ? Kn(yn.x, yn.y) : { x: 0, y: 0 },
    [Gt, Kn, yn.x, yn.y]
  ), Bn = d.useCallback(() => {
    xe("fit"), Zt(1), En({ x: 0, y: 0 });
  }, []), Pn = d.useCallback((h) => {
    const _ = Fr(h);
    xe("custom"), Zt(_), _ <= 1 && En({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const h = sa.current;
    if (!h) return;
    const _ = (U) => {
      if (!(U.ctrlKey || U.metaKey)) return;
      U.preventDefault();
      const ie = U.deltaY < 0 ? 1.2 : 1 / 1.2;
      xe("custom"), Zt((Y) => {
        const Fe = Fr(Y * ie);
        return Fe <= 1 && En({ x: 0, y: 0 }), Fe;
      });
    };
    return h.addEventListener("wheel", _, { passive: !1 }), () => {
      h.removeEventListener("wheel", _);
    };
  }, []), d.useEffect(() => () => {
    Ct.current?.(), Ct.current = null;
  }, []);
  const Tt = d.useMemo(() => Cs(b), [b]), Xt = d.useMemo(
    () => Br(
      a.tracks,
      Te,
      a.settings.fps
    ),
    [a.tracks, Te, a.settings.fps]
  ), Pe = d.useMemo(
    () => Lr(a, re, Te),
    [a, re, Te]
  ), wn = Math.max(2, Xt.reduce((h, _) => h + _.text.split(/\r?\n/).length, 0)), Mn = ye(Te), Ca = (h) => h ? a.tracks.filter(sn).flatMap((_) => _.clips).find((_) => _.id === h && _.enabled) : void 0, mn = d.useMemo(
    () => Pr(a, Te),
    [a, Te]
  ), ca = mn[0]?.clip, Ye = d.useMemo(
    () => r && !S ? [] : mn.slice(1),
    [r, S, mn]
  ), qn = d.useMemo(
    () => r && !S ? [] : zr(a.tracks, Te),
    [r, S, a.tracks, Te]
  ), jn = d.useMemo(
    () => At ? qn.map((h) => ({ ...h, elementVolume: 0 })) : qn,
    [qn, At]
  ), hn = pl(
    jn,
    S,
    ze,
    p,
    v,
    f,
    Ot
  ), W = r && !S ? re : ca, Ue = d.useMemo(
    () => W ? a.tracks.find((h) => h.clips.some((_) => _.id === W.id)) : void 0,
    [a.tracks, W]
  ), ft = d.useMemo(
    () => a.tracks.some((h) => h.kind === "audio" && sn(h) && h.solo),
    [a.tracks]
  ), zn = Ue ? typeof Ue.volumeDb == "number" ? Ue.volumeDb : typeof Ue.metadata?.volumeDb == "number" ? Ue.metadata.volumeDb : void 0 : void 0, Pt = Math.max(0, Math.min(1, yo(zn))), pn = At || !Ue || Ue.muted || !sn(Ue) || ft && !Ue.solo || Pt <= 0, De = !!W, Jt = !!(W && !Xo(W) && Ye.length === 0), Yt = Pe?.blendOptions, Qe = W && (W.id === Yt?.fromSeed || W.id === Yt?.toSeed) ? Yt : void 0, ct = Qe ? Ca(W?.id === Qe.fromSeed ? Qe.toSeed : Qe.fromSeed) : void 0, xt = d.useMemo(
    () => a.nodeGraphs.find((h) => h.id === W?.nodeGraphId) ?? c,
    [a.nodeGraphs, W?.nodeGraphId, c]
  ), Gn = W?.metadata?.storyboard === !0, Ce = !!(!V && !Qe && fd(xt, Tt) && (!W || !Gn && W.mediaRef.kind !== "missing")), u = !V;
  dn.current = Ce, On.current = u;
  const $ = Ce ? md : go, R = Ce ? hd : vo, B = W?.mediaRef.uri, ee = B ? ze?.[B] : void 0, ae = d.useRef(Xe);
  ae.current = Xe;
  const te = d.useCallback(() => {
    Je.current !== null && (clearTimeout(Je.current), Je.current = null), Dt.current += 1;
  }, []);
  d.useEffect(() => () => {
    te();
  }, [te]), d.useEffect(() => {
    te(), at.current = !1, wt.current = null, Sn(!1), qe(null), It({}), Ke({}), qt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const h of [
      An.current,
      kn.current,
      Zn.current,
      Nn.current
    ]) {
      const _ = h?.getContext("2d");
      h && _ && _.clearRect(0, 0, h.width, h.height);
    }
    je.syncLookaheadPins([]);
  }, [Ot, te]);
  const he = d.useCallback(
    (h) => {
      ae.current = h, qt(h);
    },
    []
  ), ne = d.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), me = d.useRef(null);
  d.useEffect(() => {
    te(), me.current = null, qe(null), he({ clipId: W?.id ?? "", uri: B ?? "", phase: "idle", attempt: 0 }), ne.current = {
      clipId: W?.id ?? "",
      uri: B ?? "",
      url: B ? o?.[B] : void 0
    };
  }, [W?.id, B, te, he]), d.useEffect(() => {
    const h = W?.id ?? "", _ = B ?? "", U = _ ? o?.[_] : void 0, ie = ne.current;
    if (ie.clipId !== h || ie.uri !== _) {
      ne.current = { clipId: h, uri: _, url: U };
      return;
    }
    if (U && U !== ie.url) {
      ne.current = { clipId: h, uri: _, url: U }, _ && (Ke((Ie) => {
        if (!Ie[_]) return Ie;
        const _e = { ...Ie };
        return delete _e[_], _e;
      }), It((Ie) => {
        if (!(_ in Ie)) return Ie;
        const _e = { ...Ie };
        return delete _e[_], _e;
      }));
      const Y = me.current;
      if (!!(Y && Y.clipId === h && Y.uri === _ && Y.gen === Dt.current && (Y.resolvedUrl === void 0 || Y.resolvedUrl === U))) {
        Y?.resolvedUrl === U && (me.current = null);
        return;
      }
      te(), me.current = null, qe(null), he({ clipId: h, uri: _, phase: "idle", attempt: 0 });
    }
  }, [W?.id, B, o, te, he]), dt.current !== W?.id && (dt.current && W?.id && W.mediaRef.kind !== "missing" && !Gn ? it.current = {
    clipId: W.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : it.current = null, dt.current = W?.id), (!W || W.mediaRef.kind === "missing" || Ft === W.id) && (at.current = !1);
  const Se = d.useCallback(
    async (h, _ = !0) => {
      if (f)
        return await f(h, { forceRefresh: _ });
      if (g)
        return await g(h, { forceRefresh: _ });
      if (p)
        try {
          const U = await p(h);
          return U ? { uri: h, playbackUrl: U } : { uri: h, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (U) {
          const ie = (U instanceof Error ? U.message : String(U ?? "")).toUpperCase(), Y = ie.includes("UNAUTHORIZED") || ie.includes("SANDBOX_VIOLATION") || ie.includes("INVALID_FILE_PATH") ? "unauthorized" : ie.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: h, playbackUrl: null, cause: Y, message: U instanceof Error ? U.message : String(U) };
        }
      return { uri: h, playbackUrl: null, cause: "unknown" };
    },
    [f, g, p]
  ), et = d.useCallback(
    (h, _, U, ie = "decode_failed") => {
      if (U >= ys) {
        me.current = null, he({
          clipId: h.id,
          uri: _,
          phase: "failed",
          attempt: ys,
          cause: ie
        });
        return;
      }
      te();
      const Y = Dt.current, Fe = U + 1;
      he({
        clipId: h.id,
        uri: _,
        phase: "retrying",
        attempt: Fe,
        cause: ie
      });
      const Ie = bo[U];
      Je.current = setTimeout(() => {
        Je.current = null, Dt.current === Y && (me.current = { clipId: h.id, uri: _, gen: Y }, Se(_, !0).then((_e) => {
          if (Dt.current === Y) {
            if (_e.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(_e.playbackUrl)) {
              me.current?.gen === Y && (me.current.resolvedUrl = _e.playbackUrl), f || It((Re) => ({
                ...Re,
                [_]: { url: _e.playbackUrl, baseUrl: o?.[_] }
              })), qe(null), Vt((Re) => Re + 1);
              return;
            }
            if (me.current = null, _e.cause === "transcoding") {
              Ke((Re) => ({ ...Re, [_]: !0 })), he({
                clipId: h.id,
                uri: _,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (_e.cause === "unauthorized") {
              he({
                clipId: h.id,
                uri: _,
                phase: "failed",
                attempt: Fe,
                cause: "unauthorized"
              });
              return;
            }
            et(h, _, Fe, _e.cause ?? ie);
          }
        }));
      }, Ie);
    },
    [te, Se, f, o, he]
  ), Qt = d.useCallback(
    (h) => {
      Sn(h), h && (te(), me.current = null, qe(null), he({ clipId: W?.id ?? "", uri: B ?? "", phase: "idle", attempt: 0 }), B && Ke((_) => {
        if (!_[B]) return _;
        const U = { ..._ };
        return delete U[B], U;
      }));
    },
    [te, W?.id, B, he]
  ), yt = d.useCallback(() => {
    Mt.current || ((dn.current || On.current) && ke.current(), dn.current || Na.current());
  }, []), zt = d.useCallback(
    (h) => {
      if (!W?.id) return;
      const _ = h?.uri ?? W.mediaRef.uri, U = h?.url ?? ee;
      if (U && je.evictByUrl(U), qe(W.id), W.mediaRef.kind === "missing") return;
      if (!!!(f || g || p)) {
        he({ clipId: W.id, uri: _, phase: "idle", attempt: 0 });
        return;
      }
      if (!f && _ && It((Ie) => ({
        ...Ie,
        [_]: { url: null, baseUrl: o?.[_] }
      })), h?.cause === "unauthorized") {
        te(), me.current = null, he({
          clipId: W.id,
          uri: _,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const Y = ae.current;
      if (Y.clipId === W.id && Y.uri === _ && Y.phase === "retrying" && Je.current !== null)
        return;
      me.current = null;
      const Fe = Y.clipId === W.id && Y.uri === _ ? Y.attempt : 0;
      et(W, _, Fe, h?.cause ?? "decode_failed");
    },
    [
      W,
      ee,
      f,
      g,
      p,
      o,
      te,
      et,
      he
    ]
  ), _t = d.useCallback(() => {
    if (!W || W.mediaRef.kind === "missing") return;
    const h = W.mediaRef.uri;
    te(), me.current = null;
    const _ = Dt.current;
    ee && je.evictByUrl(ee), qe(null), he({ clipId: W.id, uri: h, phase: "retrying", attempt: 0 }), f || It((U) => ({
      ...U,
      [h]: { url: null, baseUrl: o?.[h] }
    })), Se(h, !0).then((U) => {
      Dt.current === _ && (U.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(U.playbackUrl) ? (f || It((ie) => ({
        ...ie,
        [h]: { url: U.playbackUrl, baseUrl: o?.[h] }
      })), qe(null), he({ clipId: W.id, uri: h, phase: "idle", attempt: 0 }), Vt((ie) => ie + 1)) : U.cause === "transcoding" ? (Ke((ie) => ({ ...ie, [h]: !0 })), he({ clipId: W.id, uri: h, phase: "idle", attempt: 0 })) : (qe(W.id), he({
        clipId: W.id,
        uri: h,
        phase: "failed",
        attempt: ys,
        cause: U.cause ?? "missing_file"
      })));
    });
  }, [
    W,
    ee,
    te,
    f,
    o,
    Se,
    he
  ]), ut = d.useCallback(() => {
    ot.current.getImageDataCallCount += 1;
  }, []), fe = Ir(
    W,
    W ? Mn - ye(W.timelineStart) : 0,
    S,
    pn,
    $,
    R,
    ze,
    p,
    v,
    Jt,
    {
      volume: Pt,
      onAudioStatus: ya,
      retrySignal: cn,
      mediaReloadSignal: Ba,
      suppressAutoResolve: !!(W?.id && Xe.clipId === W.id && Xe.phase !== "idle"),
      zeroCopy: Ce,
      liveHandleRef: wt,
      onReadyChange: Qt,
      onFrameAvailable: yt,
      onError: zt,
      onGetImageDataCall: ut
    }
  ), de = hn.status === "error" ? hn : on.status === "error" ? on : hn.status === "blocked" ? hn : on.status === "blocked" ? on : { status: "idle" }, ue = d.useCallback(() => {
    hn.retryAudioPlayback(), In((h) => h + 1);
  }, [hn.retryAudioPlayback]), Le = d.useCallback(() => {
    ve((h) => h + 1);
  }, []), We = ml(
    u ? Ye : [],
    S,
    ze,
    p,
    v,
    u,
    Le,
    yt,
    f,
    Ot
  ), Ze = hl(
    u ? [] : Ye,
    S,
    $,
    R,
    ze,
    p,
    v,
    ut,
    f,
    Ot
  ), bt = Pe?.transition.durationSec ?? 0, gt = ct ? ye(ct.sourceRange.duration) : 0, Tn = (ct?.id === Qe?.fromSeed ? gt - bt : 0) + bt * (Qe?.progress ?? 0), _n = Ir(
    ct?.id !== W?.id ? ct : null,
    Tn,
    !1,
    !0,
    $,
    R,
    ze,
    p,
    v,
    !1,
    {
      onGetImageDataCall: ut
    }
  ), Ln = d.useMemo(() => ({
    ...W && !Ce ? { [W.id]: fe ?? ri(W, $, R) } : {},
    ...ct && !Ce ? { [ct.id]: _n ?? ri(ct, $, R) } : {}
  }), [W, fe, ct, _n, Ce, $, R]), mt = Ce ? !!(W && Ft !== W.id && (oa || at.current)) : !!(Xr(W?.id, Ln, Qe) || Gn), en = Ce ? mt ? "true" : void 0 : fe ? "true" : void 0;
  d.useEffect(() => {
    const h = Ce && !!wt.current?.ready;
    S && De && !mt && !h && W?.mediaRef.kind !== "missing" && (ot.current.notReadyFlashCount += 1);
  }, [S, De, mt, Ce, W?.mediaRef.kind]);
  const tn = !!(B && (m?.[B] === "pending" || Kt[B]) && !mt), $t = !!(W && Xe.clipId === W.id && Xe.phase === "retrying"), nn = d.useMemo(() => {
    if (!W || W.mediaRef.kind === "missing" || Xe.clipId !== W.id || Xe.phase !== "failed") return null;
    const h = Xe.cause ?? "decode_failed", _ = dd(h), U = ud(W.mediaRef.uri);
    return {
      clipId: W.id,
      clipName: W.name,
      fileName: U,
      uri: W.mediaRef.uri,
      cause: h,
      causeLabelZh: _,
      messageZh: `素材「${W.name}」(${U}) 加载失败：${_}`
    };
  }, [W, Xe]);
  d.useEffect(() => {
    const h = /* @__PURE__ */ new Set();
    if (ze) {
      const _ = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((U) => U.tracks)
      ];
      for (const U of _)
        for (const ie of U.clips) {
          const Y = ze[ie.mediaRef.uri];
          Y && h.add(Y);
          for (const Fe of ie.takes) {
            const Ie = ze[Fe.mediaRef.uri];
            Ie && h.add(Ie);
          }
        }
    }
    je.pruneUnusedUrls(h);
  }, [a.tracks, a.timelines, ze]);
  const fn = d.useCallback(
    (h) => {
      if (!ze) return;
      const _ = bd(a.tracks, h, xo), U = [];
      for (const ie of _) {
        const Y = ze[ie.uri];
        !Y || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(Y) || U.push({
          pinId: ie.pinId,
          url: Y,
          kind: ie.kind,
          seekTimeSec: ie.sourceStartSec
        });
      }
      je.syncLookaheadPins(U);
    },
    [a.tracks, ze]
  );
  d.useEffect(() => {
    fn(Mn);
  }, [fn, Mn]);
  const Lt = d.useMemo(
    () => Ur(
      a,
      re,
      Te,
      S
    ),
    [a, re, Te, S]
  ), bn = d.useMemo(
    () => Vr(a, re, Te, S),
    [a, re, Te, S]
  ), Ht = d.useMemo(
    () => Zr(
      a,
      re,
      Te,
      S
    ),
    [a, re, Te, S]
  ), kt = d.useMemo(
    () => Kr(
      a,
      re,
      Te,
      S
    ),
    [a, re, Te, S]
  ), la = d.useMemo(() => {
    if (!V || !c)
      return null;
    const h = P ?? {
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
      const _ = Jo(a, {
        ...h,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: _.nodeGraphs.find((ie) => ie.id === c.id) ?? _.nodeGraphs[0] ?? c,
        luts: Cs(_.luts),
        label: h.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: c,
        luts: Tt,
        label: h.summaryZh ?? "Bot 新方案"
      };
    }
  }, [V, c, P, a, Tt]);
  d.useEffect(() => {
    if (Ce) {
      Dn(!1), Cn.current?.dispose(), He.current?.dispose(), Cn.current = null, He.current = null;
      return;
    }
    let h = !1;
    Dn(!1);
    const _ = rr(), U = rr();
    return Cn.current = _, He.current = U, Promise.all([
      _.initialize(An.current),
      U.initialize(Nn.current)
    ]).then(() => {
      h || Dn(!0);
    }), () => {
      h = !0, _.dispose(), U.dispose(), Cn.current = null, He.current = null;
    };
  }, [Ce]);
  const Xn = d.useCallback(() => {
    if (typeof window > "u") return;
    const h = je.getStats(), _ = {
      zeroCopyDrawCount: ot.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: ot.current.rgbaFallbackDrawCount,
      getImageDataCallCount: ot.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: ot.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: ot.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...ot.current.cutTransitionLatenciesMs],
      poolHits: h.hits,
      poolMisses: h.misses,
      videoPoolSize: h.videoPoolSize,
      audioPoolSize: h.audioPoolSize,
      canvasWidth: $,
      canvasHeight: R,
      zeroCopyActive: Ce
    };
    window.__OVS_PREVIEW_PERF__ = _;
  }, [$, R, Ce]), da = d.useCallback(() => {
    if (Ce && W) {
      const h = An.current, _ = wt.current;
      if (h && _ && _.ready && (_.kind === "image" || _.element.readyState >= 2 && !_.element.seeking)) {
        const ie = h.getContext("2d");
        if (ie && gd(ie, _.element, $, R, Jt) && (at.current = !0, ot.current.zeroCopyDrawCount += 1, it.current && it.current.clipId === W.id)) {
          const Y = typeof performance < "u" ? performance.now() : Date.now();
          ot.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, Y - it.current.startMs).toFixed(2))
          ), it.current = null;
        }
      }
    }
    if (u) {
      const h = kn.current;
      if (h) {
        const _ = h.getContext("2d");
        if (_) {
          _.clearRect(0, 0, $, R);
          const U = We.current;
          if (U.length > 0) {
            let ie = !1;
            for (const Y of U) {
              if (!(Y.ready && (Y.kind === "image" || Y.element.readyState >= 2 && !Y.element.seeking))) continue;
              const Ie = Y.kind === "video" ? Y.element.videoWidth : Y.element.naturalWidth, _e = Y.kind === "video" ? Y.element.videoHeight : Y.element.naturalHeight;
              if (!Ie || !_e) continue;
              const Re = Math.min($ / Ie, R / _e), Ge = Ie * Re, vn = _e * Re;
              _.drawImage(
                Y.element,
                ($ - Ge) / 2,
                (R - vn) / 2,
                Ge,
                vn
              ), ie = !0;
            }
            ie && (ot.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Xn();
  }, [
    Ce,
    u,
    W,
    $,
    R,
    Jt,
    Xn
  ]);
  ke.current = da, d.useEffect(() => {
    if (!Ce && !u) {
      Xn();
      return;
    }
    da();
  }, [
    Ce,
    u,
    oa,
    rt,
    Ye,
    W?.id,
    Te,
    da,
    Xn
  ]), d.useEffect(() => {
    if (!S || !Ce && !u) return;
    let h = !1, _ = 0, U = 0;
    const ie = (Y) => {
      h || (da(), Y - U >= 250 && (U = Y, fn(ye(Fn.current))), _ = requestAnimationFrame(ie));
    };
    return _ = requestAnimationFrame(ie), () => {
      h = !0, cancelAnimationFrame(_);
    };
  }, [S, Ce, u, da, fn]);
  const Pa = d.useCallback(() => {
    Ce || !nt || !xt || !mt || !ir(xt)?.ok || (or({
      graph: xt,
      luts: Tt,
      activeClip: W ?? null,
      width: $,
      height: R,
      renderer: Cn.current ?? void 0,
      transitionBlend: Qe,
      decodedFrames: Ln
    }), ot.current.rgbaFallbackDrawCount += 1, V && la && Nn.current && (He.current?.attachFallbackCanvas(Nn.current), ir(la.graph)?.ok && or({
      graph: la.graph,
      luts: la.luts,
      activeClip: W ?? null,
      width: $,
      height: R,
      renderer: He.current ?? void 0,
      transitionBlend: Qe,
      decodedFrames: Ln
    })), Xn());
  }, [
    Ce,
    nt,
    mt,
    xt,
    Tt,
    W,
    Ln,
    Te,
    $,
    R,
    V,
    la,
    Qe,
    Xn
  ]);
  Na.current = Pa, d.useEffect(() => {
    Pa();
  }, [Pa]), d.useEffect(() => {
    if (u) return;
    const h = kn.current;
    if (!h) return;
    const _ = h.getContext("2d");
    if (!_) return;
    if (Ye.length === 0) {
      _.clearRect(0, 0, $, R);
      return;
    }
    const U = Ye.map((Fe) => Ze[Fe.clip.id]), ie = Nd($, R, U);
    if (_.clearRect(0, 0, $, R), !ie) return;
    const Y = typeof _.createImageData == "function" ? _.createImageData($, R) : new ImageData($, R);
    Y.data.set(ie.data), _.putImageData(Y, 0, 0);
  }, [u, Ye, Ze, $, R]), d.useEffect(() => {
    const h = Zn.current;
    if (!h) return;
    const _ = h.getContext("2d");
    if (!_) return;
    if (Ht) {
      const ie = bc({
        scene: Ht.scene,
        timeSec: Ht.localTimeSec,
        width: $,
        height: R
      });
      vs(_, ie);
      return;
    }
    if (bn) {
      const ie = gc({
        scene: bn.scene,
        timeSec: bn.localTimeSec,
        width: $,
        height: R
      });
      vs(_, ie);
      return;
    }
    if (kt) {
      const ie = vc({
        templateId: kt.templateId,
        timeSec: kt.localTimeSec,
        params: kt.params,
        width: $,
        height: R
      });
      vs(_, ie);
      return;
    }
    if (!Lt) {
      _.clearRect(0, 0, $, R);
      return;
    }
    const U = xc({
      templateId: Lt.templateId,
      timeSec: Lt.localTimeSec,
      params: Lt.params,
      width: $,
      height: R
    });
    vs(_, U);
  }, [Ht, bn, kt, Lt, $, R]);
  const lt = (h) => {
    const _ = ia.current;
    if (!_) return;
    const U = _.getBoundingClientRect();
    if (U.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (h - U.left) / U.width * 100))
    );
    T(ie);
  }, $n = (h) => {
    if (h.stopPropagation(), h.preventDefault(), rn.current = h.pointerId, $e(!0), typeof h.currentTarget.setPointerCapture == "function")
      try {
        h.currentTarget.setPointerCapture(h.pointerId);
      } catch {
      }
    lt(h.clientX);
  }, ss = (h) => {
    be && (rn.current !== null && typeof h.pointerId == "number" && h.pointerId !== rn.current || (h.stopPropagation(), lt(h.clientX)));
  }, Ia = (h) => {
    if (be && !(rn.current !== null && typeof h.pointerId == "number" && h.pointerId !== rn.current) && (h.stopPropagation(), rn.current = null, $e(!1), typeof h.currentTarget.releasePointerCapture == "function"))
      try {
        h.currentTarget.releasePointerCapture(h.pointerId);
      } catch {
      }
  }, ws = (h) => {
    if (!Gt || typeof h.button == "number" && h.button !== 0 || h.target instanceof Element && h.target.closest('[data-testid="split-compare-divider"]'))
      return;
    h.preventDefault(), Ct.current?.(), Ct.current = null;
    const _ = h.currentTarget, U = h.pointerId;
    if (pt.current = U, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(U);
      } catch {
      }
    const ie = h.clientX, Y = h.clientY, Fe = jt.x, Ie = jt.y, _e = (vn) => {
      const Hn = vn;
      if (pt.current !== null && typeof Hn.pointerId == "number" && Hn.pointerId !== pt.current || !Number.isFinite(Hn.clientX) || !Number.isFinite(Hn.clientY))
        return;
      const os = Hn.clientX - ie, ji = Hn.clientY - Y;
      En(Kn(Fe + os, Ie + ji));
    }, Re = () => {
      if (pt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", _e), window.removeEventListener("pointerup", Ge), window.removeEventListener("pointercancel", Ge), window.removeEventListener("blur", Ge)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(U);
        } catch {
        }
    }, Ge = (vn) => {
      vn.type !== "blur" && pt.current !== null && typeof vn.pointerId == "number" && vn.pointerId !== pt.current || (Ct.current = null, Re(), Un(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", _e), window.addEventListener("pointerup", Ge), window.addEventListener("pointercancel", Ge), window.addEventListener("blur", Ge)), Ct.current = Re, Un(!0);
  }, an = Math.max(0, Math.min(100, k)), za = Jr(a).length, Ms = Ne === "custom" && Er.some((h) => Math.abs(h - Ae) < 1e-4), Nt = Ne === "fit" ? "fit" : String(Ae), [Sa, Jn] = d.useState(!1), [La, Ha] = d.useState(!1), gn = ce ?? La, js = S === !0 && !Sa && !gn, is = () => {
    se ? se() : Ha((h) => !h);
  }, rs = {
    ...un ? {
      width: `${un.width}px`,
      height: `${un.height}px`
    } : {},
    ...Ne === "custom" ? {
      transform: `translate3d(${jt.x}px, ${jt.y}px, 0) scale(${Vn})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: re?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: Ne === "custom" && Ae <= wi,
                  onClick: () => Pn(Or(Vn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Nt,
                  onChange: (h) => {
                    const _ = h.target.value;
                    _ === "fit" ? Bn() : Pn(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Ne === "custom" && !Ms && /* @__PURE__ */ t.jsxs("option", { value: String(Ae), children: [
                      Math.round(Ae * 100),
                      "%"
                    ] }),
                    Er.map((h) => /* @__PURE__ */ t.jsxs("option", { value: String(h), children: [
                      Math.round(h * 100),
                      "%"
                    ] }, h))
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
                  disabled: Ne === "custom" && Ae >= Mi,
                  onClick: () => Pn(Or(Vn, "in")),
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
                  onClick: Bn,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${V ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": V,
                onClick: H,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !Z,
                onClick: E,
                children: Z ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${L ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": L,
                title: L ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => z?.(),
                children: L ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!za && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => J?.(),
            children: [
              "含未绑定占位分镜 (",
              za,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsxs(
            "div",
            {
              ref: sa,
              className: `aio-viewport-stage-box ${Gt ? "aio-viewport-pannable" : ""} ${xa ? "aio-viewport-panning" : ""} ${js ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${gn ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": gn,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (h) => h.stopPropagation(),
                    onDoubleClick: (h) => h.stopPropagation(),
                    onClick: (h) => {
                      h.stopPropagation(), is();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: ia,
                    className: `aio-viewport-frame aio-aspect-${pe.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-preview-zoom-mode": Ne,
                    "data-preview-zoom-scale": Vn.toFixed(2),
                    "data-preview-pan-x": String(jt.x),
                    "data-preview-pan-y": String(jt.y),
                    style: rs,
                    onDragOver: (h) => {
                      !De && J && h.dataTransfer.types.includes("Files") && h.preventDefault();
                    },
                    onDrop: (h) => {
                      !De && J && h.dataTransfer.files.length && (h.preventDefault(), J(Array.from(h.dataTransfer.files)));
                    },
                    onPointerDown: ws,
                    onDoubleClick: (h) => {
                      h.target instanceof Element && h.target.closest('[data-testid="split-compare-divider"]') || Bn();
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
                      De && !mt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: W?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : tn ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ t.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : $t ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: An,
                          width: $,
                          height: R,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": W?.metadata?.storyboard === !0 ? W.name : void 0,
                          "data-decoded-media": en,
                          "data-active-transition-preset": Pe?.transition.presetId ?? "",
                          hidden: !mt,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Ce ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: kn,
                          width: $,
                          height: R,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": Ye.length,
                          "data-overlay-clip-ids": Ye.map((h) => h.clip.id).join(","),
                          hidden: !De || Ye.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "canvas",
                        {
                          ref: Zn,
                          width: $,
                          height: R,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": Lt?.templateId ?? "",
                          "data-motion-window-mode": Lt?.mode ?? "",
                          hidden: !De,
                          "aria-hidden": "true"
                        }
                      ),
                      De && Pe && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${Pe.displayNameZh} ${Math.round(Pe.progress * 100)}%` : `Transition · ${Pe.displayNameEn} ${Math.round(Pe.progress * 100)}%`
                        }
                      ),
                      De && !Pe && Ht && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${Ht.titleZh}` : `Math Motion · ${Ht.titleEn}`
                        }
                      ),
                      De && !Pe && !Ht && bn && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${bn.titleZh}` : `3D · ${bn.titleEn}`
                        }
                      ),
                      De && !Pe && !Ht && !bn && kt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${kt.titleZh}` : `Motion Canvas · ${kt.titleEn}`
                        }
                      ),
                      De && !Pe && !Ht && !bn && !kt && Lt && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${Lt.nameZh}` : `Motion · ${Lt.nameEn}`
                        }
                      ),
                      De && Xt.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: wn > 2 ? {
                            WebkitLineClamp: wn,
                            fontSize: `${10.5 / wn}cqh`
                          } : void 0, children: Xt.map((h, _) => /* @__PURE__ */ t.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: h.style && /^#[0-9a-f]{6}$/i.test(h.style.color) ? h.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${h.id}`,
                              children: [
                                _ > 0 && /* @__PURE__ */ t.jsx("br", {}),
                                h.text
                              ]
                            },
                            h.id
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
                                className: `aio-layer-mask-pill ${Sa ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": Sa,
                                onPointerDown: (h) => h.stopPropagation(),
                                onDoubleClick: (h) => h.stopPropagation(),
                                onClick: (h) => {
                                  h.stopPropagation(), Jn((_) => !_);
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
                                onPointerDown: (h) => h.stopPropagation(),
                                onDoubleClick: (h) => h.stopPropagation(),
                                onClick: (h) => {
                                  h.stopPropagation(), K?.();
                                },
                                children: n === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      Sa && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ t.jsx("span", { className: "aio-layer-mask-badge", children: n === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((h) => h.metadata?.layerRole || h.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((h) => h.metadata?.layerRole || h.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      gn && /* @__PURE__ */ t.jsxs(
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
                      De && V && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${an}%)` },
                                children: /* @__PURE__ */ t.jsx(
                                  "canvas",
                                  {
                                    ref: Nn,
                                    width: Ar,
                                    height: Dr,
                                    className: "aio-preview-canvas aio-preview-canvas-after",
                                    "data-testid": "split-compare-after-canvas",
                                    hidden: !mt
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
                                "aria-valuenow": an,
                                tabIndex: 0,
                                style: { left: `${an}%` },
                                onMouseDown: (h) => h.stopPropagation(),
                                onDoubleClick: (h) => h.stopPropagation(),
                                onPointerDown: $n,
                                onPointerMove: ss,
                                onPointerUp: Ia,
                                onPointerCancel: Ia,
                                onKeyDown: (h) => {
                                  h.key === "ArrowLeft" ? (h.preventDefault(), T(Math.max(0, an - 5))) : h.key === "ArrowRight" && (h.preventDefault(), T(Math.min(100, an + 5)));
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
          De && V && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: an,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (h) => T(Number(h.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              an,
              "%）"
            ] })
          ] })
        ] }),
        $t && !nn && /* @__PURE__ */ t.jsx(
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
              Math.max(1, Xe.attempt),
              "/",
              ys,
              " 次）"
            ] })
          }
        ),
        nn && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsx("span", { children: nn.messageZh }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: _t,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !At && (de.status === "blocked" || de.status === "error") && /* @__PURE__ */ t.jsxs(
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
                  onClick: ue,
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
                disabled: !F,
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
                disabled: !O,
                title: "重做 (Cmd+Shift+Z)",
                onClick: G,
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
                className: `btn btn-secondary btn-compact ${At ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": At,
                "aria-label": At ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: At ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => Oa((h) => !h),
                children: At ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              vd,
              {
                subscribePlayhead: I,
                getPlayhead: C,
                fallbackPlayhead: Te
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((h) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${pe === h ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${h}`,
              onClick: () => q(h),
              children: h
            },
            h
          )) })
        ] })
      ]
    }
  );
}), Cd = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Ud({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: c, audition: o, openSettings: p, focusPrompt: g }) {
  const [f, m] = d.useState(!1), [v, b] = d.useState([]), [N, I] = d.useState(""), C = d.useRef(null);
  d.useEffect(() => {
    g && C.current?.focus();
  }, [g]);
  const [S, F] = d.useState(5), [O, Z] = d.useState("480p"), [V, k] = d.useState("16:9"), [P, L] = d.useState(!1), [z, J] = d.useState({}), [w, y] = d.useState(), [A, M] = d.useState(!1), [G, E] = d.useState(), H = e.modelPoolConfig ?? tc, T = d.useMemo(() => nc(H.customFalEndpoints).filter((q) => q.modality === "video" && H.enabledModelIds.includes(q.modelId)), [H]), K = n?.id ?? "new-shot", le = d.useMemo(() => {
    const q = v.filter(($e) => T.some((Ne) => Ne.modelId === $e)), be = ($e) => z[$e]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: K,
      prompt: N.trim(),
      endpointIds: (q.length ? q : T.slice(0, 1).map(($e) => $e.modelId)).slice(0, f ? 3 : 1),
      dispatchMode: f ? "multi_model" : "single",
      durationSec: S,
      resolution: O,
      aspectRatio: V,
      audio: P,
      startImageUrl: z.startImageUrl?.trim() || void 0,
      endImageUrl: z.endImageUrl?.trim() || void 0,
      videoUrl: z.videoUrl?.trim() || void 0,
      referenceImageUrls: be("referenceImageUrls"),
      referenceVideoUrls: be("referenceVideoUrls"),
      referenceAudioUrls: be("referenceAudioUrls")
    };
  }, [N, T, v, f, K, e.id, S, O, V, P, z]);
  d.useEffect(() => {
    if (!s || !a || !i || !le.prompt || !le.endpointIds.length || !le.durationSec || le.durationSec < 2 || le.durationSec > 45) return;
    let q = !0;
    const be = setTimeout(() => {
      i(le).then(($e) => {
        q && y({ request: le, quote: $e });
      }).catch(() => {
        q && y({ request: le, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      q = !1, clearTimeout(be);
    };
  }, [s, a, i, le, e.costLedger, e.budgetGuard]);
  const ce = w?.request === le ? w.quote : void 0, se = ce?.ok ? ce.reservedCostUsd : ce?.estimatedCostUsd, re = e.tracks.filter((q) => q.kind === "take-candidates").flatMap((q) => q.clips.flatMap((be) => be.takes.filter(($e) => $e.mediaRef.metadata?.gatewayProviderId === "fal").map(($e) => ({ carrier: be, take: $e })))), pe = async () => {
    if (!(A || !ce?.ok)) {
      M(!0), E(void 0);
      try {
        E(await r({ ...le, confirmedMaxCostUsd: ce.reservedCostUsd }));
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
      /* @__PURE__ */ t.jsx("textarea", { ref: C, value: N, maxLength: 4e3, disabled: A, onChange: (q) => I(q.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: A, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: f, onChange: (q) => m(q.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: f,
            value: f ? [...le.endpointIds] : le.endpointIds[0] ?? "",
            onChange: (q) => b(Array.from(q.target.selectedOptions, (be) => be.value).slice(0, 3)),
            children: [
              !T.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              T.map((q) => /* @__PURE__ */ t.jsx("option", { value: q.modelId, children: q.displayName }, q.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: S, onChange: (q) => F(Number(q.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: O, onChange: (q) => Z(nr.parse(q.target.value)), children: nr.options.map((q) => /* @__PURE__ */ t.jsx("option", { children: q }, q)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: V, onChange: (q) => k(ar.parse(q.target.value)), children: ar.options.map((q) => /* @__PURE__ */ t.jsx("option", { children: q }, q)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: P, onChange: (q) => L(q.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Cd.map(([q, be]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          be,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: z[q] ?? "",
              placeholder: q.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: ($e) => J({ ...z, [q]: $e.target.value })
            }
          )
        ] }, q))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        se !== void 0 && `预占 $${se.toFixed(2)} · `,
        ce?.ok ? "预算充足" : ce?.messageZh ?? "填写生成参数后显示预算与费用。",
        ce?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pe(), disabled: !ce?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (A || G) && /* @__PURE__ */ t.jsx("p", { role: "status", children: A ? "正在生成并下载候选镜头…" : G?.messageZh }),
    G?.lanes?.filter((q) => !q.ok).map((q) => /* @__PURE__ */ t.jsxs("small", { children: [
      q.endpointId,
      "：",
      q.errorMessage ?? "生成失败"
    ] }, q.endpointId)),
    re.map(({ carrier: q, take: be }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: be.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => o(q.id, be.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(be.id), children: "采用到主轨 V1" })
    ] }, be.id))
  ] });
}
export {
  Bd as A,
  Dd as B,
  Ud as F,
  kl as G,
  Pd as M,
  Ll as N,
  Hd as P,
  _d as S,
  Vl as V,
  $d as a,
  zs as b,
  Il as c,
  Ad as d,
  Ic as e,
  Cl as f,
  Cs as g,
  Rd as h,
  cr as i,
  Zs as j,
  Fd as k,
  je as l,
  Ed as m,
  no as n,
  Ld as o,
  jd as p,
  Od as q,
  or as r,
  zd as s,
  Mc as t,
  Td as u,
  mi as v,
  Zl as w,
  Lr as x,
  Hr as y
};
