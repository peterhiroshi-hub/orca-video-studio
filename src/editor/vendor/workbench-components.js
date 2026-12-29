/* Bundled offline from IcestoneTech/video-studio-core@da7e393bd4eba9d83b74c12489630d4b54b1ff07 (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as Fa, B as ge, y as Ss, Z as rs, o as Wr, u as Ur, createRationalTime as bn, D as nr, w as Xa, getProjectTimelines as ws, getActiveTimelineId as Ms, _ as oa, $ as Zr, a0 as Vr, createTimeRange as si, a1 as Ja, a2 as ii, a3 as ri, a4 as Kr, AESTHETIC_DIMENSION_KEYS as qr, AESTHETIC_DIMENSION_SPECS as Gr, a5 as Xr, a6 as oi, a7 as Jr, BROADCAST_MENTION_ALIASES as Yr, a8 as Qr, a9 as eo, aa as to, isBuiltinDirectorSkillId as ci, ab as no, z as sn, ac as ao, ad as so, ae as io, E as li, getMathExplainerTemplate as di, e as ro, d as oo, af as co, ag as lo, H as ui, i as mi } from "./core-schema.js";
import { A as uo, s as mo, C as ho, a as fo, b as po, c as bo, M as go } from "./workbench-modals.js";
import { c as vo, a as xo, e as ar, N as yo, r as os, C as ko, b as cs, W as No, p as Co, d as Io, f as Ka, g as So, h as wo, i as Mo, j as hi, k as jo, l as _o, m as To, n as Ro } from "./ovs-engines.js";
const Eo = vo();
function Ya(e) {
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
function js(e, t, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = xo(t, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = t, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(t, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const l = t * 0.075, p = t - 2 * l, v = Math.min(t, s);
  r.save(), r.beginPath(), r.rect(l, 0, p, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${Fa(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, p), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const h = [""];
  for (const { segment: m } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = h.length - 1, b = h[g] + m;
    if (r.measureText(b).width <= p) h[g] = b;
    else if (g === 0 && h[g] && r.measureText(m).width <= p) h.push(m.trimStart());
    else {
      let k = h[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > p; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const C = Array.from(new Intl.Segmenter().segment(k || b.trimEnd()), (I) => I.segment);
      for (; C.length && r.measureText(C.join("") + "…").width > p; ) C.pop();
      h[g] = C.join("") + "…";
      break;
    }
  }
  return h.forEach((m, g) => r.fillText(m, l, s * (0.25 + g * 0.092), p)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + h.length * 0.092), p), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
}
function bi(e) {
  const t = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = sr(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : js(e.activeClip, t, s);
  if (r) {
    const p = { graph: e.graph, sourceFrame: r, luts: Ya(e.luts) };
    return e.renderer?.renderFrame(p) ?? os(p, e.capability);
  }
  if (!i)
    return {
      frame: cs(t, s, [10, 14, 24, 255]),
      plan: ar(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? ko,
      renderTimeMs: 0
    };
  const { source: o } = i, l = Ya(e.luts);
  if (a) {
    const p = i.from && !a.fadeFromBlack ? i.from : cs(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : cs(t, s, [10, 14, 24, 255]), h = e.graph.nodes.find((g) => g.kind === "output"), m = h ? e.graph.edges.find((g) => g.toNodeId === h.id) : void 0;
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
        sourceFrame: p,
        secondarySources: { secondary: v },
        luts: l
      }) : os(
        {
          graph: g,
          sourceFrame: p,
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
  }) : os(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: l
    },
    e.capability
  );
}
function ir(e) {
  return Ss(e.tracks).all.filter((t) => t.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(t.mediaRef.uri));
}
function $l(e, t) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!t) {
      a(void 0);
      return;
    }
    let l = !0;
    const p = Ss(e.tracks).all, v = /* @__PURE__ */ new Set();
    return Promise.all(p.map(async (h) => {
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
  const { video: i, all: r } = Ss(e.tracks), o = t && s?.project === e ? r.filter((l) => s.ids.has(l.id)) : ir(e);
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
let Ps = null;
function Ls(e, t = {}) {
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
  const p = Ls(e, s.localRender), v = s.alphaMode ?? "none", h = s.outputDir ?? ".work/renders";
  return {
    format: t,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: p.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: h,
        alphaMode: v,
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
      { label: "Alpha", value: v }
    ]
  };
}
function ls(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Ps;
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
  const p = l !== void 0 && Object.keys(l).length > 0, v = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...p ? { commercialMotionOverlayMap: l } : {},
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
      return ls(e, t, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Ps, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Ls(e, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ls(e, t, {
      ...s,
      overlayAssets: l
    });
  }
  return ls(e, t, s);
}
function gi(e, t, s = {}) {
  const a = s.id ?? `exp_${t}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return rs.parse({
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
    return rs.parse({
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
  const r = s.provider !== void 0 ? s.provider : Ps, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Ls(e, s.localRender);
  return rs.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const ga = 0.25, va = 8, ds = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ao(e, t) {
  const s = Xa(e), a = Xa(t);
  return s.num === a.num && s.den === a.den;
}
function _s(e, t) {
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
function Gn(e, t) {
  return _s(e.sourceRange.duration, t).value;
}
function Do(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Gn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function vi(e, t) {
  if (t === "in")
    return ds.find((a) => a > e + 1e-6) ?? va;
  for (let s = ds.length - 1; s >= 0; s--) {
    const a = ds[s];
    if (a < e - 1e-6)
      return a;
  }
  return ga;
}
function Fo(e) {
  const t = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = _s(i.time, t);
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
        const r = _s(i.sourceRange.duration, t);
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
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(t)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, l = Math.max(1, Math.round(r * o)), p = [4, 5, 3, 2].find(
    (g) => l >= g && l % g === 0
  ), v = p ?? (l >= 4 ? 4 : Math.max(1, l)), h = [];
  let m = -1;
  for (let g = 0; g <= a; g += l) {
    g !== m && (h.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: Fa(bn(g, t)),
      isMajor: !0
    }), m = g);
    for (let b = 1; b < v; b += 1) {
      const k = p ? g + l / p * b : g + Math.round(l * b / v);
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
    const o = (s >>> 0) % 1e3 / 1e3, l = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), p = 0.2 + (0.45 * o + 0.3 * l);
    a.push(Number(Math.min(0.95, Math.max(0.18, p)).toFixed(3)));
  }
  return a;
}
const Po = 550, Lo = 320, us = 1800, xi = 8e3, Ts = 40, ms = 864e5, qa = 9e4, yi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], xa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], hs = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function zs(e) {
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
function fs(e, t) {
  if (or(e)) return e;
  const s = `${e} ${t ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : yi[zs(e) % yi.length];
}
function ps(e) {
  return or(e) ? oa[e].colorHex : xa[zs(e) % xa.length];
}
const ki = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function cr(e) {
  let t = e.trim().toLowerCase();
  for (; ki.test(t); )
    t = t.replace(ki, "");
  return t;
}
const Rs = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Ho = {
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
]), Es = [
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
], Zo = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Vo = /(https?:\/\/)[^/@\s]+@/gi, Ko = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, bs = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function qo(e) {
  bs.lastIndex = 0;
  let t;
  const s = [];
  for (; (t = bs.exec(e)) !== null; ) {
    const r = t.index;
    let o = r + t[0].length;
    if (o < e.length) {
      const l = e[o];
      if (l === '"' || l === "'")
        for (o += 1; o < e.length; ) {
          const p = e[o];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            o += o + 1 < e.length && e[o + 1] !== "\r" && e[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, p === l) break;
        }
      else
        for (; o < e.length; ) {
          const p = e[o];
          if (/[\s,;}\]"']/.test(p)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), bs.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function $s(e) {
  return qo(
    e.replace(Vo, "$1[redacted]@").replace(Zo, "[redacted]")
  ).replace(Ko, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function lr(e, t, s = 0) {
  for (const a of Es) {
    const i = e[a];
    if (typeof i == "string") {
      const r = $s(i);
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
function As(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (lr(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const p of Es) {
      if (i[p] === void 0) continue;
      JSON.stringify({ ...o, [p]: i[p] }).length <= 200 && (o[p] = i[p]);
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
        return As(i);
    } catch {
    }
  const s = {}, a = Rs.exec(t);
  a && (s.targetAnchor = a[1]);
  for (const i of Es) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t);
    if (o && o[2]) {
      const l = $s(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? As(s) : t.startsWith("{") || t.startsWith("[") ? "" : $s(t).slice(0, 200);
}
function Go(e) {
  if (!e) return null;
  const t = Rs.exec(e);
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
  if (r && Rs.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const l = i("clipId");
  if (l) return `clip:${l}`;
  const p = i("trackCode");
  if (p && /^[VAST][1-9]\d*$/i.test(p))
    return `track:${p.toUpperCase()}`;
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
    const o = zs(r.botId) % xa.length;
    let l = r.colorHex;
    for (let p = 0; p < xa.length; p++) {
      const v = xa[(o + p) % xa.length];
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
function Aa(e) {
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
        const p = e[a[l]].relativeOffset;
        if (!p || Math.abs(o.x - p.x) < 0.16 && Math.abs(o.y - p.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const l = hs[o % hs.length], p = Math.floor(o / hs.length), v = Math.min(0.92, Math.max(0.08, l.x + p * 0.04)), h = Math.min(0.88, Math.max(0.12, l.y));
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
function Qa(e, t, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, t)))
  };
}
function ec(e, t, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Qa(360 + t * 110 + r * 80, 555 + o * 24, s, a);
  const l = Qo[e] ?? { x: 480 + t * 90, y: 260 };
  return Qa(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function tc(e, t, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = t.targetAnchor.replace(/"/g, '\\"'), o = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const l = e.getBoundingClientRect(), p = o.getBoundingClientRect();
      if (p.width > 0 && p.height > 0) {
        const v = t.relativeOffset?.x ?? 0.5, h = t.relativeOffset?.y ?? 0.5;
        let m = p.left - l.left + p.width * v, g = p.top - l.top + p.height * h;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const k = b.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const C = k.left - l.left + 12, I = Math.max(
              C,
              k.right - l.left - 36
            );
            m = Math.max(C, Math.min(I, m));
            const S = k.top - l.top + 8, E = Math.max(
              S,
              k.bottom - l.top - 24
            );
            g = Math.max(S, Math.min(E, g));
          }
        }
        return Qa(m, g, a, i);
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
  const a = Aa(
    e.filter((h) => dr(h, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), p = Math.max(24, o - 88), v = [];
  for (let h = 0; h < a.length; h++) {
    const m = a[h];
    let { x: g, y: b } = tc(t, m, h, r, o);
    for (let k = 0; k < 6 && v.some(
      (S) => Math.abs(S.point.x - g) < 156 && Math.abs(S.point.y - b) < 42
    ); k++) {
      const I = g + 164;
      I <= l ? g = I : (g = Math.max(12, g - 164), b = Math.min(p, Math.max(12, b + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: m, point: Qa(g, b, r, o) });
  }
  return v;
}
function Ol(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Aa(s);
  if (s.length === 0) return Aa(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Aa(Array.from(i.values()));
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
  const r = ws(e), o = ws(t), l = new Map(r.map((x) => [x.id, x])), p = new Map(o.map((x) => [x.id, x])), v = Ms(e), h = Ms(t), m = v !== h;
  let g = !1;
  for (const x of o) {
    const T = l.get(x.id);
    T ? T.name !== x.name && s.push({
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
    p.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Mn(x.name, 8)}`
    });
  if (m && !g) {
    const x = p.get(h);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Mn(x?.name ?? h, 8)}`
    });
  }
  const b = m ? l.get(h) : void 0, k = m ? b?.tracks ?? [] : e.tracks, C = e.nodeGraphs, I = new Map(
    k.map((x) => [x.id, x])
  ), S = /* @__PURE__ */ new Map();
  for (const x of k)
    for (const T of x.clips)
      S.set(T.id, T);
  const E = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Set();
  for (const x of t.tracks)
    for (const T of x.clips) {
      E.set(T.id, T);
      for (const N of T.subtitleCues)
        V.add(N.id);
    }
  const G = Ii(t.tracks), K = Ii(k), y = new Map(
    C.map((x) => [x.id, x])
  ), O = new Map(
    t.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of t.tracks) {
    const T = I.get(x.id), N = G.get(x.id) ?? "V1", q = `track:${N}`;
    !T && x.clips.length === 0 && (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: q,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${N}`
    }));
    for (const _ of x.clips) {
      const z = S.get(_.id);
      if (x.kind === "subtitle") {
        const Ae = new Map(
          (z?.subtitleCues ?? []).map((xe) => [xe.id, xe])
        );
        for (const xe of _.subtitleCues) {
          const dt = Ae.get(xe.id);
          !z || !dt ? (a[xe.id] = i++, s.push({
            targetId: xe.id,
            maskTargetId: xe.id,
            targetAnchor: `clip:${xe.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (xe.text !== dt.text || JSON.stringify(xe.range) !== JSON.stringify(dt.range)) && s.push({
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
              targetAnchor: q,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Mn(xe.text, 8)}`
            });
        continue;
      }
      if (!z) {
        a[_.id] = i++;
        const Ae = Mn(_.name, 10);
        x.kind === "audio" ? s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Ae}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Ae}`
        }) : s.push({
          targetId: _.id,
          maskTargetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Ae}`
        });
        continue;
      }
      const M = Mn(_.name, 10), U = JSON.stringify(_.mediaRef) !== JSON.stringify(z.mediaRef) || _.activeTakeId !== z.activeTakeId || JSON.stringify(_.takes) !== JSON.stringify(z.takes), X = JSON.stringify(_.transitionIn) !== JSON.stringify(z.transitionIn) || JSON.stringify(_.transitionOut) !== JSON.stringify(z.transitionOut), te = JSON.stringify(_.motion3D) !== JSON.stringify(z.motion3D) || JSON.stringify(_.metadata?.commercialMotion) !== JSON.stringify(z.metadata?.commercialMotion) || JSON.stringify(_.metadata?.programmaticMotion) !== JSON.stringify(z.metadata?.programmaticMotion), ne = Si(
        z.metadata,
        _.metadata,
        ac
      ) || JSON.stringify(_.beatMarkers) !== JSON.stringify(z.beatMarkers), le = (Ae) => Ae ? Ae.nodes.filter(
        (xe) => xe.kind !== "color_grade" && xe.kind !== "lut_3d"
      ) : null, he = _.nodeGraphId !== z.nodeGraphId || JSON.stringify(
        z.nodeGraphId ? le(y.get(z.nodeGraphId)) : null
      ) !== JSON.stringify(
        _.nodeGraphId ? le(O.get(_.nodeGraphId)) : null
      ), H = JSON.stringify(_.postprocessing) !== JSON.stringify(z.postprocessing) || JSON.stringify(_.mathExplainer) !== JSON.stringify(z.mathExplainer) || Si(
        z.metadata,
        _.metadata,
        sc
      ) || he, me = _.name !== z.name, ve = JSON.stringify(_.timelineStart) !== JSON.stringify(z.timelineStart) || JSON.stringify(_.sourceRange) !== JSON.stringify(z.sourceRange) || _.enabled !== z.enabled || JSON.stringify(_.markers) !== JSON.stringify(z.markers);
      if (U || X || te || ne || H || me || ve) {
        let Ae = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `调整 ${M}`;
        U ? (Ae = x.kind === "audio" ? "audio-beat-bot" : "director-bot", xe = `替换镜头 ${M}`) : X ? (Ae = "edit-export-bot", xe = "添加转场动效") : te ? (Ae = "edit-export-bot", xe = "应用动效参数") : ne ? (Ae = "audio-beat-bot", xe = `调整音频 ${M}`) : H ? (Ae = "visual-grade-bot", xe = `调整效果 ${M}`) : me && (Ae = "director-bot", xe = `重命名 ${M}`), s.push({
          targetId: _.id,
          targetAnchor: `clip:${_.id}`,
          role: Ae,
          kind: "modify",
          actionBubbleZh: xe
        });
      }
    }
  }
  for (const x of k) {
    if (x.kind === "subtitle") continue;
    const T = G.get(x.id) ?? K.get(x.id) ?? "V1";
    for (const N of x.clips)
      E.has(N.id) || s.push({
        targetId: `deleted:${N.id}`,
        targetAnchor: `track:${T}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Mn(N.name, 10)}`
      });
  }
  const P = /* @__PURE__ */ new Map();
  for (const x of C)
    for (const T of x.nodes)
      (T.kind === "color_grade" || T.kind === "lut_3d") && P.set(`${x.id}:${T.id}`, T.params);
  let D = !1, Y = JSON.stringify(e.luts) !== JSON.stringify(t.luts), w = Y ? "应用 LUT 调色" : "更新调色";
  for (const x of t.nodeGraphs)
    for (const T of x.nodes) {
      if (T.kind !== "color_grade" && T.kind !== "lut_3d") continue;
      const N = P.get(`${x.id}:${T.id}`);
      if (JSON.stringify(N) !== JSON.stringify(T.params)) {
        if (D = !0, T.kind === "lut_3d")
          Y = !0, w = "应用 LUT 调色";
        else if (T.kind === "color_grade") {
          const q = Number(T.params.temperature ?? 0), _ = Number(N?.temperature ?? 0);
          q > _ ? w = "应用暖色调" : q < _ ? w = "应用冷色调" : Y || (w = "调整调色参数");
        }
      }
    }
  return (D || Y) && s.push({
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
function Ra(e, t, s, a) {
  const i = a?.find((p) => p.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : oa[t].displayNameZh;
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
    const i = As(
      t.argsPreview ?? t.detail
    ), r = i || t.label, o = Ni(t.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((m) => m.botId === a), p = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = fs(a, p), h = Date.now();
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
        const S = (C.maskTargetIds ?? (C.maskTargetId ? [C.maskTargetId] : [])).filter(
          (V) => !h.revealedSet.has(V) && h.activeTargetId !== V
        );
        if (!(b.slice(h.stepIndex).some(
          (V) => V.targetId === C.targetId && V.kind === C.kind && V.actionBubbleZh === C.actionBubbleZh
        ) && S.length === 0)) {
          for (const V of S)
            h.pendingSet.add(V), h.enteringTargets[V] === void 0 && (h.enteringTargets[V] = k++);
          b.push({
            ...C,
            maskTargetId: S[0],
            maskTargetIds: S.length > 0 ? S : void 0
          });
        }
      }
      if (b.length === g)
        return;
      if (b.length > Ts) {
        const C = b.slice(0, h.stepIndex + 1), I = Mi(
          b.slice(h.stepIndex + 1),
          Math.max(1, Ts - C.length)
        );
        h.steps = [...C, ...I];
      } else
        h.steps = b;
      m && g < h.steps.length && (h.phase = "stepping", h.dwellStartedAtMs = void 0, h.stepIndex = g, this.activateCurrentStep(h), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Mi([...r]), l = { ...t.enteringTargets }, p = /* @__PURE__ */ new Set();
    for (const h of o) {
      const m = h.maskTargetIds ?? (h.maskTargetId ? [h.maskTargetId] : []);
      for (const g of m)
        p.add(g);
    }
    const v = {
      steps: o,
      enteringTargets: l,
      pendingSet: p,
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
          actorDisplayName: Ra(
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
          actorDisplayName: l.displayName ?? Ra(l.botId, o.role, void 0, r)
        };
      const p = r.find(
        (v) => v.origin === "orca_real_bot" && fs(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
      );
      return p ? {
        ...o,
        actorBotId: p.botId,
        actorDisplayName: p.displayName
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
      return Math.min(us, v);
    }
    const r = Math.max(1, a - t.stepIndex), o = Math.max(
      r * 40,
      xi - us - i
    ), l = Math.floor(o / r), p = a > 8 ? Lo : Po;
    return Math.max(40, Math.min(p, l));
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
      const p = a.get(o);
      if (p && p.state !== "working") continue;
      const v = l.turnTrace?.state;
      if (v !== "working" && v !== "thinking") continue;
      const h = l.turnTrace?.activitySteps ?? [], m = l.turnTrace?.toolCalls ?? [], g = [...h].reverse().find((O) => O.kind === "tool" && O.state === "running"), b = [...m].reverse().find((O) => O.status === "running");
      if (!g && !b) continue;
      const k = g?.toolName ?? b?.toolName, C = g?.detail ?? b?.argsPreview ?? g?.label ?? b?.outputSummary, I = Ni(k, C);
      if (!I) continue;
      const S = zo(l);
      if (S === void 0) continue;
      const E = Math.min(S, t);
      if (!p && t - E > qa) continue;
      const V = i.get(o), G = V ? `${V.role ?? ""} ${V.displayName}` : void 0, K = fs(o, G), y = p?.state === "working";
      r.set(o, {
        botId: o,
        role: K,
        displayNameZh: Ra(
          o,
          K,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: ps(o),
        status: "working",
        targetAnchor: I,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ci(
          g?.label ?? C,
          K,
          k
        ),
        updatedAtIso: y ? new Date(t).toISOString() : new Date(E).toISOString(),
        ttlMs: y ? ms : qa
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const p = a.get(o);
      p && p.state !== "working" || t - l.timestampMs > qa || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Ra(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: ps(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, t)).toISOString(),
        ttlMs: p?.state === "working" ? ms : qa
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(t) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? t : t
    ).toISOString(), o = s.actor?.botId, l = s.actor?.bots ?? this.discoveredBots, p = s.steps[0].role, v = /* @__PURE__ */ new Map();
    for (let g = 0; g <= s.stepIndex; g++) {
      const b = s.steps[g], k = !!o && o !== "bot" && (b.role === p || s.steps.length === 1), C = b.actorBotId ?? (k ? o : b.role);
      v.set(C, b);
    }
    const h = a.actorBotId ?? (o && o !== "bot" && (a.role === p || s.steps.length === 1) ? o : a.role), m = [];
    for (const [g, b] of v.entries()) {
      const k = Ra(
        g,
        b.role,
        b.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), C = g === h, I = i && C || i ? wi(b.actionBubbleZh) : b.actionBubbleZh;
      m.push({
        botId: g,
        role: b.role,
        displayNameZh: k,
        colorHex: ps(g),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: C && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: I,
        updatedAtIso: r,
        ttlMs: i ? us : ms
      });
    }
    return m;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Aa(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, p = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, h = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], m = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(p) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(h);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = p, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = h, s && m && this.onChange();
  }
}
const ur = "ovs.workbench.layout.v1", mr = 356, sa = 304, ic = 580, hr = 312, ia = 240, rc = 540, fr = 260, gs = 168, oc = 52, Da = 8, pr = 42, cc = 360, lc = 260, dc = 300, br = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Jt(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function gr(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function uc(e, t, s) {
  const a = (t ? Da : 0) + (s ? Da : 0), o = (t ? sa : 0) + (s ? ia : pr) + a, l = Math.min(
    cc,
    Math.max(lc, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function vs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, p = (o ? Da : 0) + (l ? Da : 0), v = uc(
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
  let g, b, k, C, I, S;
  if (o && l) {
    const P = Math.max(
      0,
      Math.floor(i - p - v)
    ), D = Math.min(sa, h), Y = Math.min(ia, m);
    g = Jt(s.leftHubWidth, D, h), b = Jt(
      s.rightDrawerWidth,
      Y,
      m
    );
    let w = g + b - P;
    if (w > 0) {
      const N = Math.max(0, b - Y), q = Math.min(w, N);
      b -= q, w -= q;
    }
    if (w > 0) {
      const N = Math.max(0, g - D), q = Math.min(w, N);
      g -= q, w -= q;
    }
    if (w > 0) {
      const N = Math.min(w, Math.max(0, b - 160));
      b -= N, w -= N;
    }
    if (w > 0) {
      const N = Math.min(w, Math.max(0, g - 180));
      g -= N, w -= N;
    }
    if (w > 0) {
      const N = Math.min(w, b);
      b -= N, w -= N, g = Math.max(0, g - w);
    }
    const x = Math.max(
      0,
      Math.floor(i - b - p - v)
    ), T = Math.max(
      0,
      Math.floor(i - g - p - v)
    );
    C = Math.max(g, Math.min(h, x)), k = Math.min(sa, C), S = Math.max(b, Math.min(m, T)), I = Math.min(ia, S);
  } else if (o) {
    const P = Math.max(
      0,
      Math.floor(
        i - pr - p - v
      )
    );
    C = Math.max(
      Math.min(sa, P),
      Math.min(h, P)
    ), k = Math.min(sa, C), g = Jt(s.leftHubWidth, k, C), S = m, I = Math.min(ia, S), b = Jt(s.rightDrawerWidth, I, S);
  } else if (l) {
    const P = Math.max(
      0,
      Math.floor(i - p - v)
    );
    S = Math.max(
      Math.min(ia, P),
      Math.min(m, P)
    ), I = Math.min(ia, S), b = Jt(s.rightDrawerWidth, I, S), C = h, k = Math.min(sa, C), g = Jt(s.leftHubWidth, k, C);
  } else
    C = h, k = Math.min(sa, C), g = Jt(s.leftHubWidth, k, C), S = m, I = Math.min(ia, S), b = Jt(s.rightDrawerWidth, I, S);
  const E = oc + Da, V = Math.max(
    0,
    Math.floor(r - E - gs)
  ), G = Math.min(
    dc,
    V
  ), K = Math.max(
    gs,
    Math.floor(r - E - G)
  ), y = Math.min(gs, K), O = Jt(
    s.timelineHeight,
    y,
    K
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: b,
    timelineHeight: O,
    bounds: {
      leftMin: k,
      leftMax: C,
      rightMin: I,
      rightMax: S,
      timelineMin: y,
      timelineMax: K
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
  ), [o, l] = c.useState(() => ji()), [p, v] = c.useState("none"), [h, m] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const q = () => {
      const M = e.current?.getBoundingClientRect(), U = ji(), X = M && Number.isFinite(M.width) && M.width > 0 ? Math.round(M.width) : U.width, te = M && Number.isFinite(M.height) && M.height > 0 ? Math.round(M.height) : U.height;
      l(
        (ne) => ne.width === X && ne.height === te ? ne : { width: X, height: te }
      );
    };
    q(), window.addEventListener("resize", q);
    let _ = null;
    return typeof ResizeObserver < "u" && e.current && (_ = new ResizeObserver((z) => {
      const M = z[0];
      if (!M) return;
      const { width: U, height: X } = M.contentRect;
      if (U > 0 && X > 0) {
        const te = Math.round(U), ne = Math.round(X);
        l(
          (le) => le.width === te && le.height === ne ? le : { width: te, height: ne }
        );
      }
    }), _.observe(e.current)), () => {
      window.removeEventListener("resize", q), _?.disconnect();
    };
  }, [e]);
  const g = c.useMemo(
    () => vs(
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
  ), { bounds: b, leftHubWidth: k, rightDrawerWidth: C, timelineHeight: I } = g, S = i.trackDensity, E = br[S], V = c.useCallback(
    (q) => {
      r((_) => {
        const z = q(_);
        return hc(z), z;
      });
    },
    []
  ), G = c.useCallback(
    (q) => {
      Number.isFinite(q) && V((_) => {
        const z = vs(
          o.width,
          o.height,
          {
            leftHubWidth: _.leftHubWidth,
            rightDrawerWidth: _.rightDrawerWidth,
            timelineHeight: _.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Jt(
          q,
          z.bounds.leftMin,
          z.bounds.leftMax
        ), U = s && a && _.rightDrawerWidth > z.rightDrawerWidth ? z.rightDrawerWidth : _.rightDrawerWidth;
        return _.leftHubWidth === M && _.rightDrawerWidth === U ? _ : { ..._, leftHubWidth: M, rightDrawerWidth: U };
      });
    },
    [o.width, o.height, s, a, V]
  ), K = c.useCallback(() => {
    G(mr);
  }, [G]), y = c.useCallback(
    (q) => {
      Number.isFinite(q) && V((_) => {
        const z = vs(
          o.width,
          o.height,
          {
            leftHubWidth: _.leftHubWidth,
            rightDrawerWidth: _.rightDrawerWidth,
            timelineHeight: _.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Jt(
          q,
          z.bounds.rightMin,
          z.bounds.rightMax
        ), U = s && a && _.leftHubWidth > z.leftHubWidth ? z.leftHubWidth : _.leftHubWidth;
        return _.rightDrawerWidth === M && _.leftHubWidth === U ? _ : { ..._, leftHubWidth: U, rightDrawerWidth: M };
      });
    },
    [o.width, o.height, s, a, V]
  ), O = c.useCallback(() => {
    y(hr);
  }, [y]), P = c.useCallback(
    (q) => {
      if (!Number.isFinite(q)) return;
      const _ = Jt(
        q,
        b.timelineMin,
        b.timelineMax
      );
      V(
        (z) => z.timelineHeight === _ ? z : { ...z, timelineHeight: _ }
      );
    },
    [b.timelineMin, b.timelineMax, V]
  ), D = c.useCallback(() => {
    const q = Jt(
      fr,
      b.timelineMin,
      b.timelineMax
    );
    V((_) => ({ ..._, timelineHeight: q }));
  }, [b.timelineMin, b.timelineMax, V]), Y = c.useCallback(
    (q) => {
      gr(q) && V(
        (_) => _.trackDensity === q ? _ : { ..._, trackDensity: q }
      );
    },
    [V]
  ), w = c.useCallback(() => {
    v((q) => q === "preview" ? "none" : "preview");
  }, []), x = c.useCallback(() => {
    v((q) => q === "timeline" ? "none" : "timeline");
  }, []), T = c.useCallback(() => {
    v("none");
  }, []), N = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${C}px`,
      "--aio-timeline-height": `${I}px`,
      "--aio-track-row-height": `${E}px`
    }),
    [k, C, I, E]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: C,
    timelineHeight: I,
    trackDensity: S,
    trackRowHeight: E,
    bounds: b,
    expandedZone: p,
    isResizing: h,
    layoutStyle: N,
    setLeftHubWidth: G,
    resetLeftHubWidth: K,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: O,
    setTimelineHeight: P,
    resetTimelineHeight: D,
    setTrackDensity: Y,
    toggleExpandPreview: w,
    toggleExpandTimeline: x,
    restoreExpandedZone: T,
    setIsResizing: m
  };
}
const _i = 8, Ti = 10, es = "data-ovs-preview-media-host";
function fc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${es}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(es, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function ra(e, t, s, a) {
  e.setAttribute(t === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = fc();
  i && e.parentElement !== i && i.appendChild(e);
}
function pc(e) {
  const t = e.parentElement;
  t && (e.remove(), t.getAttribute(es) === "true" && t.childElementCount === 0 && t.remove());
}
function Ds(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function qn(e) {
  Ds(e);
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), qn(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((m) => m.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== r.id), qn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ra(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, g) => g.lastUsedSeq - m.lastUsedSeq);
    for (const m of o)
      m.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== m.id), qn(m.element));
    const l = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, g) => g.lastUsedSeq - m.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, Ds(l.element), l.element.playbackRate = 1, ra(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const p = a === "video" ? _i : Ti;
    for (; this.countKind(a) >= p && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), ra(v, a, i?.clipId, i?.role);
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
      Ds(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ra(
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
        this.entries = this.entries.filter((h) => h.id !== r.id), qn(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const h = Ri(r.element, i);
          Math.abs(r.element.currentTime - h) > 0.05 && (r.element.currentTime = h);
        }
        return;
      }
    const o = a === "video" ? _i : Ti;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), ra(l, a, void 0, "lookahead");
    const p = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: l,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([t]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(p);
    const v = () => {
      if (p.ownerId === null && l.readyState >= 1) {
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
      a.ownerId === null && ra(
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
      i.url === t ? (qn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (qn(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? qn(a.element) : s.push(a);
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
      qn(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${es}="true"]`).forEach((t) => t.remove());
  }
}
const Se = new bc();
function Hs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const Xn = /^ovs-media:\/\/local\/[a-f0-9]+$/, vr = [400, 1200, 2500], gc = vr.length;
function vc(e) {
  if (typeof e == "string")
    return Xn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && Xn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function Ws(e, t, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, p] = c.useState({}), v = c.useRef({ invalidateFn: e, resolveFn: t });
  v.current = { invalidateFn: e, resolveFn: t };
  const h = c.useCallback(() => {
    for (const I of i.current.values())
      I.timer !== null && (clearTimeout(I.timer), I.timer = null), I.gen += 1, I.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, h();
  }), [h]), c.useEffect(() => {
    o.current !== a && (o.current = a, h(), p({}), s({}));
  }, [a, h, s]);
  const m = c.useCallback(
    (I) => {
      const S = /* @__PURE__ */ new Set();
      for (const E of I) {
        if (!E.uri) continue;
        const V = `${E.clipId}\0${E.uri}`;
        S.add(V);
        let G = i.current.get(V);
        G || (G = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(V, G)), E.url && Xn.test(E.url) && (G.lastNonEmptyUrl !== void 0 && G.lastNonEmptyUrl !== E.url ? G.autoRetryResolvedUrl === E.url ? (G.autoRetryResolvedUrl = void 0, G.lastNonEmptyUrl = E.url) : (G.timer !== null && (clearTimeout(G.timer), G.timer = null), G.gen += 1, G.attempt = 0, G.inFlight = !1, G.exhausted = !1, G.autoRetryResolvedUrl = void 0, G.lastNonEmptyUrl = E.url) : G.lastNonEmptyUrl === void 0 && (G.lastNonEmptyUrl = E.url));
      }
      for (const [E, V] of i.current.entries())
        S.has(E) || (V.timer !== null && (clearTimeout(V.timer), V.timer = null), V.gen += 1, V.inFlight = !1, i.current.delete(E));
    },
    []
  ), g = c.useCallback((I, S) => {
    if (!S) return !1;
    const E = i.current.get(`${I}\0${S}`);
    return E ? E.timer !== null || E.inFlight || E.exhausted : !1;
  }, []), b = c.useCallback((I, S) => {
    if (!S) return;
    const E = i.current.get(`${I}\0${S}`);
    E && (E.timer !== null && (clearTimeout(E.timer), E.timer = null), E.attempt = 0, E.inFlight = !1, E.exhausted = !1, E.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((I, S) => {
    if (!S) return;
    const E = i.current.get(`${I}\0${S}`);
    E && (E.timer !== null && (clearTimeout(E.timer), E.timer = null), E.gen += 1, E.attempt = 0, E.inFlight = !1, E.exhausted = !1, E.autoRetryResolvedUrl = void 0);
  }, []), C = c.useCallback(
    (I, S, E, V, G) => {
      if (!S) {
        G?.();
        return;
      }
      const K = `${I}\0${S}`;
      let y = i.current.get(K);
      if (y || (y = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(K, y)), y.timer !== null || y.inFlight) return;
      if (y.exhausted || y.attempt >= gc) {
        y.exhausted = !0, G?.();
        return;
      }
      const { invalidateFn: O, resolveFn: P } = v.current;
      if (!O && !P) {
        y.exhausted = !0, G?.();
        return;
      }
      const D = vr[y.attempt];
      y.attempt += 1;
      const Y = y.gen;
      y.timer = setTimeout(() => {
        if (y.timer = null, !r.current || y.gen !== Y) return;
        const { invalidateFn: w, resolveFn: x } = v.current, T = w ? w(S, { forceRefresh: !0 }) : x ? x(S) : null;
        if (!T) {
          y.exhausted = !0, G?.();
          return;
        }
        y.inFlight = !0, T.then(
          (N) => {
            if (!r.current || y.gen !== Y) return;
            y.inFlight = !1;
            const q = vc(N);
            if (q.playbackUrl) {
              y.autoRetryResolvedUrl = q.playbackUrl, (!V || !w) && s(
                (_) => _[E] === q.playbackUrl ? _ : { ..._, [E]: q.playbackUrl }
              ), p((_) => ({ ..._, [I]: (_[I] ?? 0) + 1 }));
              return;
            }
            if (q.cause === "unauthorized") {
              y.exhausted = !0, G?.();
              return;
            }
            q.cause !== "transcoding" && C(I, S, E, V, G);
          },
          () => {
            !r.current || y.gen !== Y || (y.inFlight = !1, C(I, S, E, V, G));
          }
        );
      }, D);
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
function Us(e, t) {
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
function Zs(e, t) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function $i(e, t, s, a, i, r, o, l, p, v = !1, h) {
  const m = `decoded_${c.useId()}`, g = Hs(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [C, I] = c.useState(), S = k ?? (C?.uri === g && C?.projectFilePath === p ? C?.url : void 0), [E, V] = c.useState(), G = c.useRef(null), K = Zs(e, t), y = h?.volume ?? 1, O = h?.onAudioStatus, P = h?.retrySignal ?? 0, D = h?.mediaReloadSignal ?? 0, Y = h?.suppressAutoResolve === !0, w = h?.zeroCopy === !0, x = c.useRef({
    sourceTime: K,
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
    sourceTime: K,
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
  }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || k || !l || Y) return;
    let T = !0;
    return l(g).then((N) => {
      if (T) {
        if (!N || !Xn.test(N)) {
          I(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: g,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        I({ uri: g, url: N, projectFilePath: p });
      }
    }).catch((N) => {
      T && (I(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: g,
        kind: b ? "image" : "video",
        cause: xc(N),
        message: N instanceof Error ? N.message : String(N)
      }));
    }), () => {
      T = !1;
    };
  }, [g, k, l, p, Y, b]), c.useEffect(() => {
    if (!S || !Xn.test(S)) {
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
      const ne = new Image();
      if (ne.crossOrigin = "anonymous", w) {
        let H = !1;
        const me = () => {
          H || ne.naturalWidth > 0 && ne.naturalHeight > 0 && (H = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: S,
            kind: "image",
            element: ne,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: S,
          kind: "image",
          element: ne,
          ready: !1
        }), ne.onload = me, ne.onerror = () => {
          I(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: S, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), ne.src = S, ne.complete && ne.naturalWidth > 0 && me(), () => {
          ne.onload = null, ne.onerror = null, ne.removeAttribute("src"), x.current.liveHandleRef?.current?.element === ne && (x.current.liveHandleRef.current = null);
        };
      }
      const le = document.createElement("canvas");
      le.width = i, le.height = r;
      const he = le.getContext("2d", { willReadFrequently: !0 });
      return he ? (ne.onload = () => {
        const H = ne.naturalWidth, me = ne.naturalHeight;
        if (!H || !me) return;
        const ve = Math.min(i / H, r / me);
        v ? he.clearRect(0, 0, i, r) : (he.fillStyle = "#000", he.fillRect(0, 0, i, r)), he.drawImage(ne, (i - H * ve) / 2, (r - me * ve) / 2, H * ve, me * ve), x.current.onGetImageDataCall?.(), V({ url: S, frame: he.getImageData(0, 0, i, r) });
      }, ne.onerror = () => {
        I(void 0), x.current.onError?.({ uri: g, url: S, kind: "image", cause: "decode_failed" });
      }, ne.src = S, () => {
        ne.onload = null, ne.onerror = null, ne.removeAttribute("src");
      }) : void 0;
    }
    const { entry: T } = Se.acquire(m, S, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), N = T.element;
    if (G.current = N, w) {
      let ne = !1;
      const le = (H = !1) => {
        const me = N.readyState >= 2 && !N.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: S,
          kind: "video",
          element: N,
          ready: me
        }), me && !ne && (ne = !0, x.current.onReadyChange?.(!0)), H && me && x.current.onFrameAvailable?.();
      }, he = () => {
        le(!0), x.current.playing && N.paused && zt(N, x.current);
      };
      return N.onloadedmetadata = () => {
        zt(N, x.current, !0), le(!1);
      }, N.onloadeddata = he, N.oncanplay = he, N.onseeked = () => le(!0), N.onerror = () => {
        ne = !1, Se.evictByUrl(S), I(void 0), x.current.liveHandleRef?.current?.element === N && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: S, kind: "video", cause: "decode_failed" });
      }, zt(N, x.current, !0), le(!1), ne || x.current.onReadyChange?.(!1), () => {
        G.current = null, x.current.liveHandleRef?.current?.element === N && (x.current.liveHandleRef.current = null), Se.release(m), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const q = document.createElement("canvas");
    q.width = i, q.height = r;
    const _ = q.getContext("2d", { willReadFrequently: !0 });
    if (!_) {
      Se.release(m);
      return;
    }
    const z = (ne, le, he) => {
      if (!le || !he) return;
      const H = Math.min(i / le, r / he);
      v ? _.clearRect(0, 0, i, r) : (_.fillStyle = "#000", _.fillRect(0, 0, i, r)), _.drawImage(ne, (i - le * H) / 2, (r - he * H) / 2, le * H, he * H), x.current.onGetImageDataCall?.(), V({ url: S, frame: _.getImageData(0, 0, i, r) });
    };
    let M;
    const U = () => {
      !N.seeking && N.readyState >= 2 && (z(N, N.videoWidth, N.videoHeight), x.current.onFrameAvailable?.());
    }, X = () => {
      G.current === N && (U(), M = N.requestVideoFrameCallback(X));
    }, te = () => {
      x.current.playing && N.paused && zt(N, x.current);
    };
    return N.onloadedmetadata = () => zt(N, x.current, !0), N.onloadeddata = () => {
      U(), te();
    }, N.oncanplay = () => {
      U(), te();
    }, N.onseeked = U, N.onerror = () => {
      Se.evictByUrl(S), I(void 0), x.current.onError?.({ uri: g, url: S, kind: "video", cause: "decode_failed" });
    }, N.requestVideoFrameCallback ? M = N.requestVideoFrameCallback(X) : N.ontimeupdate = U, zt(N, x.current, !0), N.readyState >= 2 && U(), () => {
      G.current = null, M !== void 0 && N.cancelVideoFrameCallback(M), Se.release(m), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [m, S, b, i, r, v, w, D]), c.useEffect(() => {
    G.current && (e?.id && ra(G.current, "video", e.id, v ? "overlay" : "primary"), w && x.current.liveHandleRef?.current?.element === G.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: G.current.readyState >= 2
    }), zt(G.current, x.current));
  }, [S, e?.id, K, s, a, y, P, v, w]), w ? void 0 : E?.url === S ? E?.frame : void 0;
}
function yc(e, t, s, a, i, r = !0, o, l, p, v) {
  const h = c.useId(), [m, g] = c.useState({}), b = Ws(
    p,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), C = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: p });
  I.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: p }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const S = r ? e.map((y) => {
    const O = Hs(y.clip) ? y.clip.mediaRef.uri : Us(y.clip, s), P = `${i ?? ""}::${O ?? ""}`, D = O ? s?.[O] ?? m[P] : void 0, Y = Zs(y.clip, y.sourceOffset), w = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: P, url: D, sourceTime: Y, reloadNonce: w };
  }) : [], E = S.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(S);
  }, [E, b.syncSpecs]);
  const V = S.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !V) return;
    let y = !0;
    for (const O of S) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: P, cacheKey: D } = O;
      a(P).then((Y) => {
        !y || !Y || g((w) => w[D] === Y ? w : { ...w, [D]: Y });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [a, V]);
  const G = S.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|"), K = () => {
    const y = [];
    for (const O of S) {
      const P = C.current.get(O.clip.id);
      P && y.push({
        clipId: O.clip.id,
        url: P.url,
        kind: P.kind,
        element: P.element,
        ready: P.ready
      });
    }
    k.current = y;
  };
  return c.useEffect(() => {
    const y = C.current, O = /* @__PURE__ */ new Set();
    for (const P of S) {
      if (!P.url || !Xn.test(P.url)) continue;
      O.add(P.clip.id);
      const D = y.get(P.clip.id);
      if (D && D.url === P.url && D.reloadNonce === P.reloadNonce) {
        D.sync(P.sourceTime, I.current.playing);
        continue;
      }
      D && (D.cleanup(), y.delete(P.clip.id));
      const { url: Y, clip: w, uri: x, cacheKey: T, reloadNonce: N } = P, q = w.mediaRef.kind === "image", _ = `overlay_zc_${h}_${w.id}`;
      if (q) {
        const z = new Image();
        z.crossOrigin = "anonymous";
        const M = {
          ownerId: _,
          url: Y,
          reloadNonce: N,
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
          z.naturalWidth > 0 && z.naturalHeight > 0 && (b.markSuccess(w.id, x), M.ready = !0, K(), I.current.onAnyReady?.());
        }, z.onerror = () => {
          M.ready = !1, b.scheduleRetry(w.id, x, T, !!(x && s?.[x]));
        }, y.set(w.id, M), z.src = Y, z.complete && z.naturalWidth > 0 && (b.markSuccess(w.id, x), M.ready = !0, I.current.onAnyReady?.());
      } else {
        const { entry: z } = Se.acquire(_, Y, "video", {
          clipId: w.id,
          role: "overlay"
        }), M = z.element;
        let U = { sourceTime: P.sourceTime, playing: I.current.playing, muted: !0 };
        const X = {
          ownerId: _,
          url: Y,
          reloadNonce: N,
          kind: "video",
          element: M,
          ready: M.readyState >= 2,
          sync: (le, he) => {
            U = { sourceTime: le, playing: he, muted: !0 }, zt(M, U);
          },
          cleanup: () => {
            Se.release(_);
          }
        }, te = (le = !1) => {
          const he = M.readyState >= 2 && !M.seeking, H = X.ready;
          X.ready = he, he && (b.markSuccess(w.id, x), K(), H || I.current.onAnyReady?.(), le && I.current.onFrameAvailable?.()), U.playing && M.paused && zt(M, U);
        }, ne = () => te(!0);
        M.onloadedmetadata = () => {
          zt(M, U, !0), te(!1);
        }, M.onloadeddata = ne, M.oncanplay = ne, M.onseeked = ne, M.onerror = () => {
          X.ready = !1, Se.evictByUrl(Y), b.scheduleRetry(w.id, x, T, !!(x && s?.[x]));
        }, y.set(w.id, X), zt(M, U, !0);
      }
    }
    for (const [P, D] of y.entries())
      O.has(P) || (D.cleanup(), y.delete(P));
    K();
  }, [G, r]), c.useEffect(() => {
    for (const y of S)
      C.current.get(y.clip.id)?.sync(y.sourceTime, t);
    K();
  }, [t, e, G]), c.useEffect(() => () => {
    for (const y of C.current.values())
      y.cleanup();
    C.current.clear(), k.current = [];
  }, []), k;
}
function kc(e, t, s, a, i, r, o, l, p, v) {
  const h = c.useId(), [m, g] = c.useState({}), b = Ws(
    p,
    r,
    g,
    v ?? o ?? ""
  ), [k, C] = c.useState({}), I = c.useRef(/* @__PURE__ */ new Map()), S = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: p });
  S.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: p }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const E = e.map((y) => {
    const O = Hs(y.clip) ? y.clip.mediaRef.uri : Us(y.clip, i), P = `${o ?? ""}::${O ?? ""}`, D = O ? i?.[O] ?? m[P] : void 0, Y = Zs(y.clip, y.sourceOffset), w = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: P, url: D, sourceTime: Y, reloadNonce: w };
  }), V = E.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(E);
  }, [V, b.syncSpecs]);
  const G = E.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !G) return;
    let y = !0;
    for (const O of E) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: P, cacheKey: D } = O;
      r(P).then((Y) => {
        !y || !Y || g((w) => w[D] === Y ? w : { ...w, [D]: Y });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [r, G]);
  const K = E.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const y = I.current, O = /* @__PURE__ */ new Set();
    for (const P of E) {
      if (!P.url || !Xn.test(P.url)) continue;
      O.add(P.clip.id);
      const D = y.get(P.clip.id);
      if (D && D.url === P.url && D.reloadNonce === P.reloadNonce) {
        D.sync(P.sourceTime, S.current.playing);
        continue;
      }
      D && (D.cleanup(), y.delete(P.clip.id));
      const { url: Y, clip: w, uri: x, cacheKey: T, reloadNonce: N } = P, q = w.mediaRef.kind === "image", _ = document.createElement("canvas");
      _.width = s, _.height = a;
      const z = _.getContext("2d", { willReadFrequently: !0 });
      if (!z) continue;
      const M = (U, X, te) => {
        if (!X || !te) return;
        const ne = Math.min(s / X, a / te);
        z.clearRect(0, 0, s, a), z.drawImage(U, (s - X * ne) / 2, (a - te * ne) / 2, X * ne, te * ne), S.current.onGetImageDataCall?.();
        const le = z.getImageData(0, 0, s, a);
        C((he) => ({ ...he, [w.id]: le }));
      };
      if (q) {
        const U = new Image();
        U.crossOrigin = "anonymous", U.onload = () => {
          b.markSuccess(w.id, x), M(U, U.naturalWidth, U.naturalHeight);
        }, U.onerror = () => {
          b.scheduleRetry(w.id, x, T, !!(x && i?.[x]));
        }, U.src = Y, y.set(w.id, {
          url: Y,
          reloadNonce: N,
          sync: () => {
          },
          cleanup: () => {
            U.onload = null, U.onerror = null, U.removeAttribute("src");
          }
        });
      } else {
        const U = `overlay_rgba_${h}_${w.id}`, { entry: X } = Se.acquire(U, Y, "video", {
          clipId: w.id,
          role: "overlay"
        }), te = X.element;
        let ne = { sourceTime: P.sourceTime, playing: S.current.playing, muted: !0 }, le;
        const he = () => {
          !te.seeking && te.readyState >= 2 && (b.markSuccess(w.id, x), M(te, te.videoWidth, te.videoHeight));
        }, H = () => {
          y.has(w.id) && (he(), le = te.requestVideoFrameCallback(H));
        };
        te.onloadedmetadata = () => zt(te, ne, !0), te.onloadeddata = he, te.oncanplay = he, te.onseeked = he, te.onerror = () => {
          Se.evictByUrl(Y), b.scheduleRetry(w.id, x, T, !!(x && i?.[x]));
        }, te.requestVideoFrameCallback ? le = te.requestVideoFrameCallback(H) : te.ontimeupdate = he, zt(te, ne, !0), te.readyState >= 2 && he(), y.set(w.id, {
          url: Y,
          reloadNonce: N,
          sync: (me, ve) => {
            ne = { sourceTime: me, playing: ve, muted: !0 }, zt(te, ne);
          },
          cleanup: () => {
            le !== void 0 && te.cancelVideoFrameCallback(le), Se.release(U);
          }
        });
      }
    }
    for (const [P, D] of y.entries())
      O.has(P) || (D.cleanup(), y.delete(P), C((Y) => {
        if (!(P in Y)) return Y;
        const w = { ...Y };
        return delete w[P], w;
      }));
  }, [K, s, a]), c.useEffect(() => {
    for (const y of E)
      I.current.get(y.clip.id)?.sync(y.sourceTime, t);
  }, [t, e, K]), c.useEffect(() => () => {
    for (const y of I.current.values())
      y.cleanup();
    I.current.clear();
  }, []), k;
}
function Nc(e, t, s, a, i, r, o) {
  const l = c.useId(), [p, v] = c.useState({}), h = Ws(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [m, g] = c.useState({}), b = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: t }), C = c.useRef(r);
  C.current = r, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const I = e.map((w) => {
    const x = Us(w.clip, s), T = `${i ?? ""}::${x ?? ""}`, N = x ? s?.[x] ?? p[T] : void 0, q = h.reloadNonces[w.clip.id] ?? 0;
    return {
      clipId: w.clip.id,
      uri: x,
      cacheKey: T,
      url: N,
      reloadNonce: q,
      sourceTimeSec: w.sourceTimeSec,
      elementVolume: w.elementVolume
    };
  });
  k.current = { clips: I, playing: t };
  const S = I.map((w) => `${w.clipId}:${w.uri ?? ""}:${w.url ?? ""}`).join("|");
  c.useEffect(() => {
    h.syncSpecs(I);
  }, [S, h.syncSpecs]);
  const E = c.useCallback((w, x) => {
    g((T) => {
      const N = T[w];
      return N?.status === x.status && N?.message === x.message ? T : { ...T, [w]: x };
    });
  }, []), V = I.filter((w) => w.uri && !w.url && !h.isRetryingOrExhausted(w.clipId, w.uri)).map((w) => w.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !V) return;
    let w = !0;
    for (const x of I) {
      if (!x.uri || x.url || h.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: T, cacheKey: N } = x;
      a(T).then((q) => {
        !w || !q || v((_) => _[N] === q ? _ : { ..._, [N]: q });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [a, V]);
  const G = I.map((w) => `${w.clipId}:${w.url ?? ""}:${w.reloadNonce}`).join("|"), K = I.map((w) => `${w.clipId}:${w.sourceTimeSec.toFixed(3)}:${w.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const w = b.current, x = /* @__PURE__ */ new Set();
    for (const T of k.current.clips) {
      if (!T.url || !Xn.test(T.url)) continue;
      x.add(T.clipId);
      let N = w.get(T.clipId);
      if (N && (N.url !== T.url || N.reloadNonce !== T.reloadNonce) && (Se.release(N.ownerId), w.delete(T.clipId), N = void 0), !N) {
        const q = `audio_${l}_${T.clipId}`, { entry: _ } = Se.acquire(q, T.url, "audio", {
          clipId: T.clipId
        }), z = _.element, M = T.clipId, U = (he) => {
          const H = k.current.clips.find((me) => me.clipId === M);
          H && xs(
            z,
            H.sourceTimeSec,
            H.elementVolume,
            k.current.playing,
            he,
            (me) => E(M, me)
          );
        }, X = T.url, te = T.uri, ne = T.cacheKey, le = () => {
          h.markSuccess(M, te), k.current.playing && z.paused ? U(!1) : k.current.playing || E(M, { status: "idle" });
        };
        z.onloadedmetadata = () => U(!0), z.onloadeddata = le, z.oncanplay = le, z.onerror = () => {
          Se.evictByUrl(X), E(M, { status: "error", message: "音频加载失败，请检查素材文件" }), h.scheduleRetry(M, te, ne, !!(te && s?.[te]), () => {
            E(M, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, U(!0), N = { url: T.url, reloadNonce: T.reloadNonce, ownerId: q, element: z }, w.set(T.clipId, N);
      }
    }
    for (const [T, N] of w.entries())
      x.has(T) || (Se.release(N.ownerId), w.delete(T));
    g((T) => {
      let N = !1;
      const q = {};
      for (const _ of x)
        T[_] && (q[_] = T[_]);
      for (const _ of Object.keys(T))
        x.has(_) || (N = !0);
      return N ? q : T;
    });
  }, [G, l, E]), c.useEffect(() => {
    for (const w of k.current.clips) {
      const x = b.current.get(w.clipId);
      x && xs(
        x.element,
        w.sourceTimeSec,
        w.elementVolume,
        t,
        !1,
        (T) => E(w.clipId, T)
      );
    }
  }, [G, t, K, E]), c.useEffect(() => () => {
    for (const w of b.current.values())
      Se.release(w.ownerId);
    b.current.clear();
  }, []);
  const y = c.useCallback(() => {
    for (const [w, x] of b.current.entries()) {
      const T = k.current.clips.find((N) => N.clipId === w);
      T && (h.resetForManualRetry(w, T.uri), T.uri && x.element.error && (Se.evictByUrl(x.url), C.current?.(T.uri, { forceRefresh: !0 })), xs(
        x.element,
        T.sourceTimeSec,
        T.elementVolume,
        k.current.playing,
        !1,
        (N) => E(w, N)
      ));
    }
  }, [E, h.resetForManualRetry]), O = Object.values(m), P = O.find((w) => w.status === "error");
  if (P) return { ...P, retryAudioPlayback: y };
  const D = O.find((w) => w.status === "blocked");
  return D ? { ...D, retryAudioPlayback: y } : {
    status: t && O.some((w) => w.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: y
  };
}
function xs(e, t, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, p = Math.min(Math.max(0, t), l);
    Number.isFinite(p) && (!a || i || !e.seeking) && Math.abs(e.currentTime - p) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = p);
  }
  a && e.paused ? xr(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function zt(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, p = Math.min(Math.max(0, t), l);
  Number.isFinite(p) && (!s || o || !e.seeking) && Math.abs(e.currentTime - p) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = p), s && e.paused ? xr(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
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
  title: p,
  onResizeStart: v,
  onResize: h,
  onResizeEnd: m,
  onReset: g
}) {
  const [b, k] = c.useState(!1), C = c.useRef(null), I = c.useRef(null), S = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: h,
    onResizeEnd: m
  });
  S.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: h,
    onResizeEnd: m
  };
  const E = c.useCallback(() => {
    const K = C.current;
    if (K) {
      if (C.current = null, I.current = null, K.cleanup(), K.captureElement && typeof K.captureElement.releasePointerCapture == "function")
        try {
          K.captureElement.releasePointerCapture(K.pointerId);
        } catch {
        }
      k(!1), S.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    E();
  }, [E]);
  const V = (K) => {
    if (typeof K.button == "number" && K.button !== 0) return;
    K.preventDefault(), K.stopPropagation(), E();
    const y = K.currentTarget, O = K.pointerId;
    if (I.current = O, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(O);
      } catch {
      }
    const P = t === "vertical" ? K.clientX : K.clientY, D = a, Y = (x) => {
      const T = x;
      if (I.current !== null && typeof T.pointerId == "number" && T.pointerId !== I.current)
        return;
      const N = S.current, q = N.orientation === "vertical" ? T.clientX : T.clientY;
      if (!Number.isFinite(q)) return;
      const _ = q - P, z = N.reverseDelta ? -_ : _, M = Math.max(
        N.min,
        Math.min(Math.max(N.min, N.max), Math.round(D + z))
      );
      N.onResize(M);
    }, w = (x) => {
      x.type !== "blur" && I.current !== null && typeof x.pointerId == "number" && x.pointerId !== I.current || E();
    };
    typeof window < "u" && (window.addEventListener("pointermove", Y), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), C.current = {
      startPos: P,
      startValue: D,
      pointerId: K.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", Y), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, k(!0), v?.();
  }, G = (K) => {
    let y = 0;
    if (t === "vertical" ? K.key === "ArrowRight" ? y = 1 : K.key === "ArrowLeft" && (y = -1) : K.key === "ArrowDown" ? y = 1 : K.key === "ArrowUp" && (y = -1), y === 0) return;
    K.preventDefault();
    const O = (o ? -y : y) * l, P = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + O))
    );
    h(P);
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
      title: p ?? s,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${t === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: V,
      onKeyDown: G,
      onDoubleClick: (K) => {
        K.preventDefault(), K.stopPropagation(), g();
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
function _c() {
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
  orcaConnection: p,
  orcaHostProbe: v,
  activeBotCount: h,
  pendingProposalCount: m,
  pendingNeedsMeCount: g = 0,
  githubBinding: b,
  orcaPopoverOpen: k,
  githubPopoverOpen: C,
  systemPopoverOpen: I,
  projectMenuOpen: S = !1,
  onRenameProject: E,
  onToggleProjectMenu: V,
  onToggleOrcaPopover: G,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: y,
  onTogglePluginProposals: O,
  onOpenExportModal: P,
  onToggleLocale: D,
  onToggleSystemPopover: Y
}) {
  const [w, x] = c.useState(!1), [T, N] = c.useState(t), q = () => {
    x(!1);
    const X = T.trim();
    X && X !== t ? E(X) : N(t);
  }, _ = Ic(v, p), z = Sc(
    s,
    v,
    p,
    h,
    m,
    g
  ), M = wc(s, b), U = m + g;
  return /* @__PURE__ */ n.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ n.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx(Mc, {}) }),
          w ? /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: T,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (X) => N(X.target.value),
              onBlur: q,
              onKeyDown: (X) => {
                X.key === "Enter" && q(), X.key === "Escape" && (N(t), x(!1));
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
                N(t), x(!0);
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
              onClick: O,
              children: /* @__PURE__ */ n.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${U})` : `Proposals / Needs Me (${U})` })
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
              onClick: P,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: Y,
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
              onClick: G,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${_}`, "aria-hidden": "true" }),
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
              onClick: K,
              children: [
                /* @__PURE__ */ n.jsx(_c, {}),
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
              onClick: P,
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
              onClick: D,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: Y,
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
function Tc(e, t) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(t));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Rc(e, t) {
  const s = Tc(e, t);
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
  onDeleteTimeline: p,
  onImportProjectAsTimeline: v,
  onMultiAspectReframe: h,
  reframingTimeline: m = !1,
  onScoreTimelineSfx: g,
  scoringTimelineSfx: b = !1
}) {
  const k = ws(s), C = Ms(s), [I, S] = c.useState(null), [E, V] = c.useState(""), G = c.useRef(!1), K = (D) => {
    l && (G.current = !1, S(D.id), V(D.name));
  }, y = (D) => {
    if (G.current) return;
    G.current = !0;
    const Y = E.trim();
    S(null), Y && Y !== D.name && l && l(D.id, Y);
  }, O = () => {
    G.current || (G.current = !0, S(null));
  }, P = k.length > 1 && !!p;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": t === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ n.jsx("div", { className: "aio-timeline-tabs-scroll", children: k.map((D) => {
          const Y = D.id === C, w = I === D.id, x = Ec(D), T = Rc(D.settings.width, D.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": Y,
              tabIndex: 0,
              className: `aio-tl-tab ${Y ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${D.id}`,
              onClick: () => {
                w || i?.(D.id);
              },
              onKeyDown: (N) => {
                !w && (N.key === "Enter" || N.key === " ") && (N.preventDefault(), i?.(D.id));
              },
              onDoubleClick: (N) => {
                N.stopPropagation(), K(D);
              },
              children: [
                w ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${D.id}`,
                    value: E,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (N) => N.stopPropagation(),
                    onChange: (N) => V(N.target.value),
                    onBlur: () => y(D),
                    onKeyDown: (N) => {
                      N.key === "Enter" ? (N.preventDefault(), y(D)) : N.key === "Escape" && (N.preventDefault(), N.stopPropagation(), O());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${D.name} (${T}, ${D.settings.fps}fps)`, children: D.name }),
                /* @__PURE__ */ n.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  T,
                  " · ",
                  x.toFixed(1),
                  "s"
                ] }),
                l && !w && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${D.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${D.name}` : `Rename ${D.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), K(D);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${D.id}`,
                    title: t === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": t === "zh-CN" ? `复制 ${D.name}` : `Duplicate ${D.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), o(D.id);
                    },
                    children: "⧉"
                  }
                ),
                P && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${D.id}`,
                    title: t === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": t === "zh-CN" ? `删除 ${D.name}` : `Delete ${D.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), p?.(D.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            D.id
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
              onClick: () => o(C),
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
          ),
          h && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: m,
              onClick: h,
              children: m ? t === "zh-CN" ? "重构中…" : "Reframing…" : t === "zh-CN" ? "多画幅" : "Multi-Aspect"
            }
          ),
          g && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-cut-sfx-btn",
              disabled: b,
              onClick: g,
              children: b ? t === "zh-CN" ? "配效中…" : "Scoring…" : t === "zh-CN" ? "卡点配效" : "Cut SFX"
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
  ), [p, v] = c.useState(0), h = a ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    [e, h, t, p, s]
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
        const C = b.actionBubbleZh.startsWith("✓"), I = !m && !C, S = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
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
              I && /* @__PURE__ */ n.jsx(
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
const Ac = 8, Ea = 0.05, ys = 184;
function Ai(e) {
  let t = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (p) => {
    t && e.onMove(p);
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
      } catch (p) {
        e.onCommitError?.(p);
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
  const s = Math.max(1, Gn(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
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
function Vs(e, t, s) {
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
  const l = Vs(t, s, a);
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: Fa(l)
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
        onChange: (p) => o(bn(Number(p.target.value), r))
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
  const o = Vs(t, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${l}%` },
      title: Fa(o)
    }
  );
}), Uc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Vs(t, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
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
  getPlayhead: p,
  selectedClipId: v,
  botPresence: h,
  botActions: m,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: C,
  isPlaying: I = !1,
  isHumanTimelineDragging: S = !1,
  cursorsHidden: E = !1,
  onFlushBotChoreography: V,
  canUndo: G = !1,
  canRedo: K = !1,
  lastTimelineError: y = null,
  nowMs: O,
  onSelectClip: P,
  onScrubPlayhead: D,
  onSplitAtPlayhead: Y,
  onSplitClipAtFrame: w,
  onMoveClip: x,
  onTrimClip: T,
  onRippleDeleteClip: N,
  onCloseTrackGaps: q,
  onSnapCutsToBeats: _,
  onToggleTrackSolo: z,
  onToggleTrackMute: M,
  onToggleTrackLock: U,
  onAddVideoTrack: X,
  onAddAudioTrack: te,
  onInsertMediaClip: ne,
  onUpsertSubtitleCue: le,
  onUndo: he,
  onRedo: H,
  onBeginTimelineTransaction: me,
  onEndTimelineTransaction: ve,
  trackDensity: Ae,
  onChangeTrackDensity: xe,
  isExpanded: dt = !1,
  onToggleExpand: Na,
  onSwitchTimeline: Jn,
  onCreateTimeline: bt,
  onDuplicateTimeline: ca,
  onRenameTimeline: Yn,
  onDeleteTimeline: Fn,
  onImportProjectAsTimeline: jn,
  importingTimelineProject: _n = !1,
  onCutDeadAir: Tn,
  cuttingDeadAir: wt = !1,
  onMultiAspectReframe: gn,
  reframingTimeline: Yt = !1,
  onScoreTimelineSfx: vn,
  scoringTimelineSfx: rn = !1
}) {
  const [at, Rn] = c.useState("select"), [on, $t] = c.useState(!0), [st, cn] = c.useState(1), [Qn, Ca] = c.useState("standard"), On = Ae ?? Qn, Ia = c.useCallback(
    (u) => {
      xe ? xe(u) : Ca(u);
    },
    [xe]
  ), Qt = c.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const A = Math.max(ga, Math.min(va, u)), F = Math.round(A / Ea) * Ea, B = Math.max(ga, Math.min(va, F));
    return Number(B.toFixed(2));
  }, []), [Bn, en] = c.useState(!1), [ln, Mt] = c.useState(null), [Ke, At] = c.useState(
    null
  ), [Te, Ge] = c.useState(null), [Be, We] = c.useState(null), [Pn, la] = c.useState(null), [De, ea] = c.useState(
    () => O ?? Date.now()
  ), ut = c.useRef(null), xn = c.useRef(null), En = c.useRef(null), dn = c.useCallback(
    () => p ? p() : o,
    [p, o]
  ), jt = c.useRef({ zoom: 1, displayTotalFrames: 1 }), Ht = c.useRef(null), it = c.useRef(null), gt = c.useRef(null);
  gt.current = Te;
  const Oe = c.useRef(null);
  Oe.current = Be;
  const rt = c.useRef(
    Dc()
  ), vt = c.useRef(null), mt = c.useRef(null), ta = O ?? De;
  c.useEffect(() => {
    if (O !== void 0 || h.length === 0) return;
    ea(Date.now());
    const u = setInterval(() => {
      ea(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [O, h]), c.useEffect(() => () => {
    vt.current?.dispose(), vt.current = null, Ht.current && clearTimeout(Ht.current), it.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(it.current);
  }, []);
  const xt = c.useCallback((u) => {
    la(u), Ht.current && clearTimeout(Ht.current), Ht.current = setTimeout(() => {
      la(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!y) {
      mt.current = null;
      return;
    }
    y !== mt.current && (mt.current = y, xt(y));
  }, [y, xt]);
  const ye = i.settings.fps, Wt = Do(i, 15), Ee = st < 1 ? Math.max(Wt, Math.round(Wt / st)) : Wt, yt = c.useMemo(
    () => r.reduce((u, A) => u + A.clips.length, 0),
    [r]
  ) === 0, un = c.useMemo(
    () => Oc(r, a),
    [r, a]
  ), tn = c.useMemo(() => Fo(i), [i]), mn = c.useMemo(
    () => tn.filter((u) => u.isDownbeat).map((u) => u.frame),
    [tn]
  ), Ln = c.useMemo(
    () => Zr(i),
    [i]
  ), hn = c.useMemo(
    () => Oo(Ee, ye, st),
    [Ee, ye, st]
  );
  jt.current = { zoom: st, displayTotalFrames: Ee };
  const yn = c.useCallback(
    (u, A) => {
      const F = u.getBoundingClientRect(), B = ut.current?.getBoundingClientRect() ?? null, Z = u.scrollLeft, oe = u.clientWidth > 0 ? u.clientWidth : F.width, ae = B && B.width > 0 ? Math.max(0, B.left - F.left + Z) : ys, Ne = B && B.width > 0 ? B.width : u.scrollWidth > ae ? u.scrollWidth - ae : oe > ae ? Math.max(
        1,
        (A > 1 ? oe * A : oe) - ae
      ) : 0, J = u.scrollWidth > oe ? u.scrollWidth - oe : A > 1 && oe > 0 ? Math.max(0, Math.round(oe * A) - oe) : 0;
      return {
        scrollRect: F,
        rulerRect: B,
        oldScrollLeft: Z,
        viewportWidth: oe,
        gutterWidth: ae,
        trackWidth: Ne,
        maxScrollLeft: J
      };
    },
    []
  ), zn = c.useCallback(
    (u) => {
      const A = xn.current;
      if (!A) return;
      const F = jt.current, B = yn(A, F.zoom);
      if (B.trackWidth <= 0) return;
      let Z;
      if (typeof u == "number" && Number.isFinite(u))
        Z = u;
      else {
        const J = Math.min(
          100,
          Math.max(0, dn().value / Math.max(1, F.displayTotalFrames) * 100)
        ), be = B.scrollRect.left + B.gutterWidth - B.oldScrollLeft + J / 100 * B.trackWidth, _e = B.scrollRect.left + B.gutterWidth, Ve = B.scrollRect.left + B.viewportWidth;
        be >= _e && be <= Ve ? Z = be : Z = _e + Math.max(0, Ve - _e) / 2;
      }
      const oe = Z - B.scrollRect.left - B.gutterWidth, Ne = (B.oldScrollLeft + oe) / B.trackWidth * Math.max(1, F.displayTotalFrames);
      En.current = {
        anchorFrame: Ne,
        anchorViewportOffset: oe,
        gutterWidth: B.gutterWidth
      };
    },
    [yn, dn]
  ), Ut = c.useCallback(
    (u, A) => {
      En.current || zn(A), cn((F) => {
        const B = typeof u == "function" ? u(F) : u;
        return Qt(B);
      });
    },
    [zn, Qt]
  );
  c.useLayoutEffect(() => {
    const u = En.current;
    if (!u) return;
    En.current = null;
    const A = xn.current;
    if (!A) return;
    const F = yn(A, st);
    if (F.trackWidth <= 0) return;
    const Z = u.anchorFrame / Math.max(1, Ee) * F.trackWidth - u.anchorViewportOffset, oe = Math.max(
      0,
      Math.min(F.maxScrollLeft, Math.round(Z))
    );
    A.scrollLeft = oe;
  }, [st, Ee, yn]), c.useEffect(() => {
    const u = xn.current;
    if (!u) return;
    const A = (F) => {
      if (!(F.ctrlKey || F.metaKey)) return;
      F.preventDefault();
      const B = F.deltaY < 0, Z = B ? 1.2 : 1 / 1.2;
      Ut((oe) => {
        let ae = Qt(oe * Z);
        return B && ae <= oe && oe < va ? ae = Qt(oe + Ea) : !B && ae >= oe && oe > ga && (ae = Qt(oe - Ea)), ae;
      }, F.clientX);
    };
    return u.addEventListener("wheel", A, { passive: !1 }), () => {
      u.removeEventListener("wheel", A);
    };
  }, [Qt, Ut]);
  const $n = c.useCallback(
    (u) => {
      const A = u && u > 0 ? u : ut.current?.getBoundingClientRect().width || 960, F = Math.max(1, Ee / Math.max(1, ye));
      return Math.max(10, A / F);
    },
    [Ee, ye]
  ), ot = c.useCallback(
    (u) => {
      const A = [];
      for (const F of r)
        for (const B of F.clips) {
          if (u && B.id === u) continue;
          const Z = B.timelineStart.value, oe = Z + Gn(B, ye);
          A.push(Z, oe);
        }
      return A;
    },
    [r, ye]
  ), Zt = c.useCallback(
    (u, A) => Vr({
      rawFrame: u,
      snappingEnabled: on,
      snapTolerancePx: Ac,
      zoomPxPerSec: $n(A?.laneWidthPx),
      fps: ye,
      playheadFrame: A?.excludePlayhead ? -1 : dn().value,
      clipEdgeFrames: ot(A?.excludeClipId),
      downbeatFrames: mn
    }),
    [
      on,
      $n,
      ye,
      dn,
      ot,
      mn
    ]
  ), nn = c.useCallback(
    (u) => u ? r.find((A) => A.clips.some((F) => F.id === u)) ?? null : null,
    [r]
  ), ct = c.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const F = un.get(u.id)?.shortLabel ?? u.name;
      return xt(
        a === "zh-CN" ? `「${F}」轨道已锁定，请先解锁后再编辑` : `Track "${F}" is locked. Unlock it before editing.`
      ), !0;
    },
    [un, xt, a]
  ), kn = c.useCallback(() => {
    if (!v) return;
    const u = nn(v);
    ct(u) || Y(v);
  }, [v, nn, ct, Y]), Vt = c.useCallback(() => {
    if (!v || !N) return;
    const u = nn(v);
    ct(u) || (N(v), xt(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    N,
    nn,
    ct,
    xt,
    a
  ]), Pe = c.useCallback(() => {
    const u = nn(v), A = u && u.kind === "video" ? u : r.find((F) => F.kind === "video") ?? r[0];
    A && (ct(A) || q(A.id));
  }, [v, nn, r, ct, q]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const u = (A) => {
      if (Fc(A.target)) return;
      const F = A.key.toLowerCase();
      if ((A.metaKey || A.ctrlKey) && F === "b") {
        A.preventDefault(), kn();
        return;
      }
      if (!(A.metaKey || A.ctrlKey || A.altKey)) {
        if (A.shiftKey && F === "z") {
          A.preventDefault(), cn(1);
          return;
        }
        if (F === "a" || F === "v") {
          A.preventDefault(), Rn("select"), Mt(null);
          return;
        }
        if (F === "b") {
          A.preventDefault(), Rn("blade");
          return;
        }
        if (F === "n") {
          A.preventDefault(), $t((B) => !B);
          return;
        }
        (A.key === "Delete" || A.key === "Backspace") && v && N && (A.preventDefault(), Vt());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    kn,
    Vt,
    v,
    N
  ]);
  const Kt = c.useCallback(
    (u, A) => {
      const F = Math.max(1, A.width), B = Math.min(1, Math.max(0, (u - A.left) / F)), Z = Math.min(Wt, Math.round(B * Ee)), oe = Zt(Z, {
        excludePlayhead: !0,
        laneWidthPx: F
      });
      At(oe.guideFrame), D(bn(oe.frame, ye));
    },
    [Wt, Ee, Zt, D, ye]
  ), Nn = (u) => {
    if (u.button !== 0) return;
    const A = ut.current;
    if (!A) return;
    u.preventDefault(), vt.current?.dispose(), vt.current = null;
    let F = null;
    const B = () => {
      it.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(it.current), it.current = null), F = null;
    }, Z = () => {
      it.current = null, !(F === null || !ut.current) && (Kt(F, ut.current.getBoundingClientRect()), F = null);
    }, oe = Ai({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: me,
      onEndTransaction: () => {
        vt.current = null, ve?.();
      },
      onMove: (ae) => {
        F = ae.clientX, typeof requestAnimationFrame == "function" ? it.current === null && (it.current = requestAnimationFrame(Z)) : Z();
      },
      onCommit: () => {
        const ae = F;
        B(), ae !== null && ut.current && Kt(ae, ut.current.getBoundingClientRect()), At(null);
      },
      onAbort: () => {
        B(), At(null);
      },
      onCommitError: (ae) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", ae);
      }
    });
    vt.current = oe;
    try {
      const ae = A.getBoundingClientRect();
      Kt(u.clientX, ae);
    } catch (ae) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", ae), oe.dispose();
    }
  }, kt = (u, A, F, B) => {
    if (u.button !== 0 || at === "blade" && A === "move" || (u.stopPropagation(), ct(F))) return;
    vt.current?.dispose(), vt.current = null;
    const oe = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), ae = Math.max(1, oe?.width ?? 960), Ne = B.timelineStart.value, J = Math.max(1, Gn(B, ye)), be = Ne + J, _e = Math.max(0, B.sourceRange.startTime.value), Ve = Pc(B, ye);
    let Ct = 0, Tt;
    if (F.kind === "video" || F.kind === "subtitle")
      for (const fe of F.clips) {
        if (fe.id === B.id) continue;
        const ce = fe.timelineStart.value, de = ce + Gn(fe, ye);
        de <= Ne && de > Ct && (Ct = de), ce >= be && (Tt === void 0 || ce < Tt) && (Tt = ce);
      }
    P(B.id);
    const Ft = {
      kind: A,
      clipId: B.id,
      sourceTrackId: F.id,
      sourceTrackKind: F.kind,
      startClientX: u.clientX,
      origStartFrame: Ne,
      origDurationFrames: J,
      origSourceInFrame: _e,
      mediaDurationFrames: Ve,
      minNeighborStartFrame: Ct,
      maxNeighborEndFrame: Tt,
      laneWidthPx: ae,
      currentStartFrame: Ne,
      currentDurationFrames: J,
      targetTrackId: F.id,
      targetTrackKind: F.kind,
      deltaFrames: 0
    };
    Ge(Ft), gt.current = Ft;
    const Ye = (fe) => {
      const ce = gt.current;
      if (!ce) return;
      const de = fe.clientX - ce.startClientX, Le = Math.round(de / ce.laneWidthPx * Ee);
      if (ce.kind === "move") {
        const Ie = Math.max(0, ce.origStartFrame + Le), $e = Zt(Ie, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        });
        At($e.guideFrame);
        let ft = ce.targetTrackId, et = ce.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Wn = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const da of Wn) {
            const qe = da.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (qe) {
              const Cn = r.find((tt) => tt.id === qe);
              Cn && (ft = Cn.id, et = Cn.kind);
              break;
            }
          }
        }
        const pt = {
          ...ce,
          currentStartFrame: $e.frame,
          targetTrackId: ft,
          targetTrackKind: et,
          deltaFrames: $e.frame - ce.origStartFrame
        };
        gt.current = pt, Ge(pt);
      } else if (ce.kind === "trim-in") {
        const Ie = ce.origStartFrame + Le, $e = Zt(Ie, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), ft = ri({
          edge: "in",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: ce.origStartFrame + ce.origDurationFrames,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: $e.frame,
          fps: ye,
          minStartFrame: ce.minNeighborStartFrame
        });
        At($e.snapped ? ft.clampedFrame : null);
        const et = {
          ...ce,
          currentStartFrame: ft.nextStartFrame,
          currentDurationFrames: ft.nextEndFrame - ft.nextStartFrame,
          deltaFrames: ft.nextStartFrame - ce.origStartFrame
        };
        gt.current = et, Ge(et);
      } else {
        const Ie = ce.origStartFrame + ce.origDurationFrames, $e = Ie + Le, ft = Zt($e, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), et = ri({
          edge: "out",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: Ie,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: ft.frame,
          fps: ye,
          maxEndFrame: ce.maxNeighborEndFrame
        });
        At(ft.snapped ? et.clampedFrame : null);
        const pt = {
          ...ce,
          currentDurationFrames: et.nextEndFrame - et.nextStartFrame,
          deltaFrames: et.nextEndFrame - Ie
        };
        gt.current = pt, Ge(pt);
      }
    }, Qe = Ai({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: me,
      onEndTransaction: () => {
        vt.current = null, ve?.();
      },
      onMove: Ye,
      onAbort: () => {
        gt.current = null, Ge(null), At(null);
      },
      onCommit: () => {
        const fe = gt.current;
        if (gt.current = null, Ge(null), At(null), !!fe)
          if (fe.kind === "move") {
            const ce = r.find(
              (de) => de.id === fe.targetTrackId
            );
            ce && ce.kind !== fe.sourceTrackKind ? xt(
              a === "zh-CN" ? `「${Di(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${ce.kind} track`
            ) : ce && ce.locked ? ct(ce) : x && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && x(
              fe.clipId,
              fe.targetTrackId,
              bn(fe.currentStartFrame, ye)
            );
          } else fe.kind === "trim-in" && T ? fe.deltaFrames !== 0 && T(
            fe.clipId,
            "in",
            bn(fe.deltaFrames, ye)
          ) : fe.kind === "trim-out" && T && fe.deltaFrames !== 0 && T(
            fe.clipId,
            "out",
            bn(fe.deltaFrames, ye)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), xt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    vt.current = Qe;
  }, L = (u, A) => {
    const F = A.timelineStart.value, B = Math.max(1, Gn(A, ye)), Z = F + B, ae = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Ne;
    if (ae && ae.width > 0) {
      const _e = Math.min(
        1,
        Math.max(0, (u.clientX - ae.left) / ae.width)
      );
      Ne = Math.round(_e * Ee);
    } else
      Ne = Math.round(F + B / 2);
    const J = Zt(Ne, {
      excludeClipId: A.id,
      laneWidthPx: ae?.width
    }), be = ii(ye);
    return B >= be * 2 ? Math.min(Z - be, Math.max(F + be, J.frame)) : Math.min(Z - 1, Math.max(F + 1, J.frame));
  }, Nt = (u, A, F) => {
    if (at === "blade") {
      if (u.stopPropagation(), ct(A)) return;
      const B = F.timelineStart.value, Z = Math.max(1, Gn(F, ye)), oe = B + Z, ae = ii(ye), Ne = ln && ln.clipId === F.id ? ln.frame : L(u, F);
      if (Z < ae * 2 || Ne - B < ae || oe - Ne < ae) {
        xt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${ae} 帧` : `Cannot split: both resulting segments must be at least ${ae} frames`
        ), Mt(null);
        return;
      }
      w ? w(F.id, Ne) : (D(bn(Ne, ye)), Y(F.id)), Mt(null);
      return;
    }
    P(F.id);
  }, Hn = (u, A, F) => {
    if (!ne) return;
    const B = u.kind === "audio" ? "audio" : "video", Z = A ? r.find((ae) => ae.id === A) : (() => {
      const ae = r.filter((J) => J.kind === B);
      return ae.find((J) => !J.locked) ?? ae[0];
    })();
    if (!Z) return;
    if (Z.kind !== B) {
      xt(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Di(Z.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (ct(Z)) return;
    ne(Z.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: F ?? dn().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ye * 4)),
      mode: "insert"
    });
    const oe = un.get(Z.id);
    xt(
      a === "zh-CN" ? `已将素材插入到 ${oe?.shortLabel ?? Z.name}` : `Inserted media onto ${oe?.shortLabel ?? Z.name}`
    );
  }, An = (u, A) => {
    u.preventDefault();
    const F = u.dataTransfer?.getData("application/x-ovs-media");
    if (F)
      try {
        const B = JSON.parse(F), Z = u.currentTarget.getBoundingClientRect(), oe = Z.width > 0 ? Math.min(1, Math.max(0, (u.clientX - Z.left) / Z.width)) : 0, ae = Math.round(oe * Ee);
        Hn(B, A.id, ae);
      } catch {
      }
  }, Dt = c.useCallback(() => {
    const u = Oe.current;
    if (!u || !le) {
      Oe.current = null, We(null);
      return;
    }
    const A = u.text.trim();
    if (!A) {
      Oe.current = null, We(null);
      return;
    }
    const F = Math.max(0, Math.round(u.startFrame)), B = Math.max(F + 1, Math.round(u.endFrame));
    Oe.current = null, We(null), le(u.trackId, u.clipId, {
      id: u.cueId,
      range: si(
        bn(F, ye),
        bn(B - F, ye)
      ),
      text: A
    });
  }, [le, ye]), fn = c.useCallback(() => {
    Oe.current = null, We(null);
  }, []), Ue = (u) => {
    if (ct(u) || !le) return;
    const A = u.clips[0];
    if (!A) return;
    const F = Math.max(0, dn().value), B = Math.max(12, Math.round(ye * 2)), Z = `cue_custom_${Date.now().toString(36).slice(-5)}`, oe = {
      id: Z,
      range: si(
        bn(F, ye),
        bn(B, ye)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    le(u.id, A.id, oe), rt.current.open();
    const ae = {
      trackId: u.id,
      clipId: A.id,
      cueId: Z,
      text: oe.text,
      startFrame: F,
      endFrame: F + B
    };
    Oe.current = ae, We(ae);
  }, qt = h.filter(
    (u) => dr(u, ta)
  ), an = c.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Ze = c.useMemo(
    () => new Set(C ?? []),
    [C]
  ), Xe = (u, A) => {
    if (E)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const F = an.has(u), B = k === u, Z = Ze.has(u);
    return F && !B && !Z ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : B ? {
      choreoState: "active",
      choreoClass: A ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : Z ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : A ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, ht = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : qt.find((u) => u.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (E || I || S || Te !== null)
      return;
    const u = xn.current;
    if (!u || !ht || !ht.startsWith("clip:")) return;
    const A = ht.replace(/"/g, '\\"'), F = u.querySelector(
      `[data-ovs-target="${A}"]`
    );
    if (!F) return;
    const B = u.getBoundingClientRect(), Z = F.getBoundingClientRect();
    if (B.width <= 0 || Z.width <= 0) return;
    const oe = B.left + ys + 12, ae = B.right - 12;
    if (Z.left >= oe && Z.right <= ae)
      return;
    const Ne = Math.max(
      80,
      B.width - ys
    ), J = Z.left < oe ? Z.left - oe - Ne * 0.2 : Z.right - ae + Ne * 0.2, be = Math.max(0, u.scrollLeft + J);
    if (typeof u.scrollTo == "function") {
      const _e = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      u.scrollTo({
        left: be,
        behavior: _e ? "auto" : "smooth"
      });
    } else
      u.scrollLeft = be;
  }, [
    ht,
    E,
    I,
    S,
    Te
  ]);
  const Gt = m.slice(-3).reverse(), Me = Gt.length > 0 ? Gt.map((u) => ({
    id: u.id,
    name: oa[u.role].displayNameZh,
    color: oa[u.role].colorHex,
    text: u.summaryZh
  })) : qt.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Je = (u) => qt.find((A) => A.targetAnchor === u) ?? null, pe = (u) => {
    const A = Bo(u.id, 36), F = A.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${F} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: A.map((B, Z) => {
          const oe = Math.max(2, B * 12);
          return /* @__PURE__ */ n.jsx(
            "rect",
            {
              x: Z * 4 + 0.5,
              y: (14 - oe) / 2,
              width: 2.5,
              height: oe,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Z
          );
        })
      }
    );
  }, ke = c.useCallback(() => {
    (an.size > 0 || k !== null || Ze.size > 0 || Object.keys(g ?? {}).length > 0) && V?.();
  }, [
    an,
    k,
    Ze,
    g,
    V
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${at === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": at,
      "data-snapping-enabled": on ? "true" : "false",
      "data-track-density": On,
      onPointerDownCapture: ke,
      onMouseDownCapture: ke,
      style: {
        "--aio-track-row-height": `${br[On]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          $c,
          {
            locale: a,
            project: i,
            importingProject: _n,
            onSwitchTimeline: Jn,
            onCreateTimeline: bt,
            onDuplicateTimeline: ca,
            onRenameTimeline: Yn,
            onDeleteTimeline: Fn,
            onImportProjectAsTimeline: jn,
            onMultiAspectReframe: gn,
            reframingTimeline: Yt,
            onScoreTimelineSfx: vn,
            scoringTimelineSfx: rn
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
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: Me.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Me.map((u) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Pn && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Pn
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
                    Rn("select"), Mt(null);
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
                  onClick: () => Rn("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${on ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": on,
                title: "磁吸对齐开关 (N)",
                onClick: () => $t((u) => !u),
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
                disabled: yt || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: kn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: yt || !v || !N,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Vt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: yt,
                onClick: Pe,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: yt,
                onClick: _,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!wt || !Tn || !r.some(
                  (u) => (u.kind === "audio" || u.kind === "video") && u.clips.some(
                    (A) => A.enabled && A.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(A.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => Tn?.(),
                children: wt ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ n.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !G || !he,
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
                disabled: !K || !H,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => H?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Bn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Bn,
                onClick: () => en((u) => !u),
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
                getPlayhead: p,
                totalFrames: Wt,
                fps: ye,
                onScrubPlayhead: D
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
                    className: `aio-density-btn ${On === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": On === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => Ia(u.id),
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
                  disabled: st <= ga,
                  onClick: () => Ut((u) => vi(u, "out")),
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
                  min: ga,
                  max: va,
                  step: Ea,
                  value: st,
                  onChange: (u) => Ut(Number(u.target.value))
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
                  disabled: st >= va,
                  onClick: () => Ut((u) => vi(u, "in")),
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
                  onClick: () => cn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${dt ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": dt,
                title: dt ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Na?.(),
                children: dt ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Bn && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: Ln.map((u) => {
            const A = Ja(u.label), F = (u.durationFrames / Math.max(1, ye)).toFixed(1);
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
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: A }),
                  /* @__PURE__ */ n.jsxs("span", { className: "aio-media-bin-dur", children: [
                    F,
                    "s"
                  ] }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => Hn(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        yt && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: xn, children: /* @__PURE__ */ n.jsxs(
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
                      disabled: !X,
                      onClick: () => X?.(),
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
                    ref: ut,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Wt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: Nn,
                    children: [
                      hn.map((u) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Ke !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ke / Math.max(1, Ee) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        Wc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: p,
                          displayTotalFrames: Ee,
                          rulerRef: ut
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const A = un.get(u.id), F = A?.anchor ?? `track:${u.id}`, B = A?.shortLabel ?? u.name, Z = Je(F), oe = Te !== null && Te.kind === "move" && Te.targetTrackId === u.id && Te.sourceTrackId !== u.id, ae = g?.[u.id], Ne = Xe(
                  u.id,
                  ae !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${oe ? "aio-track-drop-target" : ""} ${Ne.choreoClass}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": F,
                    "data-choreo-state": Ne.choreoState,
                    "data-ovs-choreo-entering": ae !== void 0 ? "true" : void 0,
                    style: Z || ae !== void 0 || Ne.isMaskedPending ? {
                      ...Ne.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...Z ? {
                        boxShadow: `inset 0 0 0 1.5px ${Z.colorHex}`,
                        background: `${Z.colorHex}12`
                      } : {},
                      ...ae !== void 0 ? { "--stagger-index": ae } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: B }),
                          Z && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${F}`,
                              style: { background: Z.colorHex },
                              children: Z.displayNameZh.split(" ")[0]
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
                              onClick: () => Ue(u),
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
                              onClick: () => U(u.id),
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
                          onDragOver: (J) => J.preventDefault(),
                          onDrop: (J) => An(J, u),
                          onMouseLeave: () => {
                            ln?.trackId === u.id && Mt(null);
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
                            tn.filter((J) => J.isDownbeat).map((J) => {
                              const be = Math.min(
                                100,
                                J.frame / Math.max(1, Ee) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${be}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${J.id}`
                              );
                            }),
                            Ke !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ke / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            ln && ln.trackId === u.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, ln.frame / Math.max(1, Ee) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              Uc,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: l,
                                getPlayhead: p,
                                displayTotalFrames: Ee
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (J) => J.subtitleCues.map((be) => {
                                const _e = be.range.startTime.value, Ve = Math.max(1, be.range.duration.value), Ct = _e / Math.max(1, Ee) * 100, Tt = Math.max(
                                  8,
                                  Ve / Math.max(1, Ee) * 100
                                ), Ft = Be !== null && Be.cueId === be.id, Ye = g?.[be.id], Qe = `clip:${be.id}`, fe = Je(Qe), ce = Xe(
                                  be.id,
                                  Ye !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ft ? "aio-subtitle-editing" : ""} ${ce.choreoClass}`,
                                    "data-testid": `subtitle-cue-${be.id}`,
                                    "data-ovs-target": Qe,
                                    "data-choreo-state": ce.choreoState,
                                    "data-ovs-choreo-entering": Ye !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ct}%`,
                                      width: `${Tt}%`,
                                      opacity: ce.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                      ...ce.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...fe ? {
                                        borderColor: fe.colorHex,
                                        boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                      } : {},
                                      ...Ye !== void 0 ? { "--stagger-index": Ye } : {}
                                    },
                                    onClick: () => P(J.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), ct(u)) return;
                                      rt.current.open();
                                      const Le = {
                                        trackId: u.id,
                                        clipId: J.id,
                                        cueId: be.id,
                                        text: be.text,
                                        startFrame: _e,
                                        endFrame: _e + Ve
                                      };
                                      Oe.current = Le, We(Le);
                                    },
                                    children: Ft ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const Le = de.relatedTarget, Ie = !!(Le && de.currentTarget.contains(Le));
                                          rt.current.handleBlur(
                                            Ie,
                                            Dt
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
                                              value: Be.text,
                                              onChange: (de) => {
                                                const Le = de.target.value;
                                                We((Ie) => {
                                                  const $e = Ie ? { ...Ie, text: Le } : null;
                                                  return Oe.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), rt.current.handleKeyDown(
                                                  de.key,
                                                  Dt,
                                                  fn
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
                                              value: Be.startFrame,
                                              onChange: (de) => {
                                                const Le = Number(de.target.value);
                                                We((Ie) => {
                                                  const $e = Ie ? { ...Ie, startFrame: Le } : null;
                                                  return Oe.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), rt.current.handleKeyDown(
                                                  de.key,
                                                  Dt,
                                                  fn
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
                                              value: Be.endFrame,
                                              onChange: (de) => {
                                                const Le = Number(de.target.value);
                                                We((Ie) => {
                                                  const $e = Ie ? { ...Ie, endFrame: Le } : null;
                                                  return Oe.current = $e, $e;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), rt.current.handleKeyDown(
                                                  de.key,
                                                  Dt,
                                                  fn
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
                                                rt.current.handleExplicitSave(
                                                  Dt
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
                                        children: be.text
                                      }
                                    )
                                  },
                                  be.id
                                );
                              })
                            ) : u.clips.map((J) => {
                              const be = Te?.clipId === J.id, _e = be ? Te.currentStartFrame : J.timelineStart.value, Ve = be ? Te.currentDurationFrames : Math.max(1, Gn(J, ye)), Ct = _e / Math.max(1, Ee) * 100, Tt = Math.max(
                                4,
                                Ve / Math.max(1, Ee) * 100
                              ), Ft = J.id === v, Ye = `clip:${J.id}`, Qe = Je(Ye), fe = g?.[J.id], ce = Xe(
                                J.id,
                                fe !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ft,
                                  "data-testid": `timeline-clip-${J.id}`,
                                  "data-clip-start-frame": _e,
                                  "data-clip-duration-frames": Ve,
                                  "data-ovs-target": Ye,
                                  "data-choreo-state": ce.choreoState,
                                  "data-ovs-choreo-entering": fe !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Bc(u.kind)} ${Ft ? "clip-selected" : ""} ${be ? "clip-dragging" : ""} ${ce.choreoClass}`,
                                  style: {
                                    left: `${Ct}%`,
                                    width: `${Tt}%`,
                                    opacity: ce.isMaskedPending ? 0 : u.muted ? 0.45 : 1,
                                    ...ce.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...Qe ? {
                                      borderColor: Qe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Qe.colorHex}`
                                    } : {},
                                    ...fe !== void 0 ? { "--stagger-index": fe } : {}
                                  },
                                  onPointerDown: (de) => kt(de, "move", u, J),
                                  onMouseMove: (de) => {
                                    if (at !== "blade" || u.locked) return;
                                    const Le = L(de, J);
                                    Mt({
                                      trackId: u.id,
                                      clipId: J.id,
                                      frame: Le
                                    });
                                  },
                                  onClick: (de) => Nt(de, u, J),
                                  onKeyDown: (de) => {
                                    (de.key === "Enter" || de.key === " ") && (de.preventDefault(), P(J.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${J.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (de) => kt(de, "trim-in", u, J)
                                      }
                                    ),
                                    J.transitionIn && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${J.id}`,
                                        title: `入场转场 · ${J.transitionIn.presetId} (${J.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          J.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ n.jsx("span", { className: "clip-name", children: J.name }),
                                      J.mathExplainer && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${J.id}`,
                                          title: `公式与架构动效 · ${J.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      J.motion3D && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${J.id}`,
                                          title: `3D 动效 · ${J.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!J.metadata?.programmaticMotion && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${J.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Qe && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${J.id}`,
                                          style: { background: Qe.colorHex },
                                          children: Qe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && pe(J),
                                    J.transitionOut && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${J.id}`,
                                        title: `出场转场 · ${J.transitionOut.presetId} (${J.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          J.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    be && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Lc(Te.deltaFrames, ye)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${J.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (de) => kt(de, "trim-out", u, J)
                                      }
                                    )
                                  ]
                                },
                                J.id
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
  const i = e === "zh-CN", r = t.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [l, p] = c.useState(() => o.toFixed(2)), [v, h] = c.useState(!1);
  return c.useEffect(() => {
    v || p(o.toFixed(2));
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
                  p(g);
                  const b = Number.parseFloat(g);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  h(!1);
                  const m = Number.parseFloat(l);
                  if (Number.isFinite(m) && m > 0) {
                    const g = Math.min(1e3, Math.max(0.01, m));
                    a(g), p(g.toFixed(2));
                  } else
                    p(o.toFixed(2));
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
                  h(!1), p(m.toFixed(2)), a(m);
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
  errorMessage: p,
  actionPending: v = !1,
  onSelectOption: h,
  onFreeformReply: m,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: k
}) {
  const [C, I] = c.useState(""), [S, E] = c.useState({}), [V, G] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), K = c.useRef(!0), y = c.useRef(!1), [O, P] = c.useState(!1);
  c.useEffect(() => (K.current = !0, () => {
    K.current = !1;
  }), []);
  const D = Kc[t.triggerKind], Y = i ?? Kr, w = [...t.options].sort((M, U) => M.recommended && !U.recommended ? -1 : !M.recommended && U.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((M, U) => {
      const X = S[U.stepId], te = X?.enabledByUser ?? U.enabledByUser, ne = !!X?.downgradeToLocal;
      return !te || ne || U.routeTier !== "external_paid_hero" ? M : M + U.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, T = (M) => {
    M.preventDefault();
    const U = C.trim();
    U && (m(t, U), I(""));
  }, N = a?.candidates[0] ?? null, q = Ja(t.pausedNodeId), _ = new Set(o), z = (r ?? []).filter(
    (M) => !_.has(M.auditId)
  );
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `needs-me-card ${D.toneClass}`,
      "data-testid": `needs-me-card-${t.triggerKind}`,
      "data-decision-id": t.decisionId,
      "data-paused-node": t.pausedNodeId,
      "data-orca-needs-you-sync": t.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": D.badgeZh,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? D.badgeZh : D.badgeEn }),
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${q}` : `Paused: ${q}` })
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
                const U = S[M.stepId], X = U?.enabledByUser ?? M.enabledByUser, te = !!U?.downgradeToLocal, ne = qc(M, te);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${X ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: X,
                            onChange: (le) => E((he) => ({
                              ...he,
                              [M.stepId]: {
                                ...he[M.stepId],
                                enabledByUser: le.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ n.jsx("span", { className: "needs-me-step-label", children: M.labelZh })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${ne.cls}`, children: ne.label }),
                        M.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => E((le) => ({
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
            onChangeCeilingUsd: G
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
              N && a.status !== "all_fail_qc" && /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ n.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ n.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    N.score.weightedTotal,
                    " 分"
                  ] }),
                  g && /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${l === N.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => g(
                        N.candidateId,
                        N.patchPayload
                      ),
                      children: l === N.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: N.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: N.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: N.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: N.score.narrativeIntegrityScore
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
              /* @__PURE__ */ n.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((M, U) => /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${M.origin}`,
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      U + 1,
                      " ",
                      M.origin === "hybrid_merged" ? "融合最优" : M.authorBotIds.map((X) => Ja(X)).join(" + "),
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
                        checked: Y.mode === "authorized_bot_auto",
                        onChange: (M) => b(M.target.checked)
                      }
                    ),
                    /* @__PURE__ */ n.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      Y.mode === "authorized_bot_auto" ? `开启 · >=${Y.minOutcomeScore}分且领先+${Y.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              z.length > 0 && k && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: z.slice(-2).map((M, U) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "仲裁记录 #",
                  U + 1,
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
        p && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${t.decisionId}`,
            children: p
          }
        ),
        /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: w.map((M) => {
          const U = t.providerBudgetRequest, te = !!U && M.actionType === "approve_plan" ? U?.pricingUnknown ? `允许并预留 $${V.toFixed(2)} 上限${M.recommended ? "（推荐）" : ""}` : Math.abs(V - (U?.recommendedCeilingUsd ?? 0)) < 1e-3 ? M.labelZh : `确认生成（上限 $${V.toFixed(2)}）${M.recommended ? "（推荐）" : ""}` : M.labelZh;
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
                const ne = t.providerBudgetRequest && M.actionType === "approve_plan" ? {
                  ...M,
                  payload: {
                    ...M.payload,
                    maxBudgetCeilingUsd: V
                  }
                } : M;
                y.current = !0;
                const le = h(
                  t,
                  ne,
                  S
                );
                le && typeof le.then == "function" ? (P(!0), le.finally(() => {
                  y.current = !1, K.current && P(!1);
                }).catch(() => {
                })) : y.current = !1;
              },
              children: te
            },
            M.optionId
          );
        }) }),
        t.allowFreeformReply && /* @__PURE__ */ n.jsxs("form", { className: "needs-me-reply-form", onSubmit: T, children: [
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${t.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: C,
              onChange: (M) => I(M.target.value)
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
const ks = {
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
  const [r, o] = c.useState([]), [l, p] = c.useState(""), [v, h] = c.useState(!1), m = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const C = Xc(t.resolvedAtIso), I = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${m}`,
        "data-needme-source": t.source,
        children: [
          /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: ks[t.source] }),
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
                I,
                C ? ` · ${C}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (C, I) => {
    const S = C.trim();
    if (!(!S || g || !i)) {
      h(!0);
      try {
        await i(t, S, I);
      } finally {
        h(!1);
      }
    }
  }, k = [...t.options ?? []].sort((C, I) => C.recommended && !I.recommended ? -1 : !C.recommended && I.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${m}`,
      "data-needme-source": t.source,
      "aria-label": ks[t.source],
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: ks[t.source] }),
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
            const I = r.includes(C.optionId);
            return /* @__PURE__ */ n.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: I,
                  disabled: g,
                  "data-testid": `native-needs-me-checkbox-${C.optionId}`,
                  onChange: (S) => {
                    const E = S.target.checked;
                    o(
                      (V) => E ? [...V, C.optionId] : V.filter((G) => G !== C.optionId)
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
                const C = k.filter((I) => r.includes(I.optionId)).map((I) => I.label);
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
              const I = l.trim();
              I && (p(""), b(I));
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
                  onChange: (C) => p(C.target.value)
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
function ka(e, t = 0, s) {
  if (t >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? r.push(m) : e[m] === ")" && r.length && (i[r.pop()] = m);
  const o = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), p = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], l[m] = !a[m] && e[m] === "*" ? m : l[m + 1], p[m] = !a[m] && e[m] === "]" ? m : p[m + 1];
  const v = [];
  let h = 0;
  for (let m = 0; m < e.length; m++) {
    let g, b;
    if (a[m + 1])
      b = m + 1, g = e[b];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      b = o[m + 1], g = /* @__PURE__ */ n.jsx("code", { children: e.slice(m + 1, b) }, m);
    else if (e[m] === "!" && e[m + 1] === "[") {
      const k = p[m + 2];
      if (k <= m + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = e.slice(m + 2, k).trim();
      let I = e.slice(k + 2, b).trim();
      if (I.startsWith("<") && I.includes(">"))
        I = I.slice(1, I.indexOf(">")).trim();
      else {
        const E = /\s+["']/.exec(I);
        E && (I = I.slice(0, E.index).trim());
      }
      const S = yr(I);
      g = S ? /* @__PURE__ */ n.jsx(
        "img",
        {
          className: "ovs-chat-md-image",
          src: S,
          alt: C,
          loading: "lazy",
          onClick: s?.onImageClick ? () => s.onImageClick(S, C) : void 0
        },
        m
      ) : /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-md-blocked-img", children: C || "未授权媒体" }, m);
    } else if (e[m] === "[") {
      const k = p[m + 1];
      if (k <= m + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = Jc(e.slice(k + 2, b)), I = ka(e.slice(m + 1, k), t + 1, s);
      g = C ? /* @__PURE__ */ n.jsx("a", { href: C, target: "_blank", rel: "noopener noreferrer", children: I }, m) : /* @__PURE__ */ n.jsx(c.Fragment, { children: I }, m);
    } else if (e[m] === "*") {
      const k = e[m + 1] === "*", C = m + (k ? 2 : 1), I = l[C] ?? 0;
      if (I <= C || k && e[I + 1] !== "*") continue;
      const S = ka(e.slice(C, I), t + 1, s);
      b = I + (k ? 1 : 0), g = k ? /* @__PURE__ */ n.jsx("strong", { children: S }, m) : /* @__PURE__ */ n.jsx("em", { children: S }, m);
    } else continue;
    v.push(e.slice(h, m), g), h = b + 1, m = b;
  }
  return v.push(e.slice(h)), v;
}
const kr = /^\s*```/, Nr = /^\s*(#{1,6})\s+(.+)$/, Fs = /^\s*([-*]|(\d+)\.)\s+(.+)$/, $a = /^\s*>\s?/, Oi = (e) => kr.test(e) || Nr.test(e) || Fs.test(e) || $a.test(e);
function Os(e) {
  const t = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < t.length; i++)
    t[i] === "\\" ? i++ : t[i] === "|" && (i > 0 && s.push(t.slice(a, i).trim()), a = i + 1);
  return a < t.length && s.push(t.slice(a).trim()), s;
}
function Yc(e, t) {
  if (!e.includes("|") || !t?.includes("-")) return;
  const s = Os(e), a = Os(t);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Bi = (e, t) => ka(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Pi(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    ka(s, 0, t)
  ] }, a));
}
function Bs({
  text: e,
  onImageClick: t,
  className: s
}) {
  const a = t ? { onImageClick: t } : void 0, i = e.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, p = i[o++];
    if (!p.trim()) continue;
    const v = p.match(Nr), h = p.match(Fs), m = Yc(p, i[o]);
    if (kr.test(p)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: ka(v[2], 0, a) }, l));
    } else if (h) {
      const g = h[2] !== void 0, b = [h[3]];
      for (; ; ) {
        const C = i[o]?.match(Fs);
        if (!C || g !== (C[2] !== void 0)) break;
        b.push(C[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(k, { start: g ? Number(h[2]) : void 0, children: b.map((C, I) => /* @__PURE__ */ n.jsx("li", { children: ka(C, 0, a) }, I)) }, l));
    } else if ($a.test(p)) {
      const g = [p.replace($a, "")];
      for (; o < i.length && $a.test(i[o]); ) g.push(i[o++].replace($a, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Pi(g, a) }, l));
    } else if (m) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Oi(i[o]); )
        g.push(Os(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: m.cells.map((b, k) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: m.align[k] }, children: Bi(b, a) }, k)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((b, k) => /* @__PURE__ */ n.jsx("tr", { children: m.cells.map((C, I) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: m.align[I] }, children: Bi(b[I] ?? "", a) }, I)) }, k)) })
      ] }) }, l));
    } else {
      const g = [p];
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
  const { report: o } = e, [l, p] = c.useState(!1), [v, h] = c.useState(!1), [m, g] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [b, k] = c.useState(!1), [C, I] = c.useState(null), S = m ?? e.contactSheetPreviewDataUrl, E = async () => {
    const y = !l;
    if (p(y), I(null), y && !S && s && (e.videoPath || e.contactSheetPngPath)) {
      k(!0);
      try {
        const O = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        O && O.startsWith("data:image/png;base64,") && g(O);
      } catch (O) {
        I(
          O instanceof Error ? O.message : "接触表预览加载失败。"
        );
      } finally {
        k(!1);
      }
    }
  }, V = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", G = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", K = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
            /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-gate-label", children: G })
          ] }),
          /* @__PURE__ */ n.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-dim-grid", children: qr.map((y) => {
          const O = Gr[y], P = o.dimensions[y];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${P.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: O.labelZh }),
                /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  P.earnedPoints,
                  "/",
                  P.maxPoints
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
              onClick: () => void E(),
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
              S ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: S,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: K ? `已生成本地 1920x1080 接触表（${K}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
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
const tl = /(https?:\/\/)[^/@\s]+@/gi, nl = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Ns = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, al = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function ya(e) {
  if (!e) return;
  let t = e.replace(tl, "$1[redacted]@").replace(nl, "[redacted]");
  Ns.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = Ns.exec(t)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < t.length) {
      const l = t[o];
      if (l === '"' || l === "'")
        for (o += 1; o < t.length; ) {
          const p = t[o];
          if (p === "\r" || p === `
`) break;
          if (p === "\\") {
            o += o + 1 < t.length && t[o + 1] !== "\r" && t[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, p === l) break;
        }
      else
        for (; o < t.length && !/[\s,;}\]"']/.test(t[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), Ns.lastIndex = o;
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
function ba(e) {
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
    const r = il(i.durationMs), o = ya(i.argsPreview), l = ya(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), p = (o && o !== "[path]" ? o : l) || o, v = ya(i.outputPreview);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx(Bs, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          ya(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ n.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ n.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        p && /* @__PURE__ */ n.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: p }),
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
], Cs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ul = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ml(e) {
  return oa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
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
  guardrailMessage: p,
  permissionMode: v = "ask_before_generating",
  budgetGuard: h = eo,
  costLedger: m = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: I = [],
  autoApprovePolicy: S,
  conflictAuditLog: E = [],
  rolledBackAuditIds: V = [],
  initialCostLedgerOpen: G = !1,
  roomTitle: K = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: P = !1,
  discoveredBots: D,
  defaultResponderBotId: Y = "director-bot",
  roomMessages: w = [],
  harnessManifest: x,
  continueInOrcaNote: T = null,
  orcaDispatchFeedback: N,
  projectName: q = "未命名工程",
  environments: _ = [],
  activeEnvironmentId: z = "local",
  onSelectEnvironment: M,
  installedEngines: U = [],
  loadingEngines: X = !1,
  engineModels: te = [],
  loadingModels: ne = !1,
  selectedAgentId: le = null,
  selectedModelId: he = null,
  selectedEffort: H = null,
  onSelectEngine: me,
  onSelectModel: ve,
  onSelectEffort: Ae,
  memberSessions: xe = [],
  activeSessionId: dt = null,
  loadingSessions: Na = !1,
  onOpenSessionsPopover: Jn,
  onSelectSession: bt,
  onCreateNewSession: ca,
  onRenameSession: Yn,
  mentionOnlyMode: Fn = !1,
  onToggleMentionOnlyMode: jn,
  onSteerNowMessage: _n,
  onResolveRuntimeApproval: Tn,
  onRecoverFailedMessage: wt,
  onOpenRoleSoulEditor: gn,
  queuedFollowUps: Yt = [],
  nativeFollowUp: vn = !1,
  canRetryOrcaReply: rn,
  onRetryOrcaReply: at,
  canUndoChatActions: Rn,
  onUndoChatActions: on,
  onAdoptChatActions: $t,
  onConfirmChatMedia: st,
  onConfirmAllChatMedia: cn,
  teamLiveStatus: Qn = [],
  initialTeamMenuOpen: Ca = !1,
  initialMoreMenuOpen: On = !1,
  initialMembersPopoverOpen: Ia = !1,
  onSetDefaultResponderBotId: Qt,
  onOpenManageBotsDrawer: Bn,
  onOpenImportOrcaGroupWizard: en,
  onOpenCreateTeamTemplateWizard: ln,
  onRetryOrcaDispatch: Mt,
  onPickAttachments: Ke,
  onDropAttachments: At,
  onSendRoomMessage: Te,
  onInterruptTurn: Ge,
  onQueueFollowUp: Be,
  onRunFourBotDemo: We,
  onSendInstruction: Pn,
  onAcceptPatch: la,
  onRetryPatch: De,
  onRejectPatch: ea,
  onToggleComparePatch: ut,
  onPromoteTakeProposal: xn,
  onChangePermissionMode: En,
  onUpdateBudgetCap: dn,
  onSelectNeedsMeOption: jt,
  onFreeformNeedsMeReply: Ht,
  onToggleSplitCompareCandidate: it,
  onToggleAutoApprovePolicy: gt,
  onRollbackConflictAudit: Oe,
  shotRoutingPreview: rt = null,
  onOpenModelSettings: vt,
  virtualGroupRelayStatus: mt = null,
  onStopTeamCollaboration: ta,
  defaultAestheticScopeTag: xt,
  onLoadContactSheetPreview: ye,
  onSubmitTasteCorrection: Wt,
  onDirectExportFromAesthetic: Ee,
  onLocalizedClipRedo: _t,
  hostAdapter: yt,
  onProviderNeedsMeCard: un,
  onApproveUniversalProviderBudget: tn,
  onRejectUniversalProviderBudget: mn,
  onUpsertNeedsMeCard: Ln,
  onDismissNeedsMeCard: hn,
  disableProviderNeedsMeSubscription: yn = !1,
  pendingNeedsMeDecisionIds: zn,
  onResumeApprovedProviderTurn: Ut,
  nativeNeedMeSnapshots: $n = [],
  nativeNeedMeErrors: ot,
  onResolveNativeNeedMe: Zt,
  onAuthorizeIntermediateMedia: nn,
  onAddIntermediateMediaToTimeline: ct
}) {
  const kn = c.useRef(0);
  c.useEffect(() => {
    kn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = kn.current);
  });
  const [Vt, Pe] = c.useState(""), [Kt, Nn] = c.useState(Ca), [kt, L] = c.useState(On), [Nt, Hn] = c.useState(
    Ia
  ), [An, Dt] = c.useState(G), [fn, Ue] = c.useState(!1), [qt, an] = c.useState(!1), [Ze, Xe] = c.useState(!1), [ht, Gt] = c.useState(!1), [Me, Je] = c.useState({}), [pe, ke] = c.useState([]), [u, A] = c.useState(null), [F, B] = c.useState(!1), [Z, oe] = c.useState(!1), [ae, Ne] = c.useState(!1), [J, be] = c.useState(null), [_e, Ve] = c.useState(), [Ct, Tt] = c.useState(-1), [Ft, Ye] = c.useState([]), Qe = c.useRef(), [fe, ce] = c.useState({}), [de, Le] = c.useState({}), [Ie, $e] = c.useState(null);
  c.useEffect(() => {
    if (!Ie) return;
    const d = (R) => {
      R.key === "Escape" && $e(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [Ie]);
  const [ft, et] = c.useState([]), [pt, Wn] = c.useState(null), [da, Sa] = c.useState({}), qe = c.useRef(/* @__PURE__ */ new Set()), [Cn, tt] = c.useState(() => /* @__PURE__ */ new Set()), Xt = c.useRef(Ln);
  Xt.current = Ln;
  const Ot = yn ? void 0 : yt?.onProviderNeedsMeCard ?? un;
  c.useEffect(() => {
    if (!Ot) return;
    const d = Ot((R) => {
      if (Xt.current) {
        Xt.current(R);
        return;
      }
      et((ee) => {
        const ue = ee.findIndex(($) => $.decisionId === R.decisionId);
        return ue >= 0 ? ee.map(($, re) => re === ue ? R : $) : [...ee, R];
      });
    });
    return () => {
      d?.();
    };
  }, [Ot]);
  const It = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const R of C)
      d.set(R.decisionId, R);
    for (const R of ft)
      d.has(R.decisionId) || d.set(R.decisionId, R);
    return Array.from(d.values());
  }, [C, ft]), na = async (d, R, ee) => {
    if (qe.current.has(d.decisionId))
      return;
    if (Wn(null), jt) {
      qe.current.add(d.decisionId), tt(new Set(qe.current));
      try {
        await jt(d, R, ee);
      } finally {
        qe.current.delete(d.decisionId), tt(new Set(qe.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const ue = d.providerBudgetRequest;
    if (R.actionType === "cancel") {
      const $ = yt?.rejectUniversalProviderBudget ?? mn;
      qe.current.add(d.decisionId), tt(new Set(qe.current));
      try {
        $ && await Promise.resolve($({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        qe.current.delete(d.decisionId), tt(new Set(qe.current)), et(
          (re) => re.filter((ze) => ze.decisionId !== d.decisionId)
        ), hn?.(d.decisionId);
      }
      return;
    }
    if (R.actionType === "approve_plan" || R.actionType === "raise_cap") {
      const $ = yt?.approveUniversalProviderBudget ?? tn;
      if (!$) {
        Wn(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const re = R.payload?.maxBudgetCeilingUsd, ze = typeof re == "number" && Number.isFinite(re) && re > 0 ? re : ue.recommendedCeilingUsd;
      qe.current.add(d.decisionId), tt(new Set(qe.current));
      try {
        const Fe = await $({
          projectId: ue.projectId,
          providerId: ue.providerId,
          modelId: ue.modelId,
          inputSha256: ue.inputSha256,
          maxBudgetCeilingUsd: ze,
          decisionId: d.decisionId
        });
        if (!Fe.ok) {
          Wn(Fe.messageZh);
          return;
        }
        et((lt) => lt.filter((St) => St.decisionId !== d.decisionId)), hn?.(d.decisionId), Ut?.({
          card: d,
          approvalToken: Fe.approvalToken,
          maxBudgetCeilingUsd: Fe.maxBudgetCeilingUsd
        }), Te?.({
          content: `已批准 ${ue.modelId} 单次预算上限 $${Fe.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Fe.approvalToken} 继续执行。`
        });
      } catch (Fe) {
        Wn(
          Fe instanceof Error ? Fe.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        qe.current.delete(d.decisionId), tt(new Set(qe.current));
      }
    }
  }, Dn = c.useRef(null), Un = c.useRef(null), ua = c.useRef(null), ma = c.useRef(null), ha = c.useRef(!0), Oa = c.useRef(0), Bt = c.useRef(null), Ba = c.useRef(null), In = Xr(m);
  c.useEffect(() => {
    const d = ma.current;
    d && ha.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [w]), c.useEffect(() => {
    const d = ma.current;
    if (!d || typeof ResizeObserver > "u") return;
    const R = new ResizeObserver(() => {
      ha.current && (d.scrollTop = d.scrollHeight);
    });
    return R.observe(d), () => R.disconnect();
  }, []);
  const fa = D?.filter((d) => d.origin === "orca_real_bot") ?? [], Zn = y === "orca_linked_group" ? fa.filter(oi) : [], Vn = Zn.length > 0 ? Zn : Jr(Y), pa = _e?.query ?? "", Pa = Zn.filter(({ displayName: d }) => d.toLowerCase().includes(pa)), La = /* @__PURE__ */ new Set([...Ft, ...[...w].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), j = [
    ...Yr.some((d) => d.includes(pa)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(La).flatMap((d) => Pa.filter(({ botId: R }) => R === d))
  ], W = Pa.filter(({ botId: d }) => !La.has(d)), Q = [...j, ...W], se = !!(_e && Q.length);
  c.useEffect(() => {
    if (Qe.current === void 0 || !Bt.current) return;
    const d = Qe.current;
    Qe.current = void 0, Bt.current.focus(), Bt.current.setSelectionRange(d, d);
  }, [Vt]);
  const we = Zn.filter((d) => !d.paused).length, Ce = Zn.length > 0 ? "orca_linked_group" : "local_builtin_studio", je = Ce === "local_builtin_studio" && fa.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    fa.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: en, children: "导入已有团队" })
  ] }), Re = Vn.find((d) => d.botId === Y) ?? Vn[0] ?? null, Rt = x ?? Qr({
    roomMode: Ce,
    orcaConnected: P,
    linkedBotCount: we
  }), Et = [...w].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), Pt = () => {
    Nn(!1), L(!1), Hn(!1);
  }, nt = () => {
    Ve(void 0), oe(!1), Ne(!1), Dt(!1), Ue(!1), an(!1), Xe(!1), Gt(!1);
  }, za = Kt || kt || Nt || se || Z || ae || An || fn || qt || Ze || ht;
  c.useEffect(() => {
    if (!za) return;
    const d = (ee) => {
      ee.key === "Escape" && (Pt(), nt());
    }, R = (ee) => {
      const ue = ee.target;
      if (ue instanceof Node) {
        if (!Dn.current?.contains(ue)) {
          Pt(), nt();
          return;
        }
        Un.current?.contains(ue) || Pt(), ua.current?.contains(ue) || nt();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", R), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", R);
    };
  }, [za]);
  const _r = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, ts = (d, R) => {
    const ee = d.slice(0, R), ue = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(ee), $ = ue?.[1]?.toLowerCase();
    if ($ === void 0 || $.includes(" ") && !Zn.some(({ displayName: Fe }) => Fe.toLowerCase().startsWith($))) {
      Ve(void 0);
      return;
    }
    const re = R - (ue?.[1]?.length ?? 0) - 1, ze = d[re - 1];
    if (ze && /[._%+@-]/.test(ze)) {
      Ve(void 0);
      return;
    }
    _e?.start === re && _e.end === R && _e.query === $ || (Ve({ start: re, end: R, query: $ }), Tt(-1), Ne(!1), Dt(!1));
  }, Tr = (d, R) => {
    Pe(d), d.startsWith("/") ? (oe(!0), Ve(void 0), Ne(!1), Dt(!1)) : (oe(!1), ts(d, R));
  }, ns = async (d) => {
    A(null);
    try {
      const R = await d();
      ke((ee) => [...new Map(
        [...ee, ...R].map((ue) => [ue.filePath, ue])
      ).values()].slice(0, 16));
    } catch (R) {
      A(R instanceof Error ? R.message : String(R));
    }
  }, Gs = (d) => ns(
    async () => d.map((R) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: no(R.name),
      filePath: R.name,
      displayName: R.name,
      ...R.type ? { mimeType: R.type } : {},
      sizeBytes: R.size
    }))
  ), Rr = (d) => {
    d.preventDefault(), B(!1);
    const R = Array.from(d.dataTransfer.files);
    R.length && (At ? ns(() => At(R)) : Gs(R));
  }, Ha = (d = "idle") => {
    const R = Vt.trim();
    if (!(!R && pe.length === 0)) {
      if (d === "steer_now" && _n) {
        _n({
          content: R,
          ...pe.length > 0 ? { attachments: pe } : {},
          ...J ? { selectedSkillId: J } : {}
        }), Pe(""), ke([]), be(null), nt(), Bt.current && (Bt.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !vn && Be) {
        Be(R), Pe(""), be(null), Bt.current && (Bt.current.style.height = "auto");
        return;
      }
      Te ? Te({
        content: R,
        ...pe.length > 0 ? { attachments: pe } : {},
        ...J ? { selectedSkillId: J } : {}
      }) : Pn(R), Pe(""), ke([]), be(null), nt(), Bt.current && (Bt.current.style.height = "auto");
    }
  }, Er = (d) => {
    d.preventDefault(), Ha(Et ? "queue" : "idle");
  }, $r = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (se) {
        if (d.key === "Escape") {
          d.preventDefault(), Ve(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const R = Q.length, ee = Ct < 0 ? d.key === "ArrowDown" ? 0 : R - 1 : (Ct + (d.key === "ArrowDown" ? 1 : -1) + R) % R;
          Tt(ee), document.getElementById(`mention-option-${Q[ee]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const R = Q[Math.max(Ct, 0)];
          R && Xs(R);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), Ha(Et ? "queue" : "idle"));
    }
  }, Xs = (d) => {
    if (!_e) return;
    const R = `@${d.displayName} `, ee = Vt.slice(_e.end).replace(/^ +/, "");
    Qe.current = _e.start + R.length, Pe(Vt.slice(0, _e.start) + R + ee), d.botId !== "everyone" && Ye((ue) => [d.botId, ...ue.filter(($) => $ !== d.botId)]), Ve(void 0);
  }, Ar = (d) => {
    ce((R) => ({
      ...R,
      [d]: !R[d]
    }));
  }, Kn = Re ? Re.displayName : "分镜导演", as = U.find((d) => d.agentId === le) ?? U.find((d) => d.isDefault) ?? U[0] ?? null, aa = te.find((d) => d.modelId === he) ?? te.find((d) => d.isDefault) ?? te[0] ?? null, Dr = _.find((d) => d.id === z) ?? _[0] ?? { label: "本机" }, Wa = xe.find((d) => d.sessionId === dt) ?? null, Ua = P && U.length > 0, Js = Ua ? [
    as?.displayName ?? as?.agentId,
    aa?.label ?? aa?.modelId,
    aa && aa.effortsKnown !== !1 && aa.efforts.length > 0 ? H ?? aa.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Ys = new Map(Qn.map((d) => [d.botId, d])), Fr = Qn.filter(({ state: d }) => d === "working").length, wa = Rt.mcpServers[0], ss = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ma = Ce === "orca_linked_group" ? `${we} 位真实 Bot 已连接 · ${Fr} 位工作中 · 默认负责人：${Kn}` : `本地协作模式 · 默认负责人：${Kn}（连接 Orca 后可切换真实团队）`, Or = new Set(V), ja = [...E].reverse().find((d) => !Or.has(d.auditId)), Br = i.length > 0 || r.length > 0, Qs = w.length > 0 || It.length > 0 || !!(rt && rt.length > 0) || !!(ja && Oe), Za = h.projectCostCapUsd <= 0 || h.runCostCapUsd <= 0, _a = Za ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${In.toFixed(2)}/$${hl(
    h.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: Dn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Ce,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: Un,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${we > 0 && P ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": we > 0 && P ? "green" : "muted",
                    title: O ? `${O} · ${Ma}` : Ma,
                    "aria-label": O ? `${O} · ${Ma}` : Ma
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? ss, children: O ? `Orca Group · ${O}` : ss }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Nt,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Kn}）`,
                    onClick: () => {
                      const d = !Nt;
                      Pt(), Hn(d);
                    },
                    children: [
                      Ce === "local_builtin_studio" ? "内置预览 · " : "",
                      Vn.length,
                      " 人"
                    ]
                  }
                ),
                It.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      It.length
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
                      Pt(), Nn(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${kt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": kt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !kt;
                      Pt(), L(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              Nt && /* @__PURE__ */ n.jsxs(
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
                        Kn,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: Ce === "orca_linked_group" ? `${we} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Vn.map((d) => {
                      const R = d.botId === Re?.botId, ee = P && d.origin === "orca_real_bot" && oi(d) && !d.paused, ue = Ys.get(d.botId), $ = ue?.state === "waiting" ? "dot-warn" : ue?.state === "offline" ? "dot-muted" : ee ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${R ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String(R),
                          "data-online-dot": ee ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${$}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ n.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : ue ? Cs[ue.state] : ee ? "在线" : "待命"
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
                                  Qt?.(d.botId), Hn(!1);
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
                          Nn(!1), en?.();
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
                          Nn(!1), ln?.();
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
                          Nn(!1), Bn?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    gn && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Nn(!1), gn(Re?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    wa && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${wa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: wa.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              kt && /* @__PURE__ */ n.jsxs(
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
                          L(!1), We("brand-15s-flagship");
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
                          L(!1), We("tech-unboxing-15s");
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
                          L(!1), We("mood-color-demo");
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
                          L(!1), nt(), Dt((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          _a,
                          "）"
                        ]
                      }
                    ),
                    vt && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          L(!1), vt();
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
        Qn.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Vn.map(({ botId: d, displayName: R }) => {
          const ee = Ys.get(d), ue = ee ? `${R} · ${Cs[ee.state]}` : "";
          return ee && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": ee.state,
              "data-active-chat-id": ee.activeChatId,
              title: `${ue}${ee.activeSummary ? ` — ${ee.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: ue, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: R }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${Cs[ee.state]}` })
                ] }),
                ee.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: ee.activeSummary })
              ]
            },
            d
          );
        }) }),
        je,
        mt && !mt.cancelled && (mt.activeRelays.length > 0 || mt.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, mt.hopCount)}/${mt.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, mt.hopCount)}/${mt.maxHops})`,
                mt.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${mt.queuedTargets.length} 项` : ` · ${mt.queuedTargets.length} queued`)
              ] }),
              ta && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: ta,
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
            ref: ma,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? ha.current = !0 : d.scrollTop < Oa.current && (ha.current = !1), Oa.current = d.scrollTop;
            },
            onClick: Pt,
            children: [
              O && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${O}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${O}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              T && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: T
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
              p && !It.some(
                (d) => !!d.providerBudgetRequest
              ) && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: p
                }
              ),
              !Qs && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ n.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ n.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                je,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: dl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Te ? Te({ content: d }) : Pn(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map();
                for (const $ of w)
                  $.senderType === "bot" && R.set($.senderId, $.messageId);
                const ee = /* @__PURE__ */ new Map();
                for (const $ of w) {
                  const re = $.turnTrace, ze = re?.activitySteps?.length ? re.activitySteps : re ? Li(re) : [], Fe = /* @__PURE__ */ new Map();
                  for (const lt of ze)
                    if (lt.kind === "need_me" && lt.needMeSnapshot) {
                      const St = ba(lt.needMeSnapshot);
                      Fe.set(St, lt.needMeSnapshot), d.add(St);
                    }
                  for (const lt of re?.needMeSnapshots ?? []) {
                    const St = ba(lt);
                    Fe.set(St, lt), d.add(St);
                  }
                  if ($.senderType === "bot" && R.get($.senderId) === $.messageId) {
                    for (const lt of $n)
                      if (lt.botId && lt.botId === $.senderId) {
                        const St = ba(lt);
                        !d.has(St) && !Fe.has(St) && (Fe.set(St, lt), d.add(St));
                      }
                  }
                  Fe.size > 0 && ee.set($.messageId, [...Fe.values()]);
                }
                const ue = [];
                for (const $ of $n) {
                  const re = ba($);
                  d.has(re) || (d.add(re), ue.push($));
                }
                return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  w.map(($) => {
                    const re = $.turnTrace, ze = re?.actionExecution, Fe = N?.[$.messageId], lt = !!fe[$.messageId], St = !!de[$.messageId], Sn = re?.state === "working", pn = re?.activitySteps?.length ? re.activitySteps : re ? Li(re) : [], ei = [...pn].reverse().find((ie) => ie.kind === "tool" && ie.state === "running"), ti = [...pn].reverse().find((ie) => ie.kind === "assistant_note"), is = Sn && re.agentStatusDetail === "waiting_approval", Pr = Sn ? void 0 : Cr(re?.startedAtMs, re?.completedAtMs), Lr = is ? "等待确认中" : ei ? `正在执行：${ei.label}` : "思考中", ni = !Sn || $.content !== ti?.label && $.content !== ti?.detail && !(re.orcaChatId && pn.length && $.content.startsWith("已发送给「")), Va = pn.filter(
                      (ie) => ie.kind === "assistant_note" && (Sn || !ni || ie.label.trim() !== $.content.trim())
                    ), zr = !Sn && Va.length > 0 && (Va.length > 1 || Va.some(
                      (ie) => ie.state === "info" || !!ie.timestampIso || !!ie.mediaItems?.length || /[#*\n`![|]/.test(ie.label)
                    )), Ta = pn.filter((ie) => ie.kind === "thinking"), Hr = ol(re, pn), ai = ee.get($.messageId) ?? [];
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${$.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${$.messageId}`,
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ n.jsx("strong", { children: $.senderName }),
                            re && /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${re.state}`,
                                "data-testid": `turn-state-pill-${$.messageId}`,
                                children: ul[re.state]
                              }
                            )
                          ] }),
                          Sn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${$.messageId}`, title: re.thinkingSummary, children: [
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Lr,
                              pn.length > 0 && ` · ${pn.length} 步`,
                              re?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(sl, { startedAtMs: re.startedAtMs })
                            ] }),
                            Ge && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${$.messageId}`,
                                onClick: () => Ge($.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          pn.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !Sn && /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${$.messageId}`,
                                "aria-expanded": lt,
                                onClick: () => Ar($.messageId),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: lt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsx("span", { children: ll(pn, Pr) })
                                ]
                              }
                            ),
                            (Sn || lt) && /* @__PURE__ */ n.jsx(rl, { messageId: $.messageId, steps: pn, live: Sn })
                          ] }),
                          zr && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${$.messageId}`,
                              children: Va.map((ie, He) => /* @__PURE__ */ n.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${$.messageId}-${He}`,
                                  children: /* @__PURE__ */ n.jsx(
                                    Bs,
                                    {
                                      text: ie.label,
                                      onImageClick: (Lt, wn) => $e({ src: Lt, alt: wn })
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
                              "data-testid": `inline-needme-list-${$.messageId}`,
                              children: ai.map((ie) => {
                                const He = ba(ie);
                                return /* @__PURE__ */ n.jsx(
                                  Fi,
                                  {
                                    locale: t,
                                    snapshot: ie,
                                    errorMessage: ot?.[He] ?? null,
                                    onResolve: Zt
                                  },
                                  He
                                );
                              })
                            }
                          ),
                          ni && ($.senderType === "bot" && (re?.state === "done" || !re) ? mo($.content).map((ie, He) => {
                            if (ie.kind === "treatment") {
                              const Lt = (wn) => {
                                Te ? Te({ content: wn }) : Pn(wn);
                              };
                              return /* @__PURE__ */ n.jsx(
                                el,
                                {
                                  data: ie.data,
                                  onStartShoot: (wn) => Lt(`按视觉方案「${wn.title}」立即按此开拍执行`),
                                  onSwitchLook: (wn) => Lt(`保留「${wn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${$.messageId}_t_${He}`
                              );
                            }
                            return ie.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                              Qc,
                              {
                                data: ie.data,
                                defaultScopeTag: xt,
                                onLoadContactSheetPreview: ye,
                                onSubmitTasteCorrection: Wt,
                                onDirectExport: Ee,
                                onLocalizedClipRedo: _t
                              },
                              `${$.messageId}_r_${He}`
                            ) : /* @__PURE__ */ n.jsx(
                              Bs,
                              {
                                text: ie.text,
                                onImageClick: (Lt, wn) => $e({ src: Lt, alt: wn })
                              },
                              `${$.messageId}_m_${He}`
                            );
                          }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: $.content })),
                          /* @__PURE__ */ n.jsx(
                            cl,
                            {
                              messageId: $.messageId,
                              items: Hr,
                              onOpenLightbox: (ie, He, Lt) => $e({ src: ie, alt: He, media: Lt }),
                              onAuthorizeMedia: nn,
                              onAddToTimeline: ct
                            }
                          ),
                          ze && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ n.jsx("span", { children: ze.summaryZh }),
                            ze.status === "applied" && Rn?.(ze.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => on?.($.messageId), children: "撤销" }),
                            ze.pendingActions?.some((ie) => ie.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => $t?.($.messageId), children: "采纳到时间轴" }),
                            ze.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              ze.skippedCount,
                              " 项：",
                              ze.warnings?.at(-1)
                            ] }),
                            ze.pendingMediaAuthorizations && ze.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ n.jsxs("label", { children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!da[$.messageId],
                                    onChange: (ie) => {
                                      const He = ie.currentTarget.checked;
                                      Sa((Lt) => ({ ...Lt, [$.messageId]: He }));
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
                                  disabled: !cn,
                                  onClick: () => cn?.($.messageId, !!da[$.messageId]),
                                  children: `全部上轨（共 ${ze.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            ze.pendingMediaAuthorizations?.map((ie) => /* @__PURE__ */ n.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (He) => {
                                  He.preventDefault(), st?.($.messageId, ie.requestId, new FormData(He.currentTarget).has("directory"));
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
                                  /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !st, children: "确认授权并导入时间轴" })
                                ]
                              },
                              ie.requestId
                            )),
                            ze.pendingActions?.map((ie, He) => ie.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ie.prompt
                            ] }, He))
                          ] }),
                          $.senderType === "system" && $.content === to && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: en,
                              children: "导入已有团队"
                            }
                          ),
                          ($.orcaChatId ?? re?.orcaChatId) && (is || re?.state === "blocked" && rn?.($.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            is && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${$.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: Me[$.messageId] ?? "",
                                    onChange: (ie) => {
                                      const He = ie.target.value;
                                      Je((Lt) => ({ ...Lt, [$.messageId]: He }));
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
                                      const ie = $.orcaChatId ?? re?.orcaChatId ?? "", He = (Me[$.messageId] ?? "").trim() || "同意继续";
                                      Tn && ie ? Tn({
                                        kind: "chat_waiting_reply",
                                        environmentId: re?.orcaChatEnvironment ?? z,
                                        sessionId: ie,
                                        replyText: He
                                      }) : Te && Te({ content: He }), Je((Lt) => ({ ...Lt, [$.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            re?.state === "blocked" && rn?.($.messageId) && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => at?.($.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          Fe && /* @__PURE__ */ n.jsxs("div", { role: "error" in Fe ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in Fe ? `未能投递至执行引擎：${Fe.error}` : `已投递 · 回执：${Fe.messageId}`,
                            "error" in Fe && /* @__PURE__ */ n.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    wt ? wt($, { kind: "retry", labelZh: "一键重试投递" }) : Mt?.($);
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
                                    wt ? wt($, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Mt?.($);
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
                                    wt ? wt($, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (nt(), Xe(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          $.attachments && $.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: $.attachments.map((ie) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            ie.displayName
                          ] }, ie.attachmentId)) }),
                          (re?.thinkingSummary || Ta.length > 0) && !Sn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${$.messageId}`,
                                "aria-expanded": St,
                                onClick: () => Le((ie) => ({
                                  ...ie,
                                  [$.messageId]: !ie[$.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: St ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${$.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        Ta.length > 0 ? `（${Ta.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            St && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${$.messageId}`,
                                children: Ta.length > 0 ? Ta.map((ie) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ya(ie.label) ?? ie.label }, ie.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ya(re?.thinkingSummary) ?? re?.thinkingSummary })
                              }
                            )
                          ] }),
                          re?.artifactLinks && re.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${$.messageId}`,
                              children: re.artifactLinks.map((ie) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ie.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ie.labelZh
                              ] }, ie.artifactId))
                            }
                          ),
                          re && !re.orcaChatId && (re.state === "working" || re.state === "thinking" || re.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${$.messageId}`,
                              onClick: () => Ge?.($.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      $.messageId
                    );
                  }),
                  ue.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: ue.map(($) => {
                    const re = ba($);
                    return /* @__PURE__ */ n.jsx(
                      Fi,
                      {
                        locale: t,
                        snapshot: $,
                        errorMessage: ot?.[re] ?? null,
                        onResolve: Zt
                      },
                      re
                    );
                  }) })
                ] });
              })(),
              rt && rt.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        rt.reduce((d, R) => d + R.estimatedCostUsd, 0).toFixed(2),
                        rt.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: rt.map((d, R) => {
                      const ee = d.chosenChannel === "local_motion_graphic_ae";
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
                                className: ee ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: ee ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((ue) => Ja(ue)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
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
              It.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: It.map((d) => {
                const R = d.conflictId ? I.find(
                  (ue) => ue.conflictId === d.conflictId
                ) ?? null : null, ee = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ n.jsx(
                  Gc,
                  {
                    locale: t,
                    card: d,
                    activePlan: ee,
                    conflictSession: R,
                    autoApprovePolicy: S,
                    conflictAuditLog: E,
                    rolledBackAuditIds: V,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? pt ?? p : null,
                    actionPending: !!(zn?.has(d.decisionId) || Cn.has(d.decisionId)),
                    onSelectOption: (ue, $, re) => na(ue, $, re),
                    onFreeformReply: (ue, $) => Ht?.(ue, $),
                    onToggleSplitComparePatch: it,
                    onToggleAutoApprovePolicy: gt,
                    onRollbackConflictAudit: Oe
                  },
                  d.decisionId
                );
              }) }),
              ja && Oe && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ja.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ja.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Oe(ja.auditId),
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
                    const R = ml(d.authorBotId), ee = o === d.patchId;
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
                                onClick: () => la(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => ut(d.patchId),
                                children: ee ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => De(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => ea(d.patchId),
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
                        borderLeftColor: oa["director-bot"].colorHex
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
                              children: oa["director-bot"].displayNameZh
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
                            onClick: () => xn(d.clipId, d.takeId),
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
            ref: ua,
            className: `ovs-composer-dock${F ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Er,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), B(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && B(!1);
            },
            onDrop: Rr,
            children: [
              /* @__PURE__ */ n.jsx(
                ho,
                {
                  open: An,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: h,
                  projectSpentUsd: In,
                  costLedger: m,
                  vaultRecords: g,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: En,
                  onUpdateBudgetCap: dn,
                  onOpenModelSettings: vt
                }
              ),
              /* @__PURE__ */ n.jsx(
                fo,
                {
                  open: fn,
                  locale: t,
                  onPickAttachment: () => {
                    nt(), Ke ? ns(Ke) : Ba.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = Bt.current;
                    if (nt(), !d) return;
                    d.focus();
                    const { selectionStart: R, selectionEnd: ee } = d, ue = Vt.slice(0, R), $ = ue + (ue && !/[\s\p{P}]$/u.test(ue) ? " @" : "@"), re = $ + Vt.slice(ee);
                    Qe.current = $.length, Pe(re), ts(re, $.length);
                  },
                  onTriggerSlash: () => {
                    nt(), oe(!0);
                  },
                  onTriggerSkills: () => {
                    nt(), Ne(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                po,
                {
                  open: qt,
                  locale: t,
                  members: Vn,
                  defaultResponderBotId: Re?.botId ?? null,
                  mentionOnly: Fn,
                  onSelectResponder: (d) => {
                    jn?.(!1), Qt?.(d), an(!1);
                  },
                  onSelectMentionOnly: () => {
                    jn?.(!0), an(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                bo,
                {
                  open: Ze,
                  locale: t,
                  orcaConnected: P,
                  loadingEngines: X,
                  loadingModels: ne,
                  engines: U,
                  models: te,
                  selectedAgentId: as?.agentId ?? null,
                  selectedModelId: aa?.modelId ?? null,
                  selectedEffort: H,
                  hasActiveSession: !!(dt || w.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => me?.(d),
                  onSelectModel: (d, R) => {
                    ve?.(d, R), Xe(!1);
                  },
                  onSelectEffort: (d) => {
                    Ae?.(d), Xe(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                go,
                {
                  open: ht,
                  locale: t,
                  memberName: Kn,
                  environments: _,
                  activeEnvironmentId: z,
                  sessions: xe,
                  activeSessionId: dt,
                  loading: Na,
                  onClose: () => Gt(!1),
                  onSelectEnvironment: M,
                  onSelectSession: (d) => {
                    bt?.(d), Gt(!1);
                  },
                  onCreateNewSession: () => {
                    ca?.(), Gt(!1);
                  },
                  onRenameSession: (d, R) => Yn?.(d, R)
                }
              ),
              !Ke && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: Ba,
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
              u && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                u
              ] }),
              se && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", j], ["BOTS", W]].map(([d, R]) => R.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    R.map((ee, ue) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${ee.botId}`,
                        "data-testid": `mention-option-${ee.botId}`,
                        "aria-selected": Q[Math.max(Ct, 0)]?.botId === ee.botId,
                        onMouseDown: ($) => $.preventDefault(),
                        onClick: () => Xs(ee),
                        children: [
                          /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ue % 3}`, children: ee.botId === "everyone" ? "👥" : ee.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ n.jsx("span", { children: ee.displayName }),
                          ee.paused && /* @__PURE__ */ n.jsx("small", { children: "已暂停" })
                        ]
                      },
                      ee.botId
                    ))
                  ] }, d))
                }
              ),
              Z && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Rt.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        Pe(`${d.command} `), oe(!1);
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
              ae && (() => {
                const d = Rt.installedSkills.filter(
                  (ee) => ee.category !== "director" && !ci(ee.skillId)
                ), R = Rt.installedSkills.filter(
                  (ee) => ee.category === "director" || ci(ee.skillId)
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
                            d.map((ee) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${ee.skillId}`,
                                onClick: () => {
                                  Pe(ee.triggerPromptZh), be(null), Ne(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: ee.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: ee.descriptionZh })
                                ]
                              },
                              ee.skillId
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
                            R.map((ee) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${ee.skillId}`,
                                onClick: () => {
                                  Pe(ee.triggerPromptZh), be(ee.skillId), Ne(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: ee.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: ee.descriptionZh })
                                ]
                              },
                              ee.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-card", children: [
                J && (() => {
                  const d = Rt.installedSkills.find(
                    (R) => R.skillId === J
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
                              d?.labelZh ?? J
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => be(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                pe.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: pe.map((d) => /* @__PURE__ */ n.jsxs(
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
                              onClick: () => ke(
                                (R) => R.filter(
                                  (ee) => ee.attachmentId !== d.attachmentId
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
                Yt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Yt.length,
                      "）：",
                      Yt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: Bt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Kn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Vt,
                    "aria-autocomplete": "list",
                    "aria-controls": se ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": se && Ct >= 0 ? `mention-option-${Q[Ct]?.botId}` : void 0,
                    onChange: (d) => {
                      Tr(d.target.value, d.target.selectionStart), _r(d.target);
                    },
                    onSelect: (d) => {
                      const R = d.currentTarget;
                      R.selectionStart === R.selectionEnd && !R.value.startsWith("/") ? ts(R.value, R.selectionStart) : Ve(void 0);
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
                            className: `ovs-composer-icon-btn ${fn ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": fn,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !fn;
                              nt(), Ue(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${qt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": qt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !qt;
                              nt(), an(d);
                            },
                            children: t === "zh-CN" ? `回复：${Fn ? "仅 @" : Kn} ▾` : `Replies: ${Fn ? "Mentions" : Kn} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Za ? "ovs-composer-budget-local" : ""} ${An ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Za ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${_a}` : `Guardrail & budget: ${_a}`,
                            "aria-expanded": An,
                            title: Za ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${h.runCostCapUsd.toFixed(2)} · 工程 ${_a}）`,
                            onClick: () => {
                              const d = !An;
                              nt(), Dt(d);
                            },
                            children: [
                              "🛡 ",
                              _a
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ze ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ua,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ze,
                            title: Js,
                            onClick: () => {
                              if (!Ua) return;
                              const d = !Ze;
                              nt(), Xe(d);
                            },
                            children: [
                              Js,
                              Ua ? " ▾" : ""
                            ]
                          }
                        ),
                        Et ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Et.turnTrace?.workerLinks?.length || !Et.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ge?.(Et.messageId),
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
                              onClick: () => Ha("queue"),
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
                              onClick: () => Ha("steer_now"),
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
                        "aria-expanded": ht,
                        onClick: () => {
                          const d = !ht;
                          nt(), d && Jn?.(), Gt(d);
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
                        "aria-expanded": ht,
                        onClick: () => {
                          const d = !ht;
                          nt(), d && Jn?.(), Gt(d);
                        },
                        children: [
                          "👥 ",
                          O || q || ss,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Wa ? Wa.title : Ma,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${wa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: Wa ? Wa.title : wa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        Ie && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": Ie.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => $e(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: Ie.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      Ie.media && ct && (Ie.media.kind === "image" || Ie.media.kind === "video" || Ie.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            ct(Ie.media), $e(null);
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
                          onClick: () => $e(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: Ie.media?.kind === "video" ? /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      src: Ie.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": Ie.alt
                    }
                  ) : /* @__PURE__ */ n.jsx("img", { src: Ie.src, alt: Ie.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), Ir = [400, 1200, 2500], Ga = Ir.length;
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
const Ks = 0.25, qs = 4, Is = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], zi = [0.5, 1, 1.5, 2, 3], bl = 960, gl = 540, Sr = 480, wr = 270, Hi = Sr, Wi = wr, Mr = 4;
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
    if (!(r.kind !== "video" && r.kind !== "audio" || !sn(r)))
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
  const l = Math.min(s / r, a / o), p = r * l, v = o * l, h = (s - p) / 2, m = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, h, m, p, v), !0;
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
  return /* @__PURE__ */ n.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Fa(e && t ? i : s) });
}
function Ui(e) {
  if (!Number.isFinite(e)) return 1;
  const t = Math.max(Ks, Math.min(qs, e));
  return Math.round(t * 100) / 100;
}
function Zi(e, t) {
  if (t === "in")
    return Is.find((a) => a > e + 1e-4) ?? qs;
  for (let s = Is.length - 1; s >= 0; s -= 1) {
    const a = Is[s];
    if (a < e - 1e-4)
      return a;
  }
  return Ks;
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
  const s = Xa(e.rate), a = Xa(t);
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
    (l) => l.kind === "video" && sn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const p = l.clips.find((v) => {
      if (!v.enabled || Sl(v)) return !1;
      const h = s - ge(v.timelineStart);
      return h >= 0 && h < ge(v.sourceRange.duration);
    });
    p && o.push({
      track: l,
      clip: p,
      sourceOffset: s - ge(p.timelineStart)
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
      const p = o[l + 3] ?? 0;
      if (p === 0) continue;
      if (p === 255) {
        i[l] = o[l], i[l + 1] = o[l + 1], i[l + 2] = o[l + 2], i[l + 3] = 255;
        continue;
      }
      const v = p / 255, h = (i[l + 3] ?? 0) / 255, m = v + h * (1 - v);
      m <= 0 || (i[l] = Math.round((o[l] * v + i[l] * h * (1 - v)) / m), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * h * (1 - v)) / m), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * h * (1 - v)) / m), i[l + 3] = Math.round(m * 255));
    }
  }
  return { width: e, height: t, data: i };
}
function jr(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function qi(e, t) {
  const s = Math.max(0, ge(t)), a = e.filter(
    (l) => l.kind === "audio" && sn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const p = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = jr(p), h = Math.max(0, Math.min(1, v));
    for (const m of l.clips) {
      if (!m.enabled || m.mediaRef.kind === "missing") continue;
      const g = ge(m.timelineStart), b = ge(m.sourceRange.duration), k = s - g;
      if (k < 0 || k >= b) continue;
      const C = ge(m.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, k));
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
  const a = Math.max(0, ge(s));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !sn(b))) {
      for (const k of b.clips) {
        if (!k.enabled) continue;
        const C = ge(k.timelineStart), I = C + Math.max(0.04, ge(k.sourceRange.duration));
        if (a >= C - 1e-4 && a <= I + 1e-4) {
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
  const p = e.tracks.find(
    (b) => b.clips.some((k) => k.id === i.id)
  ), v = p ? [...p.clips].sort(
    (b, k) => ge(b.timelineStart) - ge(k.timelineStart)
  ) : [], h = v.findIndex((b) => b.id === i.id), m = h > 0 ? v[h - 1] ?? null : null, g = h >= 0 && h < v.length - 1 ? v[h + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), C = a - r;
    if (C >= -1e-4 && C <= k + 1e-4) {
      const I = Math.max(0.02, Math.min(0.98, C / k)), S = li(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: I,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: I,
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
      const I = Math.max(0.02, Math.min(0.98, (a - C) / k)), S = li(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: I,
        displayNameZh: S.displayNameZh,
        displayNameEn: S.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: I,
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
  const i = _o(a.data), r = To.safeParse({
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
    if (!(v.kind !== "video" || !sn(v))) {
      for (const h of v.clips) {
        if (!h.enabled) continue;
        const m = ge(h.timelineStart), g = Math.max(0.04, ge(h.sourceRange.duration)), b = m + g;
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
    const v = ge(r.timelineStart), h = Math.max(0, i - v), m = Math.min(o.params.durationSec, h);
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
  const p = Math.min(
    l.params.durationSec,
    Math.max(0.35, l.params.durationSec * 0.35)
  );
  return {
    ...l,
    clipId: t.id,
    mode: "audition",
    localTimeSec: p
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
    if (!(o.kind !== "video" || !sn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const p = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + v + 1e-4) {
          const h = di(l.mathExplainer.templateId);
          return {
            clipId: l.id,
            scene: l.mathExplainer,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              l.mathExplainer.durationSec,
              Math.max(0, i - p)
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
    if (!(o.kind !== "video" || !sn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const p = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + v + 1e-4) {
          const h = hi(l.motion3D.presetId);
          return {
            clipId: l.id,
            scene: l.motion3D,
            titleZh: h.title,
            titleEn: h.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(l.motion3D.durationSec, Math.max(0, i - p))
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
    if (!(o.kind !== "video" || !sn(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const p = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= p - 1e-4 && i <= p + v + 1e-4) {
          const h = Yi(l);
          if (h)
            return {
              clipId: l.id,
              ...h,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(h.params.durationSec, Math.max(0, i - p))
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
  resolveMediaPlaybackUrl: p,
  resolveMediaPlaybackUrlDetail: v,
  onInvalidatePlaybackUrl: h,
  previewProxyStatusByUri: m,
  projectFilePath: g,
  luts: b,
  playhead: k,
  subscribePlayhead: C,
  getPlayhead: I,
  isPlaying: S,
  canUndo: E,
  canRedo: V,
  cursorsHidden: G,
  splitCompareOpen: K,
  splitPositionPct: y,
  comparePatch: O,
  isExpanded: P = !1,
  onToggleExpand: D,
  onImportMedia: Y,
  onOpenProject: w,
  onGenerateFirstShot: x,
  onTogglePlay: T,
  onUndo: N,
  onRedo: q,
  onToggleCursorsHidden: _,
  onToggleSplitCompare: z,
  onChangeSplitPosition: M,
  onOpenEditingRoom: U
}) {
  const X = i?.enabled && !a.tracks.some((f) => !sn(f) && f.clips.some((j) => j.id === i.id)) ? i : null, [te, ne] = c.useState("16:9"), [le, he] = c.useState(!1), [H, me] = c.useState("fit"), [ve, Ae] = c.useState(1), [xe, dt] = c.useState({
    x: 0,
    y: 0
  }), [Na, Jn] = c.useState(!1), [bt, ca] = c.useState({ width: 0, height: 0 }), Yn = c.useRef(null), Fn = c.useRef(null), jn = c.useRef(null), _n = c.useRef(null), Tn = c.useRef(null), wt = c.useRef(null), gn = c.useRef(null), Yt = c.useRef(null), vn = c.useRef(null), rn = c.useRef(null), at = c.useRef(null), [Rn, on] = c.useState(!1), [$t, st] = c.useState(!1), [cn, Qn] = c.useState({ status: "idle" }), [Ca, On] = c.useState(0), [Ia, Qt] = c.useState(0), [Bn, en] = c.useState({}), [ln, Mt] = c.useState({}), [Ke, At] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Te = c.useRef(null), Ge = c.useRef(0), Be = c.useMemo(() => {
    const f = Object.entries(Bn);
    if (f.length === 0) return l;
    const j = { ...l ?? {} };
    for (const [W, Q] of f) {
      const se = l?.[W];
      se && se !== Q.baseUrl || (Q.url ? j[W] = Q.url : delete j[W]);
    }
    return j;
  }, [l, Bn]), We = c.useRef({
    key: "",
    time: k
  }), Pn = c.useCallback((f) => () => {
  }, []), la = c.useCallback(() => {
    const f = I ? I() : k;
    if (!S) {
      const Re = `paused:${f.value}:${f.rate}`;
      return We.current.key !== Re && (We.current = { key: Re, time: f }), We.current.time;
    }
    const j = Math.max(0, ge(f)), W = Ki(a, f).map((Re) => `${Re.track.id}:${Re.clip.id}`).join(","), Q = qi(a.tracks, f).map((Re) => `${Re.track.id}:${Re.clip.id}`).join(","), se = Vi(a.tracks, f, a.settings.fps).map((Re) => Re.id).join(","), we = Gi(a, X, f), Ce = !!(Ji(a, X, f, !0) || er(a, X, f, !0) || Qi(a, X, f, !0) || tr(a, X, f, !0)), je = we || Ce ? `dyn:${f.value}:${f.rate}` : `play:${W}|${Q}|${se}|${Math.floor(j)}`;
    return We.current.key !== je && (We.current = { key: je, time: f }), We.current.time;
  }, [I, k, S, a, X]), De = c.useSyncExternalStore(
    C ?? Pn,
    la,
    () => k
  ), ea = c.useRef(De);
  ea.current = I ? I() : k;
  const ut = c.useRef(null), [xn, En] = c.useState(!1), [dn, jt] = c.useState(null), Ht = c.useRef(!1), it = c.useRef(null), gt = c.useRef(void 0), Oe = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, rt = c.useRef(Oe), [vt, mt] = c.useState(0), ta = c.useRef(S);
  ta.current = S;
  const xt = c.useRef(() => {
  }), ye = c.useRef(() => {
  }), Wt = c.useRef(!0), Ee = c.useRef(!0);
  rt.current !== Oe && (rt.current = Oe, Ht.current = !1, ut.current = null, it.current = null, gt.current = void 0, We.current = { key: "", time: k });
  const _t = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const f = Yn.current;
    if (!f) return;
    (() => {
      const Q = f.getBoundingClientRect();
      if (Q.width > 0 && Q.height > 0) {
        const se = Math.floor(Q.width), we = Math.floor(Q.height);
        ca(
          (Ce) => Ce.width === se && Ce.height === we ? Ce : { width: se, height: we }
        );
      }
    })();
    let W = null;
    return typeof ResizeObserver < "u" && (W = new ResizeObserver((Q) => {
      const se = Q[0];
      if (!se) return;
      const we = Math.floor(se.contentRect.width), Ce = Math.floor(se.contentRect.height);
      we > 0 && Ce > 0 && ca(
        (je) => je.width === we && je.height === Ce ? je : { width: we, height: Ce }
      );
    }), W.observe(f)), () => {
      W?.disconnect();
    };
  }, []);
  const yt = c.useMemo(() => {
    if (bt.width <= 0 || bt.height <= 0) return null;
    const f = Cl(te), j = Math.max(1, bt.width - 4), W = Math.max(1, bt.height - 4), Q = Math.max(1, Math.floor(Math.min(j, W * f))), se = Math.max(1, Math.floor(Q / f));
    return { width: Q, height: se };
  }, [bt.width, bt.height, te]), un = H === "fit" ? 1 : ve, tn = H === "custom" && ve > 1, mn = c.useMemo(() => {
    if (!tn) return { maxX: 0, maxY: 0 };
    const f = yt?.width ?? Hi, j = yt?.height ?? Wi, W = bt.width > 0 ? bt.width : f, Q = bt.height > 0 ? bt.height : j;
    return {
      maxX: Math.max(0, Math.round((f * ve - W) / 2)),
      maxY: Math.max(0, Math.round((j * ve - Q) / 2))
    };
  }, [tn, yt, bt.width, bt.height, ve]), Ln = c.useCallback(
    (f, j) => ({
      x: Math.max(-mn.maxX, Math.min(mn.maxX, Math.round(f))),
      y: Math.max(-mn.maxY, Math.min(mn.maxY, Math.round(j)))
    }),
    [mn.maxX, mn.maxY]
  ), hn = c.useMemo(
    () => tn ? Ln(xe.x, xe.y) : { x: 0, y: 0 },
    [tn, Ln, xe.x, xe.y]
  ), yn = c.useCallback(() => {
    me("fit"), Ae(1), dt({ x: 0, y: 0 });
  }, []), zn = c.useCallback((f) => {
    const j = Ui(f);
    me("custom"), Ae(j), j <= 1 && dt({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const f = Yn.current;
    if (!f) return;
    const j = (W) => {
      if (!(W.ctrlKey || W.metaKey)) return;
      W.preventDefault();
      const Q = W.deltaY < 0 ? 1.2 : 1 / 1.2;
      me("custom"), Ae((se) => {
        const we = Ui(se * Q);
        return we <= 1 && dt({ x: 0, y: 0 }), we;
      });
    };
    return f.addEventListener("wheel", j, { passive: !1 }), () => {
      f.removeEventListener("wheel", j);
    };
  }, []), c.useEffect(() => () => {
    vn.current?.(), vn.current = null;
  }, []);
  const Ut = c.useMemo(() => Ya(b), [b]), $n = c.useMemo(
    () => Vi(
      a.tracks,
      De,
      a.settings.fps
    ),
    [a.tracks, De, a.settings.fps]
  ), ot = c.useMemo(
    () => Gi(a, X, De),
    [a, X, De]
  ), Zt = Math.max(2, $n.reduce((f, j) => f + j.text.split(/\r?\n/).length, 0)), nn = ge(De), ct = (f) => f ? a.tracks.filter(sn).flatMap((j) => j.clips).find((j) => j.id === f && j.enabled) : void 0, kn = c.useMemo(
    () => Ki(a, De),
    [a, De]
  ), Vt = kn[0]?.clip, Pe = c.useMemo(
    () => r && !S ? [] : kn.slice(1),
    [r, S, kn]
  ), Kt = c.useMemo(
    () => r && !S ? [] : qi(a.tracks, De),
    [r, S, a.tracks, De]
  ), Nn = c.useMemo(
    () => $t ? Kt.map((f) => ({ ...f, elementVolume: 0 })) : Kt,
    [Kt, $t]
  ), kt = Nc(
    Nn,
    S,
    Be,
    p,
    g,
    h,
    Oe
  ), L = r && !S ? X : Vt, Nt = c.useMemo(
    () => L ? a.tracks.find((f) => f.clips.some((j) => j.id === L.id)) : void 0,
    [a.tracks, L]
  ), Hn = c.useMemo(
    () => a.tracks.some((f) => f.kind === "audio" && sn(f) && f.solo),
    [a.tracks]
  ), An = Nt ? typeof Nt.volumeDb == "number" ? Nt.volumeDb : typeof Nt.metadata?.volumeDb == "number" ? Nt.metadata.volumeDb : void 0 : void 0, Dt = Math.max(0, Math.min(1, jr(An))), fn = $t || !Nt || Nt.muted || !sn(Nt) || Hn && !Nt.solo || Dt <= 0, Ue = !!L, qt = !!(L && !ao(L) && Pe.length === 0), an = ot?.blendOptions, Ze = L && (L.id === an?.fromSeed || L.id === an?.toSeed) ? an : void 0, Xe = Ze ? ct(L?.id === Ze.fromSeed ? Ze.toSeed : Ze.fromSeed) : void 0, ht = c.useMemo(
    () => a.nodeGraphs.find((f) => f.id === L?.nodeGraphId) ?? o,
    [a.nodeGraphs, L?.nodeGraphId, o]
  ), Gt = L?.metadata?.storyboard === !0, Me = !!(!K && !Ze && xl(ht, Ut) && (!L || !Gt && L.mediaRef.kind !== "missing")), Je = !K;
  Wt.current = Me, Ee.current = Je;
  const pe = Me ? bl : Sr, ke = Me ? gl : wr, u = L?.mediaRef.uri, A = u ? Be?.[u] : void 0, F = c.useRef(Ke);
  F.current = Ke;
  const B = c.useCallback(() => {
    Te.current !== null && (clearTimeout(Te.current), Te.current = null), Ge.current += 1;
  }, []);
  c.useEffect(() => () => {
    B();
  }, [B]), c.useEffect(() => {
    B(), Ht.current = !1, ut.current = null, En(!1), jt(null), en({}), Mt({}), At({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const f of [
      jn.current,
      _n.current,
      Tn.current,
      wt.current
    ]) {
      const j = f?.getContext("2d");
      f && j && j.clearRect(0, 0, f.width, f.height);
    }
    Se.syncLookaheadPins([]);
  }, [Oe, B]);
  const Z = c.useCallback(
    (f) => {
      F.current = f, At(f);
    },
    []
  ), oe = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), ae = c.useRef(null);
  c.useEffect(() => {
    B(), ae.current = null, jt(null), Z({ clipId: L?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), oe.current = {
      clipId: L?.id ?? "",
      uri: u ?? "",
      url: u ? l?.[u] : void 0
    };
  }, [L?.id, u, B, Z]), c.useEffect(() => {
    const f = L?.id ?? "", j = u ?? "", W = j ? l?.[j] : void 0, Q = oe.current;
    if (Q.clipId !== f || Q.uri !== j) {
      oe.current = { clipId: f, uri: j, url: W };
      return;
    }
    if (W && W !== Q.url) {
      oe.current = { clipId: f, uri: j, url: W }, j && (Mt((Ce) => {
        if (!Ce[j]) return Ce;
        const je = { ...Ce };
        return delete je[j], je;
      }), en((Ce) => {
        if (!(j in Ce)) return Ce;
        const je = { ...Ce };
        return delete je[j], je;
      }));
      const se = ae.current;
      if (!!(se && se.clipId === f && se.uri === j && se.gen === Ge.current && (se.resolvedUrl === void 0 || se.resolvedUrl === W))) {
        se?.resolvedUrl === W && (ae.current = null);
        return;
      }
      B(), ae.current = null, jt(null), Z({ clipId: f, uri: j, phase: "idle", attempt: 0 });
    }
  }, [L?.id, u, l, B, Z]), gt.current !== L?.id && (gt.current && L?.id && L.mediaRef.kind !== "missing" && !Gt ? it.current = {
    clipId: L.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : it.current = null, gt.current = L?.id), (!L || L.mediaRef.kind === "missing" || dn === L.id) && (Ht.current = !1);
  const Ne = c.useCallback(
    async (f, j = !0) => {
      if (h)
        return await h(f, { forceRefresh: j });
      if (v)
        return await v(f, { forceRefresh: j });
      if (p)
        try {
          const W = await p(f);
          return W ? { uri: f, playbackUrl: W } : { uri: f, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (W) {
          const Q = (W instanceof Error ? W.message : String(W ?? "")).toUpperCase(), se = Q.includes("UNAUTHORIZED") || Q.includes("SANDBOX_VIOLATION") || Q.includes("INVALID_FILE_PATH") ? "unauthorized" : Q.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: f, playbackUrl: null, cause: se, message: W instanceof Error ? W.message : String(W) };
        }
      return { uri: f, playbackUrl: null, cause: "unknown" };
    },
    [h, v, p]
  ), J = c.useCallback(
    (f, j, W, Q = "decode_failed") => {
      if (W >= Ga) {
        ae.current = null, Z({
          clipId: f.id,
          uri: j,
          phase: "failed",
          attempt: Ga,
          cause: Q
        });
        return;
      }
      B();
      const se = Ge.current, we = W + 1;
      Z({
        clipId: f.id,
        uri: j,
        phase: "retrying",
        attempt: we,
        cause: Q
      });
      const Ce = Ir[W];
      Te.current = setTimeout(() => {
        Te.current = null, Ge.current === se && (ae.current = { clipId: f.id, uri: j, gen: se }, Ne(j, !0).then((je) => {
          if (Ge.current === se) {
            if (je.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(je.playbackUrl)) {
              ae.current?.gen === se && (ae.current.resolvedUrl = je.playbackUrl), h || en((Re) => ({
                ...Re,
                [j]: { url: je.playbackUrl, baseUrl: l?.[j] }
              })), jt(null), Qt((Re) => Re + 1);
              return;
            }
            if (ae.current = null, je.cause === "transcoding") {
              Mt((Re) => ({ ...Re, [j]: !0 })), Z({
                clipId: f.id,
                uri: j,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (je.cause === "unauthorized") {
              Z({
                clipId: f.id,
                uri: j,
                phase: "failed",
                attempt: we,
                cause: "unauthorized"
              });
              return;
            }
            J(f, j, we, je.cause ?? Q);
          }
        }));
      }, Ce);
    },
    [B, Ne, h, l, Z]
  ), be = c.useCallback(
    (f) => {
      En(f), f && (B(), ae.current = null, jt(null), Z({ clipId: L?.id ?? "", uri: u ?? "", phase: "idle", attempt: 0 }), u && Mt((j) => {
        if (!j[u]) return j;
        const W = { ...j };
        return delete W[u], W;
      }));
    },
    [B, L?.id, u, Z]
  ), _e = c.useCallback(() => {
    ta.current || ((Wt.current || Ee.current) && xt.current(), Wt.current || ye.current());
  }, []), Ve = c.useCallback(
    (f) => {
      if (!L?.id) return;
      const j = f?.uri ?? L.mediaRef.uri, W = f?.url ?? A;
      if (W && Se.evictByUrl(W), jt(L.id), L.mediaRef.kind === "missing") return;
      if (!!!(h || v || p)) {
        Z({ clipId: L.id, uri: j, phase: "idle", attempt: 0 });
        return;
      }
      if (!h && j && en((Ce) => ({
        ...Ce,
        [j]: { url: null, baseUrl: l?.[j] }
      })), f?.cause === "unauthorized") {
        B(), ae.current = null, Z({
          clipId: L.id,
          uri: j,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const se = F.current;
      if (se.clipId === L.id && se.uri === j && se.phase === "retrying" && Te.current !== null)
        return;
      ae.current = null;
      const we = se.clipId === L.id && se.uri === j ? se.attempt : 0;
      J(L, j, we, f?.cause ?? "decode_failed");
    },
    [
      L,
      A,
      h,
      v,
      p,
      l,
      B,
      J,
      Z
    ]
  ), Ct = c.useCallback(() => {
    if (!L || L.mediaRef.kind === "missing") return;
    const f = L.mediaRef.uri;
    B(), ae.current = null;
    const j = Ge.current;
    A && Se.evictByUrl(A), jt(null), Z({ clipId: L.id, uri: f, phase: "retrying", attempt: 0 }), h || en((W) => ({
      ...W,
      [f]: { url: null, baseUrl: l?.[f] }
    })), Ne(f, !0).then((W) => {
      Ge.current === j && (W.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(W.playbackUrl) ? (h || en((Q) => ({
        ...Q,
        [f]: { url: W.playbackUrl, baseUrl: l?.[f] }
      })), jt(null), Z({ clipId: L.id, uri: f, phase: "idle", attempt: 0 }), Qt((Q) => Q + 1)) : W.cause === "transcoding" ? (Mt((Q) => ({ ...Q, [f]: !0 })), Z({ clipId: L.id, uri: f, phase: "idle", attempt: 0 })) : (jt(L.id), Z({
        clipId: L.id,
        uri: f,
        phase: "failed",
        attempt: Ga,
        cause: W.cause ?? "missing_file"
      })));
    });
  }, [
    L,
    A,
    B,
    h,
    l,
    Ne,
    Z
  ]), Tt = c.useCallback(() => {
    _t.current.getImageDataCallCount += 1;
  }, []), Ft = $i(
    L,
    L ? nn - ge(L.timelineStart) : 0,
    S,
    fn,
    pe,
    ke,
    Be,
    p,
    g,
    qt,
    {
      volume: Dt,
      onAudioStatus: Qn,
      retrySignal: Ca,
      mediaReloadSignal: Ia,
      suppressAutoResolve: !!(L?.id && Ke.clipId === L.id && Ke.phase !== "idle"),
      zeroCopy: Me,
      liveHandleRef: ut,
      onReadyChange: be,
      onFrameAvailable: _e,
      onError: Ve,
      onGetImageDataCall: Tt
    }
  ), Ye = kt.status === "error" ? kt : cn.status === "error" ? cn : kt.status === "blocked" ? kt : cn.status === "blocked" ? cn : { status: "idle" }, Qe = c.useCallback(() => {
    kt.retryAudioPlayback(), On((f) => f + 1);
  }, [kt.retryAudioPlayback]), fe = c.useCallback(() => {
    mt((f) => f + 1);
  }, []), ce = yc(
    Je ? Pe : [],
    S,
    Be,
    p,
    g,
    Je,
    fe,
    _e,
    h,
    Oe
  ), de = kc(
    Je ? [] : Pe,
    S,
    pe,
    ke,
    Be,
    p,
    g,
    Tt,
    h,
    Oe
  ), Le = ot?.transition.durationSec ?? 0, Ie = Xe ? ge(Xe.sourceRange.duration) : 0, $e = (Xe?.id === Ze?.fromSeed ? Ie - Le : 0) + Le * (Ze?.progress ?? 0), ft = $i(
    Xe?.id !== L?.id ? Xe : null,
    $e,
    !1,
    !0,
    pe,
    ke,
    Be,
    p,
    g,
    !1,
    {
      onGetImageDataCall: Tt
    }
  ), et = c.useMemo(() => ({
    ...L && !Me ? { [L.id]: Ft ?? js(L, pe, ke) } : {},
    ...Xe && !Me ? { [Xe.id]: ft ?? js(Xe, pe, ke) } : {}
  }), [L, Ft, Xe, ft, Me, pe, ke]), pt = Me ? !!(L && dn !== L.id && (xn || Ht.current)) : !!(sr(L?.id, et, Ze) || Gt), Wn = Me ? pt ? "true" : void 0 : Ft ? "true" : void 0;
  c.useEffect(() => {
    const f = Me && !!ut.current?.ready;
    S && Ue && !pt && !f && L?.mediaRef.kind !== "missing" && (_t.current.notReadyFlashCount += 1);
  }, [S, Ue, pt, Me, L?.mediaRef.kind]);
  const da = !!(u && (m?.[u] === "pending" || ln[u]) && !pt), Sa = !!(L && Ke.clipId === L.id && Ke.phase === "retrying"), qe = c.useMemo(() => {
    if (!L || L.mediaRef.kind === "missing" || Ke.clipId !== L.id || Ke.phase !== "failed") return null;
    const f = Ke.cause ?? "decode_failed", j = fl(f), W = pl(L.mediaRef.uri);
    return {
      clipId: L.id,
      clipName: L.name,
      fileName: W,
      uri: L.mediaRef.uri,
      cause: f,
      causeLabelZh: j,
      messageZh: `素材「${L.name}」(${W}) 加载失败：${j}`
    };
  }, [L, Ke]);
  c.useEffect(() => {
    const f = /* @__PURE__ */ new Set();
    if (Be) {
      const j = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((W) => W.tracks)
      ];
      for (const W of j)
        for (const Q of W.clips) {
          const se = Be[Q.mediaRef.uri];
          se && f.add(se);
          for (const we of Q.takes) {
            const Ce = Be[we.mediaRef.uri];
            Ce && f.add(Ce);
          }
        }
    }
    Se.pruneUnusedUrls(f);
  }, [a.tracks, a.timelines, Be]);
  const Cn = c.useCallback(
    (f) => {
      if (!Be) return;
      const j = yl(a.tracks, f, Mr), W = [];
      for (const Q of j) {
        const se = Be[Q.uri];
        !se || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(se) || W.push({
          pinId: Q.pinId,
          url: se,
          kind: Q.kind,
          seekTimeSec: Q.sourceStartSec
        });
      }
      Se.syncLookaheadPins(W);
    },
    [a.tracks, Be]
  );
  c.useEffect(() => {
    Cn(nn);
  }, [Cn, nn]);
  const tt = c.useMemo(
    () => Ji(
      a,
      X,
      De,
      S
    ),
    [a, X, De, S]
  ), Xt = c.useMemo(
    () => er(a, X, De, S),
    [a, X, De, S]
  ), Ot = c.useMemo(
    () => Qi(
      a,
      X,
      De,
      S
    ),
    [a, X, De, S]
  ), It = c.useMemo(
    () => tr(
      a,
      X,
      De,
      S
    ),
    [a, X, De, S]
  ), na = c.useMemo(() => {
    if (!K || !o)
      return null;
    const f = O ?? {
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
        ...f,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: j.nodeGraphs.find((Q) => Q.id === o.id) ?? j.nodeGraphs[0] ?? o,
        luts: Ya(j.luts),
        label: f.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Ut,
        label: f.summaryZh ?? "Bot 新方案"
      };
    }
  }, [K, o, O, a, Ut]);
  c.useEffect(() => {
    if (Me) {
      on(!1), gn.current?.dispose(), Yt.current?.dispose(), gn.current = null, Yt.current = null;
      return;
    }
    let f = !1;
    on(!1);
    const j = pi(), W = pi();
    return gn.current = j, Yt.current = W, Promise.all([
      j.initialize(jn.current),
      W.initialize(wt.current)
    ]).then(() => {
      f || on(!0);
    }), () => {
      f = !0, j.dispose(), W.dispose(), gn.current = null, Yt.current = null;
    };
  }, [Me]);
  const Dn = c.useCallback(() => {
    if (typeof window > "u") return;
    const f = Se.getStats(), j = {
      zeroCopyDrawCount: _t.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: _t.current.rgbaFallbackDrawCount,
      getImageDataCallCount: _t.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: _t.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: _t.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [..._t.current.cutTransitionLatenciesMs],
      poolHits: f.hits,
      poolMisses: f.misses,
      videoPoolSize: f.videoPoolSize,
      audioPoolSize: f.audioPoolSize,
      canvasWidth: pe,
      canvasHeight: ke,
      zeroCopyActive: Me
    };
    window.__OVS_PREVIEW_PERF__ = j;
  }, [pe, ke, Me]), Un = c.useCallback(() => {
    if (Me && L) {
      const f = jn.current, j = ut.current;
      if (f && j && j.ready && (j.kind === "image" || j.element.readyState >= 2 && !j.element.seeking)) {
        const Q = f.getContext("2d");
        if (Q && kl(Q, j.element, pe, ke, qt) && (Ht.current = !0, _t.current.zeroCopyDrawCount += 1, it.current && it.current.clipId === L.id)) {
          const se = typeof performance < "u" ? performance.now() : Date.now();
          _t.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, se - it.current.startMs).toFixed(2))
          ), it.current = null;
        }
      }
    }
    if (Je) {
      const f = _n.current;
      if (f) {
        const j = f.getContext("2d");
        if (j) {
          j.clearRect(0, 0, pe, ke);
          const W = ce.current;
          if (W.length > 0) {
            let Q = !1;
            for (const se of W) {
              if (!(se.ready && (se.kind === "image" || se.element.readyState >= 2 && !se.element.seeking))) continue;
              const Ce = se.kind === "video" ? se.element.videoWidth : se.element.naturalWidth, je = se.kind === "video" ? se.element.videoHeight : se.element.naturalHeight;
              if (!Ce || !je) continue;
              const Re = Math.min(pe / Ce, ke / je), Rt = Ce * Re, Et = je * Re;
              j.drawImage(
                se.element,
                (pe - Rt) / 2,
                (ke - Et) / 2,
                Rt,
                Et
              ), Q = !0;
            }
            Q && (_t.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Dn();
  }, [
    Me,
    Je,
    L,
    pe,
    ke,
    qt,
    Dn
  ]);
  xt.current = Un, c.useEffect(() => {
    if (!Me && !Je) {
      Dn();
      return;
    }
    Un();
  }, [
    Me,
    Je,
    xn,
    vt,
    Pe,
    L?.id,
    De,
    Un,
    Dn
  ]), c.useEffect(() => {
    if (!S || !Me && !Je) return;
    let f = !1, j = 0, W = 0;
    const Q = (se) => {
      f || (Un(), se - W >= 250 && (W = se, Cn(ge(ea.current))), j = requestAnimationFrame(Q));
    };
    return j = requestAnimationFrame(Q), () => {
      f = !0, cancelAnimationFrame(j);
    };
  }, [S, Me, Je, Un, Cn]);
  const ua = c.useCallback(() => {
    Me || !Rn || !ht || !pt || !fi(ht)?.ok || (bi({
      graph: ht,
      luts: Ut,
      activeClip: L ?? null,
      width: pe,
      height: ke,
      renderer: gn.current ?? void 0,
      transitionBlend: Ze,
      decodedFrames: et
    }), _t.current.rgbaFallbackDrawCount += 1, K && na && wt.current && (Yt.current?.attachFallbackCanvas(wt.current), fi(na.graph)?.ok && bi({
      graph: na.graph,
      luts: na.luts,
      activeClip: L ?? null,
      width: pe,
      height: ke,
      renderer: Yt.current ?? void 0,
      transitionBlend: Ze,
      decodedFrames: et
    })), Dn());
  }, [
    Me,
    Rn,
    pt,
    ht,
    Ut,
    L,
    et,
    De,
    pe,
    ke,
    K,
    na,
    Ze,
    Dn
  ]);
  ye.current = ua, c.useEffect(() => {
    ua();
  }, [ua]), c.useEffect(() => {
    if (Je) return;
    const f = _n.current;
    if (!f) return;
    const j = f.getContext("2d");
    if (!j) return;
    if (Pe.length === 0) {
      j.clearRect(0, 0, pe, ke);
      return;
    }
    const W = Pe.map((we) => de[we.clip.id]), Q = wl(pe, ke, W);
    if (j.clearRect(0, 0, pe, ke), !Q) return;
    const se = typeof j.createImageData == "function" ? j.createImageData(pe, ke) : new ImageData(pe, ke);
    se.data.set(Q.data), j.putImageData(se, 0, 0);
  }, [Je, Pe, de, pe, ke]), c.useEffect(() => {
    const f = Tn.current;
    if (!f) return;
    const j = f.getContext("2d");
    if (!j) return;
    if (Ot) {
      const Q = Io({
        scene: Ot.scene,
        timeSec: Ot.localTimeSec,
        width: pe,
        height: ke
      });
      Ka(j, Q);
      return;
    }
    if (Xt) {
      const Q = So({
        scene: Xt.scene,
        timeSec: Xt.localTimeSec,
        width: pe,
        height: ke
      });
      Ka(j, Q);
      return;
    }
    if (It) {
      const Q = wo({
        templateId: It.templateId,
        timeSec: It.localTimeSec,
        params: It.params,
        width: pe,
        height: ke
      });
      Ka(j, Q);
      return;
    }
    if (!tt) {
      j.clearRect(0, 0, pe, ke);
      return;
    }
    const W = Mo({
      templateId: tt.templateId,
      timeSec: tt.localTimeSec,
      params: tt.params,
      width: pe,
      height: ke
    });
    Ka(j, W);
  }, [Ot, Xt, It, tt, pe, ke]);
  const ma = (f) => {
    const j = Fn.current;
    if (!j) return;
    const W = j.getBoundingClientRect();
    if (W.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (f - W.left) / W.width * 100))
    );
    M(Q);
  }, ha = (f) => {
    if (f.stopPropagation(), f.preventDefault(), at.current = f.pointerId, he(!0), typeof f.currentTarget.setPointerCapture == "function")
      try {
        f.currentTarget.setPointerCapture(f.pointerId);
      } catch {
      }
    ma(f.clientX);
  }, Oa = (f) => {
    le && (at.current !== null && typeof f.pointerId == "number" && f.pointerId !== at.current || (f.stopPropagation(), ma(f.clientX)));
  }, Bt = (f) => {
    if (le && !(at.current !== null && typeof f.pointerId == "number" && f.pointerId !== at.current) && (f.stopPropagation(), at.current = null, he(!1), typeof f.currentTarget.releasePointerCapture == "function"))
      try {
        f.currentTarget.releasePointerCapture(f.pointerId);
      } catch {
      }
  }, Ba = (f) => {
    if (!tn || typeof f.button == "number" && f.button !== 0 || f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]'))
      return;
    f.preventDefault(), vn.current?.(), vn.current = null;
    const j = f.currentTarget, W = f.pointerId;
    if (rn.current = W, typeof j.setPointerCapture == "function")
      try {
        j.setPointerCapture(W);
      } catch {
      }
    const Q = f.clientX, se = f.clientY, we = hn.x, Ce = hn.y, je = (Et) => {
      const Pt = Et;
      if (rn.current !== null && typeof Pt.pointerId == "number" && Pt.pointerId !== rn.current || !Number.isFinite(Pt.clientX) || !Number.isFinite(Pt.clientY))
        return;
      const nt = Pt.clientX - Q, za = Pt.clientY - se;
      dt(Ln(we + nt, Ce + za));
    }, Re = () => {
      if (rn.current = null, typeof window < "u" && (window.removeEventListener("pointermove", je), window.removeEventListener("pointerup", Rt), window.removeEventListener("pointercancel", Rt), window.removeEventListener("blur", Rt)), typeof j.releasePointerCapture == "function")
        try {
          j.releasePointerCapture(W);
        } catch {
        }
    }, Rt = (Et) => {
      Et.type !== "blur" && rn.current !== null && typeof Et.pointerId == "number" && Et.pointerId !== rn.current || (vn.current = null, Re(), Jn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", je), window.addEventListener("pointerup", Rt), window.addEventListener("pointercancel", Rt), window.addEventListener("blur", Rt)), vn.current = Re, Jn(!0);
  }, In = Math.max(0, Math.min(100, y)), fa = ir(a).length, Zn = H === "custom" && zi.some((f) => Math.abs(f - ve) < 1e-4), Vn = H === "fit" ? "fit" : String(ve), [pa, Pa] = c.useState(!1), La = {
    ...yt ? {
      width: `${yt.width}px`,
      height: `${yt.height}px`
    } : {},
    ...H === "custom" ? {
      transform: `translate3d(${hn.x}px, ${hn.y}px, 0) scale(${un})`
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
          /* @__PURE__ */ n.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ n.jsx("span", { className: "aio-preview-clip-name", children: X?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: H === "custom" && ve <= Ks,
                  onClick: () => zn(Zi(un, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Vn,
                  onChange: (f) => {
                    const j = f.target.value;
                    j === "fit" ? yn() : zn(Number(j));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    H === "custom" && !Zn && /* @__PURE__ */ n.jsxs("option", { value: String(ve), children: [
                      Math.round(ve * 100),
                      "%"
                    ] }),
                    zi.map((f) => /* @__PURE__ */ n.jsxs("option", { value: String(f), children: [
                      Math.round(f * 100),
                      "%"
                    ] }, f))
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
                  disabled: H === "custom" && ve >= qs,
                  onClick: () => zn(Zi(un, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${H === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: yn,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": K,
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
                "aria-pressed": !G,
                onClick: _,
                children: G ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${P ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": P,
                title: P ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => D?.(),
                children: P ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!fa && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => Y?.(),
            children: [
              "含未绑定占位分镜 (",
              fa,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: Yn,
              className: `aio-viewport-stage-box ${tn ? "aio-viewport-pannable" : ""} ${Na ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ n.jsxs(
                "div",
                {
                  ref: Fn,
                  className: `aio-viewport-frame aio-aspect-${te.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": H,
                  "data-preview-zoom-scale": un.toFixed(2),
                  "data-preview-pan-x": String(hn.x),
                  "data-preview-pan-y": String(hn.y),
                  style: La,
                  onDragOver: (f) => {
                    !Ue && Y && f.dataTransfer.types.includes("Files") && f.preventDefault();
                  },
                  onDrop: (f) => {
                    !Ue && Y && f.dataTransfer.files.length && (f.preventDefault(), Y(Array.from(f.dataTransfer.files)));
                  },
                  onPointerDown: Ba,
                  onDoubleClick: (f) => {
                    f.target instanceof Element && f.target.closest('[data-testid="split-compare-divider"]') || yn();
                  },
                  children: [
                    !Ue && /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !Y,
                            onClick: () => Y?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                        w && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: w, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ n.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    Ue && !pt && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: L?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : da ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      "素材未就绪或待解码 · ",
                      /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                    ] }) : Sa ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: jn,
                        width: pe,
                        height: ke,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": L?.metadata?.storyboard === !0 ? L.name : void 0,
                        "data-decoded-media": Wn,
                        "data-active-transition-preset": ot?.transition.presetId ?? "",
                        hidden: !pt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      Me ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: _n,
                        width: pe,
                        height: ke,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Pe.length,
                        "data-overlay-clip-ids": Pe.map((f) => f.clip.id).join(","),
                        hidden: !Ue || Pe.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: Tn,
                        width: pe,
                        height: ke,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": tt?.templateId ?? "",
                        "data-motion-window-mode": tt?.mode ?? "",
                        hidden: !Ue,
                        "aria-hidden": "true"
                      }
                    ),
                    Ue && ot && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${ot.displayNameZh} ${Math.round(ot.progress * 100)}%` : `Transition · ${ot.displayNameEn} ${Math.round(ot.progress * 100)}%`
                      }
                    ),
                    Ue && !ot && Ot && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ot.titleZh}` : `Math Motion · ${Ot.titleEn}`
                      }
                    ),
                    Ue && !ot && !Ot && Xt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Xt.titleZh}` : `3D · ${Xt.titleEn}`
                      }
                    ),
                    Ue && !ot && !Ot && !Xt && It && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${It.titleZh}` : `Motion Canvas · ${It.titleEn}`
                      }
                    ),
                    Ue && !ot && !Ot && !Xt && !It && tt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${tt.nameZh}` : `Motion · ${tt.nameEn}`
                      }
                    ),
                    Ue && $n.length > 0 && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: Zt > 2 ? {
                          WebkitLineClamp: Zt,
                          fontSize: `${10.5 / Zt}cqh`
                        } : void 0, children: $n.map((f, j) => /* @__PURE__ */ n.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: f.style && /^#[0-9a-f]{6}$/i.test(f.style.color) ? f.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${f.id}`,
                            children: [
                              j > 0 && /* @__PURE__ */ n.jsx("br", {}),
                              f.text
                            ]
                          },
                          f.id
                        )) })
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-preview-top-left-pills",
                        "data-testid": "preview-top-left-pills",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-layer-mask-pill ${pa ? "aio-layer-mask-pill-active" : ""}`,
                              "data-testid": "preview-layer-mask-toggle",
                              "aria-pressed": pa,
                              onPointerDown: (f) => f.stopPropagation(),
                              onDoubleClick: (f) => f.stopPropagation(),
                              onClick: (f) => {
                                f.stopPropagation(), Pa((j) => !j);
                              },
                              children: t === "zh-CN" ? "分层/遮罩" : "Layers/Mask"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-layer-mask-pill aio-editing-room-pill",
                              "data-testid": "preview-editing-room-btn",
                              onPointerDown: (f) => f.stopPropagation(),
                              onDoubleClick: (f) => f.stopPropagation(),
                              onClick: (f) => {
                                f.stopPropagation(), U?.();
                              },
                              children: t === "zh-CN" ? "局部改片" : "Editing Room"
                            }
                          )
                        ]
                      }
                    ),
                    pa && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-layer-mask-overlay",
                        "data-testid": "preview-layer-mask-overlay",
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ n.jsx("span", { className: "aio-layer-mask-badge", children: t === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((f) => f.metadata?.layerRole || f.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((f) => f.metadata?.layerRole || f.metadata?.maskJsonPath).length}` })
                      }
                    ),
                    Ue && K && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${In}%)` },
                              children: /* @__PURE__ */ n.jsx(
                                "canvas",
                                {
                                  ref: wt,
                                  width: Hi,
                                  height: Wi,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !pt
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
                              "aria-valuenow": In,
                              tabIndex: 0,
                              style: { left: `${In}%` },
                              onMouseDown: (f) => f.stopPropagation(),
                              onDoubleClick: (f) => f.stopPropagation(),
                              onPointerDown: ha,
                              onPointerMove: Oa,
                              onPointerUp: Bt,
                              onPointerCancel: Bt,
                              onKeyDown: (f) => {
                                f.key === "ArrowLeft" ? (f.preventDefault(), M(Math.max(0, In - 5))) : f.key === "ArrowRight" && (f.preventDefault(), M(Math.min(100, In + 5)));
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
          Ue && K && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: In,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (f) => M(Number(f.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              In,
              "%）"
            ] })
          ] })
        ] }),
        Sa && !qe && /* @__PURE__ */ n.jsx(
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
              Math.max(1, Ke.attempt),
              "/",
              Ga,
              " 次）"
            ] })
          }
        ),
        qe && /* @__PURE__ */ n.jsxs(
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
              /* @__PURE__ */ n.jsx("span", { children: qe.messageZh }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: Ct,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !$t && (Ye.status === "blocked" || Ye.status === "error") && /* @__PURE__ */ n.jsxs(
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
              background: Ye.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Ye.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: Ye.message ?? (Ye.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: Qe,
                  children: Ye.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !E,
                title: "撤销 (Cmd+Z)",
                onClick: N,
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
                onClick: q,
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
                onClick: T,
                children: S ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${$t ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": $t,
                "aria-label": $t ? t === "zh-CN" ? "取消静音" : "Unmute" : t === "zh-CN" ? "静音预览" : "Mute",
                title: $t ? t === "zh-CN" ? "取消静音" : "Unmute preview" : t === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => st((f) => !f),
                children: $t ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              Nl,
              {
                subscribePlayhead: C,
                getPlayhead: I,
                fallbackPlayhead: De
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((f) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${te === f ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${f}`,
              onClick: () => ne(f),
              children: f
            },
            f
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
function Kl({ project: e, clip: t, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: l, openSettings: p, focusPrompt: v }) {
  const [h, m] = c.useState(!1), [g, b] = c.useState([]), [k, C] = c.useState(""), I = c.useRef(null);
  c.useEffect(() => {
    v && I.current?.focus();
  }, [v]);
  const [S, E] = c.useState(5), [V, G] = c.useState("480p"), [K, y] = c.useState("16:9"), [O, P] = c.useState(!1), [D, Y] = c.useState({}), [w, x] = c.useState(), [T, N] = c.useState(!1), [q, _] = c.useState(), z = e.modelPoolConfig ?? co, M = c.useMemo(() => lo(z.customFalEndpoints).filter((H) => H.modality === "video" && z.enabledModelIds.includes(H.modelId)), [z]), U = t?.id ?? "new-shot", X = c.useMemo(() => {
    const H = g.filter((ve) => M.some((Ae) => Ae.modelId === ve)), me = (ve) => D[ve]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: U,
      prompt: k.trim(),
      endpointIds: (H.length ? H : M.slice(0, 1).map((ve) => ve.modelId)).slice(0, h ? 3 : 1),
      dispatchMode: h ? "multi_model" : "single",
      durationSec: S,
      resolution: V,
      aspectRatio: K,
      audio: O,
      startImageUrl: D.startImageUrl?.trim() || void 0,
      endImageUrl: D.endImageUrl?.trim() || void 0,
      videoUrl: D.videoUrl?.trim() || void 0,
      referenceImageUrls: me("referenceImageUrls"),
      referenceVideoUrls: me("referenceVideoUrls"),
      referenceAudioUrls: me("referenceAudioUrls")
    };
  }, [k, M, g, h, U, e.id, S, V, K, O, D]);
  c.useEffect(() => {
    if (!s || !a || !i || !X.prompt || !X.endpointIds.length || !X.durationSec || X.durationSec < 2 || X.durationSec > 45) return;
    let H = !0;
    const me = setTimeout(() => {
      i(X).then((ve) => {
        H && x({ request: X, quote: ve });
      }).catch(() => {
        H && x({ request: X, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      H = !1, clearTimeout(me);
    };
  }, [s, a, i, X, e.costLedger, e.budgetGuard]);
  const te = w?.request === X ? w.quote : void 0, ne = te?.ok ? te.reservedCostUsd : te?.estimatedCostUsd, le = e.tracks.filter((H) => H.kind === "take-candidates").flatMap((H) => H.clips.flatMap((me) => me.takes.filter((ve) => ve.mediaRef.metadata?.gatewayProviderId === "fal").map((ve) => ({ carrier: me, take: ve })))), he = async () => {
    if (!(T || !te?.ok)) {
      N(!0), _(void 0);
      try {
        _(await r({ ...X, confirmedMaxCostUsd: te.reservedCostUsd }));
      } catch {
        _({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ n.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ n.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ n.jsx("textarea", { ref: I, value: k, maxLength: 4e3, disabled: T, onChange: (H) => C(H.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ n.jsxs("fieldset", { disabled: T, children: [
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: h, onChange: (H) => m(H.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ n.jsxs(
          "select",
          {
            multiple: h,
            value: h ? [...X.endpointIds] : X.endpointIds[0] ?? "",
            onChange: (H) => b(Array.from(H.target.selectedOptions, (me) => me.value).slice(0, 3)),
            children: [
              !M.length && /* @__PURE__ */ n.jsx("option", { value: "", children: "未启用视频模型" }),
              M.map((H) => /* @__PURE__ */ n.jsx("option", { value: H.modelId, children: H.displayName }, H.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "搜索与启用模型" }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ n.jsx("input", { type: "number", min: 2, max: 45, value: S, onChange: (H) => E(Number(H.target.value)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ n.jsx("select", { value: V, onChange: (H) => G(ui.parse(H.target.value)), children: ui.options.map((H) => /* @__PURE__ */ n.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: K, onChange: (H) => y(mi.parse(H.target.value)), children: mi.options.map((H) => /* @__PURE__ */ n.jsx("option", { children: H }, H)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: O, onChange: (H) => P(H.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ml.map(([H, me]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          me,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: D[H] ?? "",
              placeholder: H.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (ve) => Y({ ...D, [H]: ve.target.value })
            }
          )
        ] }, H))
      ] }),
      /* @__PURE__ */ n.jsxs("p", { "aria-live": "polite", children: [
        ne !== void 0 && `预占 $${ne.toFixed(2)} · `,
        te?.ok ? "预算充足" : te?.messageZh ?? "填写生成参数后显示预算与费用。",
        te?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void he(), disabled: !te?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: p, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ n.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (T || q) && /* @__PURE__ */ n.jsx("p", { role: "status", children: T ? "正在生成并下载候选镜头…" : q?.messageZh }),
    q?.lanes?.filter((H) => !H.ok).map((H) => /* @__PURE__ */ n.jsxs("small", { children: [
      H.endpointId,
      "：",
      H.errorMessage ?? "生成失败"
    ] }, H.endpointId)),
    le.map(({ carrier: H, take: me }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: me.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(H.id, me.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(me.id), children: "采用到主轨 V1" })
    ] }, me.id))
  ] });
}
export {
  Hl as A,
  Pl as B,
  Kl as F,
  _c as G,
  Wl as M,
  Gc as N,
  Vl as P,
  Al as S,
  el as V,
  Dl as a,
  ls as b,
  Ec as c,
  Bl as d,
  Eo as e,
  Rc as f,
  Ya as g,
  Fl as h,
  gi as i,
  fs as j,
  Ll as k,
  Se as l,
  Ol as m,
  dr as n,
  Zl as o,
  El as p,
  zl as q,
  bi as r,
  Ul as s,
  Do as t,
  $l as u,
  As as v,
  Qc as w,
  Gi as x,
  Xi as y
};
