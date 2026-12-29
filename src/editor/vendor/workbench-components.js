/* Bundled offline from IcestoneTech/video-studio-core@4e419012403d35826166466b3547b5b765a45346 (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as La, B as ge, y as Is, Z as is, o as Wr, u as Ur, createRationalTime as un, D as nr, w as Ga, getProjectTimelines as Ss, getActiveTimelineId as ws, _ as ia, $ as Zr, a0 as Vr, createTimeRange as si, a1 as Xa, a2 as ii, a3 as ri, a4 as Kr, AESTHETIC_DIMENSION_KEYS as qr, AESTHETIC_DIMENSION_SPECS as Gr, a5 as Xr, a6 as oi, a7 as Jr, BROADCAST_MENTION_ALIASES as Yr, a8 as Qr, a9 as eo, aa as to, isBuiltinDirectorSkillId as ci, ab as no, z as en, ac as ao, ad as so, ae as io, E as li, getMathExplainerTemplate as di, e as ro, d as oo, af as co, ag as lo, H as ui, i as mi } from "./core-schema.js";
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
  r.save(), r.beginPath(), r.rect(l, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${La(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: u } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = m.length - 1, p = m[g] + u;
    if (r.measureText(p).width <= f) m[g] = p;
    else if (g === 0 && m[g] && r.measureText(u).width <= f) m.push(u.trimStart());
    else {
      let k = m[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > f; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const C = Array.from(new Intl.Segmenter().segment(k || p.trimEnd()), (N) => N.segment);
      for (; C.length && r.measureText(C.join("") + "…").width > f; ) C.pop();
      m[g] = C.join("") + "…";
      break;
    }
  }
  return m.forEach((u, g) => r.fillText(u, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + m.length * 0.092), f), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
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
    const f = i.from && !a.fadeFromBlack ? i.from : os(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : os(t, s, [10, 14, 24, 255]), m = e.graph.nodes.find((g) => g.kind === "output"), u = m ? e.graph.edges.find((g) => g.toNodeId === m.id) : void 0;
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
    (u) => u.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (u, g) => u + g.clips.length,
    0
  ), l = e.tracks.reduce((u, g) => u + g.clips.length, 0);
  if (t === "otio") {
    const u = gi(e, "otio", s);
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
    const u = gi(e, "fcpxml", s);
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
  const f = Ps(e, s.localRender), v = s.alphaMode ?? "none", m = s.outputDir ?? ".work/renders";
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
function cs(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Bs;
  if (!a)
    return $o(e, t, s);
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
const fa = 0.25, pa = 8, ls = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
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
function Zn(e, t) {
  return js(e.sourceRange.duration, t).value;
}
function Do(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Zn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function vi(e, t) {
  if (t === "in")
    return ls.find((a) => a > e + 1e-6) ?? pa;
  for (let s = ls.length - 1; s >= 0; s--) {
    const a = ls[s];
    if (a < e - 1e-6)
      return a;
  }
  return fa;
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
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), m = [];
  let u = -1;
  for (let g = 0; g <= a; g += l) {
    g !== u && (m.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: La(un(g, t)),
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
], ba = [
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
  return or(e) ? ia[e].colorHex : ba[Ls(e) % ba.length];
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
    const p = s?.[g];
    return typeof p == "string" && p.trim() ? p.trim() : new RegExp(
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
  const m = i("zone");
  return m === "preview" || m === "split_compare" || m === "pro_inspector" || m === "timeline_tabs" ? `zone:${m}` : i("timelineId") ? "zone:timeline_tabs" : null;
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
function Cn(e, t = 12) {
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
    return Cn(o, 16);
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
    const o = Ls(r.botId) % ba.length;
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
function Ba(e) {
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
      const l = ms[o % ms.length], f = Math.floor(o / ms.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), m = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(m.toFixed(2)) }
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
        const v = t.relativeOffset?.x ?? 0.5, m = t.relativeOffset?.y ?? 0.5;
        let u = f.left - l.left + f.width * v, g = f.top - l.top + f.height * m;
        const p = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (p) {
          const k = p.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const C = k.left - l.left + 12, N = Math.max(
              C,
              k.right - l.left - 36
            );
            u = Math.max(C, Math.min(N, u));
            const I = k.top - l.top + 8, F = Math.max(
              I,
              k.bottom - l.top - 24
            );
            g = Math.max(I, Math.min(F, g));
          }
        }
        return Ya(u, g, a, i);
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
  const a = Ba(
    e.filter((m) => dr(m, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let m = 0; m < a.length; m++) {
    const u = a[m];
    let { x: g, y: p } = tc(t, u, m, r, o);
    for (let k = 0; k < 6 && v.some(
      (I) => Math.abs(I.point.x - g) < 156 && Math.abs(I.point.y - p) < 42
    ); k++) {
      const N = g + 164;
      N <= l ? g = N : (g = Math.max(12, g - 164), p = Math.min(f, Math.max(12, p + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: Ya(g, p, r, o) });
  }
  return v;
}
function Ol(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Ba(s);
  if (s.length === 0) return Ba(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Ba(Array.from(i.values()));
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
  const r = Ss(e), o = Ss(t), l = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), v = ws(e), m = ws(t), u = v !== m;
  let g = !1;
  for (const x of o) {
    const A = l.get(x.id);
    A ? A.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Cn(x.name, 8)}`
    }) : (x.id === m && (g = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Cn(x.name, 8)}`
    }));
  }
  for (const x of r)
    f.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Cn(x.name, 8)}`
    });
  if (u && !g) {
    const x = f.get(m);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Cn(x?.name ?? m, 8)}`
    });
  }
  const p = u ? l.get(m) : void 0, k = u ? p?.tracks ?? [] : e.tracks, C = e.nodeGraphs, N = new Map(
    k.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of k)
    for (const A of x.clips)
      I.set(A.id, A);
  const F = /* @__PURE__ */ new Map(), q = /* @__PURE__ */ new Set();
  for (const x of t.tracks)
    for (const A of x.clips) {
      F.set(A.id, A);
      for (const w of A.subtitleCues)
        q.add(w.id);
    }
  const X = Ii(t.tracks), E = Ii(k), y = new Map(
    C.map((x) => [x.id, x])
  ), B = new Map(
    t.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of t.tracks) {
    const A = N.get(x.id), w = X.get(x.id) ?? "V1", G = `track:${w}`;
    !A && x.clips.length === 0 && (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: G,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    }));
    for (const T of x.clips) {
      const W = I.get(T.id);
      if (x.kind === "subtitle") {
        const Te = new Map(
          (W?.subtitleCues ?? []).map((ve) => [ve.id, ve])
        );
        for (const ve of T.subtitleCues) {
          const St = Te.get(ve.id);
          !W || !St ? (a[ve.id] = i++, s.push({
            targetId: ve.id,
            maskTargetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (ve.text !== St.text || JSON.stringify(ve.range) !== JSON.stringify(St.range)) && s.push({
            targetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (W)
          for (const ve of W.subtitleCues)
            q.has(ve.id) || s.push({
              targetId: `deleted:${ve.id}`,
              targetAnchor: G,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Cn(ve.text, 8)}`
            });
        continue;
      }
      if (!W) {
        a[T.id] = i++;
        const Te = Cn(T.name, 10);
        x.kind === "audio" ? s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Te}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Te}`
        }) : s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Te}`
        });
        continue;
      }
      const M = Cn(T.name, 10), P = JSON.stringify(T.mediaRef) !== JSON.stringify(W.mediaRef) || T.activeTakeId !== W.activeTakeId || JSON.stringify(T.takes) !== JSON.stringify(W.takes), re = JSON.stringify(T.transitionIn) !== JSON.stringify(W.transitionIn) || JSON.stringify(T.transitionOut) !== JSON.stringify(W.transitionOut), te = JSON.stringify(T.motion3D) !== JSON.stringify(W.motion3D) || JSON.stringify(T.metadata?.commercialMotion) !== JSON.stringify(W.metadata?.commercialMotion) || JSON.stringify(T.metadata?.programmaticMotion) !== JSON.stringify(W.metadata?.programmaticMotion), Q = Si(
        W.metadata,
        T.metadata,
        ac
      ) || JSON.stringify(T.beatMarkers) !== JSON.stringify(W.beatMarkers), de = (Te) => Te ? Te.nodes.filter(
        (ve) => ve.kind !== "color_grade" && ve.kind !== "lut_3d"
      ) : null, he = T.nodeGraphId !== W.nodeGraphId || JSON.stringify(
        W.nodeGraphId ? de(y.get(W.nodeGraphId)) : null
      ) !== JSON.stringify(
        T.nodeGraphId ? de(B.get(T.nodeGraphId)) : null
      ), K = JSON.stringify(T.postprocessing) !== JSON.stringify(W.postprocessing) || JSON.stringify(T.mathExplainer) !== JSON.stringify(W.mathExplainer) || Si(
        W.metadata,
        T.metadata,
        sc
      ) || he, ue = T.name !== W.name, Ce = JSON.stringify(T.timelineStart) !== JSON.stringify(W.timelineStart) || JSON.stringify(T.sourceRange) !== JSON.stringify(W.sourceRange) || T.enabled !== W.enabled || JSON.stringify(T.markers) !== JSON.stringify(W.markers);
      if (P || re || te || Q || K || ue || Ce) {
        let Te = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `调整 ${M}`;
        P ? (Te = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `替换镜头 ${M}`) : re ? (Te = "edit-export-bot", ve = "添加转场动效") : te ? (Te = "edit-export-bot", ve = "应用动效参数") : Q ? (Te = "audio-beat-bot", ve = `调整音频 ${M}`) : K ? (Te = "visual-grade-bot", ve = `调整效果 ${M}`) : ue && (Te = "director-bot", ve = `重命名 ${M}`), s.push({
          targetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: Te,
          kind: "modify",
          actionBubbleZh: ve
        });
      }
    }
  }
  for (const x of k) {
    if (x.kind === "subtitle") continue;
    const A = X.get(x.id) ?? E.get(x.id) ?? "V1";
    for (const w of x.clips)
      F.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${A}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Cn(w.name, 10)}`
      });
  }
  const z = /* @__PURE__ */ new Map();
  for (const x of C)
    for (const A of x.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && z.set(`${x.id}:${A.id}`, A.params);
  let ee = !1, U = JSON.stringify(e.luts) !== JSON.stringify(t.luts), S = U ? "应用 LUT 调色" : "更新调色";
  for (const x of t.nodeGraphs)
    for (const A of x.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const w = z.get(`${x.id}:${A.id}`);
      if (JSON.stringify(w) !== JSON.stringify(A.params)) {
        if (ee = !0, A.kind === "lut_3d")
          U = !0, S = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const G = Number(A.params.temperature ?? 0), T = Number(w?.temperature ?? 0);
          G > T ? S = "应用暖色调" : G < T ? S = "应用冷色调" : U || (S = "调整调色参数");
        }
      }
    }
  return (ee || U) && s.push({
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
function Da(e, t, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : ia[t].displayNameZh;
}
function wi(e) {
  const t = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return t ? `✓ 已落轨 ${Cn(t, 12)}` : "✓ 已落轨";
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
    const l = this.discoveredBots.find((u) => u.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = hs(a, f), m = Date.now();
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
      for (const C of r) {
        const I = (C.maskTargetIds ?? (C.maskTargetId ? [C.maskTargetId] : [])).filter(
          (q) => !m.revealedSet.has(q) && m.activeTargetId !== q
        );
        if (!(p.slice(m.stepIndex).some(
          (q) => q.targetId === C.targetId && q.kind === C.kind && q.actionBubbleZh === C.actionBubbleZh
        ) && I.length === 0)) {
          for (const q of I)
            m.pendingSet.add(q), m.enteringTargets[q] === void 0 && (m.enteringTargets[q] = k++);
          p.push({
            ...C,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (p.length === g)
        return;
      if (p.length > Ts) {
        const C = p.slice(0, m.stepIndex + 1), N = Mi(
          p.slice(m.stepIndex + 1),
          Math.max(1, Ts - C.length)
        );
        m.steps = [...C, ...N];
      } else
        m.steps = p;
      u && g < m.steps.length && (m.phase = "stepping", m.dwellStartedAtMs = void 0, m.stepIndex = g, this.activateCurrentStep(m), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Mi([...r]), l = { ...t.enteringTargets }, f = /* @__PURE__ */ new Set();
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
          actorDisplayName: Da(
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
          actorDisplayName: l.displayName ?? Da(l.botId, o.role, void 0, r)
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
      const m = l.turnTrace?.activitySteps ?? [], u = l.turnTrace?.toolCalls ?? [], g = [...m].reverse().find((B) => B.kind === "tool" && B.state === "running"), p = [...u].reverse().find((B) => B.status === "running");
      if (!g && !p) continue;
      const k = g?.toolName ?? p?.toolName, C = g?.detail ?? p?.argsPreview ?? g?.label ?? p?.outputSummary, N = Ni(k, C);
      if (!N) continue;
      const I = zo(l);
      if (I === void 0) continue;
      const F = Math.min(I, t);
      if (!f && t - F > Ka) continue;
      const q = i.get(o), X = q ? `${q.role ?? ""} ${q.displayName}` : void 0, E = hs(o, X), y = f?.state === "working";
      r.set(o, {
        botId: o,
        role: E,
        displayNameZh: Da(
          o,
          E,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: fs(o),
        status: "working",
        targetAnchor: N,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ci(
          g?.label ?? C,
          E,
          k
        ),
        updatedAtIso: y ? new Date(t).toISOString() : new Date(F).toISOString(),
        ttlMs: y ? us : Ka
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || t - l.timestampMs > Ka || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Da(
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
      const p = s.steps[g], k = !!o && o !== "bot" && (p.role === f || s.steps.length === 1), C = p.actorBotId ?? (k ? o : p.role);
      v.set(C, p);
    }
    const m = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), u = [];
    for (const [g, p] of v.entries()) {
      const k = Da(
        g,
        p.role,
        p.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), C = g === m, N = i && C || i ? wi(p.actionBubbleZh) : p.actionBubbleZh;
      u.push({
        botId: g,
        role: p.role,
        displayNameZh: k,
        colorHex: fs(g),
        status: "working",
        targetAnchor: p.targetAnchor,
        relativeOffset: C && p.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: N,
        updatedAtIso: r,
        ttlMs: i ? ds : us
      });
    }
    return u;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Ba(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, m = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], u = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(m);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = m, s && u && this.onChange();
  }
}
const ur = "ovs.workbench.layout.v1", mr = 356, na = 304, ic = 580, hr = 312, aa = 240, rc = 540, fr = 260, bs = 168, oc = 52, Pa = 8, pr = 42, cc = 360, lc = 260, dc = 300, br = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Ut(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function gr(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function uc(e, t, s) {
  const a = (t ? Pa : 0) + (s ? Pa : 0), o = (t ? na : 0) + (s ? aa : pr) + a, l = Math.min(
    cc,
    Math.max(lc, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function gs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? Pa : 0) + (l ? Pa : 0), v = uc(
    i,
    o,
    l
  ), m = Math.max(
    180,
    Math.min(ic, Math.floor(i * 0.45))
  ), u = Math.max(
    180,
    Math.min(rc, Math.floor(i * 0.4))
  );
  let g, p, k, C, N, I;
  if (o && l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    ), ee = Math.min(na, m), U = Math.min(aa, u);
    g = Ut(s.leftHubWidth, ee, m), p = Ut(
      s.rightDrawerWidth,
      U,
      u
    );
    let S = g + p - z;
    if (S > 0) {
      const w = Math.max(0, p - U), G = Math.min(S, w);
      p -= G, S -= G;
    }
    if (S > 0) {
      const w = Math.max(0, g - ee), G = Math.min(S, w);
      g -= G, S -= G;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, p - 160));
      p -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, g - 180));
      g -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, p);
      p -= w, S -= w, g = Math.max(0, g - S);
    }
    const x = Math.max(
      0,
      Math.floor(i - p - f - v)
    ), A = Math.max(
      0,
      Math.floor(i - g - f - v)
    );
    C = Math.max(g, Math.min(m, x)), k = Math.min(na, C), I = Math.max(p, Math.min(u, A)), N = Math.min(aa, I);
  } else if (o) {
    const z = Math.max(
      0,
      Math.floor(
        i - pr - f - v
      )
    );
    C = Math.max(
      Math.min(na, z),
      Math.min(m, z)
    ), k = Math.min(na, C), g = Ut(s.leftHubWidth, k, C), I = u, N = Math.min(aa, I), p = Ut(s.rightDrawerWidth, N, I);
  } else if (l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    );
    I = Math.max(
      Math.min(aa, z),
      Math.min(u, z)
    ), N = Math.min(aa, I), p = Ut(s.rightDrawerWidth, N, I), C = m, k = Math.min(na, C), g = Ut(s.leftHubWidth, k, C);
  } else
    C = m, k = Math.min(na, C), g = Ut(s.leftHubWidth, k, C), I = u, N = Math.min(aa, I), p = Ut(s.rightDrawerWidth, N, I);
  const F = oc + Pa, q = Math.max(
    0,
    Math.floor(r - F - bs)
  ), X = Math.min(
    dc,
    q
  ), E = Math.max(
    bs,
    Math.floor(r - F - X)
  ), y = Math.min(bs, E), B = Ut(
    s.timelineHeight,
    y,
    E
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: p,
    timelineHeight: B,
    bounds: {
      leftMin: k,
      leftMax: C,
      rightMin: N,
      rightMax: I,
      timelineMin: y,
      timelineMax: E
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
  ), [o, l] = c.useState(() => ji()), [f, v] = c.useState("none"), [m, u] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const M = e.current?.getBoundingClientRect(), P = ji(), re = M && Number.isFinite(M.width) && M.width > 0 ? Math.round(M.width) : P.width, te = M && Number.isFinite(M.height) && M.height > 0 ? Math.round(M.height) : P.height;
      l(
        (Q) => Q.width === re && Q.height === te ? Q : { width: re, height: te }
      );
    };
    G(), window.addEventListener("resize", G);
    let T = null;
    return typeof ResizeObserver < "u" && e.current && (T = new ResizeObserver((W) => {
      const M = W[0];
      if (!M) return;
      const { width: P, height: re } = M.contentRect;
      if (P > 0 && re > 0) {
        const te = Math.round(P), Q = Math.round(re);
        l(
          (de) => de.width === te && de.height === Q ? de : { width: te, height: Q }
        );
      }
    }), T.observe(e.current)), () => {
      window.removeEventListener("resize", G), T?.disconnect();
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
  ), { bounds: p, leftHubWidth: k, rightDrawerWidth: C, timelineHeight: N } = g, I = i.trackDensity, F = br[I], q = c.useCallback(
    (G) => {
      r((T) => {
        const W = G(T);
        return hc(W), W;
      });
    },
    []
  ), X = c.useCallback(
    (G) => {
      Number.isFinite(G) && q((T) => {
        const W = gs(
          o.width,
          o.height,
          {
            leftHubWidth: T.leftHubWidth,
            rightDrawerWidth: T.rightDrawerWidth,
            timelineHeight: T.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Ut(
          G,
          W.bounds.leftMin,
          W.bounds.leftMax
        ), P = s && a && T.rightDrawerWidth > W.rightDrawerWidth ? W.rightDrawerWidth : T.rightDrawerWidth;
        return T.leftHubWidth === M && T.rightDrawerWidth === P ? T : { ...T, leftHubWidth: M, rightDrawerWidth: P };
      });
    },
    [o.width, o.height, s, a, q]
  ), E = c.useCallback(() => {
    X(mr);
  }, [X]), y = c.useCallback(
    (G) => {
      Number.isFinite(G) && q((T) => {
        const W = gs(
          o.width,
          o.height,
          {
            leftHubWidth: T.leftHubWidth,
            rightDrawerWidth: T.rightDrawerWidth,
            timelineHeight: T.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Ut(
          G,
          W.bounds.rightMin,
          W.bounds.rightMax
        ), P = s && a && T.leftHubWidth > W.leftHubWidth ? W.leftHubWidth : T.leftHubWidth;
        return T.rightDrawerWidth === M && T.leftHubWidth === P ? T : { ...T, leftHubWidth: P, rightDrawerWidth: M };
      });
    },
    [o.width, o.height, s, a, q]
  ), B = c.useCallback(() => {
    y(hr);
  }, [y]), z = c.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const T = Ut(
        G,
        p.timelineMin,
        p.timelineMax
      );
      q(
        (W) => W.timelineHeight === T ? W : { ...W, timelineHeight: T }
      );
    },
    [p.timelineMin, p.timelineMax, q]
  ), ee = c.useCallback(() => {
    const G = Ut(
      fr,
      p.timelineMin,
      p.timelineMax
    );
    q((T) => ({ ...T, timelineHeight: G }));
  }, [p.timelineMin, p.timelineMax, q]), U = c.useCallback(
    (G) => {
      gr(G) && q(
        (T) => T.trackDensity === G ? T : { ...T, trackDensity: G }
      );
    },
    [q]
  ), S = c.useCallback(() => {
    v((G) => G === "preview" ? "none" : "preview");
  }, []), x = c.useCallback(() => {
    v((G) => G === "timeline" ? "none" : "timeline");
  }, []), A = c.useCallback(() => {
    v("none");
  }, []), w = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${C}px`,
      "--aio-timeline-height": `${N}px`,
      "--aio-track-row-height": `${F}px`
    }),
    [k, C, N, F]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: C,
    timelineHeight: N,
    trackDensity: I,
    trackRowHeight: F,
    bounds: p,
    expandedZone: f,
    isResizing: m,
    layoutStyle: w,
    setLeftHubWidth: X,
    resetLeftHubWidth: E,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: B,
    setTimelineHeight: z,
    resetTimelineHeight: ee,
    setTrackDensity: U,
    toggleExpandPreview: S,
    toggleExpandTimeline: x,
    restoreExpandedZone: A,
    setIsResizing: u
  };
}
const Ti = 8, _i = 10, Qa = "data-ovs-preview-media-host";
function fc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Qa}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Qa, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function sa(e, t, s, a) {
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
function Un(e) {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Un(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((u) => u.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((u) => u.id !== r.id), Un(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, sa(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq);
    for (const u of o)
      u.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== u.id), Un(u.element));
    const l = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, As(l.element), l.element.playbackRate = 1, sa(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? Ti : _i;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), sa(v, a, i?.clipId, i?.role);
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
      As(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, sa(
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
        this.entries = this.entries.filter((m) => m.id !== r.id), Un(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const m = Ri(r.element, i);
          Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
        }
        return;
      }
    const o = a === "video" ? Ti : _i;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), sa(l, a, void 0, "lookahead");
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
        const m = Ri(l, i);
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
      a.ownerId === null && sa(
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
      i.url === t ? (Un(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Un(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? Un(a.element) : s.push(a);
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
      Un(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Qa}="true"]`).forEach((t) => t.remove());
  }
}
const Ne = new bc();
function zs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const Vn = /^ovs-media:\/\/local\/[a-f0-9]+$/, vr = [400, 1200, 2500], gc = vr.length;
function vc(e) {
  if (typeof e == "string")
    return Vn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && Vn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Hs(e, t, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, f] = c.useState({}), v = c.useRef({ invalidateFn: e, resolveFn: t });
  v.current = { invalidateFn: e, resolveFn: t };
  const m = c.useCallback(() => {
    for (const N of i.current.values())
      N.timer !== null && (clearTimeout(N.timer), N.timer = null), N.gen += 1, N.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, m();
  }), [m]), c.useEffect(() => {
    o.current !== a && (o.current = a, m(), f({}), s({}));
  }, [a, m, s]);
  const u = c.useCallback(
    (N) => {
      const I = /* @__PURE__ */ new Set();
      for (const F of N) {
        if (!F.uri) continue;
        const q = `${F.clipId}\0${F.uri}`;
        I.add(q);
        let X = i.current.get(q);
        X || (X = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(q, X)), F.url && Vn.test(F.url) && (X.lastNonEmptyUrl !== void 0 && X.lastNonEmptyUrl !== F.url ? X.autoRetryResolvedUrl === F.url ? (X.autoRetryResolvedUrl = void 0, X.lastNonEmptyUrl = F.url) : (X.timer !== null && (clearTimeout(X.timer), X.timer = null), X.gen += 1, X.attempt = 0, X.inFlight = !1, X.exhausted = !1, X.autoRetryResolvedUrl = void 0, X.lastNonEmptyUrl = F.url) : X.lastNonEmptyUrl === void 0 && (X.lastNonEmptyUrl = F.url));
      }
      for (const [F, q] of i.current.entries())
        I.has(F) || (q.timer !== null && (clearTimeout(q.timer), q.timer = null), q.gen += 1, q.inFlight = !1, i.current.delete(F));
    },
    []
  ), g = c.useCallback((N, I) => {
    if (!I) return !1;
    const F = i.current.get(`${N}\0${I}`);
    return F ? F.timer !== null || F.inFlight || F.exhausted : !1;
  }, []), p = c.useCallback((N, I) => {
    if (!I) return;
    const F = i.current.get(`${N}\0${I}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((N, I) => {
    if (!I) return;
    const F = i.current.get(`${N}\0${I}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.gen += 1, F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), C = c.useCallback(
    (N, I, F, q, X) => {
      if (!I) {
        X?.();
        return;
      }
      const E = `${N}\0${I}`;
      let y = i.current.get(E);
      if (y || (y = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(E, y)), y.timer !== null || y.inFlight) return;
      if (y.exhausted || y.attempt >= gc) {
        y.exhausted = !0, X?.();
        return;
      }
      const { invalidateFn: B, resolveFn: z } = v.current;
      if (!B && !z) {
        y.exhausted = !0, X?.();
        return;
      }
      const ee = vr[y.attempt];
      y.attempt += 1;
      const U = y.gen;
      y.timer = setTimeout(() => {
        if (y.timer = null, !r.current || y.gen !== U) return;
        const { invalidateFn: S, resolveFn: x } = v.current, A = S ? S(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!A) {
          y.exhausted = !0, X?.();
          return;
        }
        y.inFlight = !0, A.then(
          (w) => {
            if (!r.current || y.gen !== U) return;
            y.inFlight = !1;
            const G = vc(w);
            if (G.playbackUrl) {
              y.autoRetryResolvedUrl = G.playbackUrl, (!q || !S) && s(
                (T) => T[F] === G.playbackUrl ? T : { ...T, [F]: G.playbackUrl }
              ), f((T) => ({ ...T, [N]: (T[N] ?? 0) + 1 }));
              return;
            }
            if (G.cause === "unauthorized") {
              y.exhausted = !0, X?.();
              return;
            }
            G.cause !== "transcoding" && C(N, I, F, q, X);
          },
          () => {
            !r.current || y.gen !== U || (y.inFlight = !1, C(N, I, F, q, X));
          }
        );
      }, ee);
    },
    [s]
  );
  return {
    reloadNonces: l,
    syncSpecs: u,
    isRetryingOrExhausted: g,
    markSuccess: p,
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
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function $i(e, t, s, a, i, r, o, l, f, v = !1, m) {
  const u = `decoded_${c.useId()}`, g = zs(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [C, N] = c.useState(), I = k ?? (C?.uri === g && C?.projectFilePath === f ? C?.url : void 0), [F, q] = c.useState(), X = c.useRef(null), E = Us(e, t), y = m?.volume ?? 1, B = m?.onAudioStatus, z = m?.retrySignal ?? 0, ee = m?.mediaReloadSignal ?? 0, U = m?.suppressAutoResolve === !0, S = m?.zeroCopy === !0, x = c.useRef({
    sourceTime: E,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: B,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return x.current = {
    sourceTime: E,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: B,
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
    let A = !0;
    return l(g).then((w) => {
      if (A) {
        if (!w || !Vn.test(w)) {
          N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: g,
            kind: p ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        N({ uri: g, url: w, projectFilePath: f });
      }
    }).catch((w) => {
      A && (N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: g,
        kind: p ? "image" : "video",
        cause: xc(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      A = !1;
    };
  }, [g, k, l, f, U, p]), c.useEffect(() => {
    if (!I || !Vn.test(I)) {
      x.current.liveHandleRef && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onAudioStatus?.({ status: "idle" }), k !== void 0 && x.current.onError?.({
        uri: g,
        url: k,
        kind: p ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (p) {
      x.current.onAudioStatus?.({ status: "idle" });
      const Q = new Image();
      if (Q.crossOrigin = "anonymous", S) {
        let K = !1;
        const ue = () => {
          K || Q.naturalWidth > 0 && Q.naturalHeight > 0 && (K = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: Q,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: Q,
          ready: !1
        }), Q.onload = ue, Q.onerror = () => {
          N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), Q.src = I, Q.complete && Q.naturalWidth > 0 && ue(), () => {
          Q.onload = null, Q.onerror = null, Q.removeAttribute("src"), x.current.liveHandleRef?.current?.element === Q && (x.current.liveHandleRef.current = null);
        };
      }
      const de = document.createElement("canvas");
      de.width = i, de.height = r;
      const he = de.getContext("2d", { willReadFrequently: !0 });
      return he ? (Q.onload = () => {
        const K = Q.naturalWidth, ue = Q.naturalHeight;
        if (!K || !ue) return;
        const Ce = Math.min(i / K, r / ue);
        v ? he.clearRect(0, 0, i, r) : (he.fillStyle = "#000", he.fillRect(0, 0, i, r)), he.drawImage(Q, (i - K * Ce) / 2, (r - ue * Ce) / 2, K * Ce, ue * Ce), x.current.onGetImageDataCall?.(), q({ url: I, frame: he.getImageData(0, 0, i, r) });
      }, Q.onerror = () => {
        N(void 0), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
      }, Q.src = I, () => {
        Q.onload = null, Q.onerror = null, Q.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = Ne.acquire(u, I, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), w = A.element;
    if (X.current = w, S) {
      let Q = !1;
      const de = (K = !1) => {
        const ue = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: ue
        }), ue && !Q && (Q = !0, x.current.onReadyChange?.(!0)), K && ue && x.current.onFrameAvailable?.();
      }, he = () => {
        de(!0), x.current.playing && w.paused && At(w, x.current);
      };
      return w.onloadedmetadata = () => {
        At(w, x.current, !0), de(!1);
      }, w.onloadeddata = he, w.oncanplay = he, w.onseeked = () => de(!0), w.onerror = () => {
        Q = !1, Ne.evictByUrl(I), N(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
      }, At(w, x.current, !0), de(!1), Q || x.current.onReadyChange?.(!1), () => {
        X.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), Ne.release(u), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const G = document.createElement("canvas");
    G.width = i, G.height = r;
    const T = G.getContext("2d", { willReadFrequently: !0 });
    if (!T) {
      Ne.release(u);
      return;
    }
    const W = (Q, de, he) => {
      if (!de || !he) return;
      const K = Math.min(i / de, r / he);
      v ? T.clearRect(0, 0, i, r) : (T.fillStyle = "#000", T.fillRect(0, 0, i, r)), T.drawImage(Q, (i - de * K) / 2, (r - he * K) / 2, de * K, he * K), x.current.onGetImageDataCall?.(), q({ url: I, frame: T.getImageData(0, 0, i, r) });
    };
    let M;
    const P = () => {
      !w.seeking && w.readyState >= 2 && (W(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, re = () => {
      X.current === w && (P(), M = w.requestVideoFrameCallback(re));
    }, te = () => {
      x.current.playing && w.paused && At(w, x.current);
    };
    return w.onloadedmetadata = () => At(w, x.current, !0), w.onloadeddata = () => {
      P(), te();
    }, w.oncanplay = () => {
      P(), te();
    }, w.onseeked = P, w.onerror = () => {
      Ne.evictByUrl(I), N(void 0), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? M = w.requestVideoFrameCallback(re) : w.ontimeupdate = P, At(w, x.current, !0), w.readyState >= 2 && P(), () => {
      X.current = null, M !== void 0 && w.cancelVideoFrameCallback(M), Ne.release(u), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [u, I, p, i, r, v, S, ee]), c.useEffect(() => {
    X.current && (e?.id && sa(X.current, "video", e.id, v ? "overlay" : "primary"), S && x.current.liveHandleRef?.current?.element === X.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: X.current.readyState >= 2
    }), At(X.current, x.current));
  }, [I, e?.id, E, s, a, y, z, v, S]), S ? void 0 : F?.url === I ? F?.frame : void 0;
}
function yc(e, t, s, a, i, r = !0, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = Hs(
    f,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), C = c.useRef(/* @__PURE__ */ new Map()), N = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  N.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const I = r ? e.map((y) => {
    const B = zs(y.clip) ? y.clip.mediaRef.uri : Ws(y.clip, s), z = `${i ?? ""}::${B ?? ""}`, ee = B ? s?.[B] ?? u[z] : void 0, U = Us(y.clip, y.sourceOffset), S = p.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: B, cacheKey: z, url: ee, sourceTime: U, reloadNonce: S };
  }) : [], F = I.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(I);
  }, [F, p.syncSpecs]);
  const q = I.filter((y) => y.uri && !y.url && !p.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !q) return;
    let y = !0;
    for (const B of I) {
      if (!B.uri || B.url || p.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: z, cacheKey: ee } = B;
      a(z).then((U) => {
        !y || !U || g((S) => S[ee] === U ? S : { ...S, [ee]: U });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [a, q]);
  const X = I.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|"), E = () => {
    const y = [];
    for (const B of I) {
      const z = C.current.get(B.clip.id);
      z && y.push({
        clipId: B.clip.id,
        url: z.url,
        kind: z.kind,
        element: z.element,
        ready: z.ready
      });
    }
    k.current = y;
  };
  return c.useEffect(() => {
    const y = C.current, B = /* @__PURE__ */ new Set();
    for (const z of I) {
      if (!z.url || !Vn.test(z.url)) continue;
      B.add(z.clip.id);
      const ee = y.get(z.clip.id);
      if (ee && ee.url === z.url && ee.reloadNonce === z.reloadNonce) {
        ee.sync(z.sourceTime, N.current.playing);
        continue;
      }
      ee && (ee.cleanup(), y.delete(z.clip.id));
      const { url: U, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", T = `overlay_zc_${m}_${S.id}`;
      if (G) {
        const W = new Image();
        W.crossOrigin = "anonymous";
        const M = {
          ownerId: T,
          url: U,
          reloadNonce: w,
          kind: "image",
          element: W,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            W.onload = null, W.onerror = null, W.removeAttribute("src");
          }
        };
        W.onload = () => {
          W.naturalWidth > 0 && W.naturalHeight > 0 && (p.markSuccess(S.id, x), M.ready = !0, E(), N.current.onAnyReady?.());
        }, W.onerror = () => {
          M.ready = !1, p.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, M), W.src = U, W.complete && W.naturalWidth > 0 && (p.markSuccess(S.id, x), M.ready = !0, N.current.onAnyReady?.());
      } else {
        const { entry: W } = Ne.acquire(T, U, "video", {
          clipId: S.id,
          role: "overlay"
        }), M = W.element;
        let P = { sourceTime: z.sourceTime, playing: N.current.playing, muted: !0 };
        const re = {
          ownerId: T,
          url: U,
          reloadNonce: w,
          kind: "video",
          element: M,
          ready: M.readyState >= 2,
          sync: (de, he) => {
            P = { sourceTime: de, playing: he, muted: !0 }, At(M, P);
          },
          cleanup: () => {
            Ne.release(T);
          }
        }, te = (de = !1) => {
          const he = M.readyState >= 2 && !M.seeking, K = re.ready;
          re.ready = he, he && (p.markSuccess(S.id, x), E(), K || N.current.onAnyReady?.(), de && N.current.onFrameAvailable?.()), P.playing && M.paused && At(M, P);
        }, Q = () => te(!0);
        M.onloadedmetadata = () => {
          At(M, P, !0), te(!1);
        }, M.onloadeddata = Q, M.oncanplay = Q, M.onseeked = Q, M.onerror = () => {
          re.ready = !1, Ne.evictByUrl(U), p.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, re), At(M, P, !0);
      }
    }
    for (const [z, ee] of y.entries())
      B.has(z) || (ee.cleanup(), y.delete(z));
    E();
  }, [X, r]), c.useEffect(() => {
    for (const y of I)
      C.current.get(y.clip.id)?.sync(y.sourceTime, t);
    E();
  }, [t, e, X]), c.useEffect(() => () => {
    for (const y of C.current.values())
      y.cleanup();
    C.current.clear(), k.current = [];
  }, []), k;
}
function kc(e, t, s, a, i, r, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = Hs(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [k, C] = c.useState({}), N = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  I.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const F = e.map((y) => {
    const B = zs(y.clip) ? y.clip.mediaRef.uri : Ws(y.clip, i), z = `${o ?? ""}::${B ?? ""}`, ee = B ? i?.[B] ?? u[z] : void 0, U = Us(y.clip, y.sourceOffset), S = p.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: B, cacheKey: z, url: ee, sourceTime: U, reloadNonce: S };
  }), q = F.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(F);
  }, [q, p.syncSpecs]);
  const X = F.filter((y) => y.uri && !y.url && !p.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !X) return;
    let y = !0;
    for (const B of F) {
      if (!B.uri || B.url || p.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: z, cacheKey: ee } = B;
      r(z).then((U) => {
        !y || !U || g((S) => S[ee] === U ? S : { ...S, [ee]: U });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [r, X]);
  const E = F.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const y = N.current, B = /* @__PURE__ */ new Set();
    for (const z of F) {
      if (!z.url || !Vn.test(z.url)) continue;
      B.add(z.clip.id);
      const ee = y.get(z.clip.id);
      if (ee && ee.url === z.url && ee.reloadNonce === z.reloadNonce) {
        ee.sync(z.sourceTime, I.current.playing);
        continue;
      }
      ee && (ee.cleanup(), y.delete(z.clip.id));
      const { url: U, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", T = document.createElement("canvas");
      T.width = s, T.height = a;
      const W = T.getContext("2d", { willReadFrequently: !0 });
      if (!W) continue;
      const M = (P, re, te) => {
        if (!re || !te) return;
        const Q = Math.min(s / re, a / te);
        W.clearRect(0, 0, s, a), W.drawImage(P, (s - re * Q) / 2, (a - te * Q) / 2, re * Q, te * Q), I.current.onGetImageDataCall?.();
        const de = W.getImageData(0, 0, s, a);
        C((he) => ({ ...he, [S.id]: de }));
      };
      if (G) {
        const P = new Image();
        P.crossOrigin = "anonymous", P.onload = () => {
          p.markSuccess(S.id, x), M(P, P.naturalWidth, P.naturalHeight);
        }, P.onerror = () => {
          p.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, P.src = U, y.set(S.id, {
          url: U,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            P.onload = null, P.onerror = null, P.removeAttribute("src");
          }
        });
      } else {
        const P = `overlay_rgba_${m}_${S.id}`, { entry: re } = Ne.acquire(P, U, "video", {
          clipId: S.id,
          role: "overlay"
        }), te = re.element;
        let Q = { sourceTime: z.sourceTime, playing: I.current.playing, muted: !0 }, de;
        const he = () => {
          !te.seeking && te.readyState >= 2 && (p.markSuccess(S.id, x), M(te, te.videoWidth, te.videoHeight));
        }, K = () => {
          y.has(S.id) && (he(), de = te.requestVideoFrameCallback(K));
        };
        te.onloadedmetadata = () => At(te, Q, !0), te.onloadeddata = he, te.oncanplay = he, te.onseeked = he, te.onerror = () => {
          Ne.evictByUrl(U), p.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, te.requestVideoFrameCallback ? de = te.requestVideoFrameCallback(K) : te.ontimeupdate = he, At(te, Q, !0), te.readyState >= 2 && he(), y.set(S.id, {
          url: U,
          reloadNonce: w,
          sync: (ue, Ce) => {
            Q = { sourceTime: ue, playing: Ce, muted: !0 }, At(te, Q);
          },
          cleanup: () => {
            de !== void 0 && te.cancelVideoFrameCallback(de), Ne.release(P);
          }
        });
      }
    }
    for (const [z, ee] of y.entries())
      B.has(z) || (ee.cleanup(), y.delete(z), C((U) => {
        if (!(z in U)) return U;
        const S = { ...U };
        return delete S[z], S;
      }));
  }, [E, s, a]), c.useEffect(() => {
    for (const y of F)
      N.current.get(y.clip.id)?.sync(y.sourceTime, t);
  }, [t, e, E]), c.useEffect(() => () => {
    for (const y of N.current.values())
      y.cleanup();
    N.current.clear();
  }, []), k;
}
function Nc(e, t, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), m = Hs(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [u, g] = c.useState({}), p = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: t }), C = c.useRef(r);
  C.current = r, c.useEffect(() => (Ne.retainConsumer(), () => {
    Ne.releaseConsumer();
  }), []);
  const N = e.map((S) => {
    const x = Ws(S.clip, s), A = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? f[A] : void 0, G = m.reloadNonces[S.clip.id] ?? 0;
    return {
      clipId: S.clip.id,
      uri: x,
      cacheKey: A,
      url: w,
      reloadNonce: G,
      sourceTimeSec: S.sourceTimeSec,
      elementVolume: S.elementVolume
    };
  });
  k.current = { clips: N, playing: t };
  const I = N.map((S) => `${S.clipId}:${S.uri ?? ""}:${S.url ?? ""}`).join("|");
  c.useEffect(() => {
    m.syncSpecs(N);
  }, [I, m.syncSpecs]);
  const F = c.useCallback((S, x) => {
    g((A) => {
      const w = A[S];
      return w?.status === x.status && w?.message === x.message ? A : { ...A, [S]: x };
    });
  }, []), q = N.filter((S) => S.uri && !S.url && !m.isRetryingOrExhausted(S.clipId, S.uri)).map((S) => S.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !q) return;
    let S = !0;
    for (const x of N) {
      if (!x.uri || x.url || m.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: A, cacheKey: w } = x;
      a(A).then((G) => {
        !S || !G || v((T) => T[w] === G ? T : { ...T, [w]: G });
      }).catch(() => {
      });
    }
    return () => {
      S = !1;
    };
  }, [a, q]);
  const X = N.map((S) => `${S.clipId}:${S.url ?? ""}:${S.reloadNonce}`).join("|"), E = N.map((S) => `${S.clipId}:${S.sourceTimeSec.toFixed(3)}:${S.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const S = p.current, x = /* @__PURE__ */ new Set();
    for (const A of k.current.clips) {
      if (!A.url || !Vn.test(A.url)) continue;
      x.add(A.clipId);
      let w = S.get(A.clipId);
      if (w && (w.url !== A.url || w.reloadNonce !== A.reloadNonce) && (Ne.release(w.ownerId), S.delete(A.clipId), w = void 0), !w) {
        const G = `audio_${l}_${A.clipId}`, { entry: T } = Ne.acquire(G, A.url, "audio", {
          clipId: A.clipId
        }), W = T.element, M = A.clipId, P = (he) => {
          const K = k.current.clips.find((ue) => ue.clipId === M);
          K && vs(
            W,
            K.sourceTimeSec,
            K.elementVolume,
            k.current.playing,
            he,
            (ue) => F(M, ue)
          );
        }, re = A.url, te = A.uri, Q = A.cacheKey, de = () => {
          m.markSuccess(M, te), k.current.playing && W.paused ? P(!1) : k.current.playing || F(M, { status: "idle" });
        };
        W.onloadedmetadata = () => P(!0), W.onloadeddata = de, W.oncanplay = de, W.onerror = () => {
          Ne.evictByUrl(re), F(M, { status: "error", message: "音频加载失败，请检查素材文件" }), m.scheduleRetry(M, te, Q, !!(te && s?.[te]), () => {
            F(M, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, P(!0), w = { url: A.url, reloadNonce: A.reloadNonce, ownerId: G, element: W }, S.set(A.clipId, w);
      }
    }
    for (const [A, w] of S.entries())
      x.has(A) || (Ne.release(w.ownerId), S.delete(A));
    g((A) => {
      let w = !1;
      const G = {};
      for (const T of x)
        A[T] && (G[T] = A[T]);
      for (const T of Object.keys(A))
        x.has(T) || (w = !0);
      return w ? G : A;
    });
  }, [X, l, F]), c.useEffect(() => {
    for (const S of k.current.clips) {
      const x = p.current.get(S.clipId);
      x && vs(
        x.element,
        S.sourceTimeSec,
        S.elementVolume,
        t,
        !1,
        (A) => F(S.clipId, A)
      );
    }
  }, [X, t, E, F]), c.useEffect(() => () => {
    for (const S of p.current.values())
      Ne.release(S.ownerId);
    p.current.clear();
  }, []);
  const y = c.useCallback(() => {
    for (const [S, x] of p.current.entries()) {
      const A = k.current.clips.find((w) => w.clipId === S);
      A && (m.resetForManualRetry(S, A.uri), A.uri && x.element.error && (Ne.evictByUrl(x.url), C.current?.(A.uri, { forceRefresh: !0 })), vs(
        x.element,
        A.sourceTimeSec,
        A.elementVolume,
        k.current.playing,
        !1,
        (w) => F(S, w)
      ));
    }
  }, [F, m.resetForManualRetry]), B = Object.values(u), z = B.find((S) => S.status === "error");
  if (z) return { ...z, retryAudioPlayback: y };
  const ee = B.find((S) => S.status === "blocked");
  return ee ? { ...ee, retryAudioPlayback: y } : {
    status: t && B.some((S) => S.status === "playing") ? "playing" : "idle",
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
function At(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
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
  onResize: m,
  onResizeEnd: u,
  onReset: g
}) {
  const [p, k] = c.useState(!1), C = c.useRef(null), N = c.useRef(null), I = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: m,
    onResizeEnd: u
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: m,
    onResizeEnd: u
  };
  const F = c.useCallback(() => {
    const E = C.current;
    if (E) {
      if (C.current = null, N.current = null, E.cleanup(), E.captureElement && typeof E.captureElement.releasePointerCapture == "function")
        try {
          E.captureElement.releasePointerCapture(E.pointerId);
        } catch {
        }
      k(!1), I.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    F();
  }, [F]);
  const q = (E) => {
    if (typeof E.button == "number" && E.button !== 0) return;
    E.preventDefault(), E.stopPropagation(), F();
    const y = E.currentTarget, B = E.pointerId;
    if (N.current = B, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(B);
      } catch {
      }
    const z = t === "vertical" ? E.clientX : E.clientY, ee = a, U = (x) => {
      const A = x;
      if (N.current !== null && typeof A.pointerId == "number" && A.pointerId !== N.current)
        return;
      const w = I.current, G = w.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const T = G - z, W = w.reverseDelta ? -T : T, M = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(ee + W))
      );
      w.onResize(M);
    }, S = (x) => {
      x.type !== "blur" && N.current !== null && typeof x.pointerId == "number" && x.pointerId !== N.current || F();
    };
    typeof window < "u" && (window.addEventListener("pointermove", U), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S), window.addEventListener("blur", S)), C.current = {
      startPos: z,
      startValue: ee,
      pointerId: E.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), window.removeEventListener("blur", S));
      }
    }, k(!0), v?.();
  }, X = (E) => {
    let y = 0;
    if (t === "vertical" ? E.key === "ArrowRight" ? y = 1 : E.key === "ArrowLeft" && (y = -1) : E.key === "ArrowDown" ? y = 1 : E.key === "ArrowUp" && (y = -1), y === 0) return;
    E.preventDefault();
    const B = (o ? -y : y) * l, z = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + B))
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
      onPointerDown: q,
      onKeyDown: X,
      onDoubleClick: (E) => {
        E.preventDefault(), E.stopPropagation(), g();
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
  activeBotCount: m,
  pendingProposalCount: u,
  pendingNeedsMeCount: g = 0,
  githubBinding: p,
  orcaPopoverOpen: k,
  githubPopoverOpen: C,
  systemPopoverOpen: N,
  projectMenuOpen: I = !1,
  onRenameProject: F,
  onToggleProjectMenu: q,
  onToggleOrcaPopover: X,
  onToggleGitHubPopover: E,
  onToggleSplitCompare: y,
  onTogglePluginProposals: B,
  onOpenExportModal: z,
  onToggleLocale: ee,
  onToggleSystemPopover: U
}) {
  const [S, x] = c.useState(!1), [A, w] = c.useState(t), G = () => {
    x(!1);
    const re = A.trim();
    re && re !== t ? F(re) : w(t);
  }, T = Ic(v, f), W = Sc(
    s,
    v,
    f,
    m,
    u,
    g
  ), M = wc(s, p), P = u + g;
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
              onBlur: G,
              onKeyDown: (re) => {
                re.key === "Enter" && G(), re.key === "Escape" && (w(t), x(!1));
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
              onClick: q,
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
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${T}`, "aria-hidden": "true" }),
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
              onClick: B,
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
              onClick: z,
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
              onClick: X,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${T}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: W })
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
              onClick: E,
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
              onClick: ee,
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
      const i = ge(a.timelineStart) + ge(a.sourceRange.duration);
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
  const m = Ss(s), u = ws(s), [g, p] = c.useState(null), [k, C] = c.useState(""), N = c.useRef(!1), I = (E) => {
    l && (N.current = !1, p(E.id), C(E.name));
  }, F = (E) => {
    if (N.current) return;
    N.current = !0;
    const y = k.trim();
    p(null), y && y !== E.name && l && l(E.id, y);
  }, q = () => {
    N.current || (N.current = !0, p(null));
  }, X = m.length > 1 && !!f;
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
          const y = E.id === u, B = g === E.id, z = Ec(E), ee = Rc(E.settings.width, E.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": y,
              tabIndex: 0,
              className: `aio-tl-tab ${y ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${E.id}`,
              onClick: () => {
                B || i?.(E.id);
              },
              onKeyDown: (U) => {
                !B && (U.key === "Enter" || U.key === " ") && (U.preventDefault(), i?.(E.id));
              },
              onDoubleClick: (U) => {
                U.stopPropagation(), I(E);
              },
              children: [
                B ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${E.id}`,
                    value: k,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (U) => U.stopPropagation(),
                    onChange: (U) => C(U.target.value),
                    onBlur: () => F(E),
                    onKeyDown: (U) => {
                      U.key === "Enter" ? (U.preventDefault(), F(E)) : U.key === "Escape" && (U.preventDefault(), U.stopPropagation(), q());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${E.name} (${ee}, ${E.settings.fps}fps)`, children: E.name }),
                /* @__PURE__ */ n.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  ee,
                  " · ",
                  z.toFixed(1),
                  "s"
                ] }),
                l && !B && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${E.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${E.name}` : `Rename ${E.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), I(E);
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
                X && /* @__PURE__ */ n.jsx(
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
    const p = () => v((C) => C + 1);
    window.addEventListener("resize", p);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [e, s]);
  const g = c.useMemo(
    () => s ? [] : nc(e, t?.current, m),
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
        const C = p.actionBubbleZh.startsWith("✓"), N = !u && !C, I = `${p.botId}:${p.targetAnchor}:${r ?? ""}:${p.actionBubbleZh}`;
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
                      stroke: p.colorHex,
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
const Ac = 8, Fa = 0.05, xs = 184;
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
  const s = Math.max(1, Zn(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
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
        children: La(l)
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
      title: La(o)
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
  botPresence: m,
  botActions: u,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: p,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: C,
  isPlaying: N = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: F = !1,
  onFlushBotChoreography: q,
  canUndo: X = !1,
  canRedo: E = !1,
  lastTimelineError: y = null,
  nowMs: B,
  onSelectClip: z,
  onScrubPlayhead: ee,
  onSplitAtPlayhead: U,
  onSplitClipAtFrame: S,
  onMoveClip: x,
  onTrimClip: A,
  onRippleDeleteClip: w,
  onCloseTrackGaps: G,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: W,
  onToggleTrackMute: M,
  onToggleTrackLock: P,
  onAddVideoTrack: re,
  onAddAudioTrack: te,
  onInsertMediaClip: Q,
  onUpsertSubtitleCue: de,
  onUndo: he,
  onRedo: K,
  onBeginTimelineTransaction: ue,
  onEndTimelineTransaction: Ce,
  trackDensity: Te,
  onChangeTrackDensity: ve,
  isExpanded: St = !1,
  onToggleExpand: ra,
  onSwitchTimeline: ot,
  onCreateTimeline: oa,
  onDuplicateTimeline: Kn,
  onRenameTimeline: ca,
  onDeleteTimeline: mn,
  onImportProjectAsTimeline: In,
  importingTimelineProject: $n = !1
}) {
  const [at, ct] = c.useState("select"), [yt, Dt] = c.useState(!0), [Oe, Ft] = c.useState(1), [la, qn] = c.useState("standard"), ht = Te ?? la, xa = c.useCallback(
    (h) => {
      ve ? ve(h) : qn(h);
    },
    [ve]
  ), wt = c.useCallback((h) => {
    if (!Number.isFinite(h)) return 1;
    const _ = Math.max(fa, Math.min(pa, h)), D = Math.round(_ / Fa) * Fa, $ = Math.max(fa, Math.min(pa, D));
    return Number($.toFixed(2));
  }, []), [An, Gn] = c.useState(!1), [tn, hn] = c.useState(null), [Sn, Mt] = c.useState(
    null
  ), [We, Zt] = c.useState(null), [jt, Ae] = c.useState(null), [wn, Vt] = c.useState(null), [qe, ze] = c.useState(
    () => B ?? Date.now()
  ), Ue = c.useRef(null), nn = c.useRef(null), fn = c.useRef(null), Ie = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), Xn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), Ot = c.useRef(null), Bt = c.useRef(null), Tt = c.useRef(null);
  Tt.current = We;
  const ft = c.useRef(null);
  ft.current = jt;
  const Ge = c.useRef(
    Dc()
  ), Xe = c.useRef(null), Pt = c.useRef(null), Dn = B ?? qe;
  c.useEffect(() => {
    if (B !== void 0 || m.length === 0) return;
    ze(Date.now());
    const h = setInterval(() => {
      ze(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [B, m]), c.useEffect(() => () => {
    Xe.current?.dispose(), Xe.current = null, Ot.current && clearTimeout(Ot.current), Bt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Bt.current);
  }, []);
  const He = c.useCallback((h) => {
    Vt(h), Ot.current && clearTimeout(Ot.current), Ot.current = setTimeout(() => {
      Vt(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!y) {
      Pt.current = null;
      return;
    }
    y !== Pt.current && (Pt.current = y, He(y));
  }, [y, He]);
  const be = i.settings.fps, lt = Do(i, 15), we = Oe < 1 ? Math.max(lt, Math.round(lt / Oe)) : lt, an = c.useMemo(
    () => r.reduce((h, _) => h + _.clips.length, 0),
    [r]
  ) === 0, Mn = c.useMemo(
    () => Oc(r, a),
    [r, a]
  ), jn = c.useMemo(() => Fo(i), [i]), Jn = c.useMemo(
    () => jn.filter((h) => h.isDownbeat).map((h) => h.frame),
    [jn]
  ), pt = c.useMemo(
    () => Zr(i),
    [i]
  ), pn = c.useMemo(
    () => Oo(we, be, Oe),
    [we, be, Oe]
  );
  Xn.current = { zoom: Oe, displayTotalFrames: we };
  const Lt = c.useCallback(
    (h, _) => {
      const D = h.getBoundingClientRect(), $ = Ue.current?.getBoundingClientRect() ?? null, L = h.scrollLeft, Y = h.clientWidth > 0 ? h.clientWidth : D.width, oe = $ && $.width > 0 ? Math.max(0, $.left - D.left + L) : xs, ye = $ && $.width > 0 ? $.width : h.scrollWidth > oe ? h.scrollWidth - oe : Y > oe ? Math.max(
        1,
        (_ > 1 ? Y * _ : Y) - oe
      ) : 0, V = h.scrollWidth > Y ? h.scrollWidth - Y : _ > 1 && Y > 0 ? Math.max(0, Math.round(Y * _) - Y) : 0;
      return {
        scrollRect: D,
        rulerRect: $,
        oldScrollLeft: L,
        viewportWidth: Y,
        gutterWidth: oe,
        trackWidth: ye,
        maxScrollLeft: V
      };
    },
    []
  ), sn = c.useCallback(
    (h) => {
      const _ = nn.current;
      if (!_) return;
      const D = Xn.current, $ = Lt(_, D.zoom);
      if ($.trackWidth <= 0) return;
      let L;
      if (typeof h == "number" && Number.isFinite(h))
        L = h;
      else {
        const V = Math.min(
          100,
          Math.max(0, Ie().value / Math.max(1, D.displayTotalFrames) * 100)
        ), me = $.scrollRect.left + $.gutterWidth - $.oldScrollLeft + V / 100 * $.trackWidth, De = $.scrollRect.left + $.gutterWidth, Se = $.scrollRect.left + $.viewportWidth;
        me >= De && me <= Se ? L = me : L = De + Math.max(0, Se - De) / 2;
      }
      const Y = L - $.scrollRect.left - $.gutterWidth, ye = ($.oldScrollLeft + Y) / $.trackWidth * Math.max(1, D.displayTotalFrames);
      fn.current = {
        anchorFrame: ye,
        anchorViewportOffset: Y,
        gutterWidth: $.gutterWidth
      };
    },
    [Lt, Ie]
  ), _t = c.useCallback(
    (h, _) => {
      fn.current || sn(_), Ft((D) => {
        const $ = typeof h == "function" ? h(D) : h;
        return wt($);
      });
    },
    [sn, wt]
  );
  c.useLayoutEffect(() => {
    const h = fn.current;
    if (!h) return;
    fn.current = null;
    const _ = nn.current;
    if (!_) return;
    const D = Lt(_, Oe);
    if (D.trackWidth <= 0) return;
    const L = h.anchorFrame / Math.max(1, we) * D.trackWidth - h.anchorViewportOffset, Y = Math.max(
      0,
      Math.min(D.maxScrollLeft, Math.round(L))
    );
    _.scrollLeft = Y;
  }, [Oe, we, Lt]), c.useEffect(() => {
    const h = nn.current;
    if (!h) return;
    const _ = (D) => {
      if (!(D.ctrlKey || D.metaKey)) return;
      D.preventDefault();
      const $ = D.deltaY < 0, L = $ ? 1.2 : 1 / 1.2;
      _t((Y) => {
        let oe = wt(Y * L);
        return $ && oe <= Y && Y < pa ? oe = wt(Y + Fa) : !$ && oe >= Y && Y > fa && (oe = wt(Y - Fa)), oe;
      }, D.clientX);
    };
    return h.addEventListener("wheel", _, { passive: !1 }), () => {
      h.removeEventListener("wheel", _);
    };
  }, [wt, _t]);
  const Fn = c.useCallback(
    (h) => {
      const _ = h && h > 0 ? h : Ue.current?.getBoundingClientRect().width || 960, D = Math.max(1, we / Math.max(1, be));
      return Math.max(10, _ / D);
    },
    [we, be]
  ), Kt = c.useCallback(
    (h) => {
      const _ = [];
      for (const D of r)
        for (const $ of D.clips) {
          if (h && $.id === h) continue;
          const L = $.timelineStart.value, Y = L + Zn($, be);
          _.push(L, Y);
        }
      return _;
    },
    [r, be]
  ), zt = c.useCallback(
    (h, _) => Vr({
      rawFrame: h,
      snappingEnabled: yt,
      snapTolerancePx: Ac,
      zoomPxPerSec: Fn(_?.laneWidthPx),
      fps: be,
      playheadFrame: _?.excludePlayhead ? -1 : Ie().value,
      clipEdgeFrames: Kt(_?.excludeClipId),
      downbeatFrames: Jn
    }),
    [
      yt,
      Fn,
      be,
      Ie,
      Kt,
      Jn
    ]
  ), qt = c.useCallback(
    (h) => h ? r.find((_) => _.clips.some((D) => D.id === h)) ?? null : null,
    [r]
  ), Ze = c.useCallback(
    (h) => {
      if (!h || !h.locked) return !1;
      const D = Mn.get(h.id)?.shortLabel ?? h.name;
      return He(
        a === "zh-CN" ? `「${D}」轨道已锁定，请先解锁后再编辑` : `Track "${D}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Mn, He, a]
  ), Tn = c.useCallback(() => {
    if (!v) return;
    const h = qt(v);
    Ze(h) || U(v);
  }, [v, qt, Ze, U]), Je = c.useCallback(() => {
    if (!v || !w) return;
    const h = qt(v);
    Ze(h) || (w(v), He(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    w,
    qt,
    Ze,
    He,
    a
  ]), On = c.useCallback(() => {
    const h = qt(v), _ = h && h.kind === "video" ? h : r.find((D) => D.kind === "video") ?? r[0];
    _ && (Ze(_) || G(_.id));
  }, [v, qt, r, Ze, G]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const h = (_) => {
      if (Fc(_.target)) return;
      const D = _.key.toLowerCase();
      if ((_.metaKey || _.ctrlKey) && D === "b") {
        _.preventDefault(), Tn();
        return;
      }
      if (!(_.metaKey || _.ctrlKey || _.altKey)) {
        if (_.shiftKey && D === "z") {
          _.preventDefault(), Ft(1);
          return;
        }
        if (D === "a" || D === "v") {
          _.preventDefault(), ct("select"), hn(null);
          return;
        }
        if (D === "b") {
          _.preventDefault(), ct("blade");
          return;
        }
        if (D === "n") {
          _.preventDefault(), Dt(($) => !$);
          return;
        }
        (_.key === "Delete" || _.key === "Backspace") && v && w && (_.preventDefault(), Je());
      }
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [
    Tn,
    Je,
    v,
    w
  ]);
  const bn = c.useCallback(
    (h, _) => {
      const D = Math.max(1, _.width), $ = Math.min(1, Math.max(0, (h - _.left) / D)), L = Math.min(lt, Math.round($ * we)), Y = zt(L, {
        excludePlayhead: !0,
        laneWidthPx: D
      });
      Mt(Y.guideFrame), ee(un(Y.frame, be));
    },
    [lt, we, zt, ee, be]
  ), ya = (h) => {
    if (h.button !== 0) return;
    const _ = Ue.current;
    if (!_) return;
    h.preventDefault(), Xe.current?.dispose(), Xe.current = null;
    let D = null;
    const $ = () => {
      Bt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Bt.current), Bt.current = null), D = null;
    }, L = () => {
      Bt.current = null, !(D === null || !Ue.current) && (bn(D, Ue.current.getBoundingClientRect()), D = null);
    }, Y = Ai({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: ue,
      onEndTransaction: () => {
        Xe.current = null, Ce?.();
      },
      onMove: (oe) => {
        D = oe.clientX, typeof requestAnimationFrame == "function" ? Bt.current === null && (Bt.current = requestAnimationFrame(L)) : L();
      },
      onCommit: () => {
        const oe = D;
        $(), oe !== null && Ue.current && bn(oe, Ue.current.getBoundingClientRect()), Mt(null);
      },
      onAbort: () => {
        $(), Mt(null);
      },
      onCommitError: (oe) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", oe);
      }
    });
    Xe.current = Y;
    try {
      const oe = _.getBoundingClientRect();
      bn(h.clientX, oe);
    } catch (oe) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", oe), Y.dispose();
    }
  }, rn = (h, _, D, $) => {
    if (h.button !== 0 || at === "blade" && _ === "move" || (h.stopPropagation(), Ze(D))) return;
    Xe.current?.dispose(), Xe.current = null;
    const Y = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), oe = Math.max(1, Y?.width ?? 960), ye = $.timelineStart.value, V = Math.max(1, Zn($, be)), me = ye + V, De = Math.max(0, $.sourceRange.startTime.value), Se = Pc($, be);
    let Nt = 0, et;
    if (D.kind === "video" || D.kind === "subtitle")
      for (const fe of D.clips) {
        if (fe.id === $.id) continue;
        const ae = fe.timelineStart.value, le = ae + Zn(fe, be);
        le <= ye && le > Nt && (Nt = le), ae >= me && (et === void 0 || ae < et) && (et = ae);
      }
    z($.id);
    const st = {
      kind: _,
      clipId: $.id,
      sourceTrackId: D.id,
      sourceTrackKind: D.kind,
      startClientX: h.clientX,
      origStartFrame: ye,
      origDurationFrames: V,
      origSourceInFrame: De,
      mediaDurationFrames: Se,
      minNeighborStartFrame: Nt,
      maxNeighborEndFrame: et,
      laneWidthPx: oe,
      currentStartFrame: ye,
      currentDurationFrames: V,
      targetTrackId: D.id,
      targetTrackKind: D.kind,
      deltaFrames: 0
    };
    Zt(st), Tt.current = st;
    const tt = (fe) => {
      const ae = Tt.current;
      if (!ae) return;
      const le = fe.clientX - ae.startClientX, Re = Math.round(le / ae.laneWidthPx * we);
      if (ae.kind === "move") {
        const Be = Math.max(0, ae.origStartFrame + Re), Ee = zt(Be, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        });
        Mt(Ee.guideFrame);
        let Ct = ae.targetTrackId, It = ae.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ka = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const nt of ka) {
            const xn = nt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (xn) {
              const ut = r.find((Na) => Na.id === xn);
              ut && (Ct = ut.id, It = ut.kind);
              break;
            }
          }
        }
        const vn = {
          ...ae,
          currentStartFrame: Ee.frame,
          targetTrackId: Ct,
          targetTrackKind: It,
          deltaFrames: Ee.frame - ae.origStartFrame
        };
        Tt.current = vn, Zt(vn);
      } else if (ae.kind === "trim-in") {
        const Be = ae.origStartFrame + Re, Ee = zt(Be, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), Ct = ri({
          edge: "in",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: ae.origStartFrame + ae.origDurationFrames,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: Ee.frame,
          fps: be,
          minStartFrame: ae.minNeighborStartFrame
        });
        Mt(Ee.snapped ? Ct.clampedFrame : null);
        const It = {
          ...ae,
          currentStartFrame: Ct.nextStartFrame,
          currentDurationFrames: Ct.nextEndFrame - Ct.nextStartFrame,
          deltaFrames: Ct.nextStartFrame - ae.origStartFrame
        };
        Tt.current = It, Zt(It);
      } else {
        const Be = ae.origStartFrame + ae.origDurationFrames, Ee = Be + Re, Ct = zt(Ee, {
          excludeClipId: ae.clipId,
          laneWidthPx: ae.laneWidthPx
        }), It = ri({
          edge: "out",
          currentStartFrame: ae.origStartFrame,
          currentEndFrame: Be,
          currentSourceInFrame: ae.origSourceInFrame,
          currentSourceOutFrame: ae.origSourceInFrame + ae.origDurationFrames,
          mediaDurationFrames: ae.mediaDurationFrames,
          requestedFrame: Ct.frame,
          fps: be,
          maxEndFrame: ae.maxNeighborEndFrame
        });
        Mt(Ct.snapped ? It.clampedFrame : null);
        const vn = {
          ...ae,
          currentDurationFrames: It.nextEndFrame - It.nextStartFrame,
          deltaFrames: It.nextEndFrame - Be
        };
        Tt.current = vn, Zt(vn);
      }
    }, Fe = Ai({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: ue,
      onEndTransaction: () => {
        Xe.current = null, Ce?.();
      },
      onMove: tt,
      onAbort: () => {
        Tt.current = null, Zt(null), Mt(null);
      },
      onCommit: () => {
        const fe = Tt.current;
        if (Tt.current = null, Zt(null), Mt(null), !!fe)
          if (fe.kind === "move") {
            const ae = r.find(
              (le) => le.id === fe.targetTrackId
            );
            ae && ae.kind !== fe.sourceTrackKind ? He(
              a === "zh-CN" ? `「${Di(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${ae.kind} track`
            ) : ae && ae.locked ? Ze(ae) : x && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && x(
              fe.clipId,
              fe.targetTrackId,
              un(fe.currentStartFrame, be)
            );
          } else fe.kind === "trim-in" && A ? fe.deltaFrames !== 0 && A(
            fe.clipId,
            "in",
            un(fe.deltaFrames, be)
          ) : fe.kind === "trim-out" && A && fe.deltaFrames !== 0 && A(
            fe.clipId,
            "out",
            un(fe.deltaFrames, be)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), He(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Xe.current = Fe;
  }, Yn = (h, _) => {
    const D = _.timelineStart.value, $ = Math.max(1, Zn(_, be)), L = D + $, oe = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ye;
    if (oe && oe.width > 0) {
      const De = Math.min(
        1,
        Math.max(0, (h.clientX - oe.left) / oe.width)
      );
      ye = Math.round(De * we);
    } else
      ye = Math.round(D + $ / 2);
    const V = zt(ye, {
      excludeClipId: _.id,
      laneWidthPx: oe?.width
    }), me = ii(be);
    return $ >= me * 2 ? Math.min(L - me, Math.max(D + me, V.frame)) : Math.min(L - 1, Math.max(D + 1, V.frame));
  }, Ve = (h, _, D) => {
    if (at === "blade") {
      if (h.stopPropagation(), Ze(_)) return;
      const $ = D.timelineStart.value, L = Math.max(1, Zn(D, be)), Y = $ + L, oe = ii(be), ye = tn && tn.clipId === D.id ? tn.frame : Yn(h, D);
      if (L < oe * 2 || ye - $ < oe || Y - ye < oe) {
        He(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${oe} 帧` : `Cannot split: both resulting segments must be at least ${oe} frames`
        ), hn(null);
        return;
      }
      S ? S(D.id, ye) : (ee(un(ye, be)), U(D.id)), hn(null);
      return;
    }
    z(D.id);
  }, bt = (h, _, D) => {
    if (!Q) return;
    const $ = h.kind === "audio" ? "audio" : "video", L = _ ? r.find((oe) => oe.id === _) : (() => {
      const oe = r.filter((V) => V.kind === $);
      return oe.find((V) => !V.locked) ?? oe[0];
    })();
    if (!L) return;
    if (L.kind !== $) {
      He(
        a === "zh-CN" ? `「${h.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Di(L.kind)}」轨道` : `Incompatible track kind for ${h.label}`
      );
      return;
    }
    if (Ze(L)) return;
    Q(L.id, {
      mediaAssetId: h.mediaAssetId,
      label: h.label,
      kind: h.kind,
      atFrame: D ?? Ie().value,
      durationFrames: Math.min(h.durationFrames, Math.round(be * 4)),
      mode: "insert"
    });
    const Y = Mn.get(L.id);
    He(
      a === "zh-CN" ? `已将素材插入到 ${Y?.shortLabel ?? L.name}` : `Inserted media onto ${Y?.shortLabel ?? L.name}`
    );
  }, _n = (h, _) => {
    h.preventDefault();
    const D = h.dataTransfer?.getData("application/x-ovs-media");
    if (D)
      try {
        const $ = JSON.parse(D), L = h.currentTarget.getBoundingClientRect(), Y = L.width > 0 ? Math.min(1, Math.max(0, (h.clientX - L.left) / L.width)) : 0, oe = Math.round(Y * we);
        bt($, _.id, oe);
      } catch {
      }
  }, Ye = c.useCallback(() => {
    const h = ft.current;
    if (!h || !de) {
      ft.current = null, Ae(null);
      return;
    }
    const _ = h.text.trim();
    if (!_) {
      ft.current = null, Ae(null);
      return;
    }
    const D = Math.max(0, Math.round(h.startFrame)), $ = Math.max(D + 1, Math.round(h.endFrame));
    ft.current = null, Ae(null), de(h.trackId, h.clipId, {
      id: h.cueId,
      range: si(
        un(D, be),
        un($ - D, be)
      ),
      text: _
    });
  }, [de, be]), H = c.useCallback(() => {
    ft.current = null, Ae(null);
  }, []), Qe = (h) => {
    if (Ze(h) || !de) return;
    const _ = h.clips[0];
    if (!_) return;
    const D = Math.max(0, Ie().value), $ = Math.max(12, Math.round(be * 2)), L = `cue_custom_${Date.now().toString(36).slice(-5)}`, Y = {
      id: L,
      range: si(
        un(D, be),
        un($, be)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    de(h.id, _.id, Y), Ge.current.open();
    const oe = {
      trackId: h.id,
      clipId: _.id,
      cueId: L,
      text: Y.text,
      startFrame: D,
      endFrame: D + $
    };
    ft.current = oe, Ae(oe);
  }, gn = m.filter(
    (h) => dr(h, Dn)
  ), Rn = c.useMemo(
    () => new Set(p ?? []),
    [p]
  ), Gt = c.useMemo(
    () => new Set(C ?? []),
    [C]
  ), on = (h, _) => {
    if (F)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const D = Rn.has(h), $ = k === h, L = Gt.has(h);
    return D && !$ && !L ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : $ ? {
      choreoState: "active",
      choreoClass: _ ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : L ? {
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
  }, _e = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : gn.find((h) => h.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (F || N || I || We !== null)
      return;
    const h = nn.current;
    if (!h || !_e || !_e.startsWith("clip:")) return;
    const _ = _e.replace(/"/g, '\\"'), D = h.querySelector(
      `[data-ovs-target="${_}"]`
    );
    if (!D) return;
    const $ = h.getBoundingClientRect(), L = D.getBoundingClientRect();
    if ($.width <= 0 || L.width <= 0) return;
    const Y = $.left + xs + 12, oe = $.right - 12;
    if (L.left >= Y && L.right <= oe)
      return;
    const ye = Math.max(
      80,
      $.width - xs
    ), V = L.left < Y ? L.left - Y - ye * 0.2 : L.right - oe + ye * 0.2, me = Math.max(0, h.scrollLeft + V);
    if (typeof h.scrollTo == "function") {
      const De = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      h.scrollTo({
        left: me,
        behavior: De ? "auto" : "smooth"
      });
    } else
      h.scrollLeft = me;
  }, [
    _e,
    F,
    N,
    I,
    We
  ]);
  const En = u.slice(-3).reverse(), Xt = En.length > 0 ? En.map((h) => ({
    id: h.id,
    name: ia[h.role].displayNameZh,
    color: ia[h.role].colorHex,
    text: h.summaryZh
  })) : gn.map((h) => ({
    id: h.botId,
    name: h.displayNameZh,
    color: h.colorHex,
    text: h.actionBubbleZh
  })), Ke = (h) => gn.find((_) => _.targetAnchor === h) ?? null, dt = (h) => {
    const _ = Bo(h.id, 36), D = _.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${D} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: _.map(($, L) => {
          const Y = Math.max(2, $ * 12);
          return /* @__PURE__ */ n.jsx(
            "rect",
            {
              x: L * 4 + 0.5,
              y: (14 - Y) / 2,
              width: 2.5,
              height: Y,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            L
          );
        })
      }
    );
  }, Rt = c.useCallback(() => {
    (Rn.size > 0 || k !== null || Gt.size > 0 || Object.keys(g ?? {}).length > 0) && q?.();
  }, [
    Rn,
    k,
    Gt,
    g,
    q
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${at === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": at,
      "data-snapping-enabled": yt ? "true" : "false",
      "data-track-density": ht,
      onPointerDownCapture: Rt,
      onMouseDownCapture: Rt,
      style: {
        "--aio-track-row-height": `${br[ht]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          $c,
          {
            locale: a,
            project: i,
            importingProject: $n,
            onSwitchTimeline: ot,
            onCreateTimeline: oa,
            onDuplicateTimeline: Kn,
            onRenameTimeline: ca,
            onDeleteTimeline: mn,
            onImportProjectAsTimeline: In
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
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: Xt.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Xt.map((h) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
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
              wn && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: wn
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
                  className: `aio-tool-btn ${at === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": at === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ct("select"), hn(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${at === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": at === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ct("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${yt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": yt,
                title: "磁吸对齐开关 (N)",
                onClick: () => Dt((h) => !h),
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
                disabled: an || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Tn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: an || !v || !w,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Je,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: an,
                onClick: On,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: an,
                onClick: T,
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
                disabled: !X || !he,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => he?.(),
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
                onClick: () => Gn((h) => !h),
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
                totalFrames: lt,
                fps: be,
                onScrubPlayhead: ee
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
                    className: `aio-density-btn ${ht === h.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${h.id}`,
                    "aria-pressed": ht === h.id,
                    title: `${a === "zh-CN" ? h.zh : h.en} (${h.px}px)`,
                    onClick: () => xa(h.id),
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
                  disabled: Oe <= fa,
                  onClick: () => _t((h) => vi(h, "out")),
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
                  step: Fa,
                  value: Oe,
                  onChange: (h) => _t(Number(h.target.value))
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
                  disabled: Oe >= pa,
                  onClick: () => _t((h) => vi(h, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Oe * 100),
                "%"
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Ft(1),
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
                onClick: () => ra?.(),
                children: St ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        An && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: pt.map((h) => {
            const _ = Xa(h.label), D = (h.durationFrames / Math.max(1, be)).toFixed(1);
            return /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: ($) => {
                  $.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(h)
                  );
                },
                children: [
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: _ }),
                  /* @__PURE__ */ n.jsxs("span", { className: "aio-media-bin-dur", children: [
                    D,
                    "s"
                  ] }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${h.mediaAssetId}`,
                      onClick: () => bt(h),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              h.mediaAssetId
            );
          }) })
        ] }),
        an && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: nn, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Oe > 1 ? `${Math.round(Oe * 100)}%` : "100%" },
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
                      disabled: !te,
                      onClick: () => te?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    ref: Ue,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": lt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: ya,
                    children: [
                      pn.map((h) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${h.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${h.pct}%` },
                          children: h.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: h.label })
                        },
                        h.frame
                      )),
                      Sn !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Sn / Math.max(1, we) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        Wc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: we,
                          rulerRef: Ue
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((h) => {
                const _ = Mn.get(h.id), D = _?.anchor ?? `track:${h.id}`, $ = _?.shortLabel ?? h.name, L = Ke(D), Y = We !== null && We.kind === "move" && We.targetTrackId === h.id && We.sourceTrackId !== h.id, oe = g?.[h.id], ye = on(
                  h.id,
                  oe !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${h.locked ? "aio-track-locked" : ""} ${Y ? "aio-track-drop-target" : ""} ${ye.choreoClass}`,
                    "data-testid": `track-row-${h.id}`,
                    "data-track-id": h.id,
                    "data-track-kind": h.kind,
                    "data-track-locked": h.locked ? "true" : "false",
                    "data-ovs-target": D,
                    "data-choreo-state": ye.choreoState,
                    "data-ovs-choreo-entering": oe !== void 0 ? "true" : void 0,
                    style: L || oe !== void 0 || ye.isMaskedPending ? {
                      ...ye.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...L ? {
                        boxShadow: `inset 0 0 0 1.5px ${L.colorHex}`,
                        background: `${L.colorHex}12`
                      } : {},
                      ...oe !== void 0 ? { "--stagger-index": oe } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: $ }),
                          L && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${D}`,
                              style: { background: L.colorHex },
                              children: L.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-btns", children: [
                          h.kind === "subtitle" && de && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Qe(h),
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
                              onClick: () => W?.(h.id),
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
                              onClick: () => M(h.id),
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
                              onClick: () => P(h.id),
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
                          onDragOver: (V) => V.preventDefault(),
                          onDrop: (V) => _n(V, h),
                          onMouseLeave: () => {
                            tn?.trackId === h.id && hn(null);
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
                            jn.filter((V) => V.isDownbeat).map((V) => {
                              const me = Math.min(
                                100,
                                V.frame / Math.max(1, we) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${me}%` },
                                  "aria-hidden": "true"
                                },
                                `${h.id}-${V.id}`
                              );
                            }),
                            Sn !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Sn / Math.max(1, we) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            tn && tn.trackId === h.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, tn.frame / Math.max(1, we) * 100)}%`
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
                                displayTotalFrames: we
                              }
                            ),
                            h.kind === "subtitle" ? h.clips.flatMap(
                              (V) => V.subtitleCues.map((me) => {
                                const De = me.range.startTime.value, Se = Math.max(1, me.range.duration.value), Nt = De / Math.max(1, we) * 100, et = Math.max(
                                  8,
                                  Se / Math.max(1, we) * 100
                                ), st = jt !== null && jt.cueId === me.id, tt = g?.[me.id], Fe = `clip:${me.id}`, fe = Ke(Fe), ae = on(
                                  me.id,
                                  tt !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${st ? "aio-subtitle-editing" : ""} ${ae.choreoClass}`,
                                    "data-testid": `subtitle-cue-${me.id}`,
                                    "data-ovs-target": Fe,
                                    "data-choreo-state": ae.choreoState,
                                    "data-ovs-choreo-entering": tt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Nt}%`,
                                      width: `${et}%`,
                                      opacity: ae.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                      ...ae.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...fe ? {
                                        borderColor: fe.colorHex,
                                        boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                      } : {},
                                      ...tt !== void 0 ? { "--stagger-index": tt } : {}
                                    },
                                    onClick: () => z(V.id),
                                    onDoubleClick: (le) => {
                                      if (le.stopPropagation(), Ze(h)) return;
                                      Ge.current.open();
                                      const Re = {
                                        trackId: h.id,
                                        clipId: V.id,
                                        cueId: me.id,
                                        text: me.text,
                                        startFrame: De,
                                        endFrame: De + Se
                                      };
                                      ft.current = Re, Ae(Re);
                                    },
                                    children: st ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (le) => le.stopPropagation(),
                                        onPointerDown: (le) => le.stopPropagation(),
                                        onBlur: (le) => {
                                          const Re = le.relatedTarget, Be = !!(Re && le.currentTarget.contains(Re));
                                          Ge.current.handleBlur(
                                            Be,
                                            Ye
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
                                              value: jt.text,
                                              onChange: (le) => {
                                                const Re = le.target.value;
                                                Ae((Be) => {
                                                  const Ee = Be ? { ...Be, text: Re } : null;
                                                  return ft.current = Ee, Ee;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Ge.current.handleKeyDown(
                                                  le.key,
                                                  Ye,
                                                  H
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
                                              value: jt.startFrame,
                                              onChange: (le) => {
                                                const Re = Number(le.target.value);
                                                Ae((Be) => {
                                                  const Ee = Be ? { ...Be, startFrame: Re } : null;
                                                  return ft.current = Ee, Ee;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Ge.current.handleKeyDown(
                                                  le.key,
                                                  Ye,
                                                  H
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
                                              value: jt.endFrame,
                                              onChange: (le) => {
                                                const Re = Number(le.target.value);
                                                Ae((Be) => {
                                                  const Ee = Be ? { ...Be, endFrame: Re } : null;
                                                  return ft.current = Ee, Ee;
                                                });
                                              },
                                              onKeyDown: (le) => {
                                                (le.key === "Enter" || le.key === "Escape") && (le.preventDefault(), Ge.current.handleKeyDown(
                                                  le.key,
                                                  Ye,
                                                  H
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
                                                Ge.current.handleExplicitSave(
                                                  Ye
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
                                        children: me.text
                                      }
                                    )
                                  },
                                  me.id
                                );
                              })
                            ) : h.clips.map((V) => {
                              const me = We?.clipId === V.id, De = me ? We.currentStartFrame : V.timelineStart.value, Se = me ? We.currentDurationFrames : Math.max(1, Zn(V, be)), Nt = De / Math.max(1, we) * 100, et = Math.max(
                                4,
                                Se / Math.max(1, we) * 100
                              ), st = V.id === v, tt = `clip:${V.id}`, Fe = Ke(tt), fe = g?.[V.id], ae = on(
                                V.id,
                                fe !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": st,
                                  "data-testid": `timeline-clip-${V.id}`,
                                  "data-clip-start-frame": De,
                                  "data-clip-duration-frames": Se,
                                  "data-ovs-target": tt,
                                  "data-choreo-state": ae.choreoState,
                                  "data-ovs-choreo-entering": fe !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Bc(h.kind)} ${st ? "clip-selected" : ""} ${me ? "clip-dragging" : ""} ${ae.choreoClass}`,
                                  style: {
                                    left: `${Nt}%`,
                                    width: `${et}%`,
                                    opacity: ae.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                    ...ae.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...Fe ? {
                                      borderColor: Fe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Fe.colorHex}`
                                    } : {},
                                    ...fe !== void 0 ? { "--stagger-index": fe } : {}
                                  },
                                  onPointerDown: (le) => rn(le, "move", h, V),
                                  onMouseMove: (le) => {
                                    if (at !== "blade" || h.locked) return;
                                    const Re = Yn(le, V);
                                    hn({
                                      trackId: h.id,
                                      clipId: V.id,
                                      frame: Re
                                    });
                                  },
                                  onClick: (le) => Ve(le, h, V),
                                  onKeyDown: (le) => {
                                    (le.key === "Enter" || le.key === " ") && (le.preventDefault(), z(V.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${V.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (le) => rn(le, "trim-in", h, V)
                                      }
                                    ),
                                    V.transitionIn && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${V.id}`,
                                        title: `入场转场 · ${V.transitionIn.presetId} (${V.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          V.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ n.jsx("span", { className: "clip-name", children: V.name }),
                                      V.mathExplainer && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${V.id}`,
                                          title: `公式与架构动效 · ${V.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      V.motion3D && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${V.id}`,
                                          title: `3D 动效 · ${V.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!V.metadata?.programmaticMotion && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${V.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Fe && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${V.id}`,
                                          style: { background: Fe.colorHex },
                                          children: Fe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    h.kind === "audio" && dt(V),
                                    V.transitionOut && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${V.id}`,
                                        title: `出场转场 · ${V.transitionOut.presetId} (${V.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          V.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    me && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Lc(We.deltaFrames, be)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${V.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (le) => rn(le, "trim-out", h, V)
                                      }
                                    )
                                  ]
                                },
                                V.id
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
}), Zc = [0.5, 1, 1.5];
function Vc({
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
          /* @__PURE__ */ n.jsx("div", { className: "provider-budget-presets", children: Zc.map((u) => {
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
  onSelectOption: m,
  onFreeformReply: u,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: k
}) {
  const [C, N] = c.useState(""), [I, F] = c.useState({}), [q, X] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), E = c.useRef(!0), y = c.useRef(!1), [B, z] = c.useState(!1);
  c.useEffect(() => (E.current = !0, () => {
    E.current = !1;
  }), []);
  const ee = Kc[t.triggerKind], U = i ?? Kr, S = [...t.options].sort((M, P) => M.recommended && !P.recommended ? -1 : !M.recommended && P.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((M, P) => {
      const re = I[P.stepId], te = re?.enabledByUser ?? P.enabledByUser, Q = !!re?.downgradeToLocal;
      return !te || Q || P.routeTier !== "external_paid_hero" ? M : M + P.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (M) => {
    M.preventDefault();
    const P = C.trim();
    P && (u(t, P), N(""));
  }, w = a?.candidates[0] ?? null, G = Xa(t.pausedNodeId), T = new Set(o), W = (r ?? []).filter(
    (M) => !T.has(M.auditId)
  );
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `needs-me-card ${ee.toneClass}`,
      "data-testid": `needs-me-card-${t.triggerKind}`,
      "data-decision-id": t.decisionId,
      "data-paused-node": t.pausedNodeId,
      "data-orca-needs-you-sync": t.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": ee.badgeZh,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? ee.badgeZh : ee.badgeEn }),
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${G}` : `Paused: ${G}` })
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
                const P = I[M.stepId], re = P?.enabledByUser ?? M.enabledByUser, te = !!P?.downgradeToLocal, Q = qc(M, te);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${re ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: re,
                            onChange: (de) => F((he) => ({
                              ...he,
                              [M.stepId]: {
                                ...he[M.stepId],
                                enabledByUser: de.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ n.jsx("span", { className: "needs-me-step-label", children: M.labelZh })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${Q.cls}`, children: Q.label }),
                        M.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => F((de) => ({
                              ...de,
                              [M.stepId]: {
                                ...de[M.stepId],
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
            ceilingUsd: q,
            onChangeCeilingUsd: X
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
                        onChange: (M) => p(M.target.checked)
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
              W.length > 0 && k && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: W.slice(-2).map((M, P) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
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
          const P = t.providerBudgetRequest, te = !!P && M.actionType === "approve_plan" ? P?.pricingUnknown ? `允许并预留 $${q.toFixed(2)} 上限${M.recommended ? "（推荐）" : ""}` : Math.abs(q - (P?.recommendedCeilingUsd ?? 0)) < 1e-3 ? M.labelZh : `确认生成（上限 $${q.toFixed(2)}）${M.recommended ? "（推荐）" : ""}` : M.labelZh;
          return /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${M.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${M.optionId}`,
              "data-action-type": M.actionType,
              disabled: !!(v || B),
              "aria-busy": !!(v || B),
              onClick: () => {
                if (v || y.current) return;
                const Q = t.providerBudgetRequest && M.actionType === "approve_plan" ? {
                  ...M,
                  payload: {
                    ...M.payload,
                    maxBudgetCeilingUsd: q
                  }
                } : M;
                y.current = !0;
                const de = m(
                  t,
                  Q,
                  I
                );
                de && typeof de.then == "function" ? (z(!0), de.finally(() => {
                  y.current = !1, E.current && z(!1);
                }).catch(() => {
                })) : y.current = !1;
              },
              children: te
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
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, m] = c.useState(!1), u = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const C = Xc(t.resolvedAtIso), N = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${u}`,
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
              "data-testid": `native-needs-me-lock-${u}`,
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
  const p = async (C, N) => {
    const I = C.trim();
    if (!(!I || g || !i)) {
      m(!0);
      try {
        await i(t, I, N);
      } finally {
        m(!1);
      }
    }
  }, k = [...t.options ?? []].sort((C, N) => C.recommended && !N.recommended ? -1 : !C.recommended && N.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${u}`,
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
                    const F = I.target.checked;
                    o(
                      (q) => F ? [...q, C.optionId] : q.filter((X) => X !== C.optionId)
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
              "data-testid": `native-needs-me-multi-submit-${u}`,
              disabled: g || r.length === 0,
              onClick: () => {
                const C = k.filter((N) => r.includes(N.optionId)).map((N) => N.label);
                C.length > 0 && p(C.join(" + "), C);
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
            onClick: () => void p(C.label, [C.label]),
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
              N && (f(""), p(N));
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
function va(e, t = 0, s) {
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
      const C = e.slice(u + 2, k).trim();
      let N = e.slice(k + 2, p).trim();
      if (N.startsWith("<") && N.includes(">"))
        N = N.slice(1, N.indexOf(">")).trim();
      else {
        const F = /\s+["']/.exec(N);
        F && (N = N.slice(0, F.index).trim());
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
        u
      ) : /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-md-blocked-img", children: C || "未授权媒体" }, u);
    } else if (e[u] === "[") {
      const k = f[u + 1];
      if (k <= u + 1 || e[k + 1] !== "(" || (p = i[k + 1], p <= k + 2)) continue;
      const C = Jc(e.slice(k + 2, p)), N = va(e.slice(u + 1, k), t + 1, s);
      g = C ? /* @__PURE__ */ n.jsx("a", { href: C, target: "_blank", rel: "noopener noreferrer", children: N }, u) : /* @__PURE__ */ n.jsx(c.Fragment, { children: N }, u);
    } else if (e[u] === "*") {
      const k = e[u + 1] === "*", C = u + (k ? 2 : 1), N = l[C] ?? 0;
      if (N <= C || k && e[N + 1] !== "*") continue;
      const I = va(e.slice(C, N), t + 1, s);
      p = N + (k ? 1 : 0), g = k ? /* @__PURE__ */ n.jsx("strong", { children: I }, u) : /* @__PURE__ */ n.jsx("em", { children: I }, u);
    } else continue;
    v.push(e.slice(m, u), g), m = p + 1, u = p;
  }
  return v.push(e.slice(m)), v;
}
const kr = /^\s*```/, Nr = /^\s*(#{1,6})\s+(.+)$/, Ds = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Oa = /^\s*>\s?/, Oi = (e) => kr.test(e) || Nr.test(e) || Ds.test(e) || Oa.test(e);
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
const Bi = (e, t) => va(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Pi(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    va(s, 0, t)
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
    const v = f.match(Nr), m = f.match(Ds), u = Yc(f, i[o]);
    if (kr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: va(v[2], 0, a) }, l));
    } else if (m) {
      const g = m[2] !== void 0, p = [m[3]];
      for (; ; ) {
        const C = i[o]?.match(Ds);
        if (!C || g !== (C[2] !== void 0)) break;
        p.push(C[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(k, { start: g ? Number(m[2]) : void 0, children: p.map((C, N) => /* @__PURE__ */ n.jsx("li", { children: va(C, 0, a) }, N)) }, l));
    } else if (Oa.test(f)) {
      const g = [f.replace(Oa, "")];
      for (; o < i.length && Oa.test(i[o]); ) g.push(i[o++].replace(Oa, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Pi(g, a) }, l));
    } else if (u) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Oi(i[o]); )
        g.push(Fs(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((p, k) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: u.align[k] }, children: Bi(p, a) }, k)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((p, k) => /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((C, N) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: u.align[N] }, children: Bi(p[N] ?? "", a) }, N)) }, k)) })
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
  const { report: o } = e, [l, f] = c.useState(!1), [v, m] = c.useState(!1), [u, g] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [p, k] = c.useState(!1), [C, N] = c.useState(null), I = u ?? e.contactSheetPreviewDataUrl, F = async () => {
    const y = !l;
    if (f(y), N(null), y && !I && s && (e.videoPath || e.contactSheetPngPath)) {
      k(!0);
      try {
        const B = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        B && B.startsWith("data:image/png;base64,") && g(B);
      } catch (B) {
        N(
          B instanceof Error ? B.message : "接触表预览加载失败。"
        );
      } finally {
        k(!1);
      }
    }
  }, q = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", X = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", E = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${q}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-gate-label", children: X })
          ] }),
          /* @__PURE__ */ n.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-dim-grid", children: qr.map((y) => {
          const B = Gr[y], z = o.dimensions[y];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${z.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: B.labelZh }),
                /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  z.earnedPoints,
                  "/",
                  z.maxPoints
                ] })
              ]
            },
            y
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ n.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((y, B) => /* @__PURE__ */ n.jsx("li", { children: y }, B)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((y, B) => /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: y }, B))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((y, B) => /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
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
        ] }, `${y.clipId}_${B}`)) }),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void F(),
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
              onClick: () => m((y) => !y),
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
              p && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              C && /* @__PURE__ */ n.jsx("div", { className: "ovs-taste-error", role: "alert", children: C }),
              I ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: I,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !p && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: E ? `已生成本地 1920x1080 接触表（${E}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ n.jsx(
          uo,
          {
            open: v,
            report: o,
            defaultScopeTag: e.scopeTag ?? t,
            onClose: () => m(!1),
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
function ga(e) {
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
function ha(e) {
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
    const r = il(i.durationMs), o = ga(i.argsPreview), l = ga(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : l) || o, v = ga(i.outputPreview);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx(Os, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          ga(i.label) ?? i.label,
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
  return ia[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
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
  budgetGuard: m = eo,
  costLedger: u = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: p,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: N = [],
  autoApprovePolicy: I,
  conflictAuditLog: F = [],
  rolledBackAuditIds: q = [],
  initialCostLedgerOpen: X = !1,
  roomTitle: E = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: B,
  orcaConnected: z = !1,
  discoveredBots: ee,
  defaultResponderBotId: U = "director-bot",
  roomMessages: S = [],
  harnessManifest: x,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: w,
  projectName: G = "未命名工程",
  environments: T = [],
  activeEnvironmentId: W = "local",
  onSelectEnvironment: M,
  installedEngines: P = [],
  loadingEngines: re = !1,
  engineModels: te = [],
  loadingModels: Q = !1,
  selectedAgentId: de = null,
  selectedModelId: he = null,
  selectedEffort: K = null,
  onSelectEngine: ue,
  onSelectModel: Ce,
  onSelectEffort: Te,
  memberSessions: ve = [],
  activeSessionId: St = null,
  loadingSessions: ra = !1,
  onOpenSessionsPopover: ot,
  onSelectSession: oa,
  onCreateNewSession: Kn,
  onRenameSession: ca,
  mentionOnlyMode: mn = !1,
  onToggleMentionOnlyMode: In,
  onSteerNowMessage: $n,
  onResolveRuntimeApproval: at,
  onRecoverFailedMessage: ct,
  onOpenRoleSoulEditor: yt,
  queuedFollowUps: Dt = [],
  nativeFollowUp: Oe = !1,
  canRetryOrcaReply: Ft,
  onRetryOrcaReply: la,
  canUndoChatActions: qn,
  onUndoChatActions: ht,
  onAdoptChatActions: xa,
  onConfirmChatMedia: wt,
  onConfirmAllChatMedia: An,
  teamLiveStatus: Gn = [],
  initialTeamMenuOpen: tn = !1,
  initialMoreMenuOpen: hn = !1,
  initialMembersPopoverOpen: Sn = !1,
  onSetDefaultResponderBotId: Mt,
  onOpenManageBotsDrawer: We,
  onOpenImportOrcaGroupWizard: Zt,
  onOpenCreateTeamTemplateWizard: jt,
  onRetryOrcaDispatch: Ae,
  onPickAttachments: wn,
  onDropAttachments: Vt,
  onSendRoomMessage: qe,
  onInterruptTurn: ze,
  onQueueFollowUp: Ue,
  onRunFourBotDemo: nn,
  onSendInstruction: fn,
  onAcceptPatch: Ie,
  onRetryPatch: Xn,
  onRejectPatch: Ot,
  onToggleComparePatch: Bt,
  onPromoteTakeProposal: Tt,
  onChangePermissionMode: ft,
  onUpdateBudgetCap: Ge,
  onSelectNeedsMeOption: Xe,
  onFreeformNeedsMeReply: Pt,
  onToggleSplitCompareCandidate: Dn,
  onToggleAutoApprovePolicy: He,
  onRollbackConflictAudit: be,
  shotRoutingPreview: lt = null,
  onOpenModelSettings: we,
  virtualGroupRelayStatus: kt = null,
  onStopTeamCollaboration: an,
  defaultAestheticScopeTag: Mn,
  onLoadContactSheetPreview: jn,
  onSubmitTasteCorrection: Jn,
  onDirectExportFromAesthetic: pt,
  onLocalizedClipRedo: pn,
  hostAdapter: Lt,
  onProviderNeedsMeCard: sn,
  onApproveUniversalProviderBudget: _t,
  onRejectUniversalProviderBudget: Fn,
  onUpsertNeedsMeCard: Kt,
  onDismissNeedsMeCard: zt,
  disableProviderNeedsMeSubscription: qt = !1,
  pendingNeedsMeDecisionIds: Ze,
  onResumeApprovedProviderTurn: Tn,
  nativeNeedMeSnapshots: Je = [],
  nativeNeedMeErrors: On,
  onResolveNativeNeedMe: bn,
  onAuthorizeIntermediateMedia: ya,
  onAddIntermediateMediaToTimeline: rn
}) {
  const Yn = c.useRef(0);
  c.useEffect(() => {
    Yn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = Yn.current);
  });
  const [Ve, bt] = c.useState(""), [_n, Ye] = c.useState(tn), [H, Qe] = c.useState(hn), [gn, Rn] = c.useState(
    Sn
  ), [Gt, on] = c.useState(X), [_e, En] = c.useState(!1), [Xt, Ke] = c.useState(!1), [dt, Rt] = c.useState(!1), [h, _] = c.useState(!1), [D, $] = c.useState({}), [L, Y] = c.useState([]), [oe, ye] = c.useState(null), [V, me] = c.useState(!1), [De, Se] = c.useState(!1), [Nt, et] = c.useState(!1), [st, tt] = c.useState(null), [Fe, fe] = c.useState(), [ae, le] = c.useState(-1), [Re, Be] = c.useState([]), Ee = c.useRef(), [Ct, It] = c.useState({}), [vn, ka] = c.useState({}), [nt, cn] = c.useState(null);
  c.useEffect(() => {
    if (!nt) return;
    const d = (R) => {
      R.key === "Escape" && cn(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [nt]);
  const [xn, ut] = c.useState([]), [Na, da] = c.useState(null), [Ca, Ia] = c.useState({}), it = c.useRef(/* @__PURE__ */ new Set()), [Jt, gt] = c.useState(() => /* @__PURE__ */ new Set()), Et = c.useRef(Kt);
  Et.current = Kt;
  const Ht = qt ? void 0 : Lt?.onProviderNeedsMeCard ?? sn;
  c.useEffect(() => {
    if (!Ht) return;
    const d = Ht((R) => {
      if (Et.current) {
        Et.current(R);
        return;
      }
      ut((J) => {
        const pe = J.findIndex((O) => O.decisionId === R.decisionId);
        return pe >= 0 ? J.map((O, ce) => ce === pe ? R : O) : [...J, R];
      });
    });
    return () => {
      d?.();
    };
  }, [Ht]);
  const Yt = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const R of C)
      d.set(R.decisionId, R);
    for (const R of xn)
      d.has(R.decisionId) || d.set(R.decisionId, R);
    return Array.from(d.values());
  }, [C, xn]), Bn = async (d, R, J) => {
    if (it.current.has(d.decisionId))
      return;
    if (da(null), Xe) {
      it.current.add(d.decisionId), gt(new Set(it.current));
      try {
        await Xe(d, R, J);
      } finally {
        it.current.delete(d.decisionId), gt(new Set(it.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const pe = d.providerBudgetRequest;
    if (R.actionType === "cancel") {
      const O = Lt?.rejectUniversalProviderBudget ?? Fn;
      it.current.add(d.decisionId), gt(new Set(it.current));
      try {
        O && await Promise.resolve(O({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        it.current.delete(d.decisionId), gt(new Set(it.current)), ut(
          (ce) => ce.filter((Pe) => Pe.decisionId !== d.decisionId)
        ), zt?.(d.decisionId);
      }
      return;
    }
    if (R.actionType === "approve_plan" || R.actionType === "raise_cap") {
      const O = Lt?.approveUniversalProviderBudget ?? _t;
      if (!O) {
        da(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ce = R.payload?.maxBudgetCeilingUsd, Pe = typeof ce == "number" && Number.isFinite(ce) && ce > 0 ? ce : pe.recommendedCeilingUsd;
      it.current.add(d.decisionId), gt(new Set(it.current));
      try {
        const $e = await O({
          projectId: pe.projectId,
          providerId: pe.providerId,
          modelId: pe.modelId,
          inputSha256: pe.inputSha256,
          maxBudgetCeilingUsd: Pe,
          decisionId: d.decisionId
        });
        if (!$e.ok) {
          da($e.messageZh);
          return;
        }
        ut((rt) => rt.filter((xt) => xt.decisionId !== d.decisionId)), zt?.(d.decisionId), Tn?.({
          card: d,
          approvalToken: $e.approvalToken,
          maxBudgetCeilingUsd: $e.maxBudgetCeilingUsd
        }), qe?.({
          content: `已批准 ${pe.modelId} 单次预算上限 $${$e.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${$e.approvalToken} 继续执行。`
        });
      } catch ($e) {
        da(
          $e instanceof Error ? $e.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        it.current.delete(d.decisionId), gt(new Set(it.current));
      }
    }
  }, Pn = c.useRef(null), ua = c.useRef(null), Sa = c.useRef(null), wa = c.useRef(null), ma = c.useRef(!0), Ma = c.useRef(0), Wt = c.useRef(null), yn = c.useRef(null), ja = Xr(u);
  c.useEffect(() => {
    const d = wa.current;
    d && ma.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [S]), c.useEffect(() => {
    const d = wa.current;
    if (!d || typeof ResizeObserver > "u") return;
    const R = new ResizeObserver(() => {
      ma.current && (d.scrollTop = d.scrollHeight);
    });
    return R.observe(d), () => R.disconnect();
  }, []);
  const Ta = ee?.filter((d) => d.origin === "orca_real_bot") ?? [], Ln = y === "orca_linked_group" ? Ta.filter(oi) : [], zn = Ln.length > 0 ? Ln : Jr(U), b = Fe?.query ?? "", j = Ln.filter(({ displayName: d }) => d.toLowerCase().includes(b)), Z = /* @__PURE__ */ new Set([...Re, ...[...S].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), se = [
    ...Yr.some((d) => d.includes(b)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Z).flatMap((d) => j.filter(({ botId: R }) => R === d))
  ], Me = j.filter(({ botId: d }) => !Z.has(d)), xe = [...se, ...Me], ke = !!(Fe && xe.length);
  c.useEffect(() => {
    if (Ee.current === void 0 || !Wt.current) return;
    const d = Ee.current;
    Ee.current = void 0, Wt.current.focus(), Wt.current.setSelectionRange(d, d);
  }, [Ve]);
  const je = Ln.filter((d) => !d.paused).length, vt = Ln.length > 0 ? "orca_linked_group" : "local_builtin_studio", ln = vt === "local_builtin_studio" && Ta.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ta.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Zt, children: "导入已有团队" })
  ] }), Qt = zn.find((d) => d.botId === U) ?? zn[0] ?? null, Qn = x ?? Qr({
    roomMode: vt,
    orcaConnected: z,
    linkedBotCount: je
  }), Hn = [...S].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), ea = () => {
    Ye(!1), Qe(!1), Rn(!1);
  }, mt = () => {
    fe(void 0), Se(!1), et(!1), on(!1), En(!1), Ke(!1), Rt(!1), _(!1);
  }, qs = _n || H || gn || ke || De || Nt || Gt || _e || Xt || dt || h;
  c.useEffect(() => {
    if (!qs) return;
    const d = (J) => {
      J.key === "Escape" && (ea(), mt());
    }, R = (J) => {
      const pe = J.target;
      if (pe instanceof Node) {
        if (!Pn.current?.contains(pe)) {
          ea(), mt();
          return;
        }
        ua.current?.contains(pe) || ea(), Sa.current?.contains(pe) || mt();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", R), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", R);
    };
  }, [qs]);
  const Tr = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, es = (d, R) => {
    const J = d.slice(0, R), pe = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(J), O = pe?.[1]?.toLowerCase();
    if (O === void 0 || O.includes(" ") && !Ln.some(({ displayName: $e }) => $e.toLowerCase().startsWith(O))) {
      fe(void 0);
      return;
    }
    const ce = R - (pe?.[1]?.length ?? 0) - 1, Pe = d[ce - 1];
    if (Pe && /[._%+@-]/.test(Pe)) {
      fe(void 0);
      return;
    }
    Fe?.start === ce && Fe.end === R && Fe.query === O || (fe({ start: ce, end: R, query: O }), le(-1), et(!1), on(!1));
  }, _r = (d, R) => {
    bt(d), d.startsWith("/") ? (Se(!0), fe(void 0), et(!1), on(!1)) : (Se(!1), es(d, R));
  }, ts = async (d) => {
    ye(null);
    try {
      const R = await d();
      Y((J) => [...new Map(
        [...J, ...R].map((pe) => [pe.filePath, pe])
      ).values()].slice(0, 16));
    } catch (R) {
      ye(R instanceof Error ? R.message : String(R));
    }
  }, Gs = (d) => ts(
    async () => d.map((R) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: no(R.name),
      filePath: R.name,
      displayName: R.name,
      ...R.type ? { mimeType: R.type } : {},
      sizeBytes: R.size
    }))
  ), Rr = (d) => {
    d.preventDefault(), me(!1);
    const R = Array.from(d.dataTransfer.files);
    R.length && (Vt ? ts(() => Vt(R)) : Gs(R));
  }, za = (d = "idle") => {
    const R = Ve.trim();
    if (!(!R && L.length === 0)) {
      if (d === "steer_now" && $n) {
        $n({
          content: R,
          ...L.length > 0 ? { attachments: L } : {},
          ...st ? { selectedSkillId: st } : {}
        }), bt(""), Y([]), tt(null), mt(), Wt.current && (Wt.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !Oe && Ue) {
        Ue(R), bt(""), tt(null), Wt.current && (Wt.current.style.height = "auto");
        return;
      }
      qe ? qe({
        content: R,
        ...L.length > 0 ? { attachments: L } : {},
        ...st ? { selectedSkillId: st } : {}
      }) : fn(R), bt(""), Y([]), tt(null), mt(), Wt.current && (Wt.current.style.height = "auto");
    }
  }, Er = (d) => {
    d.preventDefault(), za(Hn ? "queue" : "idle");
  }, $r = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (ke) {
        if (d.key === "Escape") {
          d.preventDefault(), fe(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const R = xe.length, J = ae < 0 ? d.key === "ArrowDown" ? 0 : R - 1 : (ae + (d.key === "ArrowDown" ? 1 : -1) + R) % R;
          le(J), document.getElementById(`mention-option-${xe[J]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const R = xe[Math.max(ae, 0)];
          R && Xs(R);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), za(Hn ? "queue" : "idle"));
    }
  }, Xs = (d) => {
    if (!Fe) return;
    const R = `@${d.displayName} `, J = Ve.slice(Fe.end).replace(/^ +/, "");
    Ee.current = Fe.start + R.length, bt(Ve.slice(0, Fe.start) + R + J), d.botId !== "everyone" && Be((pe) => [d.botId, ...pe.filter((O) => O !== d.botId)]), fe(void 0);
  }, Ar = (d) => {
    It((R) => ({
      ...R,
      [d]: !R[d]
    }));
  }, Wn = Qt ? Qt.displayName : "分镜导演", ns = P.find((d) => d.agentId === de) ?? P.find((d) => d.isDefault) ?? P[0] ?? null, ta = te.find((d) => d.modelId === he) ?? te.find((d) => d.isDefault) ?? te[0] ?? null, Dr = T.find((d) => d.id === W) ?? T[0] ?? { label: "本机" }, Ha = ve.find((d) => d.sessionId === St) ?? null, Wa = z && P.length > 0, Js = Wa ? [
    ns?.displayName ?? ns?.agentId,
    ta?.label ?? ta?.modelId,
    ta && ta.effortsKnown !== !1 && ta.efforts.length > 0 ? K ?? ta.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ys = new Map(Gn.map((d) => [d.botId, d])), Fr = Gn.filter(({ state: d }) => d === "working").length, _a = Qn.mcpServers[0], as = E?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ra = vt === "orca_linked_group" ? `${je} 位真实 Bot 已连接 · ${Fr} 位工作中 · 默认负责人：${Wn}` : `本地协作模式 · 默认负责人：${Wn}（连接 Orca 后可切换真实团队）`, Or = new Set(q), Ea = [...F].reverse().find((d) => !Or.has(d.auditId)), Br = i.length > 0 || r.length > 0, Qs = S.length > 0 || Yt.length > 0 || !!(lt && lt.length > 0) || !!(Ea && be), Ua = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, $a = Ua ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${ja.toFixed(2)}/$${hl(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: Pn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": vt,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: ua,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${je > 0 && z ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": je > 0 && z ? "green" : "muted",
                    title: B ? `${B} · ${Ra}` : Ra,
                    "aria-label": B ? `${B} · ${Ra}` : Ra
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? as, children: B ? `Orca Group · ${B}` : as }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": gn,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Wn}）`,
                    onClick: () => {
                      const d = !gn;
                      ea(), Rn(d);
                    },
                    children: [
                      vt === "local_builtin_studio" ? "内置预览 · " : "",
                      zn.length,
                      " 人"
                    ]
                  }
                ),
                Yt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      Yt.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${_n ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": _n,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !_n;
                      ea(), Ye(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${H ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": H,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !H;
                      ea(), Qe(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              gn && /* @__PURE__ */ n.jsxs(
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
                        Wn,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: vt === "orca_linked_group" ? `${je} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    zn.map((d) => {
                      const R = d.botId === Qt?.botId, J = z && d.origin === "orca_real_bot" && oi(d) && !d.paused, pe = Ys.get(d.botId), O = pe?.state === "waiting" ? "dot-warn" : pe?.state === "offline" ? "dot-muted" : J ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${R ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String(R),
                          "data-online-dot": J ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${O}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ n.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : pe ? Ns[pe.state] : J ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${R ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${d.botId}`,
                                title: R ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${d.displayName}）`,
                                "aria-label": `设 ${d.displayName} 为默认负责人`,
                                "aria-pressed": R,
                                onClick: () => {
                                  Mt?.(d.botId), Rn(!1);
                                },
                                children: R ? "★ 默认" : "☆ 设为默认"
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
              _n && /* @__PURE__ */ n.jsxs(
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
                          Ye(!1), Zt?.();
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
                          Ye(!1), jt?.();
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
                          Ye(!1), We?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    yt && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Ye(!1), yt(Qt?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    _a && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${_a.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: _a.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              H && /* @__PURE__ */ n.jsxs(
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
                          Qe(!1), nn("brand-15s-flagship");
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
                          Qe(!1), nn("tech-unboxing-15s");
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
                          Qe(!1), nn("mood-color-demo");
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
                          Qe(!1), mt(), on((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          $a,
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
                          Qe(!1), we();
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
        Gn.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: zn.map(({ botId: d, displayName: R }) => {
          const J = Ys.get(d), pe = J ? `${R} · ${Ns[J.state]}` : "";
          return J && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": J.state,
              "data-active-chat-id": J.activeChatId,
              title: `${pe}${J.activeSummary ? ` — ${J.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: pe, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: R }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${Ns[J.state]}` })
                ] }),
                J.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: J.activeSummary })
              ]
            },
            d
          );
        }) }),
        ln,
        kt && !kt.cancelled && (kt.activeRelays.length > 0 || kt.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, kt.hopCount)}/${kt.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, kt.hopCount)}/${kt.maxHops})`,
                kt.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${kt.queuedTargets.length} 项` : ` · ${kt.queuedTargets.length} queued`)
              ] }),
              an && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: an,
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
            ref: wa,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? ma.current = !0 : d.scrollTop < Ma.current && (ma.current = !1), Ma.current = d.scrollTop;
            },
            onClick: ea,
            children: [
              B && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${B}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${B}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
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
              f && !Yt.some(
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
                ln,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: dl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      qe ? qe({ content: d }) : fn(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map();
                for (const O of S)
                  O.senderType === "bot" && R.set(O.senderId, O.messageId);
                const J = /* @__PURE__ */ new Map();
                for (const O of S) {
                  const ce = O.turnTrace, Pe = ce?.activitySteps?.length ? ce.activitySteps : ce ? Li(ce) : [], $e = /* @__PURE__ */ new Map();
                  for (const rt of Pe)
                    if (rt.kind === "need_me" && rt.needMeSnapshot) {
                      const xt = ha(rt.needMeSnapshot);
                      $e.set(xt, rt.needMeSnapshot), d.add(xt);
                    }
                  for (const rt of ce?.needMeSnapshots ?? []) {
                    const xt = ha(rt);
                    $e.set(xt, rt), d.add(xt);
                  }
                  if (O.senderType === "bot" && R.get(O.senderId) === O.messageId) {
                    for (const rt of Je)
                      if (rt.botId && rt.botId === O.senderId) {
                        const xt = ha(rt);
                        !d.has(xt) && !$e.has(xt) && ($e.set(xt, rt), d.add(xt));
                      }
                  }
                  $e.size > 0 && J.set(O.messageId, [...$e.values()]);
                }
                const pe = [];
                for (const O of Je) {
                  const ce = ha(O);
                  d.has(ce) || (d.add(ce), pe.push(O));
                }
                return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  S.map((O) => {
                    const ce = O.turnTrace, Pe = ce?.actionExecution, $e = w?.[O.messageId], rt = !!Ct[O.messageId], xt = !!vn[O.messageId], kn = ce?.state === "working", dn = ce?.activitySteps?.length ? ce.activitySteps : ce ? Li(ce) : [], ei = [...dn].reverse().find((ie) => ie.kind === "tool" && ie.state === "running"), ti = [...dn].reverse().find((ie) => ie.kind === "assistant_note"), ss = kn && ce.agentStatusDetail === "waiting_approval", Pr = kn ? void 0 : Cr(ce?.startedAtMs, ce?.completedAtMs), Lr = ss ? "等待确认中" : ei ? `正在执行：${ei.label}` : "思考中", ni = !kn || O.content !== ti?.label && O.content !== ti?.detail && !(ce.orcaChatId && dn.length && O.content.startsWith("已发送给「")), Za = dn.filter(
                      (ie) => ie.kind === "assistant_note" && (kn || !ni || ie.label.trim() !== O.content.trim())
                    ), zr = !kn && Za.length > 0 && (Za.length > 1 || Za.some(
                      (ie) => ie.state === "info" || !!ie.timestampIso || !!ie.mediaItems?.length || /[#*\n`![|]/.test(ie.label)
                    )), Aa = dn.filter((ie) => ie.kind === "thinking"), Hr = ol(ce, dn), ai = J.get(O.messageId) ?? [];
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${O.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${O.messageId}`,
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ n.jsx("strong", { children: O.senderName }),
                            ce && /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${ce.state}`,
                                "data-testid": `turn-state-pill-${O.messageId}`,
                                children: ul[ce.state]
                              }
                            )
                          ] }),
                          kn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${O.messageId}`, title: ce.thinkingSummary, children: [
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Lr,
                              dn.length > 0 && ` · ${dn.length} 步`,
                              ce?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(sl, { startedAtMs: ce.startedAtMs })
                            ] }),
                            ze && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${O.messageId}`,
                                onClick: () => ze(O.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          dn.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !kn && /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${O.messageId}`,
                                "aria-expanded": rt,
                                onClick: () => Ar(O.messageId),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: rt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsx("span", { children: ll(dn, Pr) })
                                ]
                              }
                            ),
                            (kn || rt) && /* @__PURE__ */ n.jsx(rl, { messageId: O.messageId, steps: dn, live: kn })
                          ] }),
                          zr && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${O.messageId}`,
                              children: Za.map((ie, Le) => /* @__PURE__ */ n.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${O.messageId}-${Le}`,
                                  children: /* @__PURE__ */ n.jsx(
                                    Os,
                                    {
                                      text: ie.label,
                                      onImageClick: ($t, Nn) => cn({ src: $t, alt: Nn })
                                    }
                                  )
                                },
                                ie.stepId
                              ))
                            }
                          ),
                          ai.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${O.messageId}`,
                              children: ai.map((ie) => {
                                const Le = ha(ie);
                                return /* @__PURE__ */ n.jsx(
                                  Fi,
                                  {
                                    locale: t,
                                    snapshot: ie,
                                    errorMessage: On?.[Le] ?? null,
                                    onResolve: bn
                                  },
                                  Le
                                );
                              })
                            }
                          ),
                          ni && (O.senderType === "bot" && (ce?.state === "done" || !ce) ? mo(O.content).map((ie, Le) => {
                            if (ie.kind === "treatment") {
                              const $t = (Nn) => {
                                qe ? qe({ content: Nn }) : fn(Nn);
                              };
                              return /* @__PURE__ */ n.jsx(
                                el,
                                {
                                  data: ie.data,
                                  onStartShoot: (Nn) => $t(`按视觉方案「${Nn.title}」立即按此开拍执行`),
                                  onSwitchLook: (Nn) => $t(`保留「${Nn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${O.messageId}_t_${Le}`
                              );
                            }
                            return ie.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                              Qc,
                              {
                                data: ie.data,
                                defaultScopeTag: Mn,
                                onLoadContactSheetPreview: jn,
                                onSubmitTasteCorrection: Jn,
                                onDirectExport: pt,
                                onLocalizedClipRedo: pn
                              },
                              `${O.messageId}_r_${Le}`
                            ) : /* @__PURE__ */ n.jsx(
                              Os,
                              {
                                text: ie.text,
                                onImageClick: ($t, Nn) => cn({ src: $t, alt: Nn })
                              },
                              `${O.messageId}_m_${Le}`
                            );
                          }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: O.content })),
                          /* @__PURE__ */ n.jsx(
                            cl,
                            {
                              messageId: O.messageId,
                              items: Hr,
                              onOpenLightbox: (ie, Le, $t) => cn({ src: ie, alt: Le, media: $t }),
                              onAuthorizeMedia: ya,
                              onAddToTimeline: rn
                            }
                          ),
                          Pe && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ n.jsx("span", { children: Pe.summaryZh }),
                            Pe.status === "applied" && qn?.(Pe.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ht?.(O.messageId), children: "撤销" }),
                            Pe.pendingActions?.some((ie) => ie.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => xa?.(O.messageId), children: "采纳到时间轴" }),
                            Pe.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Pe.skippedCount,
                              " 项：",
                              Pe.warnings?.at(-1)
                            ] }),
                            Pe.pendingMediaAuthorizations && Pe.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ n.jsxs("label", { children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Ca[O.messageId],
                                    onChange: (ie) => {
                                      const Le = ie.currentTarget.checked;
                                      Ia(($t) => ({ ...$t, [O.messageId]: Le }));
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
                                  onClick: () => An?.(O.messageId, !!Ca[O.messageId]),
                                  children: `全部上轨（共 ${Pe.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Pe.pendingMediaAuthorizations?.map((ie) => /* @__PURE__ */ n.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Le) => {
                                  Le.preventDefault(), wt?.(O.messageId, ie.requestId, new FormData(Le.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: ie.title ?? ie.fileName }),
                                  /* @__PURE__ */ n.jsx("small", { title: ie.filePath, children: ie.filePath }),
                                  /* @__PURE__ */ n.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[ie.mediaKind],
                                    " · ",
                                    ie.sizeBytes.toLocaleString(),
                                    " B · ",
                                    ie.targetTrack ?? (ie.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    ie.startFrame !== void 0 ? `${ie.startFrame} 帧` : ie.startSec !== void 0 ? `${ie.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ n.jsxs("label", { children: [
                                    /* @__PURE__ */ n.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !wt, children: "确认授权并导入时间轴" })
                                ]
                              },
                              ie.requestId
                            )),
                            Pe.pendingActions?.map((ie, Le) => ie.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ie.prompt
                            ] }, Le))
                          ] }),
                          O.senderType === "system" && O.content === to && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: Zt,
                              children: "导入已有团队"
                            }
                          ),
                          (O.orcaChatId ?? ce?.orcaChatId) && (ss || ce?.state === "blocked" && Ft?.(O.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            ss && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${O.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: D[O.messageId] ?? "",
                                    onChange: (ie) => {
                                      const Le = ie.target.value;
                                      $(($t) => ({ ...$t, [O.messageId]: Le }));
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
                                      const ie = O.orcaChatId ?? ce?.orcaChatId ?? "", Le = (D[O.messageId] ?? "").trim() || "同意继续";
                                      at && ie ? at({
                                        kind: "chat_waiting_reply",
                                        environmentId: ce?.orcaChatEnvironment ?? W,
                                        sessionId: ie,
                                        replyText: Le
                                      }) : qe && qe({ content: Le }), $(($t) => ({ ...$t, [O.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            ce?.state === "blocked" && Ft?.(O.messageId) && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => la?.(O.messageId),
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
                                    ct ? ct(O, { kind: "retry", labelZh: "一键重试投递" }) : Ae?.(O);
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
                                    ct ? ct(O, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Ae?.(O);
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
                                    ct ? ct(O, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (mt(), Rt(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          O.attachments && O.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: O.attachments.map((ie) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            ie.displayName
                          ] }, ie.attachmentId)) }),
                          (ce?.thinkingSummary || Aa.length > 0) && !kn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${O.messageId}`,
                                "aria-expanded": xt,
                                onClick: () => ka((ie) => ({
                                  ...ie,
                                  [O.messageId]: !ie[O.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: xt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${O.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        Aa.length > 0 ? `（${Aa.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            xt && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${O.messageId}`,
                                children: Aa.length > 0 ? Aa.map((ie) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ga(ie.label) ?? ie.label }, ie.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ga(ce?.thinkingSummary) ?? ce?.thinkingSummary })
                              }
                            )
                          ] }),
                          ce?.artifactLinks && ce.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${O.messageId}`,
                              children: ce.artifactLinks.map((ie) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ie.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ie.labelZh
                              ] }, ie.artifactId))
                            }
                          ),
                          ce && !ce.orcaChatId && (ce.state === "working" || ce.state === "thinking" || ce.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${O.messageId}`,
                              onClick: () => ze?.(O.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      O.messageId
                    );
                  }),
                  pe.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: pe.map((O) => {
                    const ce = ha(O);
                    return /* @__PURE__ */ n.jsx(
                      Fi,
                      {
                        locale: t,
                        snapshot: O,
                        errorMessage: On?.[ce] ?? null,
                        onResolve: bn
                      },
                      ce
                    );
                  }) })
                ] });
              })(),
              lt && lt.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        lt.reduce((d, R) => d + R.estimatedCostUsd, 0).toFixed(2),
                        lt.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: lt.map((d, R) => {
                      const J = d.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ n.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${R + 1}`,
                          "data-channel": d.chosenChannel,
                          children: [
                            /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              R + 1,
                              " 镜 ·",
                              " ",
                              d.shotSemanticClass === "title_typography" ? "标题字卡" : d.shotSemanticClass === "infographic_motion" ? "数据动效" : d.shotSemanticClass === "brand_endcard" ? "品牌落版" : d.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: J ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: J ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((pe) => Xa(pe)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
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
              Yt.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: Yt.map((d) => {
                const R = d.conflictId ? N.find(
                  (pe) => pe.conflictId === d.conflictId
                ) ?? null : null, J = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ n.jsx(
                  Gc,
                  {
                    locale: t,
                    card: d,
                    activePlan: J,
                    conflictSession: R,
                    autoApprovePolicy: I,
                    conflictAuditLog: F,
                    rolledBackAuditIds: q,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? Na ?? f : null,
                    actionPending: !!(Ze?.has(d.decisionId) || Jt.has(d.decisionId)),
                    onSelectOption: (pe, O, ce) => Bn(pe, O, ce),
                    onFreeformReply: (pe, O) => Pt?.(pe, O),
                    onToggleSplitComparePatch: Dn,
                    onToggleAutoApprovePolicy: He,
                    onRollbackConflictAudit: be
                  },
                  d.decisionId
                );
              }) }),
              Ea && be && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Ea.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Ea.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => be(Ea.auditId),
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
                    const R = ml(d.authorBotId), J = o === d.patchId;
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${d.patchId}`,
                        style: { borderLeftColor: R.colorHex },
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${R.colorHex}26`,
                                  color: R.colorHex,
                                  borderColor: `${R.colorHex}66`
                                },
                                children: R.displayNameZh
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
                                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => Bt(d.patchId),
                                children: J ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => Xn(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => Ot(d.patchId),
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
                        borderLeftColor: ia["director-bot"].colorHex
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
                              children: ia["director-bot"].displayNameZh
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
                            onClick: () => Tt(d.clipId, d.takeId),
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
            ref: Sa,
            className: `ovs-composer-dock${V ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Er,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), me(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && me(!1);
            },
            onDrop: Rr,
            children: [
              /* @__PURE__ */ n.jsx(
                ho,
                {
                  open: Gt,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: m,
                  projectSpentUsd: ja,
                  costLedger: u,
                  vaultRecords: g,
                  onRefreshProviderBalance: p,
                  onChangePermissionMode: ft,
                  onUpdateBudgetCap: Ge,
                  onOpenModelSettings: we
                }
              ),
              /* @__PURE__ */ n.jsx(
                fo,
                {
                  open: _e,
                  locale: t,
                  onPickAttachment: () => {
                    mt(), wn ? ts(wn) : yn.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = Wt.current;
                    if (mt(), !d) return;
                    d.focus();
                    const { selectionStart: R, selectionEnd: J } = d, pe = Ve.slice(0, R), O = pe + (pe && !/[\s\p{P}]$/u.test(pe) ? " @" : "@"), ce = O + Ve.slice(J);
                    Ee.current = O.length, bt(ce), es(ce, O.length);
                  },
                  onTriggerSlash: () => {
                    mt(), Se(!0);
                  },
                  onTriggerSkills: () => {
                    mt(), et(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                po,
                {
                  open: Xt,
                  locale: t,
                  members: zn,
                  defaultResponderBotId: Qt?.botId ?? null,
                  mentionOnly: mn,
                  onSelectResponder: (d) => {
                    In?.(!1), Mt?.(d), Ke(!1);
                  },
                  onSelectMentionOnly: () => {
                    In?.(!0), Ke(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                bo,
                {
                  open: dt,
                  locale: t,
                  orcaConnected: z,
                  loadingEngines: re,
                  loadingModels: Q,
                  engines: P,
                  models: te,
                  selectedAgentId: ns?.agentId ?? null,
                  selectedModelId: ta?.modelId ?? null,
                  selectedEffort: K,
                  hasActiveSession: !!(St || S.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => ue?.(d),
                  onSelectModel: (d, R) => {
                    Ce?.(d, R), Rt(!1);
                  },
                  onSelectEffort: (d) => {
                    Te?.(d), Rt(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                go,
                {
                  open: h,
                  locale: t,
                  memberName: Wn,
                  environments: T,
                  activeEnvironmentId: W,
                  sessions: ve,
                  activeSessionId: St,
                  loading: ra,
                  onClose: () => _(!1),
                  onSelectEnvironment: M,
                  onSelectSession: (d) => {
                    oa?.(d), _(!1);
                  },
                  onCreateNewSession: () => {
                    Kn?.(), _(!1);
                  },
                  onRenameSession: (d, R) => ca?.(d, R)
                }
              ),
              !wn && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: yn,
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
              oe && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                oe
              ] }),
              ke && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", se], ["BOTS", Me]].map(([d, R]) => R.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    R.map((J, pe) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${J.botId}`,
                        "data-testid": `mention-option-${J.botId}`,
                        "aria-selected": xe[Math.max(ae, 0)]?.botId === J.botId,
                        onMouseDown: (O) => O.preventDefault(),
                        onClick: () => Xs(J),
                        children: [
                          /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${pe % 3}`, children: J.botId === "everyone" ? "👥" : J.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ n.jsx("span", { children: J.displayName }),
                          J.paused && /* @__PURE__ */ n.jsx("small", { children: "已暂停" })
                        ]
                      },
                      J.botId
                    ))
                  ] }, d))
                }
              ),
              De && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Qn.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        bt(`${d.command} `), Se(!1);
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
              Nt && (() => {
                const d = Qn.installedSkills.filter(
                  (J) => J.category !== "director" && !ci(J.skillId)
                ), R = Qn.installedSkills.filter(
                  (J) => J.category === "director" || ci(J.skillId)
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
                            d.map((J) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${J.skillId}`,
                                onClick: () => {
                                  bt(J.triggerPromptZh), tt(null), et(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: J.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: J.descriptionZh })
                                ]
                              },
                              J.skillId
                            ))
                          ]
                        }
                      ),
                      R.length > 0 && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            R.map((J) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${J.skillId}`,
                                onClick: () => {
                                  bt(J.triggerPromptZh), tt(J.skillId), et(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: J.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: J.descriptionZh })
                                ]
                              },
                              J.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-card", children: [
                st && (() => {
                  const d = Qn.installedSkills.find(
                    (R) => R.skillId === st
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
                              d?.labelZh ?? st
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => tt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                L.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: L.map((d) => /* @__PURE__ */ n.jsxs(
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
                              onClick: () => Y(
                                (R) => R.filter(
                                  (J) => J.attachmentId !== d.attachmentId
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
                Dt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Dt.length,
                      "）：",
                      Dt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: Wt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Wn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ve,
                    "aria-autocomplete": "list",
                    "aria-controls": ke ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ke && ae >= 0 ? `mention-option-${xe[ae]?.botId}` : void 0,
                    onChange: (d) => {
                      _r(d.target.value, d.target.selectionStart), Tr(d.target);
                    },
                    onSelect: (d) => {
                      const R = d.currentTarget;
                      R.selectionStart === R.selectionEnd && !R.value.startsWith("/") ? es(R.value, R.selectionStart) : fe(void 0);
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
                              mt(), En(d);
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
                              mt(), Ke(d);
                            },
                            children: t === "zh-CN" ? `回复：${mn ? "仅 @" : Wn} ▾` : `Replies: ${mn ? "Mentions" : Wn} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ua ? "ovs-composer-budget-local" : ""} ${Gt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Ua ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${$a}` : `Guardrail & budget: ${$a}`,
                            "aria-expanded": Gt,
                            title: Ua ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${$a}）`,
                            onClick: () => {
                              const d = !Gt;
                              mt(), on(d);
                            },
                            children: [
                              "🛡 ",
                              $a
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${dt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Wa,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": dt,
                            title: Js,
                            onClick: () => {
                              if (!Wa) return;
                              const d = !dt;
                              mt(), Rt(d);
                            },
                            children: [
                              Js,
                              Wa ? " ▾" : ""
                            ]
                          }
                        ),
                        Hn ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Hn.turnTrace?.workerLinks?.length || !Hn.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ze?.(Hn.messageId),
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
                        "aria-expanded": h,
                        onClick: () => {
                          const d = !h;
                          mt(), d && ot?.(), _(d);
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
                        "aria-expanded": h,
                        onClick: () => {
                          const d = !h;
                          mt(), d && ot?.(), _(d);
                        },
                        children: [
                          "👥 ",
                          B || G || as,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ha ? Ha.title : Ra,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${_a?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: Ha ? Ha.title : _a?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        nt && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": nt.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => cn(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: nt.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      nt.media && rn && (nt.media.kind === "image" || nt.media.kind === "video" || nt.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            rn(nt.media), cn(null);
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
                          onClick: () => cn(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: nt.media?.kind === "video" ? /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      src: nt.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": nt.alt
                    }
                  ) : /* @__PURE__ */ n.jsx("img", { src: nt.src, alt: nt.alt }) })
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
    if (!(r.kind !== "video" && r.kind !== "audio" || !en(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const l = ge(o.timelineStart);
        l > t && l <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, ge(o.sourceRange.startTime)),
          timelineStartSec: l
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function kl(e, t, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoWidth : t.naturalWidth, o = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoHeight : t.naturalHeight;
  if (!r || !o) return !1;
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, m = (s - f) / 2, u = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, m, u, f, v), !0;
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
  return /* @__PURE__ */ n.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: La(e && t ? i : s) });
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
  const s = Math.max(0, ge(t)), a = e.tracks.filter(
    (l) => l.kind === "video" && en(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || Sl(v)) return !1;
      const m = s - ge(v.timelineStart);
      return m >= 0 && m < ge(v.sourceRange.duration);
    });
    f && o.push({
      track: l,
      clip: f,
      sourceOffset: s - ge(f.timelineStart)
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
      const v = f / 255, m = (i[l + 3] ?? 0) / 255, u = v + m * (1 - v);
      u <= 0 || (i[l] = Math.round((o[l] * v + i[l] * m * (1 - v)) / u), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * m * (1 - v)) / u), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * m * (1 - v)) / u), i[l + 3] = Math.round(u * 255));
    }
  }
  return { width: e, height: t, data: i };
}
function jr(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function qi(e, t) {
  const s = Math.max(0, ge(t)), a = e.filter(
    (l) => l.kind === "audio" && en(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = jr(f), m = Math.max(0, Math.min(1, v));
    for (const u of l.clips) {
      if (!u.enabled || u.mediaRef.kind === "missing") continue;
      const g = ge(u.timelineStart), p = ge(u.sourceRange.duration), k = s - g;
      if (k < 0 || k >= p) continue;
      const C = ge(u.sourceRange.startTime) + Math.min(Math.max(0, p - 1e-3), Math.max(0, k));
      o.push({
        track: l,
        clip: u,
        sourceTimeSec: C,
        gain: v,
        elementVolume: m
      });
    }
  }
  return o;
}
function Gi(e, t, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !en(p))) {
      for (const k of p.clips) {
        if (!k.enabled) continue;
        const C = ge(k.timelineStart), N = C + Math.max(0.04, ge(k.sourceRange.duration));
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
  const r = ge(i.timelineStart), o = Math.max(0.04, ge(i.sourceRange.duration)), l = r + o;
  if (a < r - 1e-4 || a > l + 1e-4)
    return null;
  const f = e.tracks.find(
    (p) => p.clips.some((k) => k.id === i.id)
  ), v = f ? [...f.clips].sort(
    (p, k) => ge(p.timelineStart) - ge(k.timelineStart)
  ) : [], m = v.findIndex((p) => p.id === i.id), u = m > 0 ? v[m - 1] ?? null : null, g = m >= 0 && m < v.length - 1 ? v[m + 1] ?? null : null;
  if (i.transitionIn) {
    const p = i.transitionIn, k = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), C = a - r;
    if (C >= -1e-4 && C <= k + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, C / k)), I = li(p.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: p,
        progress: N,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: p.presetId,
          progress: N,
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
    const p = i.transitionOut, k = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), C = l - k;
    if (a >= C - 1e-4 && a <= l + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, (a - C) / k)), I = li(p.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: p,
        progress: N,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: p.presetId,
          progress: N,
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
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !en(v))) {
      for (const m of v.clips) {
        if (!m.enabled) continue;
        const u = ge(m.timelineStart), g = Math.max(0.04, ge(m.sourceRange.duration)), p = u + g;
        if (i >= u - 1e-4 && i <= p + 1e-4) {
          const k = Xi(m);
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
    const v = ge(r.timelineStart), m = Math.max(0, i - v), u = Math.min(o.params.durationSec, m);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: u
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
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = di(l.mathExplainer.templateId);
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
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = hi(l.motion3D.presetId);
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
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = Yi(l);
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
  onInvalidatePlaybackUrl: m,
  previewProxyStatusByUri: u,
  projectFilePath: g,
  luts: p,
  playhead: k,
  subscribePlayhead: C,
  getPlayhead: N,
  isPlaying: I,
  canUndo: F,
  canRedo: q,
  cursorsHidden: X,
  splitCompareOpen: E,
  splitPositionPct: y,
  comparePatch: B,
  isExpanded: z = !1,
  onToggleExpand: ee,
  onImportMedia: U,
  onOpenProject: S,
  onGenerateFirstShot: x,
  onTogglePlay: A,
  onUndo: w,
  onRedo: G,
  onToggleCursorsHidden: T,
  onToggleSplitCompare: W,
  onChangeSplitPosition: M
}) {
  const P = i?.enabled && !a.tracks.some((b) => !en(b) && b.clips.some((j) => j.id === i.id)) ? i : null, [re, te] = c.useState("16:9"), [Q, de] = c.useState(!1), [he, K] = c.useState("fit"), [ue, Ce] = c.useState(1), [Te, ve] = c.useState({
    x: 0,
    y: 0
  }), [St, ra] = c.useState(!1), [ot, oa] = c.useState({ width: 0, height: 0 }), Kn = c.useRef(null), ca = c.useRef(null), mn = c.useRef(null), In = c.useRef(null), $n = c.useRef(null), at = c.useRef(null), ct = c.useRef(null), yt = c.useRef(null), Dt = c.useRef(null), Oe = c.useRef(null), Ft = c.useRef(null), [la, qn] = c.useState(!1), [ht, xa] = c.useState(!1), [wt, An] = c.useState({ status: "idle" }), [Gn, tn] = c.useState(0), [hn, Sn] = c.useState(0), [Mt, We] = c.useState({}), [Zt, jt] = c.useState({}), [Ae, wn] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Vt = c.useRef(null), qe = c.useRef(0), ze = c.useMemo(() => {
    const b = Object.entries(Mt);
    if (b.length === 0) return l;
    const j = { ...l ?? {} };
    for (const [Z, ne] of b) {
      const se = l?.[Z];
      se && se !== ne.baseUrl || (ne.url ? j[Z] = ne.url : delete j[Z]);
    }
    return j;
  }, [l, Mt]), Ue = c.useRef({
    key: "",
    time: k
  }), nn = c.useCallback((b) => () => {
  }, []), fn = c.useCallback(() => {
    const b = N ? N() : k;
    if (!I) {
      const je = `paused:${b.value}:${b.rate}`;
      return Ue.current.key !== je && (Ue.current = { key: je, time: b }), Ue.current.time;
    }
    const j = Math.max(0, ge(b)), Z = Ki(a, b).map((je) => `${je.track.id}:${je.clip.id}`).join(","), ne = qi(a.tracks, b).map((je) => `${je.track.id}:${je.clip.id}`).join(","), se = Vi(a.tracks, b, a.settings.fps).map((je) => je.id).join(","), Me = Gi(a, P, b), xe = !!(Ji(a, P, b, !0) || er(a, P, b, !0) || Qi(a, P, b, !0) || tr(a, P, b, !0)), ke = Me || xe ? `dyn:${b.value}:${b.rate}` : `play:${Z}|${ne}|${se}|${Math.floor(j)}`;
    return Ue.current.key !== ke && (Ue.current = { key: ke, time: b }), Ue.current.time;
  }, [N, k, I, a, P]), Ie = c.useSyncExternalStore(
    C ?? nn,
    fn,
    () => k
  ), Xn = c.useRef(Ie);
  Xn.current = N ? N() : k;
  const Ot = c.useRef(null), [Bt, Tt] = c.useState(!1), [ft, Ge] = c.useState(null), Xe = c.useRef(!1), Pt = c.useRef(null), Dn = c.useRef(void 0), He = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, be = c.useRef(He), [lt, we] = c.useState(0), kt = c.useRef(I);
  kt.current = I;
  const an = c.useRef(() => {
  }), Mn = c.useRef(() => {
  }), jn = c.useRef(!0), Jn = c.useRef(!0);
  be.current !== He && (be.current = He, Xe.current = !1, Ot.current = null, Pt.current = null, Dn.current = void 0, Ue.current = { key: "", time: k });
  const pt = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = Kn.current;
    if (!b) return;
    (() => {
      const ne = b.getBoundingClientRect();
      if (ne.width > 0 && ne.height > 0) {
        const se = Math.floor(ne.width), Me = Math.floor(ne.height);
        oa(
          (xe) => xe.width === se && xe.height === Me ? xe : { width: se, height: Me }
        );
      }
    })();
    let Z = null;
    return typeof ResizeObserver < "u" && (Z = new ResizeObserver((ne) => {
      const se = ne[0];
      if (!se) return;
      const Me = Math.floor(se.contentRect.width), xe = Math.floor(se.contentRect.height);
      Me > 0 && xe > 0 && oa(
        (ke) => ke.width === Me && ke.height === xe ? ke : { width: Me, height: xe }
      );
    }), Z.observe(b)), () => {
      Z?.disconnect();
    };
  }, []);
  const pn = c.useMemo(() => {
    if (ot.width <= 0 || ot.height <= 0) return null;
    const b = Cl(re), j = Math.max(1, ot.width - 4), Z = Math.max(1, ot.height - 4), ne = Math.max(1, Math.floor(Math.min(j, Z * b))), se = Math.max(1, Math.floor(ne / b));
    return { width: ne, height: se };
  }, [ot.width, ot.height, re]), Lt = he === "fit" ? 1 : ue, sn = he === "custom" && ue > 1, _t = c.useMemo(() => {
    if (!sn) return { maxX: 0, maxY: 0 };
    const b = pn?.width ?? Hi, j = pn?.height ?? Wi, Z = ot.width > 0 ? ot.width : b, ne = ot.height > 0 ? ot.height : j;
    return {
      maxX: Math.max(0, Math.round((b * ue - Z) / 2)),
      maxY: Math.max(0, Math.round((j * ue - ne) / 2))
    };
  }, [sn, pn, ot.width, ot.height, ue]), Fn = c.useCallback(
    (b, j) => ({
      x: Math.max(-_t.maxX, Math.min(_t.maxX, Math.round(b))),
      y: Math.max(-_t.maxY, Math.min(_t.maxY, Math.round(j)))
    }),
    [_t.maxX, _t.maxY]
  ), Kt = c.useMemo(
    () => sn ? Fn(Te.x, Te.y) : { x: 0, y: 0 },
    [sn, Fn, Te.x, Te.y]
  ), zt = c.useCallback(() => {
    K("fit"), Ce(1), ve({ x: 0, y: 0 });
  }, []), qt = c.useCallback((b) => {
    const j = Ui(b);
    K("custom"), Ce(j), j <= 1 && ve({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = Kn.current;
    if (!b) return;
    const j = (Z) => {
      if (!(Z.ctrlKey || Z.metaKey)) return;
      Z.preventDefault();
      const ne = Z.deltaY < 0 ? 1.2 : 1 / 1.2;
      K("custom"), Ce((se) => {
        const Me = Ui(se * ne);
        return Me <= 1 && ve({ x: 0, y: 0 }), Me;
      });
    };
    return b.addEventListener("wheel", j, { passive: !1 }), () => {
      b.removeEventListener("wheel", j);
    };
  }, []), c.useEffect(() => () => {
    Dt.current?.(), Dt.current = null;
  }, []);
  const Ze = c.useMemo(() => Ja(p), [p]), Tn = c.useMemo(
    () => Vi(
      a.tracks,
      Ie,
      a.settings.fps
    ),
    [a.tracks, Ie, a.settings.fps]
  ), Je = c.useMemo(
    () => Gi(a, P, Ie),
    [a, P, Ie]
  ), On = Math.max(2, Tn.reduce((b, j) => b + j.text.split(/\r?\n/).length, 0)), bn = ge(Ie), ya = (b) => b ? a.tracks.filter(en).flatMap((j) => j.clips).find((j) => j.id === b && j.enabled) : void 0, rn = c.useMemo(
    () => Ki(a, Ie),
    [a, Ie]
  ), Yn = rn[0]?.clip, Ve = c.useMemo(
    () => r && !I ? [] : rn.slice(1),
    [r, I, rn]
  ), bt = c.useMemo(
    () => r && !I ? [] : qi(a.tracks, Ie),
    [r, I, a.tracks, Ie]
  ), _n = c.useMemo(
    () => ht ? bt.map((b) => ({ ...b, elementVolume: 0 })) : bt,
    [bt, ht]
  ), Ye = Nc(
    _n,
    I,
    ze,
    f,
    g,
    m,
    He
  ), H = r && !I ? P : Yn, Qe = c.useMemo(
    () => H ? a.tracks.find((b) => b.clips.some((j) => j.id === H.id)) : void 0,
    [a.tracks, H]
  ), gn = c.useMemo(
    () => a.tracks.some((b) => b.kind === "audio" && en(b) && b.solo),
    [a.tracks]
  ), Rn = Qe ? typeof Qe.volumeDb == "number" ? Qe.volumeDb : typeof Qe.metadata?.volumeDb == "number" ? Qe.metadata.volumeDb : void 0 : void 0, Gt = Math.max(0, Math.min(1, jr(Rn))), on = ht || !Qe || Qe.muted || !en(Qe) || gn && !Qe.solo || Gt <= 0, _e = !!H, En = !!(H && !ao(H) && Ve.length === 0), Xt = Je?.blendOptions, Ke = H && (H.id === Xt?.fromSeed || H.id === Xt?.toSeed) ? Xt : void 0, dt = Ke ? ya(H?.id === Ke.fromSeed ? Ke.toSeed : Ke.fromSeed) : void 0, Rt = c.useMemo(
    () => a.nodeGraphs.find((b) => b.id === H?.nodeGraphId) ?? o,
    [a.nodeGraphs, H?.nodeGraphId, o]
  ), h = H?.metadata?.storyboard === !0, _ = !!(!E && !Ke && xl(Rt, Ze) && (!H || !h && H.mediaRef.kind !== "missing")), D = !E;
  jn.current = _, Jn.current = D;
  const $ = _ ? bl : Sr, L = _ ? gl : wr, Y = H?.mediaRef.uri, oe = Y ? ze?.[Y] : void 0, ye = c.useRef(Ae);
  ye.current = Ae;
  const V = c.useCallback(() => {
    Vt.current !== null && (clearTimeout(Vt.current), Vt.current = null), qe.current += 1;
  }, []);
  c.useEffect(() => () => {
    V();
  }, [V]), c.useEffect(() => {
    V(), Xe.current = !1, Ot.current = null, Tt(!1), Ge(null), We({}), jt({}), wn({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const b of [
      mn.current,
      In.current,
      $n.current,
      at.current
    ]) {
      const j = b?.getContext("2d");
      b && j && j.clearRect(0, 0, b.width, b.height);
    }
    Ne.syncLookaheadPins([]);
  }, [He, V]);
  const me = c.useCallback(
    (b) => {
      ye.current = b, wn(b);
    },
    []
  ), De = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), Se = c.useRef(null);
  c.useEffect(() => {
    V(), Se.current = null, Ge(null), me({ clipId: H?.id ?? "", uri: Y ?? "", phase: "idle", attempt: 0 }), De.current = {
      clipId: H?.id ?? "",
      uri: Y ?? "",
      url: Y ? l?.[Y] : void 0
    };
  }, [H?.id, Y, V, me]), c.useEffect(() => {
    const b = H?.id ?? "", j = Y ?? "", Z = j ? l?.[j] : void 0, ne = De.current;
    if (ne.clipId !== b || ne.uri !== j) {
      De.current = { clipId: b, uri: j, url: Z };
      return;
    }
    if (Z && Z !== ne.url) {
      De.current = { clipId: b, uri: j, url: Z }, j && (jt((xe) => {
        if (!xe[j]) return xe;
        const ke = { ...xe };
        return delete ke[j], ke;
      }), We((xe) => {
        if (!(j in xe)) return xe;
        const ke = { ...xe };
        return delete ke[j], ke;
      }));
      const se = Se.current;
      if (!!(se && se.clipId === b && se.uri === j && se.gen === qe.current && (se.resolvedUrl === void 0 || se.resolvedUrl === Z))) {
        se?.resolvedUrl === Z && (Se.current = null);
        return;
      }
      V(), Se.current = null, Ge(null), me({ clipId: b, uri: j, phase: "idle", attempt: 0 });
    }
  }, [H?.id, Y, l, V, me]), Dn.current !== H?.id && (Dn.current && H?.id && H.mediaRef.kind !== "missing" && !h ? Pt.current = {
    clipId: H.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : Pt.current = null, Dn.current = H?.id), (!H || H.mediaRef.kind === "missing" || ft === H.id) && (Xe.current = !1);
  const Nt = c.useCallback(
    async (b, j = !0) => {
      if (m)
        return await m(b, { forceRefresh: j });
      if (v)
        return await v(b, { forceRefresh: j });
      if (f)
        try {
          const Z = await f(b);
          return Z ? { uri: b, playbackUrl: Z } : { uri: b, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (Z) {
          const ne = (Z instanceof Error ? Z.message : String(Z ?? "")).toUpperCase(), se = ne.includes("UNAUTHORIZED") || ne.includes("SANDBOX_VIOLATION") || ne.includes("INVALID_FILE_PATH") ? "unauthorized" : ne.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: b, playbackUrl: null, cause: se, message: Z instanceof Error ? Z.message : String(Z) };
        }
      return { uri: b, playbackUrl: null, cause: "unknown" };
    },
    [m, v, f]
  ), et = c.useCallback(
    (b, j, Z, ne = "decode_failed") => {
      if (Z >= qa) {
        Se.current = null, me({
          clipId: b.id,
          uri: j,
          phase: "failed",
          attempt: qa,
          cause: ne
        });
        return;
      }
      V();
      const se = qe.current, Me = Z + 1;
      me({
        clipId: b.id,
        uri: j,
        phase: "retrying",
        attempt: Me,
        cause: ne
      });
      const xe = Ir[Z];
      Vt.current = setTimeout(() => {
        Vt.current = null, qe.current === se && (Se.current = { clipId: b.id, uri: j, gen: se }, Nt(j, !0).then((ke) => {
          if (qe.current === se) {
            if (ke.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(ke.playbackUrl)) {
              Se.current?.gen === se && (Se.current.resolvedUrl = ke.playbackUrl), m || We((je) => ({
                ...je,
                [j]: { url: ke.playbackUrl, baseUrl: l?.[j] }
              })), Ge(null), Sn((je) => je + 1);
              return;
            }
            if (Se.current = null, ke.cause === "transcoding") {
              jt((je) => ({ ...je, [j]: !0 })), me({
                clipId: b.id,
                uri: j,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (ke.cause === "unauthorized") {
              me({
                clipId: b.id,
                uri: j,
                phase: "failed",
                attempt: Me,
                cause: "unauthorized"
              });
              return;
            }
            et(b, j, Me, ke.cause ?? ne);
          }
        }));
      }, xe);
    },
    [V, Nt, m, l, me]
  ), st = c.useCallback(
    (b) => {
      Tt(b), b && (V(), Se.current = null, Ge(null), me({ clipId: H?.id ?? "", uri: Y ?? "", phase: "idle", attempt: 0 }), Y && jt((j) => {
        if (!j[Y]) return j;
        const Z = { ...j };
        return delete Z[Y], Z;
      }));
    },
    [V, H?.id, Y, me]
  ), tt = c.useCallback(() => {
    kt.current || ((jn.current || Jn.current) && an.current(), jn.current || Mn.current());
  }, []), Fe = c.useCallback(
    (b) => {
      if (!H?.id) return;
      const j = b?.uri ?? H.mediaRef.uri, Z = b?.url ?? oe;
      if (Z && Ne.evictByUrl(Z), Ge(H.id), H.mediaRef.kind === "missing") return;
      if (!!!(m || v || f)) {
        me({ clipId: H.id, uri: j, phase: "idle", attempt: 0 });
        return;
      }
      if (!m && j && We((xe) => ({
        ...xe,
        [j]: { url: null, baseUrl: l?.[j] }
      })), b?.cause === "unauthorized") {
        V(), Se.current = null, me({
          clipId: H.id,
          uri: j,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const se = ye.current;
      if (se.clipId === H.id && se.uri === j && se.phase === "retrying" && Vt.current !== null)
        return;
      Se.current = null;
      const Me = se.clipId === H.id && se.uri === j ? se.attempt : 0;
      et(H, j, Me, b?.cause ?? "decode_failed");
    },
    [
      H,
      oe,
      m,
      v,
      f,
      l,
      V,
      et,
      me
    ]
  ), fe = c.useCallback(() => {
    if (!H || H.mediaRef.kind === "missing") return;
    const b = H.mediaRef.uri;
    V(), Se.current = null;
    const j = qe.current;
    oe && Ne.evictByUrl(oe), Ge(null), me({ clipId: H.id, uri: b, phase: "retrying", attempt: 0 }), m || We((Z) => ({
      ...Z,
      [b]: { url: null, baseUrl: l?.[b] }
    })), Nt(b, !0).then((Z) => {
      qe.current === j && (Z.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(Z.playbackUrl) ? (m || We((ne) => ({
        ...ne,
        [b]: { url: Z.playbackUrl, baseUrl: l?.[b] }
      })), Ge(null), me({ clipId: H.id, uri: b, phase: "idle", attempt: 0 }), Sn((ne) => ne + 1)) : Z.cause === "transcoding" ? (jt((ne) => ({ ...ne, [b]: !0 })), me({ clipId: H.id, uri: b, phase: "idle", attempt: 0 })) : (Ge(H.id), me({
        clipId: H.id,
        uri: b,
        phase: "failed",
        attempt: qa,
        cause: Z.cause ?? "missing_file"
      })));
    });
  }, [
    H,
    oe,
    V,
    m,
    l,
    Nt,
    me
  ]), ae = c.useCallback(() => {
    pt.current.getImageDataCallCount += 1;
  }, []), le = $i(
    H,
    H ? bn - ge(H.timelineStart) : 0,
    I,
    on,
    $,
    L,
    ze,
    f,
    g,
    En,
    {
      volume: Gt,
      onAudioStatus: An,
      retrySignal: Gn,
      mediaReloadSignal: hn,
      suppressAutoResolve: !!(H?.id && Ae.clipId === H.id && Ae.phase !== "idle"),
      zeroCopy: _,
      liveHandleRef: Ot,
      onReadyChange: st,
      onFrameAvailable: tt,
      onError: Fe,
      onGetImageDataCall: ae
    }
  ), Re = Ye.status === "error" ? Ye : wt.status === "error" ? wt : Ye.status === "blocked" ? Ye : wt.status === "blocked" ? wt : { status: "idle" }, Be = c.useCallback(() => {
    Ye.retryAudioPlayback(), tn((b) => b + 1);
  }, [Ye.retryAudioPlayback]), Ee = c.useCallback(() => {
    we((b) => b + 1);
  }, []), Ct = yc(
    D ? Ve : [],
    I,
    ze,
    f,
    g,
    D,
    Ee,
    tt,
    m,
    He
  ), It = kc(
    D ? [] : Ve,
    I,
    $,
    L,
    ze,
    f,
    g,
    ae,
    m,
    He
  ), vn = Je?.transition.durationSec ?? 0, ka = dt ? ge(dt.sourceRange.duration) : 0, nt = (dt?.id === Ke?.fromSeed ? ka - vn : 0) + vn * (Ke?.progress ?? 0), cn = $i(
    dt?.id !== H?.id ? dt : null,
    nt,
    !1,
    !0,
    $,
    L,
    ze,
    f,
    g,
    !1,
    {
      onGetImageDataCall: ae
    }
  ), xn = c.useMemo(() => ({
    ...H && !_ ? { [H.id]: le ?? Ms(H, $, L) } : {},
    ...dt && !_ ? { [dt.id]: cn ?? Ms(dt, $, L) } : {}
  }), [H, le, dt, cn, _, $, L]), ut = _ ? !!(H && ft !== H.id && (Bt || Xe.current)) : !!(sr(H?.id, xn, Ke) || h), Na = _ ? ut ? "true" : void 0 : le ? "true" : void 0;
  c.useEffect(() => {
    const b = _ && !!Ot.current?.ready;
    I && _e && !ut && !b && H?.mediaRef.kind !== "missing" && (pt.current.notReadyFlashCount += 1);
  }, [I, _e, ut, _, H?.mediaRef.kind]);
  const da = !!(Y && (u?.[Y] === "pending" || Zt[Y]) && !ut), Ca = !!(H && Ae.clipId === H.id && Ae.phase === "retrying"), Ia = c.useMemo(() => {
    if (!H || H.mediaRef.kind === "missing" || Ae.clipId !== H.id || Ae.phase !== "failed") return null;
    const b = Ae.cause ?? "decode_failed", j = fl(b), Z = pl(H.mediaRef.uri);
    return {
      clipId: H.id,
      clipName: H.name,
      fileName: Z,
      uri: H.mediaRef.uri,
      cause: b,
      causeLabelZh: j,
      messageZh: `素材「${H.name}」(${Z}) 加载失败：${j}`
    };
  }, [H, Ae]);
  c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (ze) {
      const j = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((Z) => Z.tracks)
      ];
      for (const Z of j)
        for (const ne of Z.clips) {
          const se = ze[ne.mediaRef.uri];
          se && b.add(se);
          for (const Me of ne.takes) {
            const xe = ze[Me.mediaRef.uri];
            xe && b.add(xe);
          }
        }
    }
    Ne.pruneUnusedUrls(b);
  }, [a.tracks, a.timelines, ze]);
  const it = c.useCallback(
    (b) => {
      if (!ze) return;
      const j = yl(a.tracks, b, Mr), Z = [];
      for (const ne of j) {
        const se = ze[ne.uri];
        !se || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(se) || Z.push({
          pinId: ne.pinId,
          url: se,
          kind: ne.kind,
          seekTimeSec: ne.sourceStartSec
        });
      }
      Ne.syncLookaheadPins(Z);
    },
    [a.tracks, ze]
  );
  c.useEffect(() => {
    it(bn);
  }, [it, bn]);
  const Jt = c.useMemo(
    () => Ji(
      a,
      P,
      Ie,
      I
    ),
    [a, P, Ie, I]
  ), gt = c.useMemo(
    () => er(a, P, Ie, I),
    [a, P, Ie, I]
  ), Et = c.useMemo(
    () => Qi(
      a,
      P,
      Ie,
      I
    ),
    [a, P, Ie, I]
  ), Ht = c.useMemo(
    () => tr(
      a,
      P,
      Ie,
      I
    ),
    [a, P, Ie, I]
  ), Yt = c.useMemo(() => {
    if (!E || !o)
      return null;
    const b = B ?? {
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
      const j = so(a, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: j.nodeGraphs.find((ne) => ne.id === o.id) ?? j.nodeGraphs[0] ?? o,
        luts: Ja(j.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Ze,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [E, o, B, a, Ze]);
  c.useEffect(() => {
    if (_) {
      qn(!1), ct.current?.dispose(), yt.current?.dispose(), ct.current = null, yt.current = null;
      return;
    }
    let b = !1;
    qn(!1);
    const j = pi(), Z = pi();
    return ct.current = j, yt.current = Z, Promise.all([
      j.initialize(mn.current),
      Z.initialize(at.current)
    ]).then(() => {
      b || qn(!0);
    }), () => {
      b = !0, j.dispose(), Z.dispose(), ct.current = null, yt.current = null;
    };
  }, [_]);
  const Bn = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = Ne.getStats(), j = {
      zeroCopyDrawCount: pt.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: pt.current.rgbaFallbackDrawCount,
      getImageDataCallCount: pt.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: pt.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: pt.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...pt.current.cutTransitionLatenciesMs],
      poolHits: b.hits,
      poolMisses: b.misses,
      videoPoolSize: b.videoPoolSize,
      audioPoolSize: b.audioPoolSize,
      canvasWidth: $,
      canvasHeight: L,
      zeroCopyActive: _
    };
    window.__OVS_PREVIEW_PERF__ = j;
  }, [$, L, _]), Pn = c.useCallback(() => {
    if (_ && H) {
      const b = mn.current, j = Ot.current;
      if (b && j && j.ready && (j.kind === "image" || j.element.readyState >= 2 && !j.element.seeking)) {
        const ne = b.getContext("2d");
        if (ne && kl(ne, j.element, $, L, En) && (Xe.current = !0, pt.current.zeroCopyDrawCount += 1, Pt.current && Pt.current.clipId === H.id)) {
          const se = typeof performance < "u" ? performance.now() : Date.now();
          pt.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, se - Pt.current.startMs).toFixed(2))
          ), Pt.current = null;
        }
      }
    }
    if (D) {
      const b = In.current;
      if (b) {
        const j = b.getContext("2d");
        if (j) {
          j.clearRect(0, 0, $, L);
          const Z = Ct.current;
          if (Z.length > 0) {
            let ne = !1;
            for (const se of Z) {
              if (!(se.ready && (se.kind === "image" || se.element.readyState >= 2 && !se.element.seeking))) continue;
              const xe = se.kind === "video" ? se.element.videoWidth : se.element.naturalWidth, ke = se.kind === "video" ? se.element.videoHeight : se.element.naturalHeight;
              if (!xe || !ke) continue;
              const je = Math.min($ / xe, L / ke), vt = xe * je, ln = ke * je;
              j.drawImage(
                se.element,
                ($ - vt) / 2,
                (L - ln) / 2,
                vt,
                ln
              ), ne = !0;
            }
            ne && (pt.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Bn();
  }, [
    _,
    D,
    H,
    $,
    L,
    En,
    Bn
  ]);
  an.current = Pn, c.useEffect(() => {
    if (!_ && !D) {
      Bn();
      return;
    }
    Pn();
  }, [
    _,
    D,
    Bt,
    lt,
    Ve,
    H?.id,
    Ie,
    Pn,
    Bn
  ]), c.useEffect(() => {
    if (!I || !_ && !D) return;
    let b = !1, j = 0, Z = 0;
    const ne = (se) => {
      b || (Pn(), se - Z >= 250 && (Z = se, it(ge(Xn.current))), j = requestAnimationFrame(ne));
    };
    return j = requestAnimationFrame(ne), () => {
      b = !0, cancelAnimationFrame(j);
    };
  }, [I, _, D, Pn, it]);
  const ua = c.useCallback(() => {
    _ || !la || !Rt || !ut || !fi(Rt)?.ok || (bi({
      graph: Rt,
      luts: Ze,
      activeClip: H ?? null,
      width: $,
      height: L,
      renderer: ct.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: xn
    }), pt.current.rgbaFallbackDrawCount += 1, E && Yt && at.current && (yt.current?.attachFallbackCanvas(at.current), fi(Yt.graph)?.ok && bi({
      graph: Yt.graph,
      luts: Yt.luts,
      activeClip: H ?? null,
      width: $,
      height: L,
      renderer: yt.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: xn
    })), Bn());
  }, [
    _,
    la,
    ut,
    Rt,
    Ze,
    H,
    xn,
    Ie,
    $,
    L,
    E,
    Yt,
    Ke,
    Bn
  ]);
  Mn.current = ua, c.useEffect(() => {
    ua();
  }, [ua]), c.useEffect(() => {
    if (D) return;
    const b = In.current;
    if (!b) return;
    const j = b.getContext("2d");
    if (!j) return;
    if (Ve.length === 0) {
      j.clearRect(0, 0, $, L);
      return;
    }
    const Z = Ve.map((Me) => It[Me.clip.id]), ne = wl($, L, Z);
    if (j.clearRect(0, 0, $, L), !ne) return;
    const se = typeof j.createImageData == "function" ? j.createImageData($, L) : new ImageData($, L);
    se.data.set(ne.data), j.putImageData(se, 0, 0);
  }, [D, Ve, It, $, L]), c.useEffect(() => {
    const b = $n.current;
    if (!b) return;
    const j = b.getContext("2d");
    if (!j) return;
    if (Et) {
      const ne = Io({
        scene: Et.scene,
        timeSec: Et.localTimeSec,
        width: $,
        height: L
      });
      Va(j, ne);
      return;
    }
    if (gt) {
      const ne = So({
        scene: gt.scene,
        timeSec: gt.localTimeSec,
        width: $,
        height: L
      });
      Va(j, ne);
      return;
    }
    if (Ht) {
      const ne = wo({
        templateId: Ht.templateId,
        timeSec: Ht.localTimeSec,
        params: Ht.params,
        width: $,
        height: L
      });
      Va(j, ne);
      return;
    }
    if (!Jt) {
      j.clearRect(0, 0, $, L);
      return;
    }
    const Z = Mo({
      templateId: Jt.templateId,
      timeSec: Jt.localTimeSec,
      params: Jt.params,
      width: $,
      height: L
    });
    Va(j, Z);
  }, [Et, gt, Ht, Jt, $, L]);
  const Sa = (b) => {
    const j = ca.current;
    if (!j) return;
    const Z = j.getBoundingClientRect();
    if (Z.width <= 0) return;
    const ne = Math.round(
      Math.max(0, Math.min(100, (b - Z.left) / Z.width * 100))
    );
    M(ne);
  }, wa = (b) => {
    if (b.stopPropagation(), b.preventDefault(), Ft.current = b.pointerId, de(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    Sa(b.clientX);
  }, ma = (b) => {
    Q && (Ft.current !== null && typeof b.pointerId == "number" && b.pointerId !== Ft.current || (b.stopPropagation(), Sa(b.clientX)));
  }, Ma = (b) => {
    if (Q && !(Ft.current !== null && typeof b.pointerId == "number" && b.pointerId !== Ft.current) && (b.stopPropagation(), Ft.current = null, de(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Wt = (b) => {
    if (!sn || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), Dt.current?.(), Dt.current = null;
    const j = b.currentTarget, Z = b.pointerId;
    if (Oe.current = Z, typeof j.setPointerCapture == "function")
      try {
        j.setPointerCapture(Z);
      } catch {
      }
    const ne = b.clientX, se = b.clientY, Me = Kt.x, xe = Kt.y, ke = (ln) => {
      const Qt = ln;
      if (Oe.current !== null && typeof Qt.pointerId == "number" && Qt.pointerId !== Oe.current || !Number.isFinite(Qt.clientX) || !Number.isFinite(Qt.clientY))
        return;
      const Qn = Qt.clientX - ne, Hn = Qt.clientY - se;
      ve(Fn(Me + Qn, xe + Hn));
    }, je = () => {
      if (Oe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ke), window.removeEventListener("pointerup", vt), window.removeEventListener("pointercancel", vt), window.removeEventListener("blur", vt)), typeof j.releasePointerCapture == "function")
        try {
          j.releasePointerCapture(Z);
        } catch {
        }
    }, vt = (ln) => {
      ln.type !== "blur" && Oe.current !== null && typeof ln.pointerId == "number" && ln.pointerId !== Oe.current || (Dt.current = null, je(), ra(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ke), window.addEventListener("pointerup", vt), window.addEventListener("pointercancel", vt), window.addEventListener("blur", vt)), Dt.current = je, ra(!0);
  }, yn = Math.max(0, Math.min(100, y)), ja = ir(a).length, Ta = he === "custom" && zi.some((b) => Math.abs(b - ue) < 1e-4), Ln = he === "fit" ? "fit" : String(ue), zn = {
    ...pn ? {
      width: `${pn.width}px`,
      height: `${pn.height}px`
    } : {},
    ...he === "custom" ? {
      transform: `translate3d(${Kt.x}px, ${Kt.y}px, 0) scale(${Lt})`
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
                  disabled: he === "custom" && ue <= Vs,
                  onClick: () => qt(Zi(Lt, "out")),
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
                    const j = b.target.value;
                    j === "fit" ? zt() : qt(Number(j));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    he === "custom" && !Ta && /* @__PURE__ */ n.jsxs("option", { value: String(ue), children: [
                      Math.round(ue * 100),
                      "%"
                    ] }),
                    zi.map((b) => /* @__PURE__ */ n.jsxs("option", { value: String(b), children: [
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
                  disabled: he === "custom" && ue >= Ks,
                  onClick: () => qt(Zi(Lt, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${he === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: zt,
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
                onClick: W,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !X,
                onClick: T,
                children: X ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => ee?.(),
                children: z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ja && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => U?.(),
            children: [
              "含未绑定占位分镜 (",
              ja,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: Kn,
              className: `aio-viewport-stage-box ${sn ? "aio-viewport-pannable" : ""} ${St ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ n.jsxs(
                "div",
                {
                  ref: ca,
                  className: `aio-viewport-frame aio-aspect-${re.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": he,
                  "data-preview-zoom-scale": Lt.toFixed(2),
                  "data-preview-pan-x": String(Kt.x),
                  "data-preview-pan-y": String(Kt.y),
                  style: zn,
                  onDragOver: (b) => {
                    !_e && U && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !_e && U && b.dataTransfer.files.length && (b.preventDefault(), U(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Wt,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || zt();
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
                            disabled: !U,
                            onClick: () => U?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ n.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    _e && !ut && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: H?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : da ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      "素材未就绪或待解码 · ",
                      /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                    ] }) : Ca ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: mn,
                        width: $,
                        height: L,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": H?.metadata?.storyboard === !0 ? H.name : void 0,
                        "data-decoded-media": Na,
                        "data-active-transition-preset": Je?.transition.presetId ?? "",
                        hidden: !ut,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      _ ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: In,
                        width: $,
                        height: L,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Ve.length,
                        "data-overlay-clip-ids": Ve.map((b) => b.clip.id).join(","),
                        hidden: !_e || Ve.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: $n,
                        width: $,
                        height: L,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Jt?.templateId ?? "",
                        "data-motion-window-mode": Jt?.mode ?? "",
                        hidden: !_e,
                        "aria-hidden": "true"
                      }
                    ),
                    _e && Je && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Je.displayNameZh} ${Math.round(Je.progress * 100)}%` : `Transition · ${Je.displayNameEn} ${Math.round(Je.progress * 100)}%`
                      }
                    ),
                    _e && !Je && Et && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Et.titleZh}` : `Math Motion · ${Et.titleEn}`
                      }
                    ),
                    _e && !Je && !Et && gt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${gt.titleZh}` : `3D · ${gt.titleEn}`
                      }
                    ),
                    _e && !Je && !Et && !gt && Ht && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ht.titleZh}` : `Motion Canvas · ${Ht.titleEn}`
                      }
                    ),
                    _e && !Je && !Et && !gt && !Ht && Jt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Jt.nameZh}` : `Motion · ${Jt.nameEn}`
                      }
                    ),
                    _e && Tn.length > 0 && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: On > 2 ? {
                          WebkitLineClamp: On,
                          fontSize: `${10.5 / On}cqh`
                        } : void 0, children: Tn.map((b, j) => /* @__PURE__ */ n.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: b.style && /^#[0-9a-f]{6}$/i.test(b.style.color) ? b.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${b.id}`,
                            children: [
                              j > 0 && /* @__PURE__ */ n.jsx("br", {}),
                              b.text
                            ]
                          },
                          b.id
                        )) })
                      }
                    ),
                    _e && E && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${yn}%)` },
                              children: /* @__PURE__ */ n.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: Hi,
                                  height: Wi,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !ut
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
                              "aria-valuenow": yn,
                              tabIndex: 0,
                              style: { left: `${yn}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: wa,
                              onPointerMove: ma,
                              onPointerUp: Ma,
                              onPointerCancel: Ma,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), M(Math.max(0, yn - 5))) : b.key === "ArrowRight" && (b.preventDefault(), M(Math.min(100, yn + 5)));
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
          _e && E && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: yn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => M(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              yn,
              "%）"
            ] })
          ] })
        ] }),
        Ca && !Ia && /* @__PURE__ */ n.jsx(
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
              Math.max(1, Ae.attempt),
              "/",
              qa,
              " 次）"
            ] })
          }
        ),
        Ia && /* @__PURE__ */ n.jsxs(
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
              /* @__PURE__ */ n.jsx("span", { children: Ia.messageZh }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: fe,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !ht && (Re.status === "blocked" || Re.status === "error") && /* @__PURE__ */ n.jsxs(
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
              background: Re.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Re.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: Re.message ?? (Re.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: Be,
                  children: Re.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !F,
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
                disabled: !q,
                title: "重做 (Cmd+Shift+Z)",
                onClick: G,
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
                className: `btn btn-secondary btn-compact ${ht ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": ht,
                "aria-label": ht ? t === "zh-CN" ? "取消静音" : "Unmute" : t === "zh-CN" ? "静音预览" : "Mute",
                title: ht ? t === "zh-CN" ? "取消静音" : "Unmute preview" : t === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => xa((b) => !b),
                children: ht ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              Nl,
              {
                subscribePlayhead: C,
                getPlayhead: N,
                fallbackPlayhead: Ie
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${re === b ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${b}`,
              onClick: () => te(b),
              children: b
            },
            b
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
  const [m, u] = c.useState(!1), [g, p] = c.useState([]), [k, C] = c.useState(""), N = c.useRef(null);
  c.useEffect(() => {
    v && N.current?.focus();
  }, [v]);
  const [I, F] = c.useState(5), [q, X] = c.useState("480p"), [E, y] = c.useState("16:9"), [B, z] = c.useState(!1), [ee, U] = c.useState({}), [S, x] = c.useState(), [A, w] = c.useState(!1), [G, T] = c.useState(), W = e.modelPoolConfig ?? co, M = c.useMemo(() => lo(W.customFalEndpoints).filter((K) => K.modality === "video" && W.enabledModelIds.includes(K.modelId)), [W]), P = t?.id ?? "new-shot", re = c.useMemo(() => {
    const K = g.filter((Ce) => M.some((Te) => Te.modelId === Ce)), ue = (Ce) => ee[Ce]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: P,
      prompt: k.trim(),
      endpointIds: (K.length ? K : M.slice(0, 1).map((Ce) => Ce.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: I,
      resolution: q,
      aspectRatio: E,
      audio: B,
      startImageUrl: ee.startImageUrl?.trim() || void 0,
      endImageUrl: ee.endImageUrl?.trim() || void 0,
      videoUrl: ee.videoUrl?.trim() || void 0,
      referenceImageUrls: ue("referenceImageUrls"),
      referenceVideoUrls: ue("referenceVideoUrls"),
      referenceAudioUrls: ue("referenceAudioUrls")
    };
  }, [k, M, g, m, P, e.id, I, q, E, B, ee]);
  c.useEffect(() => {
    if (!s || !a || !i || !re.prompt || !re.endpointIds.length || !re.durationSec || re.durationSec < 2 || re.durationSec > 45) return;
    let K = !0;
    const ue = setTimeout(() => {
      i(re).then((Ce) => {
        K && x({ request: re, quote: Ce });
      }).catch(() => {
        K && x({ request: re, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(ue);
    };
  }, [s, a, i, re, e.costLedger, e.budgetGuard]);
  const te = S?.request === re ? S.quote : void 0, Q = te?.ok ? te.reservedCostUsd : te?.estimatedCostUsd, de = e.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((ue) => ue.takes.filter((Ce) => Ce.mediaRef.metadata?.gatewayProviderId === "fal").map((Ce) => ({ carrier: ue, take: Ce })))), he = async () => {
    if (!(A || !te?.ok)) {
      w(!0), T(void 0);
      try {
        T(await r({ ...re, confirmedMaxCostUsd: te.reservedCostUsd }));
      } catch {
        T({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ n.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ n.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ n.jsx("textarea", { ref: N, value: k, maxLength: 4e3, disabled: A, onChange: (K) => C(K.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ n.jsxs("fieldset", { disabled: A, children: [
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
            value: m ? [...re.endpointIds] : re.endpointIds[0] ?? "",
            onChange: (K) => p(Array.from(K.target.selectedOptions, (ue) => ue.value).slice(0, 3)),
            children: [
              !M.length && /* @__PURE__ */ n.jsx("option", { value: "", children: "未启用视频模型" }),
              M.map((K) => /* @__PURE__ */ n.jsx("option", { value: K.modelId, children: K.displayName }, K.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ n.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (K) => F(Number(K.target.value)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ n.jsx("select", { value: q, onChange: (K) => X(ui.parse(K.target.value)), children: ui.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: E, onChange: (K) => y(mi.parse(K.target.value)), children: mi.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: B, onChange: (K) => z(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ml.map(([K, ue]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          ue,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: ee[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Ce) => U({ ...ee, [K]: Ce.target.value })
            }
          )
        ] }, K))
      ] }),
      /* @__PURE__ */ n.jsxs("p", { "aria-live": "polite", children: [
        Q !== void 0 && `预占 $${Q.toFixed(2)} · `,
        te?.ok ? "预算充足" : te?.messageZh ?? "填写生成参数后显示预算与费用。",
        te?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void he(), disabled: !te?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ n.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (A || G) && /* @__PURE__ */ n.jsx("p", { role: "status", children: A ? "正在生成并下载候选镜头…" : G?.messageZh }),
    G?.lanes?.filter((K) => !K.ok).map((K) => /* @__PURE__ */ n.jsxs("small", { children: [
      K.endpointId,
      "：",
      K.errorMessage ?? "生成失败"
    ] }, K.endpointId)),
    de.map(({ carrier: K, take: ue }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: ue.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(K.id, ue.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(ue.id), children: "采用到主轨 V1" })
    ] }, ue.id))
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
  Ne as l,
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
