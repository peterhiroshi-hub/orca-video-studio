/* Bundled offline from IcestoneTech/video-studio-core@14d7b6911b82eefa63ad43d89b2c0048de8ee8be (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as _a, B as pe, y as ys, Z as ns, o as Or, u as Br, createRationalTime as un, D as Xi, w as Va, getProjectTimelines as ks, getActiveTimelineId as Ns, _ as aa, $ as Pr, a0 as Lr, createTimeRange as Qs, a1 as qa, a2 as ei, a3 as ti, a4 as zr, a5 as Hr, a6 as Wr, a7 as Ur, a8 as ni, a9 as Zr, BROADCAST_MENTION_ALIASES as Vr, aa as qr, ab as Kr, ac as Gr, isBuiltinDirectorSkillId as ai, ad as Xr, z as Qt, ae as Jr, af as Yr, ag as Qr, E as si, getMathExplainerTemplate as ii, e as eo, d as to, ah as no, ai as ao, H as ri, i as oi } from "./core-schema.js";
import { A as so, s as io, C as ro, a as oo, b as co, c as lo, M as uo } from "./workbench-modals.js";
import { c as mo, a as ho, e as Ji, N as fo, r as as, C as po, b as ss, W as bo, p as go, d as vo, f as Wa, g as xo, h as yo, i as ko, j as ci, k as No, l as Co, m as Io, n as So } from "./ovs-engines.js";
const wo = mo();
function Ka(e) {
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...wo])
    t.has(a.id) || (t.add(a.id), s.push(a));
  return s;
}
function li(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Ji(e) };
  } catch (t) {
    return t instanceof fo ? {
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
function di() {
  return new bo();
}
function Cl(e) {
  return go(e);
}
function Yi(e, t, s) {
  const a = e ? t?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? t?.[s.fromSeed] : a, r = s?.toSeed ? t?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function Cs(e, t, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = ho(t, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = t, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(t, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const l = t * 0.075, f = t - 2 * l, v = Math.min(t, s);
  r.save(), r.beginPath(), r.rect(l, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${_a(e.timelineStart)} · ${pe(e.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: u } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = m.length - 1, p = m[g] + u;
    if (r.measureText(p).width <= f) m[g] = p;
    else if (g === 0 && m[g] && r.measureText(u).width <= f) m.push(u.trimStart());
    else {
      let k = m[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > f; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const I = Array.from(new Intl.Segmenter().segment(k || p.trimEnd()), (C) => C.segment);
      for (; I.length && r.measureText(I.join("") + "…").width > f; ) I.pop();
      m[g] = I.join("") + "…";
      break;
    }
  }
  return m.forEach((u, g) => r.fillText(u, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + m.length * 0.092), f), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
}
function ui(e) {
  const t = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = Yi(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : Cs(e.activeClip, t, s);
  if (r) {
    const f = { graph: e.graph, sourceFrame: r, luts: Ka(e.luts) };
    return e.renderer?.renderFrame(f) ?? as(f, e.capability);
  }
  if (!i)
    return {
      frame: ss(t, s, [10, 14, 24, 255]),
      plan: Ji(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? po,
      renderTimeMs: 0
    };
  const { source: o } = i, l = Ka(e.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : ss(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : ss(t, s, [10, 14, 24, 255]), m = e.graph.nodes.find((g) => g.kind === "output"), u = m ? e.graph.edges.find((g) => g.toNodeId === m.id) : void 0;
    if (m && u) {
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
            position: { x: m.position.x - 120, y: m.position.y },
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
          ...e.graph.edges.filter((p) => p.id !== u.id),
          {
            id: "__tr_e_primary",
            fromNodeId: u.fromNodeId,
            fromPort: u.fromPort,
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
            toNodeId: m.id,
            toPort: u.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: g,
        sourceFrame: f,
        secondarySources: { secondary: v },
        luts: l
      }) : as(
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
  }) : as(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: l
    },
    e.capability
  );
}
function Qi(e) {
  return ys(e.tracks).all.filter((t) => t.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(t.mediaRef.uri));
}
function Il(e, t) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!t) {
      a(void 0);
      return;
    }
    let l = !0;
    const f = ys(e.tracks).all, v = /* @__PURE__ */ new Set();
    return Promise.all(f.map(async (m) => {
      if (m.mediaRef.kind === "missing") v.add(m.id);
      else try {
        await t(m.mediaRef.uri);
      } catch {
        v.add(m.id);
      }
    })).then(() => {
      l && a({ project: e, ids: v });
    }), () => {
      l = !1;
    };
  }, [e, t]);
  const { video: i, all: r } = ys(e.tracks), o = t && s?.project === e ? r.filter((l) => s.ids.has(l.id)) : Qi(e);
  return {
    pending: !!t && s?.project !== e,
    empty: !i.length,
    missing: o,
    draftLabel: o.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Sl = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let As = null;
function Ds(e, t = {}) {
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
function Mo(e, t, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (u) => u.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (u, g) => u + g.clips.length,
    0
  ), l = e.tracks.reduce((u, g) => u + g.clips.length, 0);
  if (t === "otio") {
    const u = mi(e, "otio", s);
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
          manifest: u,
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
        { label: "Schema", value: `OTIO ${u.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (t === "fcpxml") {
    const u = mi(e, "fcpxml", s);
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
          manifest: u,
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
  const f = Ds(e, s.localRender), v = s.alphaMode ?? "none", m = s.outputDir ?? ".work/renders";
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
        outputDir: m,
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
function is(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : As;
  if (!a)
    return Mo(e, t, s);
  const i = `${e.id}-rev${e.revision}`;
  if (t === "otio") {
    const u = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = a.validateOtioDocument(u.json);
    return {
      format: t,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: u.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
      warnings: u.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (t === "fcpxml") {
    const u = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = a.validateFcpxmlDocument(
      u.xml,
      e
    );
    return {
      format: t,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: u.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((p) => `${p.path}: ${p.message}`),
      warnings: u.warnings,
      metrics: [
        { label: "Resources", value: String(u.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            u.summary.committedVideoClips + u.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(u.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(u.summary.excludedUnadoptedTakes)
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
    const u = s.captureOverlayAssets(e, r, { outputDir: o });
    u && typeof u == "object" && !("then" in u && typeof u.then == "function") && (l = u);
  }
  const f = l !== void 0 && Object.keys(l).length > 0, v = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...f ? { commercialMotionOverlayMap: l } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), m = [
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
    content: m.join(`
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
async function wl(e, t, s = {}) {
  if (t === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return is(e, t, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : As, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Ds(e, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return is(e, t, {
      ...s,
      overlayAssets: l
    });
  }
  return is(e, t, s);
}
function mi(e, t, s = {}) {
  const a = s.id ?? `exp_${t}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return ns.parse({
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
    return ns.parse({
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
  const r = s.provider !== void 0 ? s.provider : As, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Ds(e, s.localRender);
  return ns.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const fa = 0.25, pa = 8, rs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function jo(e, t) {
  const s = Va(e), a = Va(t);
  return s.num === a.num && s.den === a.den;
}
function Is(e, t) {
  return jo(e.rate, t) ? { value: e.value, rate: t } : Xi(e, t, "nearest");
}
function Ml(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const s = t.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Un(e, t) {
  return Is(e.sourceRange.duration, t).value;
}
function To(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Un(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function hi(e, t) {
  if (t === "in")
    return rs.find((a) => a > e + 1e-6) ?? pa;
  for (let s = rs.length - 1; s >= 0; s--) {
    const a = rs[s];
    if (a < e - 1e-6)
      return a;
  }
  return fa;
}
function _o(e) {
  const t = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Is(i.time, t);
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
        const r = Is(i.sourceRange.duration, t);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || Or(o.time, r) > 0) continue;
          const l = Br(i.timelineStart, o.time, t);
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
function Ro(e, t, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(t)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, l = Math.max(1, Math.round(r * o)), f = [4, 5, 3, 2].find(
    (g) => l >= g && l % g === 0
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), m = [];
  let u = -1;
  for (let g = 0; g <= a; g += l) {
    g !== u && (m.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: _a(un(g, t)),
      isMajor: !0
    }), u = g);
    for (let p = 1; p < v; p += 1) {
      const k = f ? g + l / f * p : g + Math.round(l * p / v);
      k <= u || k >= g + l || k > a || (m.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), u = k);
    }
  }
  return m;
}
function Eo(e, t = 48) {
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
const $o = 550, Ao = 320, os = 1800, fi = 8e3, Ss = 40, cs = 864e5, Ua = 9e4, pi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ba = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ls = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Fs(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Do(e) {
  const t = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(t), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(t, s);
  if (a) return t;
  if (i) return s;
}
function er(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function tr(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function ds(e, t) {
  if (tr(e)) return e;
  const s = `${e} ${t ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : pi[Fs(e) % pi.length];
}
function us(e) {
  return tr(e) ? aa[e].colorHex : ba[Fs(e) % ba.length];
}
const bi = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function nr(e) {
  let t = e.trim().toLowerCase();
  for (; bi.test(t); )
    t = t.replace(bi, "");
  return t;
}
const ws = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Fo = {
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
}, Oo = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Bo = /* @__PURE__ */ new Set([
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
]), Ms = [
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
], Po = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Lo = /(https?:\/\/)[^/@\s]+@/gi, zo = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ms = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function Ho(e) {
  ms.lastIndex = 0;
  let t;
  const s = [];
  for (; (t = ms.exec(e)) !== null; ) {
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
    s.push({ start: r, end: o }), ms.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function js(e) {
  return Ho(
    e.replace(Lo, "$1[redacted]@").replace(Po, "[redacted]")
  ).replace(zo, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function ar(e, t, s = 0) {
  for (const a of Ms) {
    const i = e[a];
    if (typeof i == "string") {
      const r = js(i);
      r && (t[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (t[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && ar(
        i,
        t,
        s + 1
      );
    }
}
function Ts(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (ar(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of Ms) {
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
        return Ts(i);
    } catch {
    }
  const s = {}, a = ws.exec(t);
  a && (s.targetAnchor = a[1]);
  for (const i of Ms) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t);
    if (o && o[2]) {
      const l = js(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? Ts(s) : t.startsWith("{") || t.startsWith("[") ? "" : js(t).slice(0, 200);
}
function Wo(e) {
  if (!e) return null;
  const t = ws.exec(e);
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
    const p = s?.[g];
    return typeof p == "string" && p.trim() ? p.trim() : new RegExp(
      `(?:\\b|")${g}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(e)?.[2]?.trim();
  }, r = i("targetAnchor") ?? i("anchor");
  if (r && ws.test(r))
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
  const m = i("zone");
  return m === "preview" || m === "split_compare" || m === "pro_inspector" || m === "timeline_tabs" ? `zone:${m}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function gi(e, t) {
  if (!e) return null;
  const s = nr(e);
  if (!s || Bo.has(s))
    return null;
  const a = Wo(t), i = Fo[s];
  if (i)
    return a ?? i;
  if (!Oo.has(s))
    return null;
  if (a) return a;
  const r = (t ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Nn(e, t = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= t ? s : `${s.slice(0, t - 1)}…`;
}
function vi(e, t, s) {
  const a = s ? nr(s) : void 0, i = {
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
    return Nn(o, 16);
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
function Uo(e) {
  if (e.length <= 1) return [...e];
  const t = [...e].sort((r, o) => er(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of t)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Fs(r.botId) % ba.length;
    let l = r.colorHex;
    for (let f = 0; f < ba.length; f++) {
      const v = ba[(o + f) % ba.length];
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
function Zo(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Vo(e) {
  if (e.length <= 1) return [...e];
  const t = /* @__PURE__ */ new Map();
  for (const s of e)
    t.set(s.displayNameZh, (t.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (t.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Zo(s.botId)}`
  });
}
function ja(e) {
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
      (r, o) => er(e[r].botId, e[o].botId)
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
      const l = ls[o % ls.length], f = Math.floor(o / ls.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), m = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Vo(Uo(s));
}
const qo = {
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
function Ga(e, t, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, t)))
  };
}
function Ko(e, t, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Ga(360 + t * 110 + r * 80, 555 + o * 24, s, a);
  const l = qo[e] ?? { x: 480 + t * 90, y: 260 };
  return Ga(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function Go(e, t, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = t.targetAnchor.replace(/"/g, '\\"'), o = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const l = e.getBoundingClientRect(), f = o.getBoundingClientRect();
      if (f.width > 0 && f.height > 0) {
        const v = t.relativeOffset?.x ?? 0.5, m = t.relativeOffset?.y ?? 0.5;
        let u = f.left - l.left + f.width * v, g = f.top - l.top + f.height * m;
        const p = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (p) {
          const k = p.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const I = k.left - l.left + 12, C = Math.max(
              I,
              k.right - l.left - 36
            );
            u = Math.max(I, Math.min(C, u));
            const S = k.top - l.top + 8, O = Math.max(
              S,
              k.bottom - l.top - 24
            );
            g = Math.max(S, Math.min(O, g));
          }
        }
        return Ga(u, g, a, i);
      }
    }
  }
  return Ko(
    t.targetAnchor,
    s,
    a,
    i,
    t.relativeOffset
  );
}
function sr(e, t) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return t - s <= a;
}
function Xo(e, t, s) {
  const a = ja(
    e.filter((m) => sr(m, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let m = 0; m < a.length; m++) {
    const u = a[m];
    let { x: g, y: p } = Go(t, u, m, r, o);
    for (let k = 0; k < 6 && v.some(
      (S) => Math.abs(S.point.x - g) < 156 && Math.abs(S.point.y - p) < 42
    ); k++) {
      const C = g + 164;
      C <= l ? g = C : (g = Math.max(12, g - 164), p = Math.min(f, Math.max(12, p + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: Ga(g, p, r, o) });
  }
  return v;
}
function jl(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ja(s);
  if (s.length === 0) return ja(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return ja(Array.from(i.values()));
}
function xi(e) {
  const t = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    t[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${t[a.kind]}`);
  }
  return s;
}
const Jo = [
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
], Yo = [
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
function yi(e, t, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(t?.[a]))
      return !0;
  return !1;
}
function Tl(e, t) {
  const s = [], a = {};
  let i = 0;
  const r = ks(e), o = ks(t), l = new Map(r.map((y) => [y.id, y])), f = new Map(o.map((y) => [y.id, y])), v = Ns(e), m = Ns(t), u = v !== m;
  let g = !1;
  for (const y of o) {
    const D = l.get(y.id);
    D ? D.name !== y.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Nn(y.name, 8)}`
    }) : (y.id === m && (g = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Nn(y.name, 8)}`
    }));
  }
  for (const y of r)
    f.has(y.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Nn(y.name, 8)}`
    });
  if (u && !g) {
    const y = f.get(m);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Nn(y?.name ?? m, 8)}`
    });
  }
  const p = u ? l.get(m) : void 0, k = u ? p?.tracks ?? [] : e.tracks, I = e.nodeGraphs, C = new Map(
    k.map((y) => [y.id, y])
  ), S = /* @__PURE__ */ new Map();
  for (const y of k)
    for (const D of y.clips)
      S.set(D.id, D);
  const O = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Set();
  for (const y of t.tracks)
    for (const D of y.clips) {
      O.set(D.id, D);
      for (const M of D.subtitleCues)
        G.add(M.id);
    }
  const J = xi(t.tracks), E = xi(k), N = new Map(
    I.map((y) => [y.id, y])
  ), W = new Map(
    t.nodeGraphs.map((y) => [y.id, y])
  );
  for (const y of t.tracks) {
    const D = C.get(y.id), M = J.get(y.id) ?? "V1", X = `track:${M}`;
    !D && y.clips.length === 0 && (a[y.id] = i++, s.push({
      targetId: y.id,
      maskTargetId: y.id,
      targetAnchor: X,
      role: y.kind === "audio" ? "audio-beat-bot" : y.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${M}`
    }));
    for (const _ of y.clips) {
      const H = S.get(_.id);
      if (y.kind === "subtitle") {
        const Me = new Map(
          (H?.subtitleCues ?? []).map((be) => [be.id, be])
        );
        for (const be of _.subtitleCues) {
          const Nt = Me.get(be.id);
          !H || !Nt ? (a[be.id] = i++, s.push({
            targetId: be.id,
            maskTargetId: be.id,
            targetAnchor: `clip:${be.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (be.text !== Nt.text || JSON.stringify(be.range) !== JSON.stringify(Nt.range)) && s.push({
            targetId: be.id,
            targetAnchor: `clip:${be.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (H)
          for (const be of H.subtitleCues)
            G.has(be.id) || s.push({
              targetId: `deleted:${be.id}`,
              targetAnchor: X,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Nn(be.text, 8)}`
            });
        continue;
      }
      if (!H) {
        a[_.id] = i++;
        const Me = Nn(_.name, 10);
        y.kind === "audio" ? s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Me}`
        }) : y.kind === "take-candidates" ? s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Me}`
        }) : s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Me}`
        });
        continue;
      }
      const j = Nn(_.name, 10), B = JSON.stringify(_.mediaRef) !== JSON.stringify(H.mediaRef) || _.activeTakeId !== H.activeTakeId || JSON.stringify(_.takes) !== JSON.stringify(H.takes), se = JSON.stringify(_.transitionIn) !== JSON.stringify(H.transitionIn) || JSON.stringify(_.transitionOut) !== JSON.stringify(H.transitionOut), ne = JSON.stringify(_.motion3D) !== JSON.stringify(H.motion3D) || JSON.stringify(_.metadata?.commercialMotion) !== JSON.stringify(H.metadata?.commercialMotion) || JSON.stringify(_.metadata?.programmaticMotion) !== JSON.stringify(H.metadata?.programmaticMotion), Y = yi(
        H.metadata,
        _.metadata,
        Jo
      ) || JSON.stringify(_.beatMarkers) !== JSON.stringify(H.beatMarkers), ce = (Me) => Me ? Me.nodes.filter(
        (be) => be.kind !== "color_grade" && be.kind !== "lut_3d"
      ) : null, me = _.nodeGraphId !== H.nodeGraphId || JSON.stringify(
        H.nodeGraphId ? ce(N.get(H.nodeGraphId)) : null
      ) !== JSON.stringify(
        _.nodeGraphId ? ce(W.get(_.nodeGraphId)) : null
      ), K = JSON.stringify(_.postprocessing) !== JSON.stringify(H.postprocessing) || JSON.stringify(_.mathExplainer) !== JSON.stringify(H.mathExplainer) || yi(
        H.metadata,
        _.metadata,
        Yo
      ) || me, de = _.name !== H.name, Ce = JSON.stringify(_.timelineStart) !== JSON.stringify(H.timelineStart) || JSON.stringify(_.sourceRange) !== JSON.stringify(H.sourceRange) || _.enabled !== H.enabled || JSON.stringify(_.markers) !== JSON.stringify(H.markers);
      if (B || se || ne || Y || K || de || Ce) {
        let Me = y.kind === "audio" ? "audio-beat-bot" : "director-bot", be = `调整 ${j}`;
        B ? (Me = y.kind === "audio" ? "audio-beat-bot" : "director-bot", be = `替换镜头 ${j}`) : se ? (Me = "edit-export-bot", be = "添加转场动效") : ne ? (Me = "edit-export-bot", be = "应用动效参数") : Y ? (Me = "audio-beat-bot", be = `调整音频 ${j}`) : K ? (Me = "visual-grade-bot", be = `调整效果 ${j}`) : de && (Me = "director-bot", be = `重命名 ${j}`), s.push({
          targetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: Me,
          kind: "modify",
          actionBubbleZh: be
        });
      }
    }
  }
  for (const y of k) {
    if (y.kind === "subtitle") continue;
    const D = J.get(y.id) ?? E.get(y.id) ?? "V1";
    for (const M of y.clips)
      O.has(M.id) || s.push({
        targetId: `deleted:${M.id}`,
        targetAnchor: `track:${D}`,
        role: y.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Nn(M.name, 10)}`
      });
  }
  const z = /* @__PURE__ */ new Map();
  for (const y of I)
    for (const D of y.nodes)
      (D.kind === "color_grade" || D.kind === "lut_3d") && z.set(`${y.id}:${D.id}`, D.params);
  let te = !1, U = JSON.stringify(e.luts) !== JSON.stringify(t.luts), w = U ? "应用 LUT 调色" : "更新调色";
  for (const y of t.nodeGraphs)
    for (const D of y.nodes) {
      if (D.kind !== "color_grade" && D.kind !== "lut_3d") continue;
      const M = z.get(`${y.id}:${D.id}`);
      if (JSON.stringify(M) !== JSON.stringify(D.params)) {
        if (te = !0, D.kind === "lut_3d")
          U = !0, w = "应用 LUT 调色";
        else if (D.kind === "color_grade") {
          const X = Number(D.params.temperature ?? 0), _ = Number(M?.temperature ?? 0);
          X > _ ? w = "应用暖色调" : X < _ ? w = "应用冷色调" : U || (w = "调整调色参数");
        }
      }
    }
  return (te || U) && s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    kind: "zone",
    actionBubbleZh: w
  }), t.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(t.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    kind: "zone",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function Sa(e, t, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : aa[t].displayNameZh;
}
function ki(e) {
  const t = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return t ? `✓ 已落轨 ${Nn(t, 12)}` : "✓ 已落轨";
}
function Ni(e, t = Ss) {
  if (e.length <= t) return e;
  const s = t - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const l of i)
    l.maskTargetIds ? o.push(...l.maskTargetIds) : l.maskTargetId && o.push(l.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class _l {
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
    const i = Ts(
      t.argsPreview ?? t.detail
    ), r = i || t.label, o = gi(t.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((u) => u.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = ds(a, f), m = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: t.displayName,
      role: v,
      targetAnchor: o,
      actionBubbleZh: vi(
        t.label ?? i,
        v,
        t.toolName
      ),
      timestampMs: t.timestampMs ?? m
    }), this.recompute(m, s);
  }
  startChoreography(t, s, a = !0) {
    if (this.disposed || t.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(t.steps, s);
    if (this.activeChoreo) {
      const m = this.activeChoreo;
      s?.bots?.length && (m.actor = {
        ...m.actor ?? {},
        bots: s.bots
      });
      const u = m.phase === "dwelling", g = m.steps.length, p = [...m.steps];
      let k = Object.keys(m.enteringTargets).length;
      for (const I of r) {
        const S = (I.maskTargetIds ?? (I.maskTargetId ? [I.maskTargetId] : [])).filter(
          (G) => !m.revealedSet.has(G) && m.activeTargetId !== G
        );
        if (!(p.slice(m.stepIndex).some(
          (G) => G.targetId === I.targetId && G.kind === I.kind && G.actionBubbleZh === I.actionBubbleZh
        ) && S.length === 0)) {
          for (const G of S)
            m.pendingSet.add(G), m.enteringTargets[G] === void 0 && (m.enteringTargets[G] = k++);
          p.push({
            ...I,
            maskTargetId: S[0],
            maskTargetIds: S.length > 0 ? S : void 0
          });
        }
      }
      if (p.length === g)
        return;
      if (p.length > Ss) {
        const I = p.slice(0, m.stepIndex + 1), C = Ni(
          p.slice(m.stepIndex + 1),
          Math.max(1, Ss - I.length)
        );
        m.steps = [...I, ...C];
      } else
        m.steps = p;
      u && g < m.steps.length && (m.phase = "stepping", m.dwellStartedAtMs = void 0, m.stepIndex = g, this.activateCurrentStep(m), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Ni([...r]), l = { ...t.enteringTargets }, f = /* @__PURE__ */ new Set();
    for (const m of o) {
      const u = m.maskTargetIds ?? (m.maskTargetId ? [m.maskTargetId] : []);
      for (const g of u)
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
          actorDisplayName: Sa(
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
          actorDisplayName: l.displayName ?? Sa(l.botId, o.role, void 0, r)
        };
      const f = r.find(
        (v) => v.origin === "orca_real_bot" && ds(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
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
      const v = Math.max(120, fi - i);
      return Math.min(os, v);
    }
    const r = Math.max(1, a - t.stepIndex), o = Math.max(
      r * 40,
      fi - os - i
    ), l = Math.floor(o / r), f = a > 8 ? Ao : $o;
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
      const m = l.turnTrace?.activitySteps ?? [], u = l.turnTrace?.toolCalls ?? [], g = [...m].reverse().find((W) => W.kind === "tool" && W.state === "running"), p = [...u].reverse().find((W) => W.status === "running");
      if (!g && !p) continue;
      const k = g?.toolName ?? p?.toolName, I = g?.detail ?? p?.argsPreview ?? g?.label ?? p?.outputSummary, C = gi(k, I);
      if (!C) continue;
      const S = Do(l);
      if (S === void 0) continue;
      const O = Math.min(S, t);
      if (!f && t - O > Ua) continue;
      const G = i.get(o), J = G ? `${G.role ?? ""} ${G.displayName}` : void 0, E = ds(o, J), N = f?.state === "working";
      r.set(o, {
        botId: o,
        role: E,
        displayNameZh: Sa(
          o,
          E,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: us(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: vi(
          g?.label ?? I,
          E,
          k
        ),
        updatedAtIso: N ? new Date(t).toISOString() : new Date(O).toISOString(),
        ttlMs: N ? cs : Ua
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || t - l.timestampMs > Ua || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Sa(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: us(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, t)).toISOString(),
        ttlMs: f?.state === "working" ? cs : Ua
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
      const p = s.steps[g], k = !!o && o !== "bot" && (p.role === f || s.steps.length === 1), I = p.actorBotId ?? (k ? o : p.role);
      v.set(I, p);
    }
    const m = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), u = [];
    for (const [g, p] of v.entries()) {
      const k = Sa(
        g,
        p.role,
        p.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), I = g === m, C = i && I || i ? ki(p.actionBubbleZh) : p.actionBubbleZh;
      u.push({
        botId: g,
        role: p.role,
        displayNameZh: k,
        colorHex: us(g),
        status: "working",
        targetAnchor: p.targetAnchor,
        relativeOffset: I && p.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? os : cs
      });
    }
    return u;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = ja(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, m = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], u = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(m);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = m, s && u && this.onChange();
  }
}
const ir = "ovs.workbench.layout.v1", rr = 356, ea = 304, Qo = 580, or = 312, ta = 240, ec = 540, cr = 260, hs = 168, tc = 52, Ta = 8, lr = 42, nc = 360, ac = 260, sc = 300, dr = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Lt(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function ur(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function ic(e, t, s) {
  const a = (t ? Ta : 0) + (s ? Ta : 0), o = (t ? ea : 0) + (s ? ta : lr) + a, l = Math.min(
    nc,
    Math.max(ac, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function fs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? Ta : 0) + (l ? Ta : 0), v = ic(
    i,
    o,
    l
  ), m = Math.max(
    180,
    Math.min(Qo, Math.floor(i * 0.45))
  ), u = Math.max(
    180,
    Math.min(ec, Math.floor(i * 0.4))
  );
  let g, p, k, I, C, S;
  if (o && l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    ), te = Math.min(ea, m), U = Math.min(ta, u);
    g = Lt(s.leftHubWidth, te, m), p = Lt(
      s.rightDrawerWidth,
      U,
      u
    );
    let w = g + p - z;
    if (w > 0) {
      const M = Math.max(0, p - U), X = Math.min(w, M);
      p -= X, w -= X;
    }
    if (w > 0) {
      const M = Math.max(0, g - te), X = Math.min(w, M);
      g -= X, w -= X;
    }
    if (w > 0) {
      const M = Math.min(w, Math.max(0, p - 160));
      p -= M, w -= M;
    }
    if (w > 0) {
      const M = Math.min(w, Math.max(0, g - 180));
      g -= M, w -= M;
    }
    if (w > 0) {
      const M = Math.min(w, p);
      p -= M, w -= M, g = Math.max(0, g - w);
    }
    const y = Math.max(
      0,
      Math.floor(i - p - f - v)
    ), D = Math.max(
      0,
      Math.floor(i - g - f - v)
    );
    I = Math.max(g, Math.min(m, y)), k = Math.min(ea, I), S = Math.max(p, Math.min(u, D)), C = Math.min(ta, S);
  } else if (o) {
    const z = Math.max(
      0,
      Math.floor(
        i - lr - f - v
      )
    );
    I = Math.max(
      Math.min(ea, z),
      Math.min(m, z)
    ), k = Math.min(ea, I), g = Lt(s.leftHubWidth, k, I), S = u, C = Math.min(ta, S), p = Lt(s.rightDrawerWidth, C, S);
  } else if (l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    );
    S = Math.max(
      Math.min(ta, z),
      Math.min(u, z)
    ), C = Math.min(ta, S), p = Lt(s.rightDrawerWidth, C, S), I = m, k = Math.min(ea, I), g = Lt(s.leftHubWidth, k, I);
  } else
    I = m, k = Math.min(ea, I), g = Lt(s.leftHubWidth, k, I), S = u, C = Math.min(ta, S), p = Lt(s.rightDrawerWidth, C, S);
  const O = tc + Ta, G = Math.max(
    0,
    Math.floor(r - O - hs)
  ), J = Math.min(
    sc,
    G
  ), E = Math.max(
    hs,
    Math.floor(r - O - J)
  ), N = Math.min(hs, E), W = Lt(
    s.timelineHeight,
    N,
    E
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: p,
    timelineHeight: W,
    bounds: {
      leftMin: k,
      leftMax: I,
      rightMin: C,
      rightMax: S,
      timelineMin: N,
      timelineMax: E
    }
  };
}
function rc() {
  const e = {
    leftHubWidth: rr,
    rightDrawerWidth: or,
    timelineHeight: cr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const t = window.localStorage.getItem(ir);
    if (!t) return e;
    const s = JSON.parse(t);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, l = ur(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
function oc(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ir,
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
function Ci() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, t = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: t };
}
function Rl(e, t) {
  const s = t?.leftHubActive ?? !0, a = t?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => rc()
  ), [o, l] = c.useState(() => Ci()), [f, v] = c.useState("none"), [m, u] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const X = () => {
      const j = e.current?.getBoundingClientRect(), B = Ci(), se = j && Number.isFinite(j.width) && j.width > 0 ? Math.round(j.width) : B.width, ne = j && Number.isFinite(j.height) && j.height > 0 ? Math.round(j.height) : B.height;
      l(
        (Y) => Y.width === se && Y.height === ne ? Y : { width: se, height: ne }
      );
    };
    X(), window.addEventListener("resize", X);
    let _ = null;
    return typeof ResizeObserver < "u" && e.current && (_ = new ResizeObserver((H) => {
      const j = H[0];
      if (!j) return;
      const { width: B, height: se } = j.contentRect;
      if (B > 0 && se > 0) {
        const ne = Math.round(B), Y = Math.round(se);
        l(
          (ce) => ce.width === ne && ce.height === Y ? ce : { width: ne, height: Y }
        );
      }
    }), _.observe(e.current)), () => {
      window.removeEventListener("resize", X), _?.disconnect();
    };
  }, [e]);
  const g = c.useMemo(
    () => fs(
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
  ), { bounds: p, leftHubWidth: k, rightDrawerWidth: I, timelineHeight: C } = g, S = i.trackDensity, O = dr[S], G = c.useCallback(
    (X) => {
      r((_) => {
        const H = X(_);
        return oc(H), H;
      });
    },
    []
  ), J = c.useCallback(
    (X) => {
      Number.isFinite(X) && G((_) => {
        const H = fs(
          o.width,
          o.height,
          {
            leftHubWidth: _.leftHubWidth,
            rightDrawerWidth: _.rightDrawerWidth,
            timelineHeight: _.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), j = Lt(
          X,
          H.bounds.leftMin,
          H.bounds.leftMax
        ), B = s && a && _.rightDrawerWidth > H.rightDrawerWidth ? H.rightDrawerWidth : _.rightDrawerWidth;
        return _.leftHubWidth === j && _.rightDrawerWidth === B ? _ : { ..._, leftHubWidth: j, rightDrawerWidth: B };
      });
    },
    [o.width, o.height, s, a, G]
  ), E = c.useCallback(() => {
    J(rr);
  }, [J]), N = c.useCallback(
    (X) => {
      Number.isFinite(X) && G((_) => {
        const H = fs(
          o.width,
          o.height,
          {
            leftHubWidth: _.leftHubWidth,
            rightDrawerWidth: _.rightDrawerWidth,
            timelineHeight: _.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), j = Lt(
          X,
          H.bounds.rightMin,
          H.bounds.rightMax
        ), B = s && a && _.leftHubWidth > H.leftHubWidth ? H.leftHubWidth : _.leftHubWidth;
        return _.rightDrawerWidth === j && _.leftHubWidth === B ? _ : { ..._, leftHubWidth: B, rightDrawerWidth: j };
      });
    },
    [o.width, o.height, s, a, G]
  ), W = c.useCallback(() => {
    N(or);
  }, [N]), z = c.useCallback(
    (X) => {
      if (!Number.isFinite(X)) return;
      const _ = Lt(
        X,
        p.timelineMin,
        p.timelineMax
      );
      G(
        (H) => H.timelineHeight === _ ? H : { ...H, timelineHeight: _ }
      );
    },
    [p.timelineMin, p.timelineMax, G]
  ), te = c.useCallback(() => {
    const X = Lt(
      cr,
      p.timelineMin,
      p.timelineMax
    );
    G((_) => ({ ..._, timelineHeight: X }));
  }, [p.timelineMin, p.timelineMax, G]), U = c.useCallback(
    (X) => {
      ur(X) && G(
        (_) => _.trackDensity === X ? _ : { ..._, trackDensity: X }
      );
    },
    [G]
  ), w = c.useCallback(() => {
    v((X) => X === "preview" ? "none" : "preview");
  }, []), y = c.useCallback(() => {
    v((X) => X === "timeline" ? "none" : "timeline");
  }, []), D = c.useCallback(() => {
    v("none");
  }, []), M = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${I}px`,
      "--aio-timeline-height": `${C}px`,
      "--aio-track-row-height": `${O}px`
    }),
    [k, I, C, O]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: I,
    timelineHeight: C,
    trackDensity: S,
    trackRowHeight: O,
    bounds: p,
    expandedZone: f,
    isResizing: m,
    layoutStyle: M,
    setLeftHubWidth: J,
    resetLeftHubWidth: E,
    setRightDrawerWidth: N,
    resetRightDrawerWidth: W,
    setTimelineHeight: z,
    resetTimelineHeight: te,
    setTrackDensity: U,
    toggleExpandPreview: w,
    toggleExpandTimeline: y,
    restoreExpandedZone: D,
    setIsResizing: u
  };
}
const Ii = 8, Si = 10, Xa = "data-ovs-preview-media-host";
function cc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Xa}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Xa, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function na(e, t, s, a) {
  e.setAttribute(t === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = cc();
  i && e.parentElement !== i && i.appendChild(e);
}
function lc(e) {
  const t = e.parentElement;
  t && (e.remove(), t.getAttribute(Xa) === "true" && t.childElementCount === 0 && t.remove());
}
function _s(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Wn(e) {
  _s(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  lc(e);
}
function wi(e, t) {
  const s = Number.isFinite(t) ? Math.max(0, t) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class dc {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Wn(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((u) => u.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((u) => u.id !== r.id), Wn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, na(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq);
    for (const u of o)
      u.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== u.id), Wn(u.element));
    const l = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, _s(l.element), l.element.playbackRate = 1, na(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? Ii : Si;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), na(v, a, i?.clipId, i?.role);
    const m = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: v,
      ownerId: t,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(m), v.src = s, { entry: m, hit: !1, reusedSameOwner: !1 };
  }
  release(t) {
    const s = this.entries.find((a) => a.ownerId === t);
    if (s) {
      _s(s.element);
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
    const r = this.entries.find((m) => m.kind === a && m.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), Wn(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const m = wi(r.element, i);
          Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
        }
        return;
      }
    const o = a === "video" ? Ii : Si;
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
        const m = wi(l, i);
        Math.abs(l.currentTime - m) > 2e-3 && (l.currentTime = m);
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
      i.url === t ? (Wn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Wn(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? Wn(a.element) : s.push(a);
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
      Wn(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Xa}="true"]`).forEach((t) => t.remove());
  }
}
const Ne = new dc();
function Os(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const Zn = /^ovs-media:\/\/local\/[a-f0-9]+$/, mr = [400, 1200, 2500], uc = mr.length;
function mc(e) {
  if (typeof e == "string")
    return Zn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && Zn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Bs(e, t, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, f] = c.useState({}), v = c.useRef({ invalidateFn: e, resolveFn: t });
  v.current = { invalidateFn: e, resolveFn: t };
  const m = c.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, m();
  }), [m]), c.useEffect(() => {
    o.current !== a && (o.current = a, m(), f({}), s({}));
  }, [a, m, s]);
  const u = c.useCallback(
    (C) => {
      const S = /* @__PURE__ */ new Set();
      for (const O of C) {
        if (!O.uri) continue;
        const G = `${O.clipId}\0${O.uri}`;
        S.add(G);
        let J = i.current.get(G);
        J || (J = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(G, J)), O.url && Zn.test(O.url) && (J.lastNonEmptyUrl !== void 0 && J.lastNonEmptyUrl !== O.url ? J.autoRetryResolvedUrl === O.url ? (J.autoRetryResolvedUrl = void 0, J.lastNonEmptyUrl = O.url) : (J.timer !== null && (clearTimeout(J.timer), J.timer = null), J.gen += 1, J.attempt = 0, J.inFlight = !1, J.exhausted = !1, J.autoRetryResolvedUrl = void 0, J.lastNonEmptyUrl = O.url) : J.lastNonEmptyUrl === void 0 && (J.lastNonEmptyUrl = O.url));
      }
      for (const [O, G] of i.current.entries())
        S.has(O) || (G.timer !== null && (clearTimeout(G.timer), G.timer = null), G.gen += 1, G.inFlight = !1, i.current.delete(O));
    },
    []
  ), g = c.useCallback((C, S) => {
    if (!S) return !1;
    const O = i.current.get(`${C}\0${S}`);
    return O ? O.timer !== null || O.inFlight || O.exhausted : !1;
  }, []), p = c.useCallback((C, S) => {
    if (!S) return;
    const O = i.current.get(`${C}\0${S}`);
    O && (O.timer !== null && (clearTimeout(O.timer), O.timer = null), O.attempt = 0, O.inFlight = !1, O.exhausted = !1, O.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((C, S) => {
    if (!S) return;
    const O = i.current.get(`${C}\0${S}`);
    O && (O.timer !== null && (clearTimeout(O.timer), O.timer = null), O.gen += 1, O.attempt = 0, O.inFlight = !1, O.exhausted = !1, O.autoRetryResolvedUrl = void 0);
  }, []), I = c.useCallback(
    (C, S, O, G, J) => {
      if (!S) {
        J?.();
        return;
      }
      const E = `${C}\0${S}`;
      let N = i.current.get(E);
      if (N || (N = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(E, N)), N.timer !== null || N.inFlight) return;
      if (N.exhausted || N.attempt >= uc) {
        N.exhausted = !0, J?.();
        return;
      }
      const { invalidateFn: W, resolveFn: z } = v.current;
      if (!W && !z) {
        N.exhausted = !0, J?.();
        return;
      }
      const te = mr[N.attempt];
      N.attempt += 1;
      const U = N.gen;
      N.timer = setTimeout(() => {
        if (N.timer = null, !r.current || N.gen !== U) return;
        const { invalidateFn: w, resolveFn: y } = v.current, D = w ? w(S, { forceRefresh: !0 }) : y ? y(S) : null;
        if (!D) {
          N.exhausted = !0, J?.();
          return;
        }
        N.inFlight = !0, D.then(
          (M) => {
            if (!r.current || N.gen !== U) return;
            N.inFlight = !1;
            const X = mc(M);
            if (X.playbackUrl) {
              N.autoRetryResolvedUrl = X.playbackUrl, (!G || !w) && s(
                (_) => _[O] === X.playbackUrl ? _ : { ..._, [O]: X.playbackUrl }
              ), f((_) => ({ ..._, [C]: (_[C] ?? 0) + 1 }));
              return;
            }
            if (X.cause === "unauthorized") {
              N.exhausted = !0, J?.();
              return;
            }
            X.cause !== "transcoding" && I(C, S, O, G, J);
          },
          () => {
            !r.current || N.gen !== U || (N.inFlight = !1, I(C, S, O, G, J));
          }
        );
      }, te);
    },
    [s]
  );
  return {
    reloadNonces: l,
    syncSpecs: u,
    isRetryingOrExhausted: g,
    markSuccess: p,
    resetForManualRetry: k,
    scheduleRetry: I
  };
}
function Ps(e, t) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return t?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function hc(e) {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return t.includes("UNAUTHORIZED") || t.includes("SANDBOX_VIOLATION") || t.includes("INVALID_FILE_PATH") || t.includes("EACCES") || t.includes("EPERM") ? "unauthorized" : t.includes("ENOENT") || t.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Mi(e) {
  const t = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function hr(e, t, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && t?.({ status: "playing" });
      },
      (a) => {
        s && t?.(Mi(a));
      }
    );
  } catch (a) {
    s && t?.(Mi(a));
  }
}
function Ls(e, t) {
  return e ? pe(e.sourceRange.startTime) + Math.min(Math.max(0, pe(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function ji(e, t, s, a, i, r, o, l, f, v = !1, m) {
  const u = `decoded_${c.useId()}`, g = Os(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [I, C] = c.useState(), S = k ?? (I?.uri === g && I?.projectFilePath === f ? I?.url : void 0), [O, G] = c.useState(), J = c.useRef(null), E = Ls(e, t), N = m?.volume ?? 1, W = m?.onAudioStatus, z = m?.retrySignal ?? 0, te = m?.mediaReloadSignal ?? 0, U = m?.suppressAutoResolve === !0, w = m?.zeroCopy === !0, y = c.useRef({
    sourceTime: E,
    playing: s,
    muted: a,
    volume: N,
    onAudioStatus: W,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return y.current = {
    sourceTime: E,
    playing: s,
    muted: a,
    volume: N,
    onAudioStatus: W,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || k || !l || U) return;
    let D = !0;
    return l(g).then((M) => {
      if (D) {
        if (!M || !Zn.test(M)) {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
            uri: g,
            kind: p ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: g, url: M, projectFilePath: f });
      }
    }).catch((M) => {
      D && (C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({
        uri: g,
        kind: p ? "image" : "video",
        cause: hc(M),
        message: M instanceof Error ? M.message : String(M)
      }));
    }), () => {
      D = !1;
    };
  }, [g, k, l, f, U, p]), c.useEffect(() => {
    if (!S || !Zn.test(S)) {
      y.current.liveHandleRef && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onAudioStatus?.({ status: "idle" }), k !== void 0 && y.current.onError?.({
        uri: g,
        url: k,
        kind: p ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (p) {
      y.current.onAudioStatus?.({ status: "idle" });
      const Y = new Image();
      if (Y.crossOrigin = "anonymous", w) {
        let K = !1;
        const de = () => {
          K || Y.naturalWidth > 0 && Y.naturalHeight > 0 && (K = !0, y.current.liveHandleRef && (y.current.liveHandleRef.current = {
            clipId: y.current.clipId,
            url: S,
            kind: "image",
            element: Y,
            ready: !0
          }), y.current.onReadyChange?.(!0), y.current.onFrameAvailable?.());
        };
        return y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: S,
          kind: "image",
          element: Y,
          ready: !1
        }), Y.onload = de, Y.onerror = () => {
          C(void 0), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: g, url: S, kind: "image", cause: "decode_failed" });
        }, y.current.onReadyChange?.(!1), Y.src = S, Y.complete && Y.naturalWidth > 0 && de(), () => {
          Y.onload = null, Y.onerror = null, Y.removeAttribute("src"), y.current.liveHandleRef?.current?.element === Y && (y.current.liveHandleRef.current = null);
        };
      }
      const ce = document.createElement("canvas");
      ce.width = i, ce.height = r;
      const me = ce.getContext("2d", { willReadFrequently: !0 });
      return me ? (Y.onload = () => {
        const K = Y.naturalWidth, de = Y.naturalHeight;
        if (!K || !de) return;
        const Ce = Math.min(i / K, r / de);
        v ? me.clearRect(0, 0, i, r) : (me.fillStyle = "#000", me.fillRect(0, 0, i, r)), me.drawImage(Y, (i - K * Ce) / 2, (r - de * Ce) / 2, K * Ce, de * Ce), y.current.onGetImageDataCall?.(), G({ url: S, frame: me.getImageData(0, 0, i, r) });
      }, Y.onerror = () => {
        C(void 0), y.current.onError?.({ uri: g, url: S, kind: "image", cause: "decode_failed" });
      }, Y.src = S, () => {
        Y.onload = null, Y.onerror = null, Y.removeAttribute("src");
      }) : void 0;
    }
    const { entry: D } = Ne.acquire(u, S, "video", {
      clipId: y.current.clipId,
      role: v ? "overlay" : "primary"
    }), M = D.element;
    if (J.current = M, w) {
      let Y = !1;
      const ce = (K = !1) => {
        const de = M.readyState >= 2 && !M.seeking;
        y.current.liveHandleRef && (y.current.liveHandleRef.current = {
          clipId: y.current.clipId,
          url: S,
          kind: "video",
          element: M,
          ready: de
        }), de && !Y && (Y = !0, y.current.onReadyChange?.(!0)), K && de && y.current.onFrameAvailable?.();
      }, me = () => {
        ce(!0), y.current.playing && M.paused && $t(M, y.current);
      };
      return M.onloadedmetadata = () => {
        $t(M, y.current, !0), ce(!1);
      }, M.onloadeddata = me, M.oncanplay = me, M.onseeked = () => ce(!0), M.onerror = () => {
        Y = !1, Ne.evictByUrl(S), C(void 0), y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), y.current.onReadyChange?.(!1), y.current.onError?.({ uri: g, url: S, kind: "video", cause: "decode_failed" });
      }, $t(M, y.current, !0), ce(!1), Y || y.current.onReadyChange?.(!1), () => {
        J.current = null, y.current.liveHandleRef?.current?.element === M && (y.current.liveHandleRef.current = null), Ne.release(u), y.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const X = document.createElement("canvas");
    X.width = i, X.height = r;
    const _ = X.getContext("2d", { willReadFrequently: !0 });
    if (!_) {
      Ne.release(u);
      return;
    }
    const H = (Y, ce, me) => {
      if (!ce || !me) return;
      const K = Math.min(i / ce, r / me);
      v ? _.clearRect(0, 0, i, r) : (_.fillStyle = "#000", _.fillRect(0, 0, i, r)), _.drawImage(Y, (i - ce * K) / 2, (r - me * K) / 2, ce * K, me * K), y.current.onGetImageDataCall?.(), G({ url: S, frame: _.getImageData(0, 0, i, r) });
    };
    let j;
    const B = () => {
      !M.seeking && M.readyState >= 2 && (H(M, M.videoWidth, M.videoHeight), y.current.onFrameAvailable?.());
    }, se = () => {
      J.current === M && (B(), j = M.requestVideoFrameCallback(se));
    }, ne = () => {
      y.current.playing && M.paused && $t(M, y.current);
    };
    return M.onloadedmetadata = () => $t(M, y.current, !0), M.onloadeddata = () => {
      B(), ne();
    }, M.oncanplay = () => {
      B(), ne();
    }, M.onseeked = B, M.onerror = () => {
      Ne.evictByUrl(S), C(void 0), y.current.onError?.({ uri: g, url: S, kind: "video", cause: "decode_failed" });
    }, M.requestVideoFrameCallback ? j = M.requestVideoFrameCallback(se) : M.ontimeupdate = B, $t(M, y.current, !0), M.readyState >= 2 && B(), () => {
      J.current = null, j !== void 0 && M.cancelVideoFrameCallback(j), Ne.release(u), y.current.onAudioStatus?.({ status: "idle" });
    };
  }, [u, S, p, i, r, v, w, te]), c.useEffect(() => {
    J.current && (e?.id && na(J.current, "video", e.id, v ? "overlay" : "primary"), w && y.current.liveHandleRef?.current?.element === J.current && (y.current.liveHandleRef.current = {
      ...y.current.liveHandleRef.current,
      clipId: e?.id,
      ready: J.current.readyState >= 2
    }), $t(J.current, y.current));
  }, [S, e?.id, E, s, a, N, z, v, w]), w ? void 0 : O?.url === S ? O?.frame : void 0;
}
function fc(e, t, s, a, i, r = !0, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = Bs(
    f,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), I = c.useRef(/* @__PURE__ */ new Map()), C = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  C.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const S = r ? e.map((N) => {
    const W = Os(N.clip) ? N.clip.mediaRef.uri : Ps(N.clip, s), z = `${i ?? ""}::${W ?? ""}`, te = W ? s?.[W] ?? u[z] : void 0, U = Ls(N.clip, N.sourceOffset), w = p.reloadNonces[N.clip.id] ?? 0;
    return { clip: N.clip, clipId: N.clip.id, uri: W, cacheKey: z, url: te, sourceTime: U, reloadNonce: w };
  }) : [], O = S.map((N) => `${N.clipId}:${N.uri ?? ""}:${N.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(S);
  }, [O, p.syncSpecs]);
  const G = S.filter((N) => N.uri && !N.url && !p.isRetryingOrExhausted(N.clipId, N.uri)).map((N) => N.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !G) return;
    let N = !0;
    for (const W of S) {
      if (!W.uri || W.url || p.isRetryingOrExhausted(W.clipId, W.uri)) continue;
      const { uri: z, cacheKey: te } = W;
      a(z).then((U) => {
        !N || !U || g((w) => w[te] === U ? w : { ...w, [te]: U });
      }).catch(() => {
      });
    }
    return () => {
      N = !1;
    };
  }, [a, G]);
  const J = S.map((N) => `${N.clip.id}:${N.url ?? ""}:${N.clip.mediaRef.kind}:${N.reloadNonce}`).join("|"), E = () => {
    const N = [];
    for (const W of S) {
      const z = I.current.get(W.clip.id);
      z && N.push({
        clipId: W.clip.id,
        url: z.url,
        kind: z.kind,
        element: z.element,
        ready: z.ready
      });
    }
    k.current = N;
  };
  return c.useEffect(() => {
    const N = I.current, W = /* @__PURE__ */ new Set();
    for (const z of S) {
      if (!z.url || !Zn.test(z.url)) continue;
      W.add(z.clip.id);
      const te = N.get(z.clip.id);
      if (te && te.url === z.url && te.reloadNonce === z.reloadNonce) {
        te.sync(z.sourceTime, C.current.playing);
        continue;
      }
      te && (te.cleanup(), N.delete(z.clip.id));
      const { url: U, clip: w, uri: y, cacheKey: D, reloadNonce: M } = z, X = w.mediaRef.kind === "image", _ = `overlay_zc_${m}_${w.id}`;
      if (X) {
        const H = new Image();
        H.crossOrigin = "anonymous";
        const j = {
          ownerId: _,
          url: U,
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
          H.naturalWidth > 0 && H.naturalHeight > 0 && (p.markSuccess(w.id, y), j.ready = !0, E(), C.current.onAnyReady?.());
        }, H.onerror = () => {
          j.ready = !1, p.scheduleRetry(w.id, y, D, !!(y && s?.[y]));
        }, N.set(w.id, j), H.src = U, H.complete && H.naturalWidth > 0 && (p.markSuccess(w.id, y), j.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: H } = Ne.acquire(_, U, "video", {
          clipId: w.id,
          role: "overlay"
        }), j = H.element;
        let B = { sourceTime: z.sourceTime, playing: C.current.playing, muted: !0 };
        const se = {
          ownerId: _,
          url: U,
          reloadNonce: M,
          kind: "video",
          element: j,
          ready: j.readyState >= 2,
          sync: (ce, me) => {
            B = { sourceTime: ce, playing: me, muted: !0 }, $t(j, B);
          },
          cleanup: () => {
            Ne.release(_);
          }
        }, ne = (ce = !1) => {
          const me = j.readyState >= 2 && !j.seeking, K = se.ready;
          se.ready = me, me && (p.markSuccess(w.id, y), E(), K || C.current.onAnyReady?.(), ce && C.current.onFrameAvailable?.()), B.playing && j.paused && $t(j, B);
        }, Y = () => ne(!0);
        j.onloadedmetadata = () => {
          $t(j, B, !0), ne(!1);
        }, j.onloadeddata = Y, j.oncanplay = Y, j.onseeked = Y, j.onerror = () => {
          se.ready = !1, Ne.evictByUrl(U), p.scheduleRetry(w.id, y, D, !!(y && s?.[y]));
        }, N.set(w.id, se), $t(j, B, !0);
      }
    }
    for (const [z, te] of N.entries())
      W.has(z) || (te.cleanup(), N.delete(z));
    E();
  }, [J, r]), c.useEffect(() => {
    for (const N of S)
      I.current.get(N.clip.id)?.sync(N.sourceTime, t);
    E();
  }, [t, e, J]), c.useEffect(() => () => {
    for (const N of I.current.values())
      N.cleanup();
    I.current.clear(), k.current = [];
  }, []), k;
}
function pc(e, t, s, a, i, r, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = Bs(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [k, I] = c.useState({}), C = c.useRef(/* @__PURE__ */ new Map()), S = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  S.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const O = e.map((N) => {
    const W = Os(N.clip) ? N.clip.mediaRef.uri : Ps(N.clip, i), z = `${o ?? ""}::${W ?? ""}`, te = W ? i?.[W] ?? u[z] : void 0, U = Ls(N.clip, N.sourceOffset), w = p.reloadNonces[N.clip.id] ?? 0;
    return { clip: N.clip, clipId: N.clip.id, uri: W, cacheKey: z, url: te, sourceTime: U, reloadNonce: w };
  }), G = O.map((N) => `${N.clipId}:${N.uri ?? ""}:${N.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(O);
  }, [G, p.syncSpecs]);
  const J = O.filter((N) => N.uri && !N.url && !p.isRetryingOrExhausted(N.clipId, N.uri)).map((N) => N.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !J) return;
    let N = !0;
    for (const W of O) {
      if (!W.uri || W.url || p.isRetryingOrExhausted(W.clipId, W.uri)) continue;
      const { uri: z, cacheKey: te } = W;
      r(z).then((U) => {
        !N || !U || g((w) => w[te] === U ? w : { ...w, [te]: U });
      }).catch(() => {
      });
    }
    return () => {
      N = !1;
    };
  }, [r, J]);
  const E = O.map((N) => `${N.clip.id}:${N.url ?? ""}:${N.clip.mediaRef.kind}:${N.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const N = C.current, W = /* @__PURE__ */ new Set();
    for (const z of O) {
      if (!z.url || !Zn.test(z.url)) continue;
      W.add(z.clip.id);
      const te = N.get(z.clip.id);
      if (te && te.url === z.url && te.reloadNonce === z.reloadNonce) {
        te.sync(z.sourceTime, S.current.playing);
        continue;
      }
      te && (te.cleanup(), N.delete(z.clip.id));
      const { url: U, clip: w, uri: y, cacheKey: D, reloadNonce: M } = z, X = w.mediaRef.kind === "image", _ = document.createElement("canvas");
      _.width = s, _.height = a;
      const H = _.getContext("2d", { willReadFrequently: !0 });
      if (!H) continue;
      const j = (B, se, ne) => {
        if (!se || !ne) return;
        const Y = Math.min(s / se, a / ne);
        H.clearRect(0, 0, s, a), H.drawImage(B, (s - se * Y) / 2, (a - ne * Y) / 2, se * Y, ne * Y), S.current.onGetImageDataCall?.();
        const ce = H.getImageData(0, 0, s, a);
        I((me) => ({ ...me, [w.id]: ce }));
      };
      if (X) {
        const B = new Image();
        B.crossOrigin = "anonymous", B.onload = () => {
          p.markSuccess(w.id, y), j(B, B.naturalWidth, B.naturalHeight);
        }, B.onerror = () => {
          p.scheduleRetry(w.id, y, D, !!(y && i?.[y]));
        }, B.src = U, N.set(w.id, {
          url: U,
          reloadNonce: M,
          sync: () => {
          },
          cleanup: () => {
            B.onload = null, B.onerror = null, B.removeAttribute("src");
          }
        });
      } else {
        const B = `overlay_rgba_${m}_${w.id}`, { entry: se } = Ne.acquire(B, U, "video", {
          clipId: w.id,
          role: "overlay"
        }), ne = se.element;
        let Y = { sourceTime: z.sourceTime, playing: S.current.playing, muted: !0 }, ce;
        const me = () => {
          !ne.seeking && ne.readyState >= 2 && (p.markSuccess(w.id, y), j(ne, ne.videoWidth, ne.videoHeight));
        }, K = () => {
          N.has(w.id) && (me(), ce = ne.requestVideoFrameCallback(K));
        };
        ne.onloadedmetadata = () => $t(ne, Y, !0), ne.onloadeddata = me, ne.oncanplay = me, ne.onseeked = me, ne.onerror = () => {
          Ne.evictByUrl(U), p.scheduleRetry(w.id, y, D, !!(y && i?.[y]));
        }, ne.requestVideoFrameCallback ? ce = ne.requestVideoFrameCallback(K) : ne.ontimeupdate = me, $t(ne, Y, !0), ne.readyState >= 2 && me(), N.set(w.id, {
          url: U,
          reloadNonce: M,
          sync: (de, Ce) => {
            Y = { sourceTime: de, playing: Ce, muted: !0 }, $t(ne, Y);
          },
          cleanup: () => {
            ce !== void 0 && ne.cancelVideoFrameCallback(ce), Ne.release(B);
          }
        });
      }
    }
    for (const [z, te] of N.entries())
      W.has(z) || (te.cleanup(), N.delete(z), I((U) => {
        if (!(z in U)) return U;
        const w = { ...U };
        return delete w[z], w;
      }));
  }, [E, s, a]), c.useEffect(() => {
    for (const N of O)
      C.current.get(N.clip.id)?.sync(N.sourceTime, t);
  }, [t, e, E]), c.useEffect(() => () => {
    for (const N of C.current.values())
      N.cleanup();
    C.current.clear();
  }, []), k;
}
function bc(e, t, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), m = Bs(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [u, g] = c.useState({}), p = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: t }), I = c.useRef(r);
  I.current = r, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const C = e.map((w) => {
    const y = Ps(w.clip, s), D = `${i ?? ""}::${y ?? ""}`, M = y ? s?.[y] ?? f[D] : void 0, X = m.reloadNonces[w.clip.id] ?? 0;
    return {
      clipId: w.clip.id,
      uri: y,
      cacheKey: D,
      url: M,
      reloadNonce: X,
      sourceTimeSec: w.sourceTimeSec,
      elementVolume: w.elementVolume
    };
  });
  k.current = { clips: C, playing: t };
  const S = C.map((w) => `${w.clipId}:${w.uri ?? ""}:${w.url ?? ""}`).join("|");
  c.useEffect(() => {
    m.syncSpecs(C);
  }, [S, m.syncSpecs]);
  const O = c.useCallback((w, y) => {
    g((D) => {
      const M = D[w];
      return M?.status === y.status && M?.message === y.message ? D : { ...D, [w]: y };
    });
  }, []), G = C.filter((w) => w.uri && !w.url && !m.isRetryingOrExhausted(w.clipId, w.uri)).map((w) => w.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !G) return;
    let w = !0;
    for (const y of C) {
      if (!y.uri || y.url || m.isRetryingOrExhausted(y.clipId, y.uri)) continue;
      const { uri: D, cacheKey: M } = y;
      a(D).then((X) => {
        !w || !X || v((_) => _[M] === X ? _ : { ..._, [M]: X });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [a, G]);
  const J = C.map((w) => `${w.clipId}:${w.url ?? ""}:${w.reloadNonce}`).join("|"), E = C.map((w) => `${w.clipId}:${w.sourceTimeSec.toFixed(3)}:${w.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const w = p.current, y = /* @__PURE__ */ new Set();
    for (const D of k.current.clips) {
      if (!D.url || !Zn.test(D.url)) continue;
      y.add(D.clipId);
      let M = w.get(D.clipId);
      if (M && (M.url !== D.url || M.reloadNonce !== D.reloadNonce) && (Ne.release(M.ownerId), w.delete(D.clipId), M = void 0), !M) {
        const X = `audio_${l}_${D.clipId}`, { entry: _ } = Ne.acquire(X, D.url, "audio", {
          clipId: D.clipId
        }), H = _.element, j = D.clipId, B = (me) => {
          const K = k.current.clips.find((de) => de.clipId === j);
          K && ps(
            H,
            K.sourceTimeSec,
            K.elementVolume,
            k.current.playing,
            me,
            (de) => O(j, de)
          );
        }, se = D.url, ne = D.uri, Y = D.cacheKey, ce = () => {
          m.markSuccess(j, ne), k.current.playing && H.paused ? B(!1) : k.current.playing || O(j, { status: "idle" });
        };
        H.onloadedmetadata = () => B(!0), H.onloadeddata = ce, H.oncanplay = ce, H.onerror = () => {
          Ne.evictByUrl(se), O(j, { status: "error", message: "音频加载失败，请检查素材文件" }), m.scheduleRetry(j, ne, Y, !!(ne && s?.[ne]), () => {
            O(j, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, B(!0), M = { url: D.url, reloadNonce: D.reloadNonce, ownerId: X, element: H }, w.set(D.clipId, M);
      }
    }
    for (const [D, M] of w.entries())
      y.has(D) || (Ne.release(M.ownerId), w.delete(D));
    g((D) => {
      let M = !1;
      const X = {};
      for (const _ of y)
        D[_] && (X[_] = D[_]);
      for (const _ of Object.keys(D))
        y.has(_) || (M = !0);
      return M ? X : D;
    });
  }, [J, l, O]), c.useEffect(() => {
    for (const w of k.current.clips) {
      const y = p.current.get(w.clipId);
      y && ps(
        y.element,
        w.sourceTimeSec,
        w.elementVolume,
        t,
        !1,
        (D) => O(w.clipId, D)
      );
    }
  }, [J, t, E, O]), c.useEffect(() => () => {
    for (const w of p.current.values())
      Ne.release(w.ownerId);
    p.current.clear();
  }, []);
  const N = c.useCallback(() => {
    for (const [w, y] of p.current.entries()) {
      const D = k.current.clips.find((M) => M.clipId === w);
      D && (m.resetForManualRetry(w, D.uri), D.uri && y.element.error && (Ne.evictByUrl(y.url), I.current?.(D.uri, { forceRefresh: !0 })), ps(
        y.element,
        D.sourceTimeSec,
        D.elementVolume,
        k.current.playing,
        !1,
        (M) => O(w, M)
      ));
    }
  }, [O, m.resetForManualRetry]), W = Object.values(u), z = W.find((w) => w.status === "error");
  if (z) return { ...z, retryAudioPlayback: N };
  const te = W.find((w) => w.status === "blocked");
  return te ? { ...te, retryAudioPlayback: N } : {
    status: t && W.some((w) => w.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: N
  };
}
function ps(e, t, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
    Number.isFinite(f) && (!a || i || !e.seeking) && Math.abs(e.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = f);
  }
  a && e.paused ? hr(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function $t(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
  Number.isFinite(f) && (!s || o || !e.seeking) && Math.abs(e.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = f), s && e.paused ? hr(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const gc = 16;
function El({
  testId: e,
  orientation: t,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: l = gc,
  title: f,
  onResizeStart: v,
  onResize: m,
  onResizeEnd: u,
  onReset: g
}) {
  const [p, k] = c.useState(!1), I = c.useRef(null), C = c.useRef(null), S = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: m,
    onResizeEnd: u
  });
  S.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: m,
    onResizeEnd: u
  };
  const O = c.useCallback(() => {
    const E = I.current;
    if (E) {
      if (I.current = null, C.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      k(!1), S.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    O();
  }, [O]);
  const G = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), O();
    const N = E.currentTarget, W = E.pointerId;
    if (C.current = W, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(W);
      } catch {
      }
    const z = t === "vertical" ? E.clientX : E.clientY, te = a, U = (y) => {
      const D = y;
      if (C.current !== null && typeof D.pointerId == "number" && D.pointerId !== C.current)
        return;
      const M = S.current, X = M.orientation === "vertical" ? D.clientX : D.clientY;
      if (!Number.isFinite(X)) return;
      const _ = X - z, H = M.reverseDelta ? -_ : _, j = Math.max(
        M.min,
        Math.min(Math.max(M.min, M.max), Math.round(te + H))
      );
      M.onResize(j);
    }, w = (y) => {
      y.type !== "blur" && C.current !== null && typeof y.pointerId == "number" && y.pointerId !== C.current || O();
    };
    typeof window < "u" && (window.addEventListener("pointermove", U), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), I.current = {
      startPos: z,
      startValue: te,
      pointerId: E.pointerId,
      captureElement: N,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, k(!0), v?.();
  }, J = (E) => {
    let N = 0;
    if (t === "vertical" ? E.key === "ArrowRight" ? N = 1 : E.key === "ArrowLeft" && (N = -1) : E.key === "ArrowDown" ? N = 1 : E.key === "ArrowUp" && (N = -1), N === 0) return;
    E.preventDefault();
    const W = (o ? -N : N) * l, z = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + W))
    );
    m(z);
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
      "data-dragging": p ? "true" : "false",
      className: `aio-split-resize-handle ${t === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${p ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: G,
      onKeyDown: J,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), g();
      }
    }
  );
}
function vc(e, t) {
  const s = t?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function xc(e, t, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : t?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : t?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : t?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function yc(e, t) {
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
function kc() {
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
function Nc() {
  return /* @__PURE__ */ n.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const $l = c.memo(function({
  projectName: t,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: f,
  orcaHostProbe: v,
  activeBotCount: m,
  pendingProposalCount: u,
  pendingNeedsMeCount: g = 0,
  githubBinding: p,
  orcaPopoverOpen: k,
  githubPopoverOpen: I,
  systemPopoverOpen: C,
  projectMenuOpen: S = !1,
  onRenameProject: O,
  onToggleProjectMenu: G,
  onToggleOrcaPopover: J,
  onToggleGitHubPopover: E,
  onToggleSplitCompare: N,
  onTogglePluginProposals: W,
  onOpenExportModal: z,
  onToggleLocale: te,
  onToggleSystemPopover: U
}) {
  const [w, y] = c.useState(!1), [D, M] = c.useState(t), X = () => {
    y(!1);
    const se = D.trim();
    se && se !== t ? O(se) : M(t);
  }, _ = vc(v, f), H = xc(
    s,
    v,
    f,
    m,
    u,
    g
  ), j = yc(s, p), B = u + g;
  return /* @__PURE__ */ n.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ n.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          w ? /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: D,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (se) => M(se.target.value),
              onBlur: X,
              onKeyDown: (se) => {
                se.key === "Enter" && X(), se.key === "Escape" && (M(t), y(!1));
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
                M(t), y(!0);
              },
              children: /* @__PURE__ */ n.jsx("span", { className: "aio-title-text", children: t })
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: G,
              children: [
                /* @__PURE__ */ n.jsx(kc, {}),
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
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${_}`, "aria-hidden": "true" }),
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
              onClick: W,
              children: /* @__PURE__ */ n.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${B})` : `Proposals / Needs Me (${B})` })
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
              onClick: N,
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
              onClick: z,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ n.jsxs(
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
              onClick: U,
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
              onClick: J,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${_}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: H })
              ]
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: j.title,
              onClick: E,
              children: [
                /* @__PURE__ */ n.jsx(Nc, {}),
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${j.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: j.label })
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
              onClick: z,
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
              className: `aio-icon-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: U,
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
function Cc(e, t) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(t));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Ic(e, t) {
  const s = Cc(e, t);
  return `${Math.round(e / s)}:${Math.round(t / s)}`;
}
function Sc(e) {
  let t = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = pe(a.timelineStart) + pe(a.sourceRange.duration);
      i > t && (t = i);
    }
  return t;
}
const wc = c.memo(function({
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
  const m = ks(s), u = Ns(s), [g, p] = c.useState(null), [k, I] = c.useState(""), C = c.useRef(!1), S = (E) => {
    l && (C.current = !1, p(E.id), I(E.name));
  }, O = (E) => {
    if (C.current) return;
    C.current = !0;
    const N = k.trim();
    p(null), N && N !== E.name && l && l(E.id, N);
  }, G = () => {
    C.current || (C.current = !0, p(null));
  }, J = m.length > 1 && !!f;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": t === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ n.jsx("div", { className: "aio-timeline-tabs-scroll", children: m.map((E) => {
          const N = E.id === u, W = g === E.id, z = Sc(E), te = Ic(E.settings.width, E.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": N,
              tabIndex: 0,
              className: `aio-tl-tab ${N ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${E.id}`,
              onClick: () => {
                W || i?.(E.id);
              },
              onKeyDown: (U) => {
                !W && (U.key === "Enter" || U.key === " ") && (U.preventDefault(), i?.(E.id));
              },
              onDoubleClick: (U) => {
                U.stopPropagation(), S(E);
              },
              children: [
                W ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${E.id}`,
                    value: k,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (U) => U.stopPropagation(),
                    onChange: (U) => I(U.target.value),
                    onBlur: () => O(E),
                    onKeyDown: (U) => {
                      U.key === "Enter" ? (U.preventDefault(), O(E)) : U.key === "Escape" && (U.preventDefault(), U.stopPropagation(), G());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${E.name} (${te}, ${E.settings.fps}fps)`, children: E.name }),
                /* @__PURE__ */ n.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  te,
                  " · ",
                  z.toFixed(1),
                  "s"
                ] }),
                l && !W && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${E.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${E.name}` : `Rename ${E.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), S(E);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${E.id}`,
                    title: t === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": t === "zh-CN" ? `复制 ${E.name}` : `Duplicate ${E.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), o(E.id);
                    },
                    children: "⧉"
                  }
                ),
                J && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${E.id}`,
                    title: t === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": t === "zh-CN" ? `删除 ${E.name}` : `Delete ${E.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), f?.(E.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            E.id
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
              onClick: () => o(u),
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
function Al({
  presence: e,
  containerRef: t,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [o, l] = c.useState(
    () => a ?? Date.now()
  ), [f, v] = c.useState(0), m = a ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  c.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    l(Date.now());
    const p = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(p);
  }, [a, s, e]), c.useEffect(() => {
    if (typeof window > "u" || s) return;
    const p = () => v((I) => I + 1);
    window.addEventListener("resize", p);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [e, s]);
  const g = c.useMemo(
    () => s ? [] : Xo(e, t?.current, m),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, m, t, f, s]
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
      children: g.map(({ bot: p, point: k }) => {
        const I = p.actionBubbleZh.startsWith("✓"), C = !u && !I, S = `${p.botId}:${p.targetAnchor}:${r ?? ""}:${p.actionBubbleZh}`;
        return /* @__PURE__ */ n.jsxs(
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
              transform: `translate3d(${k.x}px, ${k.y}px, 0)`,
              transition: u ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: u ? "auto" : "transform"
            },
            children: [
              C && /* @__PURE__ */ n.jsx(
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
                      stroke: p.colorHex,
                      strokeWidth: "2",
                      fill: "none"
                    }
                  )
                },
                S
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
                      fill: p.colorHex,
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
                    background: p.colorHex,
                    color: "#ffffff"
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("span", { className: "bot-cursor-name", children: p.displayNameZh }),
                    /* @__PURE__ */ n.jsx("span", { className: "bot-cursor-bubble", children: p.actionBubbleZh })
                  ]
                }
              )
            ]
          },
          p.botId
        );
      })
    }
  );
}
const Mc = 8, wa = 0.05, bs = 184;
function Ti(e) {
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
function jc() {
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
function Tc(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const t = e.tagName;
  return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function _c(e, t) {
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
function Rc(e) {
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
function Ec(e, t) {
  const s = Math.max(1, Un(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function $c(e, t) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, t)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function _i(e) {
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
const Ac = (e) => () => {
};
function zs(e, t, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    t ?? Ac,
    a,
    () => e
  );
}
const Dc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const l = zs(t, s, a);
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: _a(l)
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
        onChange: (f) => o(un(Number(f.target.value), r))
      }
    )
  ] });
}), Fc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = zs(t, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${l}%` },
      title: _a(o)
    }
  );
}), Oc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = zs(t, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), Dl = c.memo(function({
  onImportMedia: t,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: o,
  subscribePlayhead: l,
  getPlayhead: f,
  selectedClipId: v,
  botPresence: m,
  botActions: u,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: p,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: I,
  isPlaying: C = !1,
  isHumanTimelineDragging: S = !1,
  cursorsHidden: O = !1,
  onFlushBotChoreography: G,
  canUndo: J = !1,
  canRedo: E = !1,
  lastTimelineError: N = null,
  nowMs: W,
  onSelectClip: z,
  onScrubPlayhead: te,
  onSplitAtPlayhead: U,
  onSplitClipAtFrame: w,
  onMoveClip: y,
  onTrimClip: D,
  onRippleDeleteClip: M,
  onCloseTrackGaps: X,
  onSnapCutsToBeats: _,
  onToggleTrackSolo: H,
  onToggleTrackMute: j,
  onToggleTrackLock: B,
  onAddVideoTrack: se,
  onAddAudioTrack: ne,
  onInsertMediaClip: Y,
  onUpsertSubtitleCue: ce,
  onUndo: me,
  onRedo: K,
  onBeginTimelineTransaction: de,
  onEndTimelineTransaction: Ce,
  trackDensity: Me,
  onChangeTrackDensity: be,
  isExpanded: Nt = !1,
  onToggleExpand: sa,
  onSwitchTimeline: nt,
  onCreateTimeline: ia,
  onDuplicateTimeline: Vn,
  onRenameTimeline: ra,
  onDeleteTimeline: mn,
  onImportProjectAsTimeline: Cn,
  importingTimelineProject: $n = !1
}) {
  const [et, at] = c.useState("select"), [bt, At] = c.useState(!0), [De, Dt] = c.useState(1), [oa, qn] = c.useState("standard"), dt = Me ?? oa, va = c.useCallback(
    (h) => {
      be ? be(h) : qn(h);
    },
    [be]
  ), Ct = c.useCallback((h) => {
    if (!Number.isFinite(h)) return 1;
    const $ = Math.max(fa, Math.min(pa, h)), F = Math.round($ / wa) * wa, A = Math.max(fa, Math.min(pa, F));
    return Number(A.toFixed(2));
  }, []), [An, Kn] = c.useState(!1), [en, hn] = c.useState(null), [In, It] = c.useState(
    null
  ), [Ze, zt] = c.useState(null), [St, $e] = c.useState(null), [Sn, Ht] = c.useState(null), [Ge, Le] = c.useState(
    () => W ?? Date.now()
  ), Ve = c.useRef(null), tn = c.useRef(null), fn = c.useRef(null), Ie = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), Gn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), Ft = c.useRef(null), Ot = c.useRef(null), wt = c.useRef(null);
  wt.current = Ze;
  const ut = c.useRef(null);
  ut.current = St;
  const Xe = c.useRef(
    jc()
  ), Je = c.useRef(null), Bt = c.useRef(null), Dn = W ?? Ge;
  c.useEffect(() => {
    if (W !== void 0 || m.length === 0) return;
    Le(Date.now());
    const h = setInterval(() => {
      Le(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [W, m]), c.useEffect(() => () => {
    Je.current?.dispose(), Je.current = null, Ft.current && clearTimeout(Ft.current), Ot.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ot.current);
  }, []);
  const ze = c.useCallback((h) => {
    Ht(h), Ft.current && clearTimeout(Ft.current), Ft.current = setTimeout(() => {
      Ht(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!N) {
      Bt.current = null;
      return;
    }
    N !== Bt.current && (Bt.current = N, ze(N));
  }, [N, ze]);
  const fe = i.settings.fps, st = To(i, 15), we = De < 1 ? Math.max(st, Math.round(st / De)) : st, nn = c.useMemo(
    () => r.reduce((h, $) => h + $.clips.length, 0),
    [r]
  ) === 0, wn = c.useMemo(
    () => _c(r, a),
    [r, a]
  ), Mn = c.useMemo(() => _o(i), [i]), Xn = c.useMemo(
    () => Mn.filter((h) => h.isDownbeat).map((h) => h.frame),
    [Mn]
  ), mt = c.useMemo(
    () => Pr(i),
    [i]
  ), Wt = c.useMemo(
    () => Ro(we, fe, De),
    [we, fe, De]
  );
  Gn.current = { zoom: De, displayTotalFrames: we };
  const an = c.useCallback(
    (h, $) => {
      const F = h.getBoundingClientRect(), A = Ve.current?.getBoundingClientRect() ?? null, P = h.scrollLeft, ee = h.clientWidth > 0 ? h.clientWidth : F.width, ie = A && A.width > 0 ? Math.max(0, A.left - F.left + P) : bs, ye = A && A.width > 0 ? A.width : h.scrollWidth > ie ? h.scrollWidth - ie : ee > ie ? Math.max(
        1,
        ($ > 1 ? ee * $ : ee) - ie
      ) : 0, Z = h.scrollWidth > ee ? h.scrollWidth - ee : $ > 1 && ee > 0 ? Math.max(0, Math.round(ee * $) - ee) : 0;
      return {
        scrollRect: F,
        rulerRect: A,
        oldScrollLeft: P,
        viewportWidth: ee,
        gutterWidth: ie,
        trackWidth: ye,
        maxScrollLeft: Z
      };
    },
    []
  ), sn = c.useCallback(
    (h) => {
      const $ = tn.current;
      if (!$) return;
      const F = Gn.current, A = an($, F.zoom);
      if (A.trackWidth <= 0) return;
      let P;
      if (typeof h == "number" && Number.isFinite(h))
        P = h;
      else {
        const Z = Math.min(
          100,
          Math.max(0, Ie().value / Math.max(1, F.displayTotalFrames) * 100)
        ), ue = A.scrollRect.left + A.gutterWidth - A.oldScrollLeft + Z / 100 * A.trackWidth, je = A.scrollRect.left + A.gutterWidth, Te = A.scrollRect.left + A.viewportWidth;
        ue >= je && ue <= Te ? P = ue : P = je + Math.max(0, Te - je) / 2;
      }
      const ee = P - A.scrollRect.left - A.gutterWidth, ye = (A.oldScrollLeft + ee) / A.trackWidth * Math.max(1, F.displayTotalFrames);
      fn.current = {
        anchorFrame: ye,
        anchorViewportOffset: ee,
        gutterWidth: A.gutterWidth
      };
    },
    [an, Ie]
  ), Mt = c.useCallback(
    (h, $) => {
      fn.current || sn($), Dt((F) => {
        const A = typeof h == "function" ? h(F) : h;
        return Ct(A);
      });
    },
    [sn, Ct]
  );
  c.useLayoutEffect(() => {
    const h = fn.current;
    if (!h) return;
    fn.current = null;
    const $ = tn.current;
    if (!$) return;
    const F = an($, De);
    if (F.trackWidth <= 0) return;
    const P = h.anchorFrame / Math.max(1, we) * F.trackWidth - h.anchorViewportOffset, ee = Math.max(
      0,
      Math.min(F.maxScrollLeft, Math.round(P))
    );
    $.scrollLeft = ee;
  }, [De, we, an]), c.useEffect(() => {
    const h = tn.current;
    if (!h) return;
    const $ = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const A = F.deltaY < 0, P = A ? 1.2 : 1 / 1.2;
      Mt((ee) => {
        let ie = Ct(ee * P);
        return A && ie <= ee && ee < pa ? ie = Ct(ee + wa) : !A && ie >= ee && ee > fa && (ie = Ct(ee - wa)), ie;
      }, F.clientX);
    };
    return h.addEventListener("wheel", $, { passive: !1 }), () => {
      h.removeEventListener("wheel", $);
    };
  }, [Ct, Mt]);
  const jn = c.useCallback(
    (h) => {
      const $ = h && h > 0 ? h : Ve.current?.getBoundingClientRect().width || 960, F = Math.max(1, we / Math.max(1, fe));
      return Math.max(10, $ / F);
    },
    [we, fe]
  ), Ut = c.useCallback(
    (h) => {
      const $ = [];
      for (const F of r)
        for (const A of F.clips) {
          if (h && A.id === h) continue;
          const P = A.timelineStart.value, ee = P + Un(A, fe);
          $.push(P, ee);
        }
      return $;
    },
    [r, fe]
  ), Zt = c.useCallback(
    (h, $) => Lr({
      rawFrame: h,
      snappingEnabled: bt,
      snapTolerancePx: Mc,
      zoomPxPerSec: jn($?.laneWidthPx),
      fps: fe,
      playheadFrame: $?.excludePlayhead ? -1 : Ie().value,
      clipEdgeFrames: Ut($?.excludeClipId),
      downbeatFrames: Xn
    }),
    [
      bt,
      jn,
      fe,
      Ie,
      Ut,
      Xn
    ]
  ), Vt = c.useCallback(
    (h) => h ? r.find(($) => $.clips.some((F) => F.id === h)) ?? null : null,
    [r]
  ), qe = c.useCallback(
    (h) => {
      if (!h || !h.locked) return !1;
      const F = wn.get(h.id)?.shortLabel ?? h.name;
      return ze(
        a === "zh-CN" ? `「${F}」轨道已锁定，请先解锁后再编辑` : `Track "${F}" is locked. Unlock it before editing.`
      ), !0;
    },
    [wn, ze, a]
  ), pn = c.useCallback(() => {
    if (!v) return;
    const h = Vt(v);
    qe(h) || U(v);
  }, [v, Vt, qe, U]), Ye = c.useCallback(() => {
    if (!v || !M) return;
    const h = Vt(v);
    qe(h) || (M(v), ze(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    M,
    Vt,
    qe,
    ze,
    a
  ]), Fn = c.useCallback(() => {
    const h = Vt(v), $ = h && h.kind === "video" ? h : r.find((F) => F.kind === "video") ?? r[0];
    $ && (qe($) || X($.id));
  }, [v, Vt, r, qe, X]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const h = ($) => {
      if (Tc($.target)) return;
      const F = $.key.toLowerCase();
      if (($.metaKey || $.ctrlKey) && F === "b") {
        $.preventDefault(), pn();
        return;
      }
      if (!($.metaKey || $.ctrlKey || $.altKey)) {
        if ($.shiftKey && F === "z") {
          $.preventDefault(), Dt(1);
          return;
        }
        if (F === "a" || F === "v") {
          $.preventDefault(), at("select"), hn(null);
          return;
        }
        if (F === "b") {
          $.preventDefault(), at("blade");
          return;
        }
        if (F === "n") {
          $.preventDefault(), At((A) => !A);
          return;
        }
        ($.key === "Delete" || $.key === "Backspace") && v && M && ($.preventDefault(), Ye());
      }
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [
    pn,
    Ye,
    v,
    M
  ]);
  const Tn = c.useCallback(
    (h, $) => {
      const F = Math.max(1, $.width), A = Math.min(1, Math.max(0, (h - $.left) / F)), P = Math.min(st, Math.round(A * we)), ee = Zt(P, {
        excludePlayhead: !0,
        laneWidthPx: F
      });
      It(ee.guideFrame), te(un(ee.frame, fe));
    },
    [st, we, Zt, te, fe]
  ), Jn = (h) => {
    if (h.button !== 0) return;
    const $ = Ve.current;
    if (!$) return;
    h.preventDefault(), Je.current?.dispose(), Je.current = null;
    let F = null;
    const A = () => {
      Ot.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ot.current), Ot.current = null), F = null;
    }, P = () => {
      Ot.current = null, !(F === null || !Ve.current) && (Tn(F, Ve.current.getBoundingClientRect()), F = null);
    }, ee = Ti({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: de,
      onEndTransaction: () => {
        Je.current = null, Ce?.();
      },
      onMove: (ie) => {
        F = ie.clientX, typeof requestAnimationFrame == "function" ? Ot.current === null && (Ot.current = requestAnimationFrame(P)) : P();
      },
      onCommit: () => {
        const ie = F;
        A(), ie !== null && Ve.current && Tn(ie, Ve.current.getBoundingClientRect()), It(null);
      },
      onAbort: () => {
        A(), It(null);
      },
      onCommitError: (ie) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", ie);
      }
    });
    Je.current = ee;
    try {
      const ie = $.getBoundingClientRect();
      Tn(h.clientX, ie);
    } catch (ie) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", ie), ee.dispose();
    }
  }, bn = (h, $, F, A) => {
    if (h.button !== 0 || et === "blade" && $ === "move" || (h.stopPropagation(), qe(F))) return;
    Je.current?.dispose(), Je.current = null;
    const ee = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), ie = Math.max(1, ee?.width ?? 960), ye = A.timelineStart.value, Z = Math.max(1, Un(A, fe)), ue = ye + Z, je = Math.max(0, A.sourceRange.startTime.value), Te = Ec(A, fe);
    let Qe = 0, Ke;
    if (F.kind === "video" || F.kind === "subtitle")
      for (const he of F.clips) {
        if (he.id === A.id) continue;
        const re = he.timelineStart.value, le = re + Un(he, fe);
        le <= ye && le > Qe && (Qe = le), re >= ue && (Ke === void 0 || re < Ke) && (Ke = re);
      }
    z(A.id);
    const rt = {
      kind: $,
      clipId: A.id,
      sourceTrackId: F.id,
      sourceTrackKind: F.kind,
      startClientX: h.clientX,
      origStartFrame: ye,
      origDurationFrames: Z,
      origSourceInFrame: je,
      mediaDurationFrames: Te,
      minNeighborStartFrame: Qe,
      maxNeighborEndFrame: Ke,
      laneWidthPx: ie,
      currentStartFrame: ye,
      currentDurationFrames: Z,
      targetTrackId: F.id,
      targetTrackKind: F.kind,
      deltaFrames: 0
    };
    zt(rt), wt.current = rt;
    const Oe = (he) => {
      const re = wt.current;
      if (!re) return;
      const le = he.clientX - re.startClientX, _e = Math.round(le / re.laneWidthPx * we);
      if (re.kind === "move") {
        const Re = Math.max(0, re.origStartFrame + _e), We = Zt(Re, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        });
        It(We.guideFrame);
        let xt = re.targetTrackId, yt = re.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ft = document.elementsFromPoint(
            he.clientX,
            he.clientY
          );
          for (const ln of ft) {
            const dn = ln.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (dn) {
              const kt = r.find((On) => On.id === dn);
              kt && (xt = kt.id, yt = kt.kind);
              break;
            }
          }
        }
        const vn = {
          ...re,
          currentStartFrame: We.frame,
          targetTrackId: xt,
          targetTrackKind: yt,
          deltaFrames: We.frame - re.origStartFrame
        };
        wt.current = vn, zt(vn);
      } else if (re.kind === "trim-in") {
        const Re = re.origStartFrame + _e, We = Zt(Re, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), xt = ti({
          edge: "in",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: re.origStartFrame + re.origDurationFrames,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: We.frame,
          fps: fe,
          minStartFrame: re.minNeighborStartFrame
        });
        It(We.snapped ? xt.clampedFrame : null);
        const yt = {
          ...re,
          currentStartFrame: xt.nextStartFrame,
          currentDurationFrames: xt.nextEndFrame - xt.nextStartFrame,
          deltaFrames: xt.nextStartFrame - re.origStartFrame
        };
        wt.current = yt, zt(yt);
      } else {
        const Re = re.origStartFrame + re.origDurationFrames, We = Re + _e, xt = Zt(We, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), yt = ti({
          edge: "out",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: Re,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: fe,
          maxEndFrame: re.maxNeighborEndFrame
        });
        It(xt.snapped ? yt.clampedFrame : null);
        const vn = {
          ...re,
          currentDurationFrames: yt.nextEndFrame - yt.nextStartFrame,
          deltaFrames: yt.nextEndFrame - Re
        };
        wt.current = vn, zt(vn);
      }
    }, Be = Ti({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: de,
      onEndTransaction: () => {
        Je.current = null, Ce?.();
      },
      onMove: Oe,
      onAbort: () => {
        wt.current = null, zt(null), It(null);
      },
      onCommit: () => {
        const he = wt.current;
        if (wt.current = null, zt(null), It(null), !!he)
          if (he.kind === "move") {
            const re = r.find(
              (le) => le.id === he.targetTrackId
            );
            re && re.kind !== he.sourceTrackKind ? ze(
              a === "zh-CN" ? `「${_i(he.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${he.sourceTrackKind} clip onto ${re.kind} track`
            ) : re && re.locked ? qe(re) : y && (he.currentStartFrame !== he.origStartFrame || he.targetTrackId !== he.sourceTrackId) && y(
              he.clipId,
              he.targetTrackId,
              un(he.currentStartFrame, fe)
            );
          } else he.kind === "trim-in" && D ? he.deltaFrames !== 0 && D(
            he.clipId,
            "in",
            un(he.deltaFrames, fe)
          ) : he.kind === "trim-out" && D && he.deltaFrames !== 0 && D(
            he.clipId,
            "out",
            un(he.deltaFrames, fe)
          );
      },
      onCommitError: (he) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", he), ze(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Je.current = Be;
  }, qt = (h, $) => {
    const F = $.timelineStart.value, A = Math.max(1, Un($, fe)), P = F + A, ie = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ye;
    if (ie && ie.width > 0) {
      const je = Math.min(
        1,
        Math.max(0, (h.clientX - ie.left) / ie.width)
      );
      ye = Math.round(je * we);
    } else
      ye = Math.round(F + A / 2);
    const Z = Zt(ye, {
      excludeClipId: $.id,
      laneWidthPx: ie?.width
    }), ue = ei(fe);
    return A >= ue * 2 ? Math.min(P - ue, Math.max(F + ue, Z.frame)) : Math.min(P - 1, Math.max(F + 1, Z.frame));
  }, Fe = (h, $, F) => {
    if (et === "blade") {
      if (h.stopPropagation(), qe($)) return;
      const A = F.timelineStart.value, P = Math.max(1, Un(F, fe)), ee = A + P, ie = ei(fe), ye = en && en.clipId === F.id ? en.frame : qt(h, F);
      if (P < ie * 2 || ye - A < ie || ee - ye < ie) {
        ze(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${ie} 帧` : `Cannot split: both resulting segments must be at least ${ie} frames`
        ), hn(null);
        return;
      }
      w ? w(F.id, ye) : (te(un(ye, fe)), U(F.id)), hn(null);
      return;
    }
    z(F.id);
  }, Kt = (h, $, F) => {
    if (!Y) return;
    const A = h.kind === "audio" ? "audio" : "video", P = $ ? r.find((ie) => ie.id === $) : (() => {
      const ie = r.filter((Z) => Z.kind === A);
      return ie.find((Z) => !Z.locked) ?? ie[0];
    })();
    if (!P) return;
    if (P.kind !== A) {
      ze(
        a === "zh-CN" ? `「${h.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${_i(P.kind)}」轨道` : `Incompatible track kind for ${h.label}`
      );
      return;
    }
    if (qe(P)) return;
    Y(P.id, {
      mediaAssetId: h.mediaAssetId,
      label: h.label,
      kind: h.kind,
      atFrame: F ?? Ie().value,
      durationFrames: Math.min(h.durationFrames, Math.round(fe * 4)),
      mode: "insert"
    });
    const ee = wn.get(P.id);
    ze(
      a === "zh-CN" ? `已将素材插入到 ${ee?.shortLabel ?? P.name}` : `Inserted media onto ${ee?.shortLabel ?? P.name}`
    );
  }, gn = (h, $) => {
    h.preventDefault();
    const F = h.dataTransfer?.getData("application/x-ovs-media");
    if (F)
      try {
        const A = JSON.parse(F), P = h.currentTarget.getBoundingClientRect(), ee = P.width > 0 ? Math.min(1, Math.max(0, (h.clientX - P.left) / P.width)) : 0, ie = Math.round(ee * we);
        Kt(A, $.id, ie);
      } catch {
      }
  }, tt = c.useCallback(() => {
    const h = ut.current;
    if (!h || !ce) {
      ut.current = null, $e(null);
      return;
    }
    const $ = h.text.trim();
    if (!$) {
      ut.current = null, $e(null);
      return;
    }
    const F = Math.max(0, Math.round(h.startFrame)), A = Math.max(F + 1, Math.round(h.endFrame));
    ut.current = null, $e(null), ce(h.trackId, h.clipId, {
      id: h.cueId,
      range: Qs(
        un(F, fe),
        un(A - F, fe)
      ),
      text: $
    });
  }, [ce, fe]), L = c.useCallback(() => {
    ut.current = null, $e(null);
  }, []), ht = (h) => {
    if (qe(h) || !ce) return;
    const $ = h.clips[0];
    if (!$) return;
    const F = Math.max(0, Ie().value), A = Math.max(12, Math.round(fe * 2)), P = `cue_custom_${Date.now().toString(36).slice(-5)}`, ee = {
      id: P,
      range: Qs(
        un(F, fe),
        un(A, fe)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    ce(h.id, $.id, ee), Xe.current.open();
    const ie = {
      trackId: h.id,
      clipId: $.id,
      cueId: P,
      text: ee.text,
      startFrame: F,
      endFrame: F + A
    };
    ut.current = ie, $e(ie);
  }, _n = m.filter(
    (h) => sr(h, Dn)
  ), rn = c.useMemo(
    () => new Set(p ?? []),
    [p]
  ), Gt = c.useMemo(
    () => new Set(I ?? []),
    [I]
  ), on = (h, $) => {
    if (O)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const F = rn.has(h), A = k === h, P = Gt.has(h);
    return F && !A && !P ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : A ? {
      choreoState: "active",
      choreoClass: $ ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : P ? {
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
  }, Ae = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : _n.find((h) => h.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (O || C || S || Ze !== null)
      return;
    const h = tn.current;
    if (!h || !Ae || !Ae.startsWith("clip:")) return;
    const $ = Ae.replace(/"/g, '\\"'), F = h.querySelector(
      `[data-ovs-target="${$}"]`
    );
    if (!F) return;
    const A = h.getBoundingClientRect(), P = F.getBoundingClientRect();
    if (A.width <= 0 || P.width <= 0) return;
    const ee = A.left + bs + 12, ie = A.right - 12;
    if (P.left >= ee && P.right <= ie)
      return;
    const ye = Math.max(
      80,
      A.width - bs
    ), Z = P.left < ee ? P.left - ee - ye * 0.2 : P.right - ie + ye * 0.2, ue = Math.max(0, h.scrollLeft + Z);
    if (typeof h.scrollTo == "function") {
      const je = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      h.scrollTo({
        left: ue,
        behavior: je ? "auto" : "smooth"
      });
    } else
      h.scrollLeft = ue;
  }, [
    Ae,
    O,
    C,
    S,
    Ze
  ]);
  const Xt = u.slice(-3).reverse(), cn = Xt.length > 0 ? Xt.map((h) => ({
    id: h.id,
    name: aa[h.role].displayNameZh,
    color: aa[h.role].colorHex,
    text: h.summaryZh
  })) : _n.map((h) => ({
    id: h.botId,
    name: h.displayNameZh,
    color: h.colorHex,
    text: h.actionBubbleZh
  })), He = (h) => _n.find(($) => $.targetAnchor === h) ?? null, it = (h) => {
    const $ = Eo(h.id, 36), F = $.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${F} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: $.map((A, P) => {
          const ee = Math.max(2, A * 12);
          return /* @__PURE__ */ n.jsx(
            "rect",
            {
              x: P * 4 + 0.5,
              y: (14 - ee) / 2,
              width: 2.5,
              height: ee,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            P
          );
        })
      }
    );
  }, vt = c.useCallback(() => {
    (rn.size > 0 || k !== null || Gt.size > 0 || Object.keys(g ?? {}).length > 0) && G?.();
  }, [
    rn,
    k,
    Gt,
    g,
    G
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${et === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": et,
      "data-snapping-enabled": bt ? "true" : "false",
      "data-track-density": dt,
      onPointerDownCapture: vt,
      onMouseDownCapture: vt,
      style: {
        "--aio-track-row-height": `${dr[dt]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          wc,
          {
            locale: a,
            project: i,
            importingProject: $n,
            onSwitchTimeline: nt,
            onCreateTimeline: ia,
            onDuplicateTimeline: Vn,
            onRenameTimeline: ra,
            onDeleteTimeline: mn,
            onImportProjectAsTimeline: Cn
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
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: cn.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : cn.map((h) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: h.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ n.jsx("strong", { children: h.name }),
                /* @__PURE__ */ n.jsx("span", { children: h.text })
              ] }, h.id)) }),
              Sn && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Sn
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
                  className: `aio-tool-btn ${et === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": et === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    at("select"), hn(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${et === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": et === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => at("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${bt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": bt,
                title: "磁吸对齐开关 (N)",
                onClick: () => At((h) => !h),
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
                disabled: nn || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: pn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: nn || !v || !M,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ye,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: nn,
                onClick: Fn,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: nn,
                onClick: _,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ n.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !J || !me,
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
                disabled: !E || !K,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => K?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${An ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": An,
                onClick: () => Kn((h) => !h),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ n.jsx(
              Dc,
              {
                fallbackPlayhead: o,
                subscribePlayhead: l,
                getPlayhead: f,
                totalFrames: st,
                fps: fe,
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
                ].map((h) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${dt === h.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${h.id}`,
                    "aria-pressed": dt === h.id,
                    title: `${a === "zh-CN" ? h.zh : h.en} (${h.px}px)`,
                    onClick: () => va(h.id),
                    children: a === "zh-CN" ? h.zh : h.en
                  },
                  h.id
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
                  disabled: De <= fa,
                  onClick: () => Mt((h) => hi(h, "out")),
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
                  min: fa,
                  max: pa,
                  step: wa,
                  value: De,
                  onChange: (h) => Mt(Number(h.target.value))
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
                  disabled: De >= pa,
                  onClick: () => Mt((h) => hi(h, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(De * 100),
                "%"
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Dt(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Nt ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Nt,
                title: Nt ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => sa?.(),
                children: Nt ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        An && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: mt.map((h) => {
            const $ = qa(h.label), F = (h.durationFrames / Math.max(1, fe)).toFixed(1);
            return /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (A) => {
                  A.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(h)
                  );
                },
                children: [
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: $ }),
                  /* @__PURE__ */ n.jsxs("span", { className: "aio-media-bin-dur", children: [
                    F,
                    "s"
                  ] }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${h.mediaAssetId}`,
                      onClick: () => Kt(h),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              h.mediaAssetId
            );
          }) })
        ] }),
        nn && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: tn, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: De > 1 ? `${Math.round(De * 100)}%` : "100%" },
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
                      disabled: !se,
                      onClick: () => se?.(),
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
                    ref: Ve,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": st,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: Jn,
                    children: [
                      Wt.map((h) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${h.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${h.pct}%` },
                          children: h.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: h.label })
                        },
                        h.frame
                      )),
                      In !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, In / Math.max(1, we) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        Fc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: we,
                          rulerRef: Ve
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((h) => {
                const $ = wn.get(h.id), F = $?.anchor ?? `track:${h.id}`, A = $?.shortLabel ?? h.name, P = He(F), ee = Ze !== null && Ze.kind === "move" && Ze.targetTrackId === h.id && Ze.sourceTrackId !== h.id, ie = g?.[h.id], ye = on(
                  h.id,
                  ie !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${h.locked ? "aio-track-locked" : ""} ${ee ? "aio-track-drop-target" : ""} ${ye.choreoClass}`,
                    "data-testid": `track-row-${h.id}`,
                    "data-track-id": h.id,
                    "data-track-kind": h.kind,
                    "data-track-locked": h.locked ? "true" : "false",
                    "data-ovs-target": F,
                    "data-choreo-state": ye.choreoState,
                    "data-ovs-choreo-entering": ie !== void 0 ? "true" : void 0,
                    style: P || ie !== void 0 || ye.isMaskedPending ? {
                      ...ye.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...P ? {
                        boxShadow: `inset 0 0 0 1.5px ${P.colorHex}`,
                        background: `${P.colorHex}12`
                      } : {},
                      ...ie !== void 0 ? { "--stagger-index": ie } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: A }),
                          P && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${F}`,
                              style: { background: P.colorHex },
                              children: P.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-btns", children: [
                          h.kind === "subtitle" && ce && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ht(h),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${h.id}`,
                              "aria-pressed": h.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => H?.(h.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${h.id}`,
                              "aria-pressed": h.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => j(h.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${h.id}`,
                              "aria-pressed": h.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => B(h.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${h.id}`,
                          onDragOver: (Z) => Z.preventDefault(),
                          onDrop: (Z) => gn(Z, h),
                          onMouseLeave: () => {
                            en?.trackId === h.id && hn(null);
                          },
                          children: [
                            h.locked && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${h.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            Mn.filter((Z) => Z.isDownbeat).map((Z) => {
                              const ue = Math.min(
                                100,
                                Z.frame / Math.max(1, we) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ue}%` },
                                  "aria-hidden": "true"
                                },
                                `${h.id}-${Z.id}`
                              );
                            }),
                            In !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, In / Math.max(1, we) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            en && en.trackId === h.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, en.frame / Math.max(1, we) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              Oc,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: l,
                                getPlayhead: f,
                                displayTotalFrames: we
                              }
                            ),
                            h.kind === "subtitle" ? h.clips.flatMap(
                              (Z) => Z.subtitleCues.map((ue) => {
                                const je = ue.range.startTime.value, Te = Math.max(1, ue.range.duration.value), Qe = je / Math.max(1, we) * 100, Ke = Math.max(
                                  8,
                                  Te / Math.max(1, we) * 100
                                ), rt = St !== null && St.cueId === ue.id, Oe = g?.[ue.id], Be = `clip:${ue.id}`, he = He(Be), re = on(
                                  ue.id,
                                  Oe !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${rt ? "aio-subtitle-editing" : ""} ${re.choreoClass}`,
                                    "data-testid": `subtitle-cue-${ue.id}`,
                                    "data-ovs-target": Be,
                                    "data-choreo-state": re.choreoState,
                                    "data-ovs-choreo-entering": Oe !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Qe}%`,
                                      width: `${Ke}%`,
                                      opacity: re.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                      ...re.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...he ? {
                                        borderColor: he.colorHex,
                                        boxShadow: `0 0 0 1.5px ${he.colorHex}`
                                      } : {},
                                      ...Oe !== void 0 ? { "--stagger-index": Oe } : {}
                                    },
                                    onClick: () => z(Z.id),
                                    onDoubleClick: (le) => {
                                      if (le.stopPropagation(), qe(h)) return;
                                      Xe.current.open();
                                      const _e = {
                                        trackId: h.id,
                                        clipId: Z.id,
                                        cueId: ue.id,
                                        text: ue.text,
                                        startFrame: je,
                                        endFrame: je + Te
                                      };
                                      ut.current = _e, $e(_e);
                                    },
                                    children: rt ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (le) => le.stopPropagation(),
                                        onPointerDown: (le) => le.stopPropagation(),
                                        onBlur: (le) => {
                                          const _e = le.relatedTarget, Re = !!(_e && le.currentTarget.contains(_e));
                                          Xe.current.handleBlur(
                                            Re,
                                            tt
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
                                              value: St.text,
                                              onChange: (le) => {
                                                const _e = le.target.value;
                                                $e((Re) => {
                                                  const We = Re ? { ...Re, text: _e } : null;
                                                  return ut.current = We, We;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Xe.current.handleKeyDown(
                                                  le.key,
                                                  tt,
                                                  L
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
                                              value: St.startFrame,
                                              onChange: (le) => {
                                                const _e = Number(le.target.value);
                                                $e((Re) => {
                                                  const We = Re ? { ...Re, startFrame: _e } : null;
                                                  return ut.current = We, We;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Xe.current.handleKeyDown(
                                                  le.key,
                                                  tt,
                                                  L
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
                                              value: St.endFrame,
                                              onChange: (le) => {
                                                const _e = Number(le.target.value);
                                                $e((Re) => {
                                                  const We = Re ? { ...Re, endFrame: _e } : null;
                                                  return ut.current = We, We;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Xe.current.handleKeyDown(
                                                  le.key,
                                                  tt,
                                                  L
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
                                                Xe.current.handleExplicitSave(
                                                  tt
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
                                        children: ue.text
                                      }
                                    )
                                  },
                                  ue.id
                                );
                              })
                            ) : h.clips.map((Z) => {
                              const ue = Ze?.clipId === Z.id, je = ue ? Ze.currentStartFrame : Z.timelineStart.value, Te = ue ? Ze.currentDurationFrames : Math.max(1, Un(Z, fe)), Qe = je / Math.max(1, we) * 100, Ke = Math.max(
                                4,
                                Te / Math.max(1, we) * 100
                              ), rt = Z.id === v, Oe = `clip:${Z.id}`, Be = He(Oe), he = g?.[Z.id], re = on(
                                Z.id,
                                he !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": rt,
                                  "data-testid": `timeline-clip-${Z.id}`,
                                  "data-clip-start-frame": je,
                                  "data-clip-duration-frames": Te,
                                  "data-ovs-target": Oe,
                                  "data-choreo-state": re.choreoState,
                                  "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Rc(h.kind)} ${rt ? "clip-selected" : ""} ${ue ? "clip-dragging" : ""} ${re.choreoClass}`,
                                  style: {
                                    left: `${Qe}%`,
                                    width: `${Ke}%`,
                                    opacity: re.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                    ...re.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...Be ? {
                                      borderColor: Be.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Be.colorHex}`
                                    } : {},
                                    ...he !== void 0 ? { "--stagger-index": he } : {}
                                  },
                                  onPointerDown: (le) => bn(le, "move", h, Z),
                                  onMouseMove: (le) => {
                                    if (et !== "blade" || h.locked) return;
                                    const _e = qt(le, Z);
                                    hn({
                                      trackId: h.id,
                                      clipId: Z.id,
                                      frame: _e
                                    });
                                  },
                                  onClick: (le) => Fe(le, h, Z),
                                  onKeyDown: (le) => {
                                    (le.key === "Enter" || le.key === " ") && (le.preventDefault(), z(Z.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${Z.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (le) => bn(le, "trim-in", h, Z)
                                      }
                                    ),
                                    Z.transitionIn && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${Z.id}`,
                                        title: `入场转场 · ${Z.transitionIn.presetId} (${Z.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          Z.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ n.jsx("span", { className: "clip-name", children: Z.name }),
                                      Z.mathExplainer && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${Z.id}`,
                                          title: `公式与架构动效 · ${Z.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      Z.motion3D && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${Z.id}`,
                                          title: `3D 动效 · ${Z.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!Z.metadata?.programmaticMotion && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${Z.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Be && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${Z.id}`,
                                          style: { background: Be.colorHex },
                                          children: Be.displayNameZh
                                        }
                                      )
                                    ] }),
                                    h.kind === "audio" && it(Z),
                                    Z.transitionOut && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${Z.id}`,
                                        title: `出场转场 · ${Z.transitionOut.presetId} (${Z.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          Z.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ue && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: $c(Ze.deltaFrames, fe)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${Z.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (le) => bn(le, "trim-out", h, Z)
                                      }
                                    )
                                  ]
                                },
                                Z.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  h.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}), Bc = [0.5, 1, 1.5];
function Pc({
  locale: e,
  request: t,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = t.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [l, f] = c.useState(() => o.toFixed(2)), [v, m] = c.useState(!1);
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
                onFocus: () => m(!0),
                onChange: (u) => {
                  const g = u.target.value;
                  f(g);
                  const p = Number.parseFloat(g);
                  Number.isFinite(p) && p > 0 && a(p);
                },
                onBlur: () => {
                  m(!1);
                  const u = Number.parseFloat(l);
                  if (Number.isFinite(u) && u > 0) {
                    const g = Math.min(1e3, Math.max(0.01, u));
                    a(g), f(g.toFixed(2));
                  } else
                    f(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "provider-budget-presets", children: Bc.map((u) => {
            const g = Math.abs(o - u) < 1e-3, p = Math.abs(u - r) < 1e-3;
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${g ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${u.toFixed(2)}`,
                onClick: () => {
                  m(!1), f(u.toFixed(2)), a(u);
                },
                children: [
                  "$",
                  u.toFixed(2),
                  p ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              u
            );
          }) })
        ] })
      ]
    }
  );
}
const Lc = {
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
function zc(e, t) {
  return t ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Hc({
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
  onSelectOption: m,
  onFreeformReply: u,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: k
}) {
  const [I, C] = c.useState(""), [S, O] = c.useState({}), [G, J] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), E = c.useRef(!0), N = c.useRef(!1), [W, z] = c.useState(!1);
  c.useEffect(() => (E.current = !0, () => {
    E.current = !1;
  }), []);
  const te = Lc[t.triggerKind], U = i ?? zr, w = [...t.options].sort((j, B) => j.recommended && !B.recommended ? -1 : !j.recommended && B.recommended ? 1 : 0), y = s ? Math.round(
    s.steps.reduce((j, B) => {
      const se = S[B.stepId], ne = se?.enabledByUser ?? B.enabledByUser, Y = !!se?.downgradeToLocal;
      return !ne || Y || B.routeTier !== "external_paid_hero" ? j : j + B.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, D = (j) => {
    j.preventDefault();
    const B = I.trim();
    B && (u(t, B), C(""));
  }, M = a?.candidates[0] ?? null, X = qa(t.pausedNodeId), _ = new Set(o), H = (r ?? []).filter(
    (j) => !_.has(j.auditId)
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
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${X}` : `Paused: ${X}` })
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
                    (y ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ n.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ n.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((j) => {
                const B = S[j.stepId], se = B?.enabledByUser ?? j.enabledByUser, ne = !!B?.downgradeToLocal, Y = zc(j, ne);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${se ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${j.stepId}`,
                    "data-route-tier": ne ? "local_zero_cost" : j.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: se,
                            onChange: (ce) => O((me) => ({
                              ...me,
                              [j.stepId]: {
                                ...me[j.stepId],
                                enabledByUser: ce.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ n.jsx("span", { className: "needs-me-step-label", children: j.labelZh })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${Y.cls}`, children: Y.label }),
                        j.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${j.stepId}`,
                            onClick: () => O((ce) => ({
                              ...ce,
                              [j.stepId]: {
                                ...ce[j.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  j.stepId
                );
              }) })
            ]
          }
        ),
        t.providerBudgetRequest && /* @__PURE__ */ n.jsx(
          Pc,
          {
            locale: e,
            request: t.providerBudgetRequest,
            ceilingUsd: G,
            onChangeCeilingUsd: J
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
                /* @__PURE__ */ n.jsx("ul", { children: a.failingQcItemsZh.map((j) => /* @__PURE__ */ n.jsx("li", { children: j }, j)) })
              ] }),
              M && a.status !== "all_fail_qc" && /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ n.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ n.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    M.score.weightedTotal,
                    " 分"
                  ] }),
                  g && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${l === M.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => g(
                        M.candidateId,
                        M.patchPayload
                      ),
                      children: l === M.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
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
                ].map((j) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ n.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ n.jsx("span", { children: j.label }),
                    /* @__PURE__ */ n.jsx("span", { children: j.val })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ n.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${j.val}%` }
                    }
                  ) })
                ] }, j.key)) })
              ] }),
              /* @__PURE__ */ n.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((j, B) => /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${j.origin}`,
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      B + 1,
                      " ",
                      j.origin === "hybrid_merged" ? "融合最优" : j.authorBotIds.map((se) => qa(se)).join(" + "),
                      " · ",
                      j.summaryZh
                    ] }),
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-score", children: [
                      j.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                j.candidateId
              )) }),
              p && /* @__PURE__ */ n.jsx(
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
                        checked: U.mode === "authorized_bot_auto",
                        onChange: (j) => p(j.target.checked)
                      }
                    ),
                    /* @__PURE__ */ n.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      U.mode === "authorized_bot_auto" ? `开启 · >=${U.minOutcomeScore}分且领先+${U.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              H.length > 0 && k && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: H.slice(-2).map((j, B) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "仲裁记录 #",
                  B + 1,
                  " · ",
                  j.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${j.auditId}`,
                    onClick: () => k(j.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, j.auditId)) })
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
        /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: w.map((j) => {
          const B = t.providerBudgetRequest, ne = !!B && j.actionType === "approve_plan" ? B?.pricingUnknown ? `允许并预留 $${G.toFixed(2)} 上限${j.recommended ? "（推荐）" : ""}` : Math.abs(G - (B?.recommendedCeilingUsd ?? 0)) < 1e-3 ? j.labelZh : `确认生成（上限 $${G.toFixed(2)}）${j.recommended ? "（推荐）" : ""}` : j.labelZh;
          return /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${j.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${j.optionId}`,
              "data-action-type": j.actionType,
              disabled: !!(v || W),
              "aria-busy": !!(v || W),
              onClick: () => {
                if (v || N.current) return;
                const Y = t.providerBudgetRequest && j.actionType === "approve_plan" ? {
                  ...j,
                  payload: {
                    ...j.payload,
                    maxBudgetCeilingUsd: G
                  }
                } : j;
                N.current = !0;
                const ce = m(
                  t,
                  Y,
                  S
                );
                ce && typeof ce.then == "function" ? (z(!0), ce.finally(() => {
                  N.current = !1, E.current && z(!1);
                }).catch(() => {
                })) : N.current = !1;
              },
              children: ne
            },
            j.optionId
          );
        }) }),
        t.allowFreeformReply && /* @__PURE__ */ n.jsxs("form", { className: "needs-me-reply-form", onSubmit: D, children: [
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${t.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: I,
              onChange: (j) => C(j.target.value)
            }
          ),
          /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Wc(e) {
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
const gs = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Ri({
  locale: e,
  snapshot: t,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, m] = c.useState(!1), u = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const I = Wc(t.resolvedAtIso), C = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${u}`,
        "data-needme-source": t.source,
        children: [
          /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: gs[t.source] }),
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
              "data-testid": `native-needs-me-lock-${u}`,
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
  const p = async (I, C) => {
    const S = I.trim();
    if (!(!S || g || !i)) {
      m(!0);
      try {
        await i(t, S, C);
      } finally {
        m(!1);
      }
    }
  }, k = [...t.options ?? []].sort((I, C) => I.recommended && !C.recommended ? -1 : !I.recommended && C.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${u}`,
      "data-needme-source": t.source,
      "aria-label": gs[t.source],
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: gs[t.source] }),
          (t.botName || t.botId || t.itemId) && /* @__PURE__ */ n.jsxs("span", { className: "needs-me-paused-pill", children: [
            [t.botName ?? t.botId, t.itemId ? `#${t.itemId}` : ""].filter(Boolean).join(" · "),
            t.version !== void 0 ? ` v${t.version}` : ""
          ] })
        ] }),
        t.title && /* @__PURE__ */ n.jsx("div", { className: "needs-me-native-title", children: t.title }),
        t.context && /* @__PURE__ */ n.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${u}`, children: t.context }),
        /* @__PURE__ */ n.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${u}`, children: t.question }),
        a && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${u}`,
            children: a
          }
        ),
        k.length > 0 && t.multiSelect ? /* @__PURE__ */ n.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${u}`, children: [
          k.map((I) => {
            const C = r.includes(I.optionId);
            return /* @__PURE__ */ n.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: C,
                  disabled: g,
                  "data-testid": `native-needs-me-checkbox-${I.optionId}`,
                  onChange: (S) => {
                    const O = S.target.checked;
                    o(
                      (G) => O ? [...G, I.optionId] : G.filter((J) => J !== I.optionId)
                    );
                  }
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { children: [
                /* @__PURE__ */ n.jsx("strong", { children: I.label }),
                I.recommended ? "（推荐）" : "",
                I.detail ? /* @__PURE__ */ n.jsxs("small", { children: [
                  " — ",
                  I.detail
                ] }) : null
              ] })
            ] }, I.optionId);
          }),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": `native-needs-me-multi-submit-${u}`,
              disabled: g || r.length === 0,
              onClick: () => {
                const I = k.filter((C) => r.includes(C.optionId)).map((C) => C.label);
                I.length > 0 && p(I.join(" + "), I);
              },
              children: e === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : k.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: k.map((I) => /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${I.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `native-needs-me-option-${I.optionId}`,
            disabled: g,
            title: I.detail,
            onClick: () => void p(I.label, [I.label]),
            children: [
              I.label,
              I.recommended ? "（推荐）" : ""
            ]
          },
          I.optionId
        )) }) : null,
        /* @__PURE__ */ n.jsxs(
          "form",
          {
            className: "needs-me-reply-form",
            onSubmit: (I) => {
              I.preventDefault();
              const C = l.trim();
              C && (f(""), p(C));
            },
            children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${u}`,
                  placeholder: e === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: l,
                  disabled: g,
                  onChange: (I) => f(I.target.value)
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
function Uc(e) {
  const t = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(t) || t !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function fr(e) {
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
  for (let u = 0; u < e.length; u++)
    e[u] === "\\" && /[\\`*_[\]()]/.test(e[u + 1] ?? "") ? a[++u] = 1 : e[u] === "(" ? r.push(u) : e[u] === ")" && r.length && (i[r.pop()] = u);
  const o = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), f = new Int32Array(e.length + 1);
  for (let u = e.length - 1; u >= 0; u--)
    o[u] = e[u] === "`" ? u : o[u + 1], l[u] = !a[u] && e[u] === "*" ? u : l[u + 1], f[u] = !a[u] && e[u] === "]" ? u : f[u + 1];
  const v = [];
  let m = 0;
  for (let u = 0; u < e.length; u++) {
    let g, p;
    if (a[u + 1])
      p = u + 1, g = e[p];
    else if (e[u] === "`" && o[u + 1] > u + 1)
      p = o[u + 1], g = /* @__PURE__ */ n.jsx("code", { children: e.slice(u + 1, p) }, u);
    else if (e[u] === "!" && e[u + 1] === "[") {
      const k = f[u + 2];
      if (k <= u + 1 || e[k + 1] !== "(" || (p = i[k + 1], p <= k + 2)) continue;
      const I = e.slice(u + 2, k).trim();
      let C = e.slice(k + 2, p).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const O = /\s+["']/.exec(C);
        O && (C = C.slice(0, O.index).trim());
      }
      const S = fr(C);
      g = S ? /* @__PURE__ */ n.jsx(
        "img",
        {
          className: "ovs-chat-md-image",
          src: S,
          alt: I,
          loading: "lazy",
          onClick: s?.onImageClick ? () => s.onImageClick(S, I) : void 0
        },
        u
      ) : /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-md-blocked-img", children: I || "未授权媒体" }, u);
    } else if (e[u] === "[") {
      const k = f[u + 1];
      if (k <= u + 1 || e[k + 1] !== "(" || (p = i[k + 1], p <= k + 2)) continue;
      const I = Uc(e.slice(k + 2, p)), C = ga(e.slice(u + 1, k), t + 1, s);
      g = I ? /* @__PURE__ */ n.jsx("a", { href: I, target: "_blank", rel: "noopener noreferrer", children: C }, u) : /* @__PURE__ */ n.jsx(c.Fragment, { children: C }, u);
    } else if (e[u] === "*") {
      const k = e[u + 1] === "*", I = u + (k ? 2 : 1), C = l[I] ?? 0;
      if (C <= I || k && e[C + 1] !== "*") continue;
      const S = ga(e.slice(I, C), t + 1, s);
      p = C + (k ? 1 : 0), g = k ? /* @__PURE__ */ n.jsx("strong", { children: S }, u) : /* @__PURE__ */ n.jsx("em", { children: S }, u);
    } else continue;
    v.push(e.slice(m, u), g), m = p + 1, u = p;
  }
  return v.push(e.slice(m)), v;
}
const pr = /^\s*```/, br = /^\s*(#{1,6})\s+(.+)$/, Rs = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ma = /^\s*>\s?/, Ei = (e) => pr.test(e) || br.test(e) || Rs.test(e) || Ma.test(e);
function Es(e) {
  const t = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < t.length; i++)
    t[i] === "\\" ? i++ : t[i] === "|" && (i > 0 && s.push(t.slice(a, i).trim()), a = i + 1);
  return a < t.length && s.push(t.slice(a).trim()), s;
}
function Zc(e, t) {
  if (!e.includes("|") || !t?.includes("-")) return;
  const s = Es(e), a = Es(t);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const $i = (e, t) => ga(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Ai(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    ga(s, 0, t)
  ] }, a));
}
function $s({
  text: e,
  onImageClick: t,
  className: s
}) {
  const a = t ? { onImageClick: t } : void 0, i = e.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, f = i[o++];
    if (!f.trim()) continue;
    const v = f.match(br), m = f.match(Rs), u = Zc(f, i[o]);
    if (pr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: ga(v[2], 0, a) }, l));
    } else if (m) {
      const g = m[2] !== void 0, p = [m[3]];
      for (; ; ) {
        const I = i[o]?.match(Rs);
        if (!I || g !== (I[2] !== void 0)) break;
        p.push(I[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(k, { start: g ? Number(m[2]) : void 0, children: p.map((I, C) => /* @__PURE__ */ n.jsx("li", { children: ga(I, 0, a) }, C)) }, l));
    } else if (Ma.test(f)) {
      const g = [f.replace(Ma, "")];
      for (; o < i.length && Ma.test(i[o]); ) g.push(i[o++].replace(Ma, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Ai(g, a) }, l));
    } else if (u) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Ei(i[o]); )
        g.push(Es(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((p, k) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: u.align[k] }, children: $i(p, a) }, k)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((p, k) => /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((I, C) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: u.align[C] }, children: $i(p[C] ?? "", a) }, C)) }, k)) })
      ] }) }, l));
    } else {
      const g = [f];
      for (; o < i.length && i[o].trim() && !Ei(i[o]); ) g.push(i[o++]);
      r.push(/* @__PURE__ */ n.jsx("p", { children: Ai(g, a) }, l));
    }
  }
  return /* @__PURE__ */ n.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${s ? ` ${s}` : ""}`, children: r });
}
function Vc({
  data: e,
  defaultScopeTag: t,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i
}) {
  const { report: r } = e, [o, l] = c.useState(!1), [f, v] = c.useState(!1), [m, u] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [g, p] = c.useState(!1), [k, I] = c.useState(null), C = m ?? e.contactSheetPreviewDataUrl, S = async () => {
    const E = !o;
    if (l(E), I(null), E && !C && s && (e.videoPath || e.contactSheetPngPath)) {
      p(!0);
      try {
        const N = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        N && N.startsWith("data:image/png;base64,") && u(N);
      } catch (N) {
        I(
          N instanceof Error ? N.message : "接触表预览加载失败。"
        );
      } finally {
        p(!1);
      }
    }
  }, O = r.gradeTier === "S" ? "ovs-tier-s" : r.gradeTier === "A" ? "ovs-tier-a" : r.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", G = r.purityHardGatePassed ? r.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${r.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", J = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${r.totalScore} 分 ${r.gradeTier} 级`,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ n.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${O}`,
                "data-testid": "aesthetic-grade-tier",
                children: r.gradeTier
              }
            ),
            /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              r.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-gate-label", children: G })
          ] }),
          /* @__PURE__ */ n.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            r.round
          ] })
        ] }),
        r.summaryZh && /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-summary", children: r.summaryZh }),
        /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Hr.map((E) => {
          const N = Wr[E], W = r.dimensions[E];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${W.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: N.labelZh }),
                /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  W.earnedPoints,
                  "/",
                  W.maxPoints
                ] })
              ]
            },
            E
          );
        }) }),
        r.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ n.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: r.purityViolationReasonsZh.map((E, N) => /* @__PURE__ */ n.jsx("li", { children: E }, N)) }),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": o,
              onClick: () => void S(),
              children: o ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": f,
              onClick: () => v((E) => !E),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "aesthetic-direct-export-btn",
              onClick: () => i?.(r),
              children: "直接导出成片"
            }
          )
        ] }),
        o && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              g && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              k && /* @__PURE__ */ n.jsx("div", { className: "ovs-taste-error", role: "alert", children: k }),
              C ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: C,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !g && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: J ? `已生成本地 1920x1080 接触表（${J}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ n.jsx(
          so,
          {
            open: f,
            report: r,
            defaultScopeTag: e.scopeTag ?? t,
            onClose: () => v(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function qc({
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
function Kc(e) {
  return e.toolCalls.map((t) => ({
    stepId: t.callId,
    kind: "tool",
    label: t.toolName,
    toolName: t.toolName,
    state: t.status === "succeeded" ? "completed" : t.status === "running" ? "running" : t.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(t.outputSummary.trim()) ? void 0 : t.outputSummary.trim()
  }));
}
function gr(e, t) {
  if (!(e === void 0 || t === void 0 || !Number.isFinite(e) || !Number.isFinite(t) || e < 0 || t < e))
    return Math.floor((t - e) / 1e3);
}
const Gc = c.memo(function({
  startedAtMs: t
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [t]);
  const i = gr(t, Math.max(s, t));
  return i !== void 0 ? /* @__PURE__ */ n.jsx(n.Fragment, { children: ` · ${i}s` }) : null;
});
function Xc(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function Jc({ messageId: e, steps: t, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, t]), /* @__PURE__ */ n.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: t.map((i) => {
    const r = Xc(i.durationMs), o = i.argsPreview || (i.detail && i.detail !== i.label ? i.detail : void 0);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx($s, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ n.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ n.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        o && /* @__PURE__ */ n.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: o }),
        i.outputPreview && /* @__PURE__ */ n.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: i.outputPreview })
      ] })
    ] }, i.stepId);
  }) });
}
function Yc(e, t) {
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
function Qc({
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
        const o = r.authorized && r.playbackUrl ? fr(r.playbackUrl) : void 0;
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
                  r.kind === "image" && /* @__PURE__ */ n.jsx(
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
function el(e, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), t === void 0 ? "" : `耗时 ${t}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const tl = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], vs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, nl = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function al(e) {
  return aa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function sl(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Fl = c.memo(function({
  locale: t,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: f,
  permissionMode: v = "ask_before_generating",
  budgetGuard: m = Kr,
  costLedger: u = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: p,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: I = [],
  conflictSessions: C = [],
  autoApprovePolicy: S,
  conflictAuditLog: O = [],
  rolledBackAuditIds: G = [],
  initialCostLedgerOpen: J = !1,
  roomTitle: E = null,
  roomMode: N = "local_builtin_studio",
  orcaGroupTitle: W,
  orcaConnected: z = !1,
  discoveredBots: te,
  defaultResponderBotId: U = "director-bot",
  roomMessages: w = [],
  harnessManifest: y,
  continueInOrcaNote: D = null,
  orcaDispatchFeedback: M,
  projectName: X = "未命名工程",
  environments: _ = [],
  activeEnvironmentId: H = "local",
  onSelectEnvironment: j,
  installedEngines: B = [],
  loadingEngines: se = !1,
  engineModels: ne = [],
  loadingModels: Y = !1,
  selectedAgentId: ce = null,
  selectedModelId: me = null,
  selectedEffort: K = null,
  onSelectEngine: de,
  onSelectModel: Ce,
  onSelectEffort: Me,
  memberSessions: be = [],
  activeSessionId: Nt = null,
  loadingSessions: sa = !1,
  onOpenSessionsPopover: nt,
  onSelectSession: ia,
  onCreateNewSession: Vn,
  onRenameSession: ra,
  mentionOnlyMode: mn = !1,
  onToggleMentionOnlyMode: Cn,
  onSteerNowMessage: $n,
  onResolveRuntimeApproval: et,
  onRecoverFailedMessage: at,
  onOpenRoleSoulEditor: bt,
  queuedFollowUps: At = [],
  nativeFollowUp: De = !1,
  canRetryOrcaReply: Dt,
  onRetryOrcaReply: oa,
  canUndoChatActions: qn,
  onUndoChatActions: dt,
  onAdoptChatActions: va,
  onConfirmChatMedia: Ct,
  onConfirmAllChatMedia: An,
  teamLiveStatus: Kn = [],
  initialTeamMenuOpen: en = !1,
  initialMoreMenuOpen: hn = !1,
  initialMembersPopoverOpen: In = !1,
  onSetDefaultResponderBotId: It,
  onOpenManageBotsDrawer: Ze,
  onOpenImportOrcaGroupWizard: zt,
  onOpenCreateTeamTemplateWizard: St,
  onRetryOrcaDispatch: $e,
  onPickAttachments: Sn,
  onDropAttachments: Ht,
  onSendRoomMessage: Ge,
  onInterruptTurn: Le,
  onQueueFollowUp: Ve,
  onRunFourBotDemo: tn,
  onSendInstruction: fn,
  onAcceptPatch: Ie,
  onRetryPatch: Gn,
  onRejectPatch: Ft,
  onToggleComparePatch: Ot,
  onPromoteTakeProposal: wt,
  onChangePermissionMode: ut,
  onUpdateBudgetCap: Xe,
  onSelectNeedsMeOption: Je,
  onFreeformNeedsMeReply: Bt,
  onToggleSplitCompareCandidate: Dn,
  onToggleAutoApprovePolicy: ze,
  onRollbackConflictAudit: fe,
  shotRoutingPreview: st = null,
  onOpenModelSettings: we,
  virtualGroupRelayStatus: gt = null,
  onStopTeamCollaboration: nn,
  defaultAestheticScopeTag: wn,
  onLoadContactSheetPreview: Mn,
  onSubmitTasteCorrection: Xn,
  onDirectExportFromAesthetic: mt,
  hostAdapter: Wt,
  onProviderNeedsMeCard: an,
  onApproveUniversalProviderBudget: sn,
  onRejectUniversalProviderBudget: Mt,
  onUpsertNeedsMeCard: jn,
  onDismissNeedsMeCard: Ut,
  disableProviderNeedsMeSubscription: Zt = !1,
  pendingNeedsMeDecisionIds: Vt,
  onResumeApprovedProviderTurn: qe,
  nativeNeedMeSnapshots: pn = [],
  nativeNeedMeErrors: Ye,
  onResolveNativeNeedMe: Fn,
  onAuthorizeIntermediateMedia: Tn,
  onAddIntermediateMediaToTimeline: Jn
}) {
  const bn = c.useRef(0);
  c.useEffect(() => {
    bn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = bn.current);
  });
  const [qt, Fe] = c.useState(""), [Kt, gn] = c.useState(en), [tt, L] = c.useState(hn), [ht, _n] = c.useState(
    In
  ), [rn, Gt] = c.useState(J), [on, Ae] = c.useState(!1), [Xt, cn] = c.useState(!1), [He, it] = c.useState(!1), [vt, h] = c.useState(!1), [$, F] = c.useState({}), [A, P] = c.useState([]), [ee, ie] = c.useState(null), [ye, Z] = c.useState(!1), [ue, je] = c.useState(!1), [Te, Qe] = c.useState(!1), [Ke, rt] = c.useState(null), [Oe, Be] = c.useState(), [he, re] = c.useState(-1), [le, _e] = c.useState([]), Re = c.useRef(), [We, xt] = c.useState({}), [yt, vn] = c.useState({}), [ft, ln] = c.useState(null);
  c.useEffect(() => {
    if (!ft) return;
    const d = (x) => {
      x.key === "Escape" && ln(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [ft]);
  const [ca, dn] = c.useState([]), [kt, On] = c.useState(null), [Ra, Ea] = c.useState({}), ot = c.useRef(/* @__PURE__ */ new Set()), [la, ct] = c.useState(() => /* @__PURE__ */ new Set()), Pt = c.useRef(jn);
  Pt.current = jn;
  const jt = Zt ? void 0 : Wt?.onProviderNeedsMeCard ?? an;
  c.useEffect(() => {
    if (!jt) return;
    const d = jt((x) => {
      if (Pt.current) {
        Pt.current(x);
        return;
      }
      dn((R) => {
        const oe = R.findIndex((ve) => ve.decisionId === x.decisionId);
        return oe >= 0 ? R.map((ve, Ue) => Ue === oe ? x : ve) : [...R, x];
      });
    });
    return () => {
      d?.();
    };
  }, [jt]);
  const pt = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const x of I)
      d.set(x.decisionId, x);
    for (const x of ca)
      d.has(x.decisionId) || d.set(x.decisionId, x);
    return Array.from(d.values());
  }, [I, ca]), Yn = async (d, x, R) => {
    if (ot.current.has(d.decisionId))
      return;
    if (On(null), Je) {
      ot.current.add(d.decisionId), ct(new Set(ot.current));
      try {
        await Je(d, x, R);
      } finally {
        ot.current.delete(d.decisionId), ct(new Set(ot.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const oe = d.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const ve = Wt?.rejectUniversalProviderBudget ?? Mt;
      ot.current.add(d.decisionId), ct(new Set(ot.current));
      try {
        ve && await Promise.resolve(ve({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        ot.current.delete(d.decisionId), ct(new Set(ot.current)), dn(
          (Ue) => Ue.filter((yn) => yn.decisionId !== d.decisionId)
        ), Ut?.(d.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const ve = Wt?.approveUniversalProviderBudget ?? sn;
      if (!ve) {
        On(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const Ue = x.payload?.maxBudgetCeilingUsd, yn = typeof Ue == "number" && Number.isFinite(Ue) && Ue > 0 ? Ue : oe.recommendedCeilingUsd;
      ot.current.add(d.decisionId), ct(new Set(ot.current));
      try {
        const Pe = await ve({
          projectId: oe.projectId,
          providerId: oe.providerId,
          modelId: oe.modelId,
          inputSha256: oe.inputSha256,
          maxBudgetCeilingUsd: yn,
          decisionId: d.decisionId
        });
        if (!Pe.ok) {
          On(Pe.messageZh);
          return;
        }
        dn((Rt) => Rt.filter((La) => La.decisionId !== d.decisionId)), Ut?.(d.decisionId), qe?.({
          card: d,
          approvalToken: Pe.approvalToken,
          maxBudgetCeilingUsd: Pe.maxBudgetCeilingUsd
        }), Ge?.({
          content: `已批准 ${oe.modelId} 单次预算上限 $${Pe.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Pe.approvalToken} 继续执行。`
        });
      } catch (Pe) {
        On(
          Pe instanceof Error ? Pe.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        ot.current.delete(d.decisionId), ct(new Set(ot.current));
      }
    }
  }, Rn = c.useRef(null), Bn = c.useRef(null), da = c.useRef(null), ua = c.useRef(null), ma = c.useRef(!0), $a = c.useRef(0), Tt = c.useRef(null), Aa = c.useRef(null), xn = Ur(u);
  c.useEffect(() => {
    const d = ua.current;
    d && ma.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [w]), c.useEffect(() => {
    const d = ua.current;
    if (!d || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      ma.current && (d.scrollTop = d.scrollHeight);
    });
    return x.observe(d), () => x.disconnect();
  }, []);
  const ha = te?.filter((d) => d.origin === "orca_real_bot") ?? [], Pn = N === "orca_linked_group" ? ha.filter(ni) : [], Ln = Pn.length > 0 ? Pn : Zr(U), Da = Oe?.query ?? "", b = Pn.filter(({ displayName: d }) => d.toLowerCase().includes(Da)), T = /* @__PURE__ */ new Set([...le, ...[...w].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), Q = [
    ...Vr.some((d) => d.includes(Da)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(T).flatMap((d) => b.filter(({ botId: x }) => x === d))
  ], ae = b.filter(({ botId: d }) => !T.has(d)), ke = [...Q, ...ae], ge = !!(Oe && ke.length);
  c.useEffect(() => {
    if (Re.current === void 0 || !Tt.current) return;
    const d = Re.current;
    Re.current = void 0, Tt.current.focus(), Tt.current.setSelectionRange(d, d);
  }, [qt]);
  const xe = Pn.filter((d) => !d.paused).length, Se = Pn.length > 0 ? "orca_linked_group" : "local_builtin_studio", Jt = Se === "local_builtin_studio" && ha.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    ha.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: zt, children: "导入已有团队" })
  ] }), _t = Ln.find((d) => d.botId === U) ?? Ln[0] ?? null, Yt = y ?? qr({
    roomMode: Se,
    orcaConnected: z,
    linkedBotCount: xe
  }), zn = [...w].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), En = () => {
    gn(!1), L(!1), _n(!1);
  }, lt = () => {
    Be(void 0), je(!1), Qe(!1), Gt(!1), Ae(!1), cn(!1), it(!1), h(!1);
  }, Us = Kt || tt || ht || ge || ue || Te || rn || on || Xt || He || vt;
  c.useEffect(() => {
    if (!Us) return;
    const d = (R) => {
      R.key === "Escape" && (En(), lt());
    }, x = (R) => {
      const oe = R.target;
      if (oe instanceof Node) {
        if (!Rn.current?.contains(oe)) {
          En(), lt();
          return;
        }
        Bn.current?.contains(oe) || En(), da.current?.contains(oe) || lt();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", x);
    };
  }, [Us]);
  const Cr = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, Ja = (d, x) => {
    const R = d.slice(0, x), oe = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(R), ve = oe?.[1]?.toLowerCase();
    if (ve === void 0 || ve.includes(" ") && !Pn.some(({ displayName: Pe }) => Pe.toLowerCase().startsWith(ve))) {
      Be(void 0);
      return;
    }
    const Ue = x - (oe?.[1]?.length ?? 0) - 1, yn = d[Ue - 1];
    if (yn && /[._%+@-]/.test(yn)) {
      Be(void 0);
      return;
    }
    Oe?.start === Ue && Oe.end === x && Oe.query === ve || (Be({ start: Ue, end: x, query: ve }), re(-1), Qe(!1), Gt(!1));
  }, Ir = (d, x) => {
    Fe(d), d.startsWith("/") ? (je(!0), Be(void 0), Qe(!1), Gt(!1)) : (je(!1), Ja(d, x));
  }, Ya = async (d) => {
    ie(null);
    try {
      const x = await d();
      P((R) => [...new Map(
        [...R, ...x].map((oe) => [oe.filePath, oe])
      ).values()].slice(0, 16));
    } catch (x) {
      ie(x instanceof Error ? x.message : String(x));
    }
  }, Zs = (d) => Ya(
    async () => d.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Xr(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Sr = (d) => {
    d.preventDefault(), Z(!1);
    const x = Array.from(d.dataTransfer.files);
    x.length && (Ht ? Ya(() => Ht(x)) : Zs(x));
  }, Fa = (d = "idle") => {
    const x = qt.trim();
    if (!(!x && A.length === 0)) {
      if (d === "steer_now" && $n) {
        $n({
          content: x,
          ...A.length > 0 ? { attachments: A } : {},
          ...Ke ? { selectedSkillId: Ke } : {}
        }), Fe(""), P([]), rt(null), lt(), Tt.current && (Tt.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !De && Ve) {
        Ve(x), Fe(""), rt(null), Tt.current && (Tt.current.style.height = "auto");
        return;
      }
      Ge ? Ge({
        content: x,
        ...A.length > 0 ? { attachments: A } : {},
        ...Ke ? { selectedSkillId: Ke } : {}
      }) : fn(x), Fe(""), P([]), rt(null), lt(), Tt.current && (Tt.current.style.height = "auto");
    }
  }, wr = (d) => {
    d.preventDefault(), Fa(zn ? "queue" : "idle");
  }, Mr = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (ge) {
        if (d.key === "Escape") {
          d.preventDefault(), Be(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const x = ke.length, R = he < 0 ? d.key === "ArrowDown" ? 0 : x - 1 : (he + (d.key === "ArrowDown" ? 1 : -1) + x) % x;
          re(R), document.getElementById(`mention-option-${ke[R]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const x = ke[Math.max(he, 0)];
          x && Vs(x);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), Fa(zn ? "queue" : "idle"));
    }
  }, Vs = (d) => {
    if (!Oe) return;
    const x = `@${d.displayName} `, R = qt.slice(Oe.end).replace(/^ +/, "");
    Re.current = Oe.start + x.length, Fe(qt.slice(0, Oe.start) + x + R), d.botId !== "everyone" && _e((oe) => [d.botId, ...oe.filter((ve) => ve !== d.botId)]), Be(void 0);
  }, jr = (d) => {
    xt((x) => ({
      ...x,
      [d]: !x[d]
    }));
  }, Hn = _t ? _t.displayName : "分镜导演", Qa = B.find((d) => d.agentId === ce) ?? B.find((d) => d.isDefault) ?? B[0] ?? null, Qn = ne.find((d) => d.modelId === me) ?? ne.find((d) => d.isDefault) ?? ne[0] ?? null, Tr = _.find((d) => d.id === H) ?? _[0] ?? { label: "本机" }, Oa = be.find((d) => d.sessionId === Nt) ?? null, Ba = z && B.length > 0, qs = Ba ? [
    Qa?.displayName ?? Qa?.agentId,
    Qn?.label ?? Qn?.modelId,
    Qn && Qn.effortsKnown !== !1 && Qn.efforts.length > 0 ? K ?? Qn.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ks = new Map(Kn.map((d) => [d.botId, d])), _r = Kn.filter(({ state: d }) => d === "working").length, xa = Yt.mcpServers[0], es = E?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ya = Se === "orca_linked_group" ? `${xe} 位真实 Bot 已连接 · ${_r} 位工作中 · 默认负责人：${Hn}` : `本地协作模式 · 默认负责人：${Hn}（连接 Orca 后可切换真实团队）`, Rr = new Set(G), ka = [...O].reverse().find((d) => !Rr.has(d.auditId)), Er = i.length > 0 || r.length > 0, Gs = w.length > 0 || pt.length > 0 || !!(st && st.length > 0) || !!(ka && fe), Pa = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, Na = Pa ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${xn.toFixed(2)}/$${sl(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: Rn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Se,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: Bn,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${xe > 0 && z ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": xe > 0 && z ? "green" : "muted",
                    title: W ? `${W} · ${ya}` : ya,
                    "aria-label": W ? `${W} · ${ya}` : ya
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": W ? !0 : void 0, title: W ?? es, children: W ? `Orca Group · ${W}` : es }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": ht,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Hn}）`,
                    onClick: () => {
                      const d = !ht;
                      En(), _n(d);
                    },
                    children: [
                      Se === "local_builtin_studio" ? "内置预览 · " : "",
                      Ln.length,
                      " 人"
                    ]
                  }
                ),
                pt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      pt.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Kt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Kt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !Kt;
                      En(), gn(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${tt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": tt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !tt;
                      En(), L(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              ht && /* @__PURE__ */ n.jsxs(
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
                        Hn,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: Se === "orca_linked_group" ? `${xe} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ln.map((d) => {
                      const x = d.botId === _t?.botId, R = z && d.origin === "orca_real_bot" && ni(d) && !d.paused, oe = Ks.get(d.botId), ve = oe?.state === "waiting" ? "dot-warn" : oe?.state === "offline" ? "dot-muted" : R ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": R ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ve}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ n.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : oe ? vs[oe.state] : R ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${d.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${d.displayName}）`,
                                "aria-label": `设 ${d.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  It?.(d.botId), _n(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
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
              Kt && /* @__PURE__ */ n.jsxs(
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
                          gn(!1), zt?.();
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
                          gn(!1), St?.();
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
                          gn(!1), Ze?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    bt && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          gn(!1), bt(_t?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    xa && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: xa.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              tt && /* @__PURE__ */ n.jsxs(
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
                          L(!1), tn("brand-15s-flagship");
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
                          L(!1), tn("tech-unboxing-15s");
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
                          L(!1), tn("mood-color-demo");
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
                          L(!1), lt(), Gt((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          Na,
                          "）"
                        ]
                      }
                    ),
                    we && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          L(!1), we();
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
        Kn.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Ln.map(({ botId: d, displayName: x }) => {
          const R = Ks.get(d), oe = R ? `${x} · ${vs[R.state]}` : "";
          return R && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": R.state,
              "data-active-chat-id": R.activeChatId,
              title: `${oe}${R.activeSummary ? ` — ${R.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: oe, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: x }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${vs[R.state]}` })
                ] }),
                R.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: R.activeSummary })
              ]
            },
            d
          );
        }) }),
        Jt,
        gt && !gt.cancelled && (gt.activeRelays.length > 0 || gt.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, gt.hopCount)}/${gt.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, gt.hopCount)}/${gt.maxHops})`,
                gt.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${gt.queuedTargets.length} 项` : ` · ${gt.queuedTargets.length} queued`)
              ] }),
              nn && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: nn,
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
            ref: ua,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? ma.current = !0 : d.scrollTop < $a.current && (ma.current = !1), $a.current = d.scrollTop;
            },
            onClick: En,
            children: [
              W && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${W}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${W}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              D && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: D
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
              f && !pt.some(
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
              !Gs && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ n.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ n.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Jt,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: tl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ge ? Ge({ content: d }) : fn(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Map();
                for (const x of w)
                  x.senderType === "bot" && d.set(x.senderId, x.messageId);
                return w.map((x) => {
                  const R = x.turnTrace, oe = R?.actionExecution, ve = M?.[x.messageId], Ue = !!We[x.messageId], yn = !!yt[x.messageId], Pe = R?.state === "working", Rt = R?.activitySteps?.length ? R.activitySteps : R ? Kc(R) : [], La = [...Rt].reverse().find((V) => V.kind === "tool" && V.state === "running"), Xs = [...Rt].reverse().find((V) => V.kind === "assistant_note"), ts = Pe && R.agentStatusDetail === "waiting_approval", $r = Pe ? void 0 : gr(R?.startedAtMs, R?.completedAtMs), Ar = ts ? "等待确认中" : La ? `正在执行：${La.label}` : "思考中", Js = !Pe || x.content !== Xs?.label && x.content !== Xs?.detail && !(R.orcaChatId && Rt.length && x.content.startsWith("已发送给「")), za = Rt.filter(
                    (V) => V.kind === "assistant_note" && (Pe || !Js || V.label.trim() !== x.content.trim())
                  ), Dr = !Pe && za.length > 0 && (za.length > 1 || za.some(
                    (V) => V.state === "info" || !!V.timestampIso || !!V.mediaItems?.length || /[#*\n`![|]/.test(V.label)
                  )), Ca = Rt.filter((V) => V.kind === "thinking"), Fr = Yc(R, Rt), Ia = /* @__PURE__ */ new Map(), Ha = (V) => V.snapshotId ?? `${V.source}:${V.itemId ?? V.gateId ?? V.approvalId ?? V.sessionId ?? V.question}`;
                  for (const V of Rt)
                    V.kind === "need_me" && V.needMeSnapshot && Ia.set(Ha(V.needMeSnapshot), V.needMeSnapshot);
                  for (const V of R?.needMeSnapshots ?? [])
                    Ia.set(Ha(V), V);
                  if (x.senderType === "bot" && d.get(x.senderId) === x.messageId) {
                    for (const V of pn)
                      if (!V.botId || V.botId === x.senderId) {
                        const Ee = Ha(V);
                        Ia.has(Ee) || Ia.set(Ee, V);
                      }
                  }
                  const Ys = [...Ia.values()];
                  return /* @__PURE__ */ n.jsxs(
                    "article",
                    {
                      className: `ovs-room-bubble ${x.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                      "data-testid": `room-msg-${x.messageId}`,
                      children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "ovs-room-bubble-head", children: [
                          /* @__PURE__ */ n.jsx("strong", { children: x.senderName }),
                          R && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `ovs-turn-state-pill ovs-turn-state-${R.state}`,
                              "data-testid": `turn-state-pill-${x.messageId}`,
                              children: nl[R.state]
                            }
                          )
                        ] }),
                        Pe && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${x.messageId}`, title: R.thinkingSummary, children: [
                            /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                            Ar,
                            Rt.length > 0 && ` · ${Rt.length} 步`,
                            R?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(Gc, { startedAtMs: R.startedAtMs })
                          ] }),
                          Le && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                              "data-testid": `turn-cancel-working-${x.messageId}`,
                              onClick: () => Le(x.messageId),
                              children: "中止"
                            }
                          )
                        ] }),
                        Rt.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                          !Pe && /* @__PURE__ */ n.jsxs(
                            "button",
                            {
                              type: "button",
                              className: "ovs-tool-calls-toggle",
                              "data-testid": `turn-tool-calls-toggle-${x.messageId}`,
                              "aria-expanded": Ue,
                              onClick: () => jr(x.messageId),
                              children: [
                                /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: Ue ? "▾" : "▸" }),
                                /* @__PURE__ */ n.jsx("span", { children: el(Rt, $r) })
                              ]
                            }
                          ),
                          (Pe || Ue) && /* @__PURE__ */ n.jsx(Jc, { messageId: x.messageId, steps: Rt, live: Pe })
                        ] }),
                        Dr && /* @__PURE__ */ n.jsx(
                          "div",
                          {
                            className: "ovs-intermediate-notes",
                            "data-testid": `intermediate-notes-${x.messageId}`,
                            children: za.map((V, Ee) => /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "ovs-intermediate-note-card",
                                "data-testid": `intermediate-note-${x.messageId}-${Ee}`,
                                children: /* @__PURE__ */ n.jsx(
                                  $s,
                                  {
                                    text: V.label,
                                    onImageClick: (Et, kn) => ln({ src: Et, alt: kn })
                                  }
                                )
                              },
                              V.stepId
                            ))
                          }
                        ),
                        Ys.length > 0 && /* @__PURE__ */ n.jsx(
                          "div",
                          {
                            className: "ovs-inline-needme-list",
                            "data-testid": `inline-needme-list-${x.messageId}`,
                            children: Ys.map((V) => {
                              const Ee = Ha(V);
                              return /* @__PURE__ */ n.jsx(
                                Ri,
                                {
                                  locale: t,
                                  snapshot: V,
                                  errorMessage: Ye?.[Ee] ?? null,
                                  onResolve: Fn
                                },
                                Ee
                              );
                            })
                          }
                        ),
                        Js && (x.senderType === "bot" && (R?.state === "done" || !R) ? io(x.content).map((V, Ee) => {
                          if (V.kind === "treatment") {
                            const Et = (kn) => {
                              Ge ? Ge({ content: kn }) : fn(kn);
                            };
                            return /* @__PURE__ */ n.jsx(
                              qc,
                              {
                                data: V.data,
                                onStartShoot: (kn) => Et(`按视觉方案「${kn.title}」立即按此开拍执行`),
                                onSwitchLook: (kn) => Et(`保留「${kn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                              },
                              `${x.messageId}_t_${Ee}`
                            );
                          }
                          return V.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                            Vc,
                            {
                              data: V.data,
                              defaultScopeTag: wn,
                              onLoadContactSheetPreview: Mn,
                              onSubmitTasteCorrection: Xn,
                              onDirectExport: mt
                            },
                            `${x.messageId}_r_${Ee}`
                          ) : /* @__PURE__ */ n.jsx(
                            $s,
                            {
                              text: V.text,
                              onImageClick: (Et, kn) => ln({ src: Et, alt: kn })
                            },
                            `${x.messageId}_m_${Ee}`
                          );
                        }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: x.content })),
                        /* @__PURE__ */ n.jsx(
                          Qc,
                          {
                            messageId: x.messageId,
                            items: Fr,
                            onOpenLightbox: (V, Ee, Et) => ln({ src: V, alt: Ee, media: Et }),
                            onAuthorizeMedia: Tn,
                            onAddToTimeline: Jn
                          }
                        ),
                        oe && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                          /* @__PURE__ */ n.jsx("span", { children: oe.summaryZh }),
                          oe.status === "applied" && qn?.(oe.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => dt?.(x.messageId), children: "撤销" }),
                          oe.pendingActions?.some((V) => V.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => va?.(x.messageId), children: "采纳到时间轴" }),
                          oe.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                            "已跳过 ",
                            oe.skippedCount,
                            " 项：",
                            oe.warnings?.at(-1)
                          ] }),
                          oe.pendingMediaAuthorizations && oe.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                            /* @__PURE__ */ n.jsxs("label", { children: [
                              /* @__PURE__ */ n.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: !!Ra[x.messageId],
                                  onChange: (V) => {
                                    const Ee = V.currentTarget.checked;
                                    Ea((Et) => ({ ...Et, [x.messageId]: Ee }));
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
                                disabled: !An,
                                onClick: () => An?.(x.messageId, !!Ra[x.messageId]),
                                children: `全部上轨（共 ${oe.pendingMediaAuthorizations.length} 项）`
                              }
                            )
                          ] }),
                          oe.pendingMediaAuthorizations?.map((V) => /* @__PURE__ */ n.jsxs(
                            "form",
                            {
                              className: "ovs-chat-media-card",
                              "data-testid": "pending-media-authorization",
                              onSubmit: (Ee) => {
                                Ee.preventDefault(), Ct?.(x.messageId, V.requestId, new FormData(Ee.currentTarget).has("directory"));
                              },
                              children: [
                                /* @__PURE__ */ n.jsx("strong", { children: V.title ?? V.fileName }),
                                /* @__PURE__ */ n.jsx("small", { title: V.filePath, children: V.filePath }),
                                /* @__PURE__ */ n.jsxs("small", { children: [
                                  { video: "视频", audio: "音频", image: "图片" }[V.mediaKind],
                                  " · ",
                                  V.sizeBytes.toLocaleString(),
                                  " B · ",
                                  V.targetTrack ?? (V.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                  " · ",
                                  V.startFrame !== void 0 ? `${V.startFrame} 帧` : V.startSec !== void 0 ? `${V.startSec} 秒` : "轨道末尾"
                                ] }),
                                /* @__PURE__ */ n.jsxs("label", { children: [
                                  /* @__PURE__ */ n.jsx("input", { type: "checkbox", name: "directory" }),
                                  " 同时授权所在输出目录"
                                ] }),
                                /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Ct, children: "确认授权并导入时间轴" })
                              ]
                            },
                            V.requestId
                          )),
                          oe.pendingActions?.map((V, Ee) => V.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                            "待确认提案 · $0.00 · ",
                            V.prompt
                          ] }, Ee))
                        ] }),
                        x.senderType === "system" && x.content === Gr && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "unbound-chat-import",
                            onClick: zt,
                            children: "导入已有团队"
                          }
                        ),
                        (x.orcaChatId ?? R?.orcaChatId) && (ts || R?.state === "blocked" && Dt?.(x.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                          ts && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                            /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                              /* @__PURE__ */ n.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": `inline-approval-input-${x.messageId}`,
                                  placeholder: "输入确认回复（如：同意继续）",
                                  value: $[x.messageId] ?? "",
                                  onChange: (V) => {
                                    const Ee = V.target.value;
                                    F((Et) => ({ ...Et, [x.messageId]: Ee }));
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
                                    const V = x.orcaChatId ?? R?.orcaChatId ?? "", Ee = ($[x.messageId] ?? "").trim() || "同意继续";
                                    et && V ? et({
                                      kind: "chat_waiting_reply",
                                      environmentId: R?.orcaChatEnvironment ?? H,
                                      sessionId: V,
                                      replyText: Ee
                                    }) : Ge && Ge({ content: Ee }), F((Et) => ({ ...Et, [x.messageId]: "" }));
                                  },
                                  children: "回复并继续"
                                }
                              )
                            ] })
                          ] }),
                          R?.state === "blocked" && Dt?.(x.messageId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              onClick: () => oa?.(x.messageId),
                              children: "重试获取回复"
                            }
                          )
                        ] }),
                        ve && /* @__PURE__ */ n.jsxs("div", { role: "error" in ve ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                          "error" in ve ? `未能投递至执行引擎：${ve.error}` : `已投递 · 回执：${ve.messageId}`,
                          "error" in ve && /* @__PURE__ */ n.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "recovery-retry-btn",
                                onClick: () => {
                                  at ? at(x, { kind: "retry", labelZh: "一键重试投递" }) : $e?.(x);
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
                                  at ? at(x, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : $e?.(x);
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
                                  at ? at(x, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (lt(), it(!0));
                                },
                                children: "切换同级备用模型重跑"
                              }
                            )
                          ] })
                        ] }),
                        x.attachments && x.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: x.attachments.map((V) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                          "📎 ",
                          V.displayName
                        ] }, V.attachmentId)) }),
                        (R?.thinkingSummary || Ca.length > 0) && !Pe && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                          /* @__PURE__ */ n.jsxs(
                            "button",
                            {
                              type: "button",
                              className: "ovs-thinking-toggle",
                              "data-testid": `turn-thinking-toggle-${x.messageId}`,
                              "aria-expanded": yn,
                              onClick: () => vn((V) => ({
                                ...V,
                                [x.messageId]: !V[x.messageId]
                              })),
                              children: [
                                /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: yn ? "▾" : "▸" }),
                                /* @__PURE__ */ n.jsxs(
                                  "span",
                                  {
                                    className: "ovs-thinking-summary",
                                    "data-testid": `turn-thinking-${x.messageId}`,
                                    children: [
                                      "💭 思考过程",
                                      Ca.length > 0 ? `（${Ca.length} 段）` : ""
                                    ]
                                  }
                                )
                              ]
                            }
                          ),
                          yn && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-thinking-detail-list",
                              "data-testid": `turn-thinking-drawer-${x.messageId}`,
                              children: Ca.length > 0 ? Ca.map((V) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: V.label }, V.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: R?.thinkingSummary })
                            }
                          )
                        ] }),
                        R?.artifactLinks && R.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                          "div",
                          {
                            className: "ovs-artifact-links-row",
                            "data-testid": `turn-artifacts-${x.messageId}`,
                            children: R.artifactLinks.map((V) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                              V.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                              V.labelZh
                            ] }, V.artifactId))
                          }
                        ),
                        R && !R.orcaChatId && (R.state === "working" || R.state === "thinking" || R.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": `turn-stop-btn-${x.messageId}`,
                            onClick: () => Le?.(x.messageId),
                            children: "中断本次执行"
                          }
                        ) })
                      ]
                    },
                    x.messageId
                  );
                });
              })(),
              (() => {
                const d = new Set(
                  w.filter((R) => R.senderType === "bot").map((R) => R.senderId)
                ), x = pn.filter(
                  (R) => !R.botId || !d.has(R.botId)
                );
                return x.length === 0 ? null : /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: x.map((R) => {
                  const oe = R.snapshotId ?? `${R.source}:${R.itemId ?? R.gateId ?? R.approvalId ?? R.sessionId ?? R.question}`;
                  return /* @__PURE__ */ n.jsx(
                    Ri,
                    {
                      locale: t,
                      snapshot: R,
                      errorMessage: Ye?.[oe] ?? null,
                      onResolve: Fn
                    },
                    oe
                  );
                }) });
              })(),
              st && st.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        st.reduce((d, x) => d + x.estimatedCostUsd, 0).toFixed(2),
                        st.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: st.map((d, x) => {
                      const R = d.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ n.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": d.chosenChannel,
                          children: [
                            /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              d.shotSemanticClass === "title_typography" ? "标题字卡" : d.shotSemanticClass === "infographic_motion" ? "数据动效" : d.shotSemanticClass === "brand_endcard" ? "品牌落版" : d.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: R ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: R ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((oe) => qa(oe)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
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
              pt.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: pt.map((d) => {
                const x = d.conflictId ? C.find(
                  (oe) => oe.conflictId === d.conflictId
                ) ?? null : null, R = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ n.jsx(
                  Hc,
                  {
                    locale: t,
                    card: d,
                    activePlan: R,
                    conflictSession: x,
                    autoApprovePolicy: S,
                    conflictAuditLog: O,
                    rolledBackAuditIds: G,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? kt ?? f : null,
                    actionPending: !!(Vt?.has(d.decisionId) || la.has(d.decisionId)),
                    onSelectOption: (oe, ve, Ue) => Yn(oe, ve, Ue),
                    onFreeformReply: (oe, ve) => Bt?.(oe, ve),
                    onToggleSplitComparePatch: Dn,
                    onToggleAutoApprovePolicy: ze,
                    onRollbackConflictAudit: fe
                  },
                  d.decisionId
                );
              }) }),
              ka && fe && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ka.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ka.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => fe(ka.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Gs && Er && /* @__PURE__ */ n.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ n.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ n.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((d) => {
                    const x = al(d.authorBotId), R = o === d.patchId;
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${d.patchId}`,
                        style: { borderLeftColor: x.colorHex },
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ n.jsx(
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
                                onClick: () => Ie(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${R ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => Ot(d.patchId),
                                children: R ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => Gn(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => Ft(d.patchId),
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
                            onClick: () => wt(d.clipId, d.takeId),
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
            ref: da,
            className: `ovs-composer-dock${ye ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: wr,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), Z(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && Z(!1);
            },
            onDrop: Sr,
            children: [
              /* @__PURE__ */ n.jsx(
                ro,
                {
                  open: rn,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: m,
                  projectSpentUsd: xn,
                  costLedger: u,
                  vaultRecords: g,
                  onRefreshProviderBalance: p,
                  onChangePermissionMode: ut,
                  onUpdateBudgetCap: Xe,
                  onOpenModelSettings: we
                }
              ),
              /* @__PURE__ */ n.jsx(
                oo,
                {
                  open: on,
                  locale: t,
                  onPickAttachment: () => {
                    lt(), Sn ? Ya(Sn) : Aa.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = Tt.current;
                    if (lt(), !d) return;
                    d.focus();
                    const { selectionStart: x, selectionEnd: R } = d, oe = qt.slice(0, x), ve = oe + (oe && !/[\s\p{P}]$/u.test(oe) ? " @" : "@"), Ue = ve + qt.slice(R);
                    Re.current = ve.length, Fe(Ue), Ja(Ue, ve.length);
                  },
                  onTriggerSlash: () => {
                    lt(), je(!0);
                  },
                  onTriggerSkills: () => {
                    lt(), Qe(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                co,
                {
                  open: Xt,
                  locale: t,
                  members: Ln,
                  defaultResponderBotId: _t?.botId ?? null,
                  mentionOnly: mn,
                  onSelectResponder: (d) => {
                    Cn?.(!1), It?.(d), cn(!1);
                  },
                  onSelectMentionOnly: () => {
                    Cn?.(!0), cn(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                lo,
                {
                  open: He,
                  locale: t,
                  orcaConnected: z,
                  loadingEngines: se,
                  loadingModels: Y,
                  engines: B,
                  models: ne,
                  selectedAgentId: Qa?.agentId ?? null,
                  selectedModelId: Qn?.modelId ?? null,
                  selectedEffort: K,
                  hasActiveSession: !!(Nt || w.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => de?.(d),
                  onSelectModel: (d, x) => {
                    Ce?.(d, x), it(!1);
                  },
                  onSelectEffort: (d) => {
                    Me?.(d), it(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                uo,
                {
                  open: vt,
                  locale: t,
                  memberName: Hn,
                  environments: _,
                  activeEnvironmentId: H,
                  sessions: be,
                  activeSessionId: Nt,
                  loading: sa,
                  onClose: () => h(!1),
                  onSelectEnvironment: j,
                  onSelectSession: (d) => {
                    ia?.(d), h(!1);
                  },
                  onCreateNewSession: () => {
                    Vn?.(), h(!1);
                  },
                  onRenameSession: (d, x) => ra?.(d, x)
                }
              ),
              !Sn && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: Aa,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (d) => {
                    Zs(Array.from(d.currentTarget.files ?? [])), d.currentTarget.value = "";
                  }
                }
              ),
              ee && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ee
              ] }),
              ge && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Q], ["BOTS", ae]].map(([d, x]) => x.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    x.map((R, oe) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${R.botId}`,
                        "data-testid": `mention-option-${R.botId}`,
                        "aria-selected": ke[Math.max(he, 0)]?.botId === R.botId,
                        onMouseDown: (ve) => ve.preventDefault(),
                        onClick: () => Vs(R),
                        children: [
                          /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${oe % 3}`, children: R.botId === "everyone" ? "👥" : R.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ n.jsx("span", { children: R.displayName }),
                          R.paused && /* @__PURE__ */ n.jsx("small", { children: "已暂停" })
                        ]
                      },
                      R.botId
                    ))
                  ] }, d))
                }
              ),
              ue && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Yt.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        Fe(`${d.command} `), je(!1);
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
              Te && (() => {
                const d = Yt.installedSkills.filter(
                  (R) => R.category !== "director" && !ai(R.skillId)
                ), x = Yt.installedSkills.filter(
                  (R) => R.category === "director" || ai(R.skillId)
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
                            d.map((R) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${R.skillId}`,
                                onClick: () => {
                                  Fe(R.triggerPromptZh), rt(null), Qe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: R.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: R.descriptionZh })
                                ]
                              },
                              R.skillId
                            ))
                          ]
                        }
                      ),
                      x.length > 0 && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            x.map((R) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${R.skillId}`,
                                onClick: () => {
                                  Fe(R.triggerPromptZh), rt(R.skillId), Qe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: R.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: R.descriptionZh })
                                ]
                              },
                              R.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-card", children: [
                Ke && (() => {
                  const d = Yt.installedSkills.find(
                    (x) => x.skillId === Ke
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
                              d?.labelZh ?? Ke
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => rt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                A.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: A.map((d) => /* @__PURE__ */ n.jsxs(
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
                              onClick: () => P(
                                (x) => x.filter(
                                  (R) => R.attachmentId !== d.attachmentId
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
                At.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      At.length,
                      "）：",
                      At[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: Tt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Hn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: qt,
                    "aria-autocomplete": "list",
                    "aria-controls": ge ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ge && he >= 0 ? `mention-option-${ke[he]?.botId}` : void 0,
                    onChange: (d) => {
                      Ir(d.target.value, d.target.selectionStart), Cr(d.target);
                    },
                    onSelect: (d) => {
                      const x = d.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ja(x.value, x.selectionStart) : Be(void 0);
                    },
                    onKeyDown: Mr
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
                            className: `ovs-composer-icon-btn ${on ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": on,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !on;
                              lt(), Ae(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Xt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Xt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !Xt;
                              lt(), cn(d);
                            },
                            children: t === "zh-CN" ? `回复：${mn ? "仅 @" : Hn} ▾` : `Replies: ${mn ? "Mentions" : Hn} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Pa ? "ovs-composer-budget-local" : ""} ${rn ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Pa ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${Na}` : `Guardrail & budget: ${Na}`,
                            "aria-expanded": rn,
                            title: Pa ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${Na}）`,
                            onClick: () => {
                              const d = !rn;
                              lt(), Gt(d);
                            },
                            children: [
                              "🛡 ",
                              Na
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${He ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ba,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": He,
                            title: qs,
                            onClick: () => {
                              if (!Ba) return;
                              const d = !He;
                              lt(), it(d);
                            },
                            children: [
                              qs,
                              Ba ? " ▾" : ""
                            ]
                          }
                        ),
                        zn ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!zn.turnTrace?.workerLinks?.length || !zn.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Le?.(zn.messageId),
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
                              onClick: () => Fa("queue"),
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
                              onClick: () => Fa("steer_now"),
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
                        "aria-expanded": vt,
                        onClick: () => {
                          const d = !vt;
                          lt(), d && nt?.(), h(d);
                        },
                        children: [
                          "🖥 ",
                          Tr.label,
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
                        "aria-expanded": vt,
                        onClick: () => {
                          const d = !vt;
                          lt(), d && nt?.(), h(d);
                        },
                        children: [
                          "👥 ",
                          W || X || es,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Oa ? Oa.title : ya,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: Oa ? Oa.title : xa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        ft && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": ft.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => ln(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: ft.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      ft.media && Jn && (ft.media.kind === "image" || ft.media.kind === "video" || ft.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            Jn(ft.media), ln(null);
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
                          onClick: () => ln(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: /* @__PURE__ */ n.jsx("img", { src: ft.src, alt: ft.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), vr = [400, 1200, 2500], Za = vr.length;
function il(e) {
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
function rl(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Hs = 0.25, Ws = 4, xs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Di = [0.5, 1, 1.5, 2, 3], ol = 960, cl = 540, xr = 480, yr = 270, Fi = xr, Oi = yr, kr = 4;
function ll(e) {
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
function dl(e, t) {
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
            if (!ll(a)) return !1;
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
function ul(e, t, s = kr) {
  const a = [], i = t + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !Qt(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const l = pe(o.timelineStart);
        l > t && l <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, pe(o.sourceRange.startTime)),
          timelineStartSec: l
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function ml(e, t, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoWidth : t.naturalWidth, o = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoHeight : t.naturalHeight;
  if (!r || !o) return !1;
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, m = (s - f) / 2, u = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, m, u, f, v), !0;
}
function hl({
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
  return /* @__PURE__ */ n.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: _a(e && t ? i : s) });
}
function Bi(e) {
  if (!Number.isFinite(e)) return 1;
  const t = Math.max(Hs, Math.min(Ws, e));
  return Math.round(t * 100) / 100;
}
function Pi(e, t) {
  if (t === "in")
    return xs.find((a) => a > e + 1e-4) ?? Ws;
  for (let s = xs.length - 1; s >= 0; s -= 1) {
    const a = xs[s];
    if (a < e - 1e-4)
      return a;
  }
  return Hs;
}
function fl(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function pl(e, t) {
  const s = Va(e.rate), a = Va(t);
  return s.num === a.num && s.den === a.den ? e.value : Xi(e, t, "nearest").value;
}
function Li(e, t, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, pl(t, a));
  return Qr(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function bl(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function zi(e, t) {
  const s = Math.max(0, pe(t)), a = e.tracks.filter(
    (l) => l.kind === "video" && Qt(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || bl(v)) return !1;
      const m = s - pe(v.timelineStart);
      return m >= 0 && m < pe(v.sourceRange.duration);
    });
    f && o.push({
      track: l,
      clip: f,
      sourceOffset: s - pe(f.timelineStart)
    });
  }
  return o;
}
function gl(e, t, s) {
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
      const v = f / 255, m = (i[l + 3] ?? 0) / 255, u = v + m * (1 - v);
      u <= 0 || (i[l] = Math.round((o[l] * v + i[l] * m * (1 - v)) / u), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * m * (1 - v)) / u), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * m * (1 - v)) / u), i[l + 3] = Math.round(u * 255));
    }
  }
  return { width: e, height: t, data: i };
}
function Nr(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Hi(e, t) {
  const s = Math.max(0, pe(t)), a = e.filter(
    (l) => l.kind === "audio" && Qt(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = Nr(f), m = Math.max(0, Math.min(1, v));
    for (const u of l.clips) {
      if (!u.enabled || u.mediaRef.kind === "missing") continue;
      const g = pe(u.timelineStart), p = pe(u.sourceRange.duration), k = s - g;
      if (k < 0 || k >= p) continue;
      const I = pe(u.sourceRange.startTime) + Math.min(Math.max(0, p - 1e-3), Math.max(0, k));
      o.push({
        track: l,
        clip: u,
        sourceTimeSec: I,
        gain: v,
        elementVolume: m
      });
    }
  }
  return o;
}
function Wi(e, t, s) {
  const a = Math.max(0, pe(s));
  let i = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !Qt(p))) {
      for (const k of p.clips) {
        if (!k.enabled) continue;
        const I = pe(k.timelineStart), C = I + Math.max(0.04, pe(k.sourceRange.duration));
        if (a >= I - 1e-4 && a <= C + 1e-4) {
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
  const r = pe(i.timelineStart), o = Math.max(0.04, pe(i.sourceRange.duration)), l = r + o;
  if (a < r - 1e-4 || a > l + 1e-4)
    return null;
  const f = e.tracks.find(
    (p) => p.clips.some((k) => k.id === i.id)
  ), v = f ? [...f.clips].sort(
    (p, k) => pe(p.timelineStart) - pe(k.timelineStart)
  ) : [], m = v.findIndex((p) => p.id === i.id), u = m > 0 ? v[m - 1] ?? null : null, g = m >= 0 && m < v.length - 1 ? v[m + 1] ?? null : null;
  if (i.transitionIn) {
    const p = i.transitionIn, k = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), I = a - r;
    if (I >= -1e-4 && I <= k + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, I / k)), S = si(p.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: p,
        progress: C,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
        blendOptions: {
          presetId: p.presetId,
          progress: C,
          easing: p.easing,
          smoothness: p.params?.smoothness,
          strength: p.params?.strength,
          squaresX: p.params?.squaresX,
          squaresY: p.params?.squaresY,
          fromSeed: u?.id,
          toSeed: i.id,
          fadeFromBlack: u === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const p = i.transitionOut, k = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), I = l - k;
    if (a >= I - 1e-4 && a <= l + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, (a - I) / k)), S = si(p.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: p,
        progress: C,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
        blendOptions: {
          presetId: p.presetId,
          progress: C,
          easing: p.easing,
          smoothness: p.params?.smoothness,
          strength: p.params?.strength,
          squaresX: p.params?.squaresX,
          squaresY: p.params?.squaresY,
          fromSeed: i.id,
          toSeed: g?.id,
          fadeToBlack: g === null
        }
      };
    }
  }
  return null;
}
function Ui(e) {
  const t = e?.metadata?.commercialMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = No.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Co(a.data), r = Io.safeParse({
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
function Zi(e, t, s, a) {
  const i = Math.max(0, pe(s));
  let r = null, o = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !Qt(v))) {
      for (const m of v.clips) {
        if (!m.enabled) continue;
        const u = pe(m.timelineStart), g = Math.max(0.04, pe(m.sourceRange.duration)), p = u + g;
        if (i >= u - 1e-4 && i <= p + 1e-4) {
          const k = Ui(m);
          if (k) {
            r = m, o = k;
            break;
          }
        }
      }
      if (r && o)
        break;
    }
  if (r && o) {
    const v = pe(r.timelineStart), m = Math.max(0, i - v), u = Math.min(o.params.durationSec, m);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: u
    };
  }
  if (a)
    return null;
  const l = Ui(t);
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
function Vi(e) {
  const t = e?.metadata?.programmaticMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = eo.safeParse(s.templateId);
  if (!a.success) return null;
  const i = So(a.data), r = to.safeParse({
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
function qi(e, t, s, a) {
  const i = Math.max(0, pe(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !Qt(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = pe(l.timelineStart), v = Math.max(0.04, pe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = ii(l.mathExplainer.templateId);
          return {
            clipId: l.id,
            scene: l.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              l.mathExplainer.durationSec,
              Math.max(0, i - f)
            )
          };
        }
      }
  if (a || !t?.mathExplainer) return null;
  const r = ii(t.mathExplainer.templateId);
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
function Ki(e, t, s, a) {
  const i = Math.max(0, pe(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !Qt(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = pe(l.timelineStart), v = Math.max(0.04, pe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = ci(l.motion3D.presetId);
          return {
            clipId: l.id,
            scene: l.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(l.motion3D.durationSec, Math.max(0, i - f))
          };
        }
      }
  if (a || !t?.motion3D) return null;
  const r = ci(t.motion3D.presetId);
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
function Gi(e, t, s, a) {
  const i = Math.max(0, pe(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !Qt(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = pe(l.timelineStart), v = Math.max(0.04, pe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = Vi(l);
          if (m)
            return {
              clipId: l.id,
              ...m,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - f))
            };
        }
      }
  if (a) return null;
  const r = Vi(t);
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
const Ol = c.memo(function({
  locale: t,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: f,
  resolveMediaPlaybackUrlDetail: v,
  onInvalidatePlaybackUrl: m,
  previewProxyStatusByUri: u,
  projectFilePath: g,
  luts: p,
  playhead: k,
  subscribePlayhead: I,
  getPlayhead: C,
  isPlaying: S,
  canUndo: O,
  canRedo: G,
  cursorsHidden: J,
  splitCompareOpen: E,
  splitPositionPct: N,
  comparePatch: W,
  isExpanded: z = !1,
  onToggleExpand: te,
  onImportMedia: U,
  onOpenProject: w,
  onGenerateFirstShot: y,
  onTogglePlay: D,
  onUndo: M,
  onRedo: X,
  onToggleCursorsHidden: _,
  onToggleSplitCompare: H,
  onChangeSplitPosition: j
}) {
  const B = i?.enabled && !a.tracks.some((b) => !Qt(b) && b.clips.some((T) => T.id === i.id)) ? i : null, [se, ne] = c.useState("16:9"), [Y, ce] = c.useState(!1), [me, K] = c.useState("fit"), [de, Ce] = c.useState(1), [Me, be] = c.useState({
    x: 0,
    y: 0
  }), [Nt, sa] = c.useState(!1), [nt, ia] = c.useState({ width: 0, height: 0 }), Vn = c.useRef(null), ra = c.useRef(null), mn = c.useRef(null), Cn = c.useRef(null), $n = c.useRef(null), et = c.useRef(null), at = c.useRef(null), bt = c.useRef(null), At = c.useRef(null), De = c.useRef(null), Dt = c.useRef(null), [oa, qn] = c.useState(!1), [dt, va] = c.useState(!1), [Ct, An] = c.useState({ status: "idle" }), [Kn, en] = c.useState(0), [hn, In] = c.useState(0), [It, Ze] = c.useState({}), [zt, St] = c.useState({}), [$e, Sn] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Ht = c.useRef(null), Ge = c.useRef(0), Le = c.useMemo(() => {
    const b = Object.entries(It);
    if (b.length === 0) return l;
    const T = { ...l ?? {} };
    for (const [q, Q] of b) {
      const ae = l?.[q];
      ae && ae !== Q.baseUrl || (Q.url ? T[q] = Q.url : delete T[q]);
    }
    return T;
  }, [l, It]), Ve = c.useRef({
    key: "",
    time: k
  }), tn = c.useCallback((b) => () => {
  }, []), fn = c.useCallback(() => {
    const b = C ? C() : k;
    if (!S) {
      const Se = `paused:${b.value}:${b.rate}`;
      return Ve.current.key !== Se && (Ve.current = { key: Se, time: b }), Ve.current.time;
    }
    const T = Math.max(0, pe(b)), q = zi(a, b).map((Se) => `${Se.track.id}:${Se.clip.id}`).join(","), Q = Hi(a.tracks, b).map((Se) => `${Se.track.id}:${Se.clip.id}`).join(","), ae = Li(a.tracks, b, a.settings.fps).map((Se) => Se.id).join(","), ke = Wi(a, B, b), ge = !!(Zi(a, B, b, !0) || Ki(a, B, b, !0) || qi(a, B, b, !0) || Gi(a, B, b, !0)), xe = ke || ge ? `dyn:${b.value}:${b.rate}` : `play:${q}|${Q}|${ae}|${Math.floor(T)}`;
    return Ve.current.key !== xe && (Ve.current = { key: xe, time: b }), Ve.current.time;
  }, [C, k, S, a, B]), Ie = c.useSyncExternalStore(
    I ?? tn,
    fn,
    () => k
  ), Gn = c.useRef(Ie);
  Gn.current = C ? C() : k;
  const Ft = c.useRef(null), [Ot, wt] = c.useState(!1), [ut, Xe] = c.useState(null), Je = c.useRef(!1), Bt = c.useRef(null), Dn = c.useRef(void 0), ze = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, fe = c.useRef(ze), [st, we] = c.useState(0), gt = c.useRef(S);
  gt.current = S;
  const nn = c.useRef(() => {
  }), wn = c.useRef(() => {
  }), Mn = c.useRef(!0), Xn = c.useRef(!0);
  fe.current !== ze && (fe.current = ze, Je.current = !1, Ft.current = null, Bt.current = null, Dn.current = void 0, Ve.current = { key: "", time: k });
  const mt = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = Vn.current;
    if (!b) return;
    (() => {
      const Q = b.getBoundingClientRect();
      if (Q.width > 0 && Q.height > 0) {
        const ae = Math.floor(Q.width), ke = Math.floor(Q.height);
        ia(
          (ge) => ge.width === ae && ge.height === ke ? ge : { width: ae, height: ke }
        );
      }
    })();
    let q = null;
    return typeof ResizeObserver < "u" && (q = new ResizeObserver((Q) => {
      const ae = Q[0];
      if (!ae) return;
      const ke = Math.floor(ae.contentRect.width), ge = Math.floor(ae.contentRect.height);
      ke > 0 && ge > 0 && ia(
        (xe) => xe.width === ke && xe.height === ge ? xe : { width: ke, height: ge }
      );
    }), q.observe(b)), () => {
      q?.disconnect();
    };
  }, []);
  const Wt = c.useMemo(() => {
    if (nt.width <= 0 || nt.height <= 0) return null;
    const b = fl(se), T = Math.max(1, nt.width - 4), q = Math.max(1, nt.height - 4), Q = Math.max(1, Math.floor(Math.min(T, q * b))), ae = Math.max(1, Math.floor(Q / b));
    return { width: Q, height: ae };
  }, [nt.width, nt.height, se]), an = me === "fit" ? 1 : de, sn = me === "custom" && de > 1, Mt = c.useMemo(() => {
    if (!sn) return { maxX: 0, maxY: 0 };
    const b = Wt?.width ?? Fi, T = Wt?.height ?? Oi, q = nt.width > 0 ? nt.width : b, Q = nt.height > 0 ? nt.height : T;
    return {
      maxX: Math.max(0, Math.round((b * de - q) / 2)),
      maxY: Math.max(0, Math.round((T * de - Q) / 2))
    };
  }, [sn, Wt, nt.width, nt.height, de]), jn = c.useCallback(
    (b, T) => ({
      x: Math.max(-Mt.maxX, Math.min(Mt.maxX, Math.round(b))),
      y: Math.max(-Mt.maxY, Math.min(Mt.maxY, Math.round(T)))
    }),
    [Mt.maxX, Mt.maxY]
  ), Ut = c.useMemo(
    () => sn ? jn(Me.x, Me.y) : { x: 0, y: 0 },
    [sn, jn, Me.x, Me.y]
  ), Zt = c.useCallback(() => {
    K("fit"), Ce(1), be({ x: 0, y: 0 });
  }, []), Vt = c.useCallback((b) => {
    const T = Bi(b);
    K("custom"), Ce(T), T <= 1 && be({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = Vn.current;
    if (!b) return;
    const T = (q) => {
      if (!(q.ctrlKey || q.metaKey)) return;
      q.preventDefault();
      const Q = q.deltaY < 0 ? 1.2 : 1 / 1.2;
      K("custom"), Ce((ae) => {
        const ke = Bi(ae * Q);
        return ke <= 1 && be({ x: 0, y: 0 }), ke;
      });
    };
    return b.addEventListener("wheel", T, { passive: !1 }), () => {
      b.removeEventListener("wheel", T);
    };
  }, []), c.useEffect(() => () => {
    At.current?.(), At.current = null;
  }, []);
  const qe = c.useMemo(() => Ka(p), [p]), pn = c.useMemo(
    () => Li(
      a.tracks,
      Ie,
      a.settings.fps
    ),
    [a.tracks, Ie, a.settings.fps]
  ), Ye = c.useMemo(
    () => Wi(a, B, Ie),
    [a, B, Ie]
  ), Fn = Math.max(2, pn.reduce((b, T) => b + T.text.split(/\r?\n/).length, 0)), Tn = pe(Ie), Jn = (b) => b ? a.tracks.filter(Qt).flatMap((T) => T.clips).find((T) => T.id === b && T.enabled) : void 0, bn = c.useMemo(
    () => zi(a, Ie),
    [a, Ie]
  ), qt = bn[0]?.clip, Fe = c.useMemo(
    () => r && !S ? [] : bn.slice(1),
    [r, S, bn]
  ), Kt = c.useMemo(
    () => r && !S ? [] : Hi(a.tracks, Ie),
    [r, S, a.tracks, Ie]
  ), gn = c.useMemo(
    () => dt ? Kt.map((b) => ({ ...b, elementVolume: 0 })) : Kt,
    [Kt, dt]
  ), tt = bc(
    gn,
    S,
    Le,
    f,
    g,
    m,
    ze
  ), L = r && !S ? B : qt, ht = c.useMemo(
    () => L ? a.tracks.find((b) => b.clips.some((T) => T.id === L.id)) : void 0,
    [a.tracks, L]
  ), _n = c.useMemo(
    () => a.tracks.some((b) => b.kind === "audio" && Qt(b) && b.solo),
    [a.tracks]
  ), rn = ht ? typeof ht.volumeDb == "number" ? ht.volumeDb : typeof ht.metadata?.volumeDb == "number" ? ht.metadata.volumeDb : void 0 : void 0, Gt = Math.max(0, Math.min(1, Nr(rn))), on = dt || !ht || ht.muted || !Qt(ht) || _n && !ht.solo || Gt <= 0, Ae = !!L, Xt = !!(L && !Jr(L) && Fe.length === 0), cn = Ye?.blendOptions, He = L && (L.id === cn?.fromSeed || L.id === cn?.toSeed) ? cn : void 0, it = He ? Jn(L?.id === He.fromSeed ? He.toSeed : He.fromSeed) : void 0, vt = c.useMemo(
    () => a.nodeGraphs.find((b) => b.id === L?.nodeGraphId) ?? o,
    [a.nodeGraphs, L?.nodeGraphId, o]
  ), h = L?.metadata?.storyboard === !0, $ = !!(!E && !He && dl(vt, qe) && (!L || !h && L.mediaRef.kind !== "missing")), F = !E;
  Mn.current = $, Xn.current = F;
  const A = $ ? ol : xr, P = $ ? cl : yr, ee = L?.mediaRef.uri, ie = ee ? Le?.[ee] : void 0, ye = c.useRef($e);
  ye.current = $e;
  const Z = c.useCallback(() => {
    Ht.current !== null && (clearTimeout(Ht.current), Ht.current = null), Ge.current += 1;
  }, []);
  c.useEffect(() => () => {
    Z();
  }, [Z]), c.useEffect(() => {
    Z(), Je.current = !1, Ft.current = null, wt(!1), Xe(null), Ze({}), St({}), Sn({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const b of [
      mn.current,
      Cn.current,
      $n.current,
      et.current
    ]) {
      const T = b?.getContext("2d");
      b && T && T.clearRect(0, 0, b.width, b.height);
    }
    Ne.syncLookaheadPins([]);
  }, [ze, Z]);
  const ue = c.useCallback(
    (b) => {
      ye.current = b, Sn(b);
    },
    []
  ), je = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Te = c.useRef(null);
  c.useEffect(() => {
    Z(), Te.current = null, Xe(null), ue({ clipId: L?.id ?? "", uri: ee ?? "", phase: "idle", attempt: 0 }), je.current = {
      clipId: L?.id ?? "",
      uri: ee ?? "",
      url: ee ? l?.[ee] : void 0
    };
  }, [L?.id, ee, Z, ue]), c.useEffect(() => {
    const b = L?.id ?? "", T = ee ?? "", q = T ? l?.[T] : void 0, Q = je.current;
    if (Q.clipId !== b || Q.uri !== T) {
      je.current = { clipId: b, uri: T, url: q };
      return;
    }
    if (q && q !== Q.url) {
      je.current = { clipId: b, uri: T, url: q }, T && (St((ge) => {
        if (!ge[T]) return ge;
        const xe = { ...ge };
        return delete xe[T], xe;
      }), Ze((ge) => {
        if (!(T in ge)) return ge;
        const xe = { ...ge };
        return delete xe[T], xe;
      }));
      const ae = Te.current;
      if (!!(ae && ae.clipId === b && ae.uri === T && ae.gen === Ge.current && (ae.resolvedUrl === void 0 || ae.resolvedUrl === q))) {
        ae?.resolvedUrl === q && (Te.current = null);
        return;
      }
      Z(), Te.current = null, Xe(null), ue({ clipId: b, uri: T, phase: "idle", attempt: 0 });
    }
  }, [L?.id, ee, l, Z, ue]), Dn.current !== L?.id && (Dn.current && L?.id && L.mediaRef.kind !== "missing" && !h ? Bt.current = {
    clipId: L.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : Bt.current = null, Dn.current = L?.id), (!L || L.mediaRef.kind === "missing" || ut === L.id) && (Je.current = !1);
  const Qe = c.useCallback(
    async (b, T = !0) => {
      if (m)
        return await m(b, { forceRefresh: T });
      if (v)
        return await v(b, { forceRefresh: T });
      if (f)
        try {
          const q = await f(b);
          return q ? { uri: b, playbackUrl: q } : { uri: b, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (q) {
          const Q = (q instanceof Error ? q.message : String(q ?? "")).toUpperCase(), ae = Q.includes("UNAUTHORIZED") || Q.includes("SANDBOX_VIOLATION") || Q.includes("INVALID_FILE_PATH") ? "unauthorized" : Q.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: b, playbackUrl: null, cause: ae, message: q instanceof Error ? q.message : String(q) };
        }
      return { uri: b, playbackUrl: null, cause: "unknown" };
    },
    [m, v, f]
  ), Ke = c.useCallback(
    (b, T, q, Q = "decode_failed") => {
      if (q >= Za) {
        Te.current = null, ue({
          clipId: b.id,
          uri: T,
          phase: "failed",
          attempt: Za,
          cause: Q
        });
        return;
      }
      Z();
      const ae = Ge.current, ke = q + 1;
      ue({
        clipId: b.id,
        uri: T,
        phase: "retrying",
        attempt: ke,
        cause: Q
      });
      const ge = vr[q];
      Ht.current = setTimeout(() => {
        Ht.current = null, Ge.current === ae && (Te.current = { clipId: b.id, uri: T, gen: ae }, Qe(T, !0).then((xe) => {
          if (Ge.current === ae) {
            if (xe.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(xe.playbackUrl)) {
              Te.current?.gen === ae && (Te.current.resolvedUrl = xe.playbackUrl), m || Ze((Se) => ({
                ...Se,
                [T]: { url: xe.playbackUrl, baseUrl: l?.[T] }
              })), Xe(null), In((Se) => Se + 1);
              return;
            }
            if (Te.current = null, xe.cause === "transcoding") {
              St((Se) => ({ ...Se, [T]: !0 })), ue({
                clipId: b.id,
                uri: T,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (xe.cause === "unauthorized") {
              ue({
                clipId: b.id,
                uri: T,
                phase: "failed",
                attempt: ke,
                cause: "unauthorized"
              });
              return;
            }
            Ke(b, T, ke, xe.cause ?? Q);
          }
        }));
      }, ge);
    },
    [Z, Qe, m, l, ue]
  ), rt = c.useCallback(
    (b) => {
      wt(b), b && (Z(), Te.current = null, Xe(null), ue({ clipId: L?.id ?? "", uri: ee ?? "", phase: "idle", attempt: 0 }), ee && St((T) => {
        if (!T[ee]) return T;
        const q = { ...T };
        return delete q[ee], q;
      }));
    },
    [Z, L?.id, ee, ue]
  ), Oe = c.useCallback(() => {
    gt.current || ((Mn.current || Xn.current) && nn.current(), Mn.current || wn.current());
  }, []), Be = c.useCallback(
    (b) => {
      if (!L?.id) return;
      const T = b?.uri ?? L.mediaRef.uri, q = b?.url ?? ie;
      if (q && Ne.evictByUrl(q), Xe(L.id), L.mediaRef.kind === "missing") return;
      if (!!!(m || v || f)) {
        ue({ clipId: L.id, uri: T, phase: "idle", attempt: 0 });
        return;
      }
      if (!m && T && Ze((ge) => ({
        ...ge,
        [T]: { url: null, baseUrl: l?.[T] }
      })), b?.cause === "unauthorized") {
        Z(), Te.current = null, ue({
          clipId: L.id,
          uri: T,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ae = ye.current;
      if (ae.clipId === L.id && ae.uri === T && ae.phase === "retrying" && Ht.current !== null)
        return;
      Te.current = null;
      const ke = ae.clipId === L.id && ae.uri === T ? ae.attempt : 0;
      Ke(L, T, ke, b?.cause ?? "decode_failed");
    },
    [
      L,
      ie,
      m,
      v,
      f,
      l,
      Z,
      Ke,
      ue
    ]
  ), he = c.useCallback(() => {
    if (!L || L.mediaRef.kind === "missing") return;
    const b = L.mediaRef.uri;
    Z(), Te.current = null;
    const T = Ge.current;
    ie && Ne.evictByUrl(ie), Xe(null), ue({ clipId: L.id, uri: b, phase: "retrying", attempt: 0 }), m || Ze((q) => ({
      ...q,
      [b]: { url: null, baseUrl: l?.[b] }
    })), Qe(b, !0).then((q) => {
      Ge.current === T && (q.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(q.playbackUrl) ? (m || Ze((Q) => ({
        ...Q,
        [b]: { url: q.playbackUrl, baseUrl: l?.[b] }
      })), Xe(null), ue({ clipId: L.id, uri: b, phase: "idle", attempt: 0 }), In((Q) => Q + 1)) : q.cause === "transcoding" ? (St((Q) => ({ ...Q, [b]: !0 })), ue({ clipId: L.id, uri: b, phase: "idle", attempt: 0 })) : (Xe(L.id), ue({
        clipId: L.id,
        uri: b,
        phase: "failed",
        attempt: Za,
        cause: q.cause ?? "missing_file"
      })));
    });
  }, [
    L,
    ie,
    Z,
    m,
    l,
    Qe,
    ue
  ]), re = c.useCallback(() => {
    mt.current.getImageDataCallCount += 1;
  }, []), le = ji(
    L,
    L ? Tn - pe(L.timelineStart) : 0,
    S,
    on,
    A,
    P,
    Le,
    f,
    g,
    Xt,
    {
      volume: Gt,
      onAudioStatus: An,
      retrySignal: Kn,
      mediaReloadSignal: hn,
      suppressAutoResolve: !!(L?.id && $e.clipId === L.id && $e.phase !== "idle"),
      zeroCopy: $,
      liveHandleRef: Ft,
      onReadyChange: rt,
      onFrameAvailable: Oe,
      onError: Be,
      onGetImageDataCall: re
    }
  ), _e = tt.status === "error" ? tt : Ct.status === "error" ? Ct : tt.status === "blocked" ? tt : Ct.status === "blocked" ? Ct : { status: "idle" }, Re = c.useCallback(() => {
    tt.retryAudioPlayback(), en((b) => b + 1);
  }, [tt.retryAudioPlayback]), We = c.useCallback(() => {
    we((b) => b + 1);
  }, []), xt = fc(
    F ? Fe : [],
    S,
    Le,
    f,
    g,
    F,
    We,
    Oe,
    m,
    ze
  ), yt = pc(
    F ? [] : Fe,
    S,
    A,
    P,
    Le,
    f,
    g,
    re,
    m,
    ze
  ), vn = Ye?.transition.durationSec ?? 0, ft = it ? pe(it.sourceRange.duration) : 0, ln = (it?.id === He?.fromSeed ? ft - vn : 0) + vn * (He?.progress ?? 0), ca = ji(
    it?.id !== L?.id ? it : null,
    ln,
    !1,
    !0,
    A,
    P,
    Le,
    f,
    g,
    !1,
    {
      onGetImageDataCall: re
    }
  ), dn = c.useMemo(() => ({
    ...L && !$ ? { [L.id]: le ?? Cs(L, A, P) } : {},
    ...it && !$ ? { [it.id]: ca ?? Cs(it, A, P) } : {}
  }), [L, le, it, ca, $, A, P]), kt = $ ? !!(L && ut !== L.id && (Ot || Je.current)) : !!(Yi(L?.id, dn, He) || h), On = $ ? kt ? "true" : void 0 : le ? "true" : void 0;
  c.useEffect(() => {
    const b = $ && !!Ft.current?.ready;
    S && Ae && !kt && !b && L?.mediaRef.kind !== "missing" && (mt.current.notReadyFlashCount += 1);
  }, [S, Ae, kt, $, L?.mediaRef.kind]);
  const Ra = !!(ee && (u?.[ee] === "pending" || zt[ee]) && !kt), Ea = !!(L && $e.clipId === L.id && $e.phase === "retrying"), ot = c.useMemo(() => {
    if (!L || L.mediaRef.kind === "missing" || $e.clipId !== L.id || $e.phase !== "failed") return null;
    const b = $e.cause ?? "decode_failed", T = il(b), q = rl(L.mediaRef.uri);
    return {
      clipId: L.id,
      clipName: L.name,
      fileName: q,
      uri: L.mediaRef.uri,
      cause: b,
      causeLabelZh: T,
      messageZh: `素材「${L.name}」(${q}) 加载失败：${T}`
    };
  }, [L, $e]);
  c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (Le) {
      const T = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((q) => q.tracks)
      ];
      for (const q of T)
        for (const Q of q.clips) {
          const ae = Le[Q.mediaRef.uri];
          ae && b.add(ae);
          for (const ke of Q.takes) {
            const ge = Le[ke.mediaRef.uri];
            ge && b.add(ge);
          }
        }
    }
    Ne.pruneUnusedUrls(b);
  }, [a.tracks, a.timelines, Le]);
  const la = c.useCallback(
    (b) => {
      if (!Le) return;
      const T = ul(a.tracks, b, kr), q = [];
      for (const Q of T) {
        const ae = Le[Q.uri];
        !ae || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ae) || q.push({
          pinId: Q.pinId,
          url: ae,
          kind: Q.kind,
          seekTimeSec: Q.sourceStartSec
        });
      }
      Ne.syncLookaheadPins(q);
    },
    [a.tracks, Le]
  );
  c.useEffect(() => {
    la(Tn);
  }, [la, Tn]);
  const ct = c.useMemo(
    () => Zi(
      a,
      B,
      Ie,
      S
    ),
    [a, B, Ie, S]
  ), Pt = c.useMemo(
    () => Ki(a, B, Ie, S),
    [a, B, Ie, S]
  ), jt = c.useMemo(
    () => qi(
      a,
      B,
      Ie,
      S
    ),
    [a, B, Ie, S]
  ), pt = c.useMemo(
    () => Gi(
      a,
      B,
      Ie,
      S
    ),
    [a, B, Ie, S]
  ), Yn = c.useMemo(() => {
    if (!E || !o)
      return null;
    const b = W ?? {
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
      const T = Yr(a, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: T.nodeGraphs.find((Q) => Q.id === o.id) ?? T.nodeGraphs[0] ?? o,
        luts: Ka(T.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: qe,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [E, o, W, a, qe]);
  c.useEffect(() => {
    if ($) {
      qn(!1), at.current?.dispose(), bt.current?.dispose(), at.current = null, bt.current = null;
      return;
    }
    let b = !1;
    qn(!1);
    const T = di(), q = di();
    return at.current = T, bt.current = q, Promise.all([
      T.initialize(mn.current),
      q.initialize(et.current)
    ]).then(() => {
      b || qn(!0);
    }), () => {
      b = !0, T.dispose(), q.dispose(), at.current = null, bt.current = null;
    };
  }, [$]);
  const Rn = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = Ne.getStats(), T = {
      zeroCopyDrawCount: mt.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: mt.current.rgbaFallbackDrawCount,
      getImageDataCallCount: mt.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: mt.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: mt.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...mt.current.cutTransitionLatenciesMs],
      poolHits: b.hits,
      poolMisses: b.misses,
      videoPoolSize: b.videoPoolSize,
      audioPoolSize: b.audioPoolSize,
      canvasWidth: A,
      canvasHeight: P,
      zeroCopyActive: $
    };
    window.__OVS_PREVIEW_PERF__ = T;
  }, [A, P, $]), Bn = c.useCallback(() => {
    if ($ && L) {
      const b = mn.current, T = Ft.current;
      if (b && T && T.ready && (T.kind === "image" || T.element.readyState >= 2 && !T.element.seeking)) {
        const Q = b.getContext("2d");
        if (Q && ml(Q, T.element, A, P, Xt) && (Je.current = !0, mt.current.zeroCopyDrawCount += 1, Bt.current && Bt.current.clipId === L.id)) {
          const ae = typeof performance < "u" ? performance.now() : Date.now();
          mt.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ae - Bt.current.startMs).toFixed(2))
          ), Bt.current = null;
        }
      }
    }
    if (F) {
      const b = Cn.current;
      if (b) {
        const T = b.getContext("2d");
        if (T) {
          T.clearRect(0, 0, A, P);
          const q = xt.current;
          if (q.length > 0) {
            let Q = !1;
            for (const ae of q) {
              if (!(ae.ready && (ae.kind === "image" || ae.element.readyState >= 2 && !ae.element.seeking))) continue;
              const ge = ae.kind === "video" ? ae.element.videoWidth : ae.element.naturalWidth, xe = ae.kind === "video" ? ae.element.videoHeight : ae.element.naturalHeight;
              if (!ge || !xe) continue;
              const Se = Math.min(A / ge, P / xe), Jt = ge * Se, _t = xe * Se;
              T.drawImage(
                ae.element,
                (A - Jt) / 2,
                (P - _t) / 2,
                Jt,
                _t
              ), Q = !0;
            }
            Q && (mt.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Rn();
  }, [
    $,
    F,
    L,
    A,
    P,
    Xt,
    Rn
  ]);
  nn.current = Bn, c.useEffect(() => {
    if (!$ && !F) {
      Rn();
      return;
    }
    Bn();
  }, [
    $,
    F,
    Ot,
    st,
    Fe,
    L?.id,
    Ie,
    Bn,
    Rn
  ]), c.useEffect(() => {
    if (!S || !$ && !F) return;
    let b = !1, T = 0, q = 0;
    const Q = (ae) => {
      b || (Bn(), ae - q >= 250 && (q = ae, la(pe(Gn.current))), T = requestAnimationFrame(Q));
    };
    return T = requestAnimationFrame(Q), () => {
      b = !0, cancelAnimationFrame(T);
    };
  }, [S, $, F, Bn, la]);
  const da = c.useCallback(() => {
    $ || !oa || !vt || !kt || !li(vt)?.ok || (ui({
      graph: vt,
      luts: qe,
      activeClip: L ?? null,
      width: A,
      height: P,
      renderer: at.current ?? void 0,
      transitionBlend: He,
      decodedFrames: dn
    }), mt.current.rgbaFallbackDrawCount += 1, E && Yn && et.current && (bt.current?.attachFallbackCanvas(et.current), li(Yn.graph)?.ok && ui({
      graph: Yn.graph,
      luts: Yn.luts,
      activeClip: L ?? null,
      width: A,
      height: P,
      renderer: bt.current ?? void 0,
      transitionBlend: He,
      decodedFrames: dn
    })), Rn());
  }, [
    $,
    oa,
    kt,
    vt,
    qe,
    L,
    dn,
    Ie,
    A,
    P,
    E,
    Yn,
    He,
    Rn
  ]);
  wn.current = da, c.useEffect(() => {
    da();
  }, [da]), c.useEffect(() => {
    if (F) return;
    const b = Cn.current;
    if (!b) return;
    const T = b.getContext("2d");
    if (!T) return;
    if (Fe.length === 0) {
      T.clearRect(0, 0, A, P);
      return;
    }
    const q = Fe.map((ke) => yt[ke.clip.id]), Q = gl(A, P, q);
    if (T.clearRect(0, 0, A, P), !Q) return;
    const ae = typeof T.createImageData == "function" ? T.createImageData(A, P) : new ImageData(A, P);
    ae.data.set(Q.data), T.putImageData(ae, 0, 0);
  }, [F, Fe, yt, A, P]), c.useEffect(() => {
    const b = $n.current;
    if (!b) return;
    const T = b.getContext("2d");
    if (!T) return;
    if (jt) {
      const Q = vo({
        scene: jt.scene,
        timeSec: jt.localTimeSec,
        width: A,
        height: P
      });
      Wa(T, Q);
      return;
    }
    if (Pt) {
      const Q = xo({
        scene: Pt.scene,
        timeSec: Pt.localTimeSec,
        width: A,
        height: P
      });
      Wa(T, Q);
      return;
    }
    if (pt) {
      const Q = yo({
        templateId: pt.templateId,
        timeSec: pt.localTimeSec,
        params: pt.params,
        width: A,
        height: P
      });
      Wa(T, Q);
      return;
    }
    if (!ct) {
      T.clearRect(0, 0, A, P);
      return;
    }
    const q = ko({
      templateId: ct.templateId,
      timeSec: ct.localTimeSec,
      params: ct.params,
      width: A,
      height: P
    });
    Wa(T, q);
  }, [jt, Pt, pt, ct, A, P]);
  const ua = (b) => {
    const T = ra.current;
    if (!T) return;
    const q = T.getBoundingClientRect();
    if (q.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (b - q.left) / q.width * 100))
    );
    j(Q);
  }, ma = (b) => {
    if (b.stopPropagation(), b.preventDefault(), Dt.current = b.pointerId, ce(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    ua(b.clientX);
  }, $a = (b) => {
    Y && (Dt.current !== null && typeof b.pointerId == "number" && b.pointerId !== Dt.current || (b.stopPropagation(), ua(b.clientX)));
  }, Tt = (b) => {
    if (Y && !(Dt.current !== null && typeof b.pointerId == "number" && b.pointerId !== Dt.current) && (b.stopPropagation(), Dt.current = null, ce(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Aa = (b) => {
    if (!sn || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), At.current?.(), At.current = null;
    const T = b.currentTarget, q = b.pointerId;
    if (De.current = q, typeof T.setPointerCapture == "function")
      try {
        T.setPointerCapture(q);
      } catch {
      }
    const Q = b.clientX, ae = b.clientY, ke = Ut.x, ge = Ut.y, xe = (_t) => {
      const Yt = _t;
      if (De.current !== null && typeof Yt.pointerId == "number" && Yt.pointerId !== De.current || !Number.isFinite(Yt.clientX) || !Number.isFinite(Yt.clientY))
        return;
      const zn = Yt.clientX - Q, En = Yt.clientY - ae;
      be(jn(ke + zn, ge + En));
    }, Se = () => {
      if (De.current = null, typeof window < "u" && (window.removeEventListener("pointermove", xe), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), window.removeEventListener("blur", Jt)), typeof T.releasePointerCapture == "function")
        try {
          T.releasePointerCapture(q);
        } catch {
        }
    }, Jt = (_t) => {
      _t.type !== "blur" && De.current !== null && typeof _t.pointerId == "number" && _t.pointerId !== De.current || (At.current = null, Se(), sa(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", xe), window.addEventListener("pointerup", Jt), window.addEventListener("pointercancel", Jt), window.addEventListener("blur", Jt)), At.current = Se, sa(!0);
  }, xn = Math.max(0, Math.min(100, N)), ha = Qi(a).length, Pn = me === "custom" && Di.some((b) => Math.abs(b - de) < 1e-4), Ln = me === "fit" ? "fit" : String(de), Da = {
    ...Wt ? {
      width: `${Wt.width}px`,
      height: `${Wt.height}px`
    } : {},
    ...me === "custom" ? {
      transform: `translate3d(${Ut.x}px, ${Ut.y}px, 0) scale(${an})`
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
          /* @__PURE__ */ n.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ n.jsx("span", { className: "aio-preview-clip-name", children: B?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: me === "custom" && de <= Hs,
                  onClick: () => Vt(Pi(an, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ln,
                  onChange: (b) => {
                    const T = b.target.value;
                    T === "fit" ? Zt() : Vt(Number(T));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    me === "custom" && !Pn && /* @__PURE__ */ n.jsxs("option", { value: String(de), children: [
                      Math.round(de * 100),
                      "%"
                    ] }),
                    Di.map((b) => /* @__PURE__ */ n.jsxs("option", { value: String(b), children: [
                      Math.round(b * 100),
                      "%"
                    ] }, b))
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
                  disabled: me === "custom" && de >= Ws,
                  onClick: () => Vt(Pi(an, "in")),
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
                  onClick: Zt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${E ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": E,
                onClick: H,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !J,
                onClick: _,
                children: J ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": z,
                title: z ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => te?.(),
                children: z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ha && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => U?.(),
            children: [
              "含未绑定占位分镜 (",
              ha,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: Vn,
              className: `aio-viewport-stage-box ${sn ? "aio-viewport-pannable" : ""} ${Nt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ n.jsxs(
                "div",
                {
                  ref: ra,
                  className: `aio-viewport-frame aio-aspect-${se.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": me,
                  "data-preview-zoom-scale": an.toFixed(2),
                  "data-preview-pan-x": String(Ut.x),
                  "data-preview-pan-y": String(Ut.y),
                  style: Da,
                  onDragOver: (b) => {
                    !Ae && U && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !Ae && U && b.dataTransfer.files.length && (b.preventDefault(), U(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Aa,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || Zt();
                  },
                  children: [
                    !Ae && /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !U,
                            onClick: () => U?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: y, children: "AI 生成首镜" }),
                        w && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: w, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ n.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    Ae && !kt && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: L?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Ra ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      "素材未就绪或待解码 · ",
                      /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                    ] }) : Ea ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: mn,
                        width: A,
                        height: P,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": L?.metadata?.storyboard === !0 ? L.name : void 0,
                        "data-decoded-media": On,
                        "data-active-transition-preset": Ye?.transition.presetId ?? "",
                        hidden: !kt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      $ ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: Cn,
                        width: A,
                        height: P,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Fe.length,
                        "data-overlay-clip-ids": Fe.map((b) => b.clip.id).join(","),
                        hidden: !Ae || Fe.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: $n,
                        width: A,
                        height: P,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ct?.templateId ?? "",
                        "data-motion-window-mode": ct?.mode ?? "",
                        hidden: !Ae,
                        "aria-hidden": "true"
                      }
                    ),
                    Ae && Ye && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Ye.displayNameZh} ${Math.round(Ye.progress * 100)}%` : `Transition · ${Ye.displayNameEn} ${Math.round(Ye.progress * 100)}%`
                      }
                    ),
                    Ae && !Ye && jt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${jt.titleZh}` : `Math Motion · ${jt.titleEn}`
                      }
                    ),
                    Ae && !Ye && !jt && Pt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Pt.titleZh}` : `3D · ${Pt.titleEn}`
                      }
                    ),
                    Ae && !Ye && !jt && !Pt && pt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${pt.titleZh}` : `Motion Canvas · ${pt.titleEn}`
                      }
                    ),
                    Ae && !Ye && !jt && !Pt && !pt && ct && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ct.nameZh}` : `Motion · ${ct.nameEn}`
                      }
                    ),
                    Ae && pn.length > 0 && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: Fn > 2 ? {
                          WebkitLineClamp: Fn,
                          fontSize: `${10.5 / Fn}cqh`
                        } : void 0, children: pn.map((b, T) => /* @__PURE__ */ n.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: b.style && /^#[0-9a-f]{6}$/i.test(b.style.color) ? b.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${b.id}`,
                            children: [
                              T > 0 && /* @__PURE__ */ n.jsx("br", {}),
                              b.text
                            ]
                          },
                          b.id
                        )) })
                      }
                    ),
                    Ae && E && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${xn}%)` },
                              children: /* @__PURE__ */ n.jsx(
                                "canvas",
                                {
                                  ref: et,
                                  width: Fi,
                                  height: Oi,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !kt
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
                              "aria-valuenow": xn,
                              tabIndex: 0,
                              style: { left: `${xn}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: ma,
                              onPointerMove: $a,
                              onPointerUp: Tt,
                              onPointerCancel: Tt,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), j(Math.max(0, xn - 5))) : b.key === "ArrowRight" && (b.preventDefault(), j(Math.min(100, xn + 5)));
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
          Ae && E && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: xn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => j(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              xn,
              "%）"
            ] })
          ] })
        ] }),
        Ea && !ot && /* @__PURE__ */ n.jsx(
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
              Math.max(1, $e.attempt),
              "/",
              Za,
              " 次）"
            ] })
          }
        ),
        ot && /* @__PURE__ */ n.jsxs(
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
              /* @__PURE__ */ n.jsx("span", { children: ot.messageZh }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: he,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !dt && (_e.status === "blocked" || _e.status === "error") && /* @__PURE__ */ n.jsxs(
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
              background: _e.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: _e.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: _e.message ?? (_e.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: Re,
                  children: _e.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !O,
                title: "撤销 (Cmd+Z)",
                onClick: M,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !G,
                title: "重做 (Cmd+Shift+Z)",
                onClick: X,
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
                onClick: D,
                children: S ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${dt ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": dt,
                "aria-label": dt ? t === "zh-CN" ? "取消静音" : "Unmute" : t === "zh-CN" ? "静音预览" : "Mute",
                title: dt ? t === "zh-CN" ? "取消静音" : "Unmute preview" : t === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => va((b) => !b),
                children: dt ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              hl,
              {
                subscribePlayhead: I,
                getPlayhead: C,
                fallbackPlayhead: Ie
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${se === b ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${b}`,
              onClick: () => ne(b),
              children: b
            },
            b
          )) })
        ] })
      ]
    }
  );
}), vl = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Bl({ project: e, clip: t, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: l, openSettings: f, focusPrompt: v }) {
  const [m, u] = c.useState(!1), [g, p] = c.useState([]), [k, I] = c.useState(""), C = c.useRef(null);
  c.useEffect(() => {
    v && C.current?.focus();
  }, [v]);
  const [S, O] = c.useState(5), [G, J] = c.useState("480p"), [E, N] = c.useState("16:9"), [W, z] = c.useState(!1), [te, U] = c.useState({}), [w, y] = c.useState(), [D, M] = c.useState(!1), [X, _] = c.useState(), H = e.modelPoolConfig ?? no, j = c.useMemo(() => ao(H.customFalEndpoints).filter((K) => K.modality === "video" && H.enabledModelIds.includes(K.modelId)), [H]), B = t?.id ?? "new-shot", se = c.useMemo(() => {
    const K = g.filter((Ce) => j.some((Me) => Me.modelId === Ce)), de = (Ce) => te[Ce]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: B,
      prompt: k.trim(),
      endpointIds: (K.length ? K : j.slice(0, 1).map((Ce) => Ce.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: S,
      resolution: G,
      aspectRatio: E,
      audio: W,
      startImageUrl: te.startImageUrl?.trim() || void 0,
      endImageUrl: te.endImageUrl?.trim() || void 0,
      videoUrl: te.videoUrl?.trim() || void 0,
      referenceImageUrls: de("referenceImageUrls"),
      referenceVideoUrls: de("referenceVideoUrls"),
      referenceAudioUrls: de("referenceAudioUrls")
    };
  }, [k, j, g, m, B, e.id, S, G, E, W, te]);
  c.useEffect(() => {
    if (!s || !a || !i || !se.prompt || !se.endpointIds.length || !se.durationSec || se.durationSec < 2 || se.durationSec > 45) return;
    let K = !0;
    const de = setTimeout(() => {
      i(se).then((Ce) => {
        K && y({ request: se, quote: Ce });
      }).catch(() => {
        K && y({ request: se, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(de);
    };
  }, [s, a, i, se, e.costLedger, e.budgetGuard]);
  const ne = w?.request === se ? w.quote : void 0, Y = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, ce = e.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((de) => de.takes.filter((Ce) => Ce.mediaRef.metadata?.gatewayProviderId === "fal").map((Ce) => ({ carrier: de, take: Ce })))), me = async () => {
    if (!(D || !ne?.ok)) {
      M(!0), _(void 0);
      try {
        _(await r({ ...se, confirmedMaxCostUsd: ne.reservedCostUsd }));
      } catch {
        _({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        M(!1);
      }
    }
  };
  return /* @__PURE__ */ n.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ n.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ n.jsx("textarea", { ref: C, value: k, maxLength: 4e3, disabled: D, onChange: (K) => I(K.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ n.jsxs("fieldset", { disabled: D, children: [
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: m, onChange: (K) => u(K.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ n.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...se.endpointIds] : se.endpointIds[0] ?? "",
            onChange: (K) => p(Array.from(K.target.selectedOptions, (de) => de.value).slice(0, 3)),
            children: [
              !j.length && /* @__PURE__ */ n.jsx("option", { value: "", children: "未启用视频模型" }),
              j.map((K) => /* @__PURE__ */ n.jsx("option", { value: K.modelId, children: K.displayName }, K.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ n.jsx("input", { type: "number", min: 2, max: 45, value: S, onChange: (K) => O(Number(K.target.value)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ n.jsx("select", { value: G, onChange: (K) => J(ri.parse(K.target.value)), children: ri.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: E, onChange: (K) => N(oi.parse(K.target.value)), children: oi.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: W, onChange: (K) => z(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        vl.map(([K, de]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          de,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: te[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Ce) => U({ ...te, [K]: Ce.target.value })
            }
          )
        ] }, K))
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
    (D || X) && /* @__PURE__ */ n.jsx("p", { role: "status", children: D ? "正在生成并下载候选镜头…" : X?.messageZh }),
    X?.lanes?.filter((K) => !K.ok).map((K) => /* @__PURE__ */ n.jsxs("small", { children: [
      K.endpointId,
      "：",
      K.errorMessage ?? "生成失败"
    ] }, K.endpointId)),
    ce.map(({ carrier: K, take: de }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: de.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(K.id, de.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(de.id), children: "采用到主轨 V1" })
    ] }, de.id))
  ] });
}
export {
  $l as A,
  _l as B,
  Bl as F,
  Nc as G,
  Al as M,
  Hc as N,
  Ol as P,
  Sl as S,
  qc as V,
  wl as a,
  is as b,
  Sc as c,
  Tl as d,
  wo as e,
  Ic as f,
  Ka as g,
  Ml as h,
  mi as i,
  ds as j,
  Rl as k,
  Ne as l,
  jl as m,
  sr as n,
  Fl as o,
  Cl as p,
  El as q,
  ui as r,
  Dl as s,
  To as t,
  Il as u,
  Ts as v,
  Vc as w,
  Wi as x,
  Ui as y
};
