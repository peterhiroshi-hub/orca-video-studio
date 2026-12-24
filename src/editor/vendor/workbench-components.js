/* Bundled offline from IcestoneTech/video-studio-core@4c908aaddb4ceaee0e81f429979376b7cb7a5569 (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as Aa, B as ge, y as Cs, Z as ss, o as Hr, u as Wr, createRationalTime as fn, D as tr, w as qa, getProjectTimelines as Is, getActiveTimelineId as Ss, _ as ra, $ as Ur, a0 as Zr, createTimeRange as ai, a1 as Ga, a2 as si, a3 as ii, a4 as Vr, a5 as Kr, a6 as qr, a7 as Gr, a8 as ri, a9 as Xr, BROADCAST_MENTION_ALIASES as Jr, aa as Yr, ab as Qr, ac as eo, isBuiltinDirectorSkillId as oi, ad as to, z as tn, ae as no, af as ao, ag as so, E as ci, getMathExplainerTemplate as li, e as io, d as ro, ah as oo, ai as co, H as di, i as ui } from "./core-schema.js";
import { A as lo, s as uo, C as mo, a as ho, b as fo, c as po, M as bo } from "./workbench-modals.js";
import { c as go, a as vo, e as nr, N as xo, r as is, C as yo, b as rs, W as ko, p as No, d as Co, f as Za, g as Io, h as So, i as wo, j as mi, k as Mo, l as jo, m as To, n as _o } from "./ovs-engines.js";
const Ro = go();
function Xa(e) {
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Ro])
    t.has(a.id) || (t.add(a.id), s.push(a));
  return s;
}
function hi(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: nr(e) };
  } catch (t) {
    return t instanceof xo ? {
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
function fi() {
  return new ko();
}
function _l(e) {
  return No(e);
}
function ar(e, t, s) {
  const a = e ? t?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? t?.[s.fromSeed] : a, r = s?.toSeed ? t?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function ws(e, t, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = vo(t, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = t, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(t, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const l = t * 0.075, f = t - 2 * l, v = Math.min(t, s);
  r.save(), r.beginPath(), r.rect(l, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${Aa(e.timelineStart)} · ${ge(e.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: u } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = m.length - 1, p = m[g] + u;
    if (r.measureText(p).width <= f) m[g] = p;
    else if (g === 0 && m[g] && r.measureText(u).width <= f) m.push(u.trimStart());
    else {
      let y = m[g].trimEnd();
      for (; y.includes(" ") && r.measureText(y + "…").width > f; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const C = Array.from(new Intl.Segmenter().segment(y || p.trimEnd()), (N) => N.segment);
      for (; C.length && r.measureText(C.join("") + "…").width > f; ) C.pop();
      m[g] = C.join("") + "…";
      break;
    }
  }
  return m.forEach((u, g) => r.fillText(u, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + m.length * 0.092), f), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
}
function pi(e) {
  const t = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = ar(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : ws(e.activeClip, t, s);
  if (r) {
    const f = { graph: e.graph, sourceFrame: r, luts: Xa(e.luts) };
    return e.renderer?.renderFrame(f) ?? is(f, e.capability);
  }
  if (!i)
    return {
      frame: rs(t, s, [10, 14, 24, 255]),
      plan: nr(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? yo,
      renderTimeMs: 0
    };
  const { source: o } = i, l = Xa(e.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : rs(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : rs(t, s, [10, 14, 24, 255]), m = e.graph.nodes.find((g) => g.kind === "output"), u = m ? e.graph.edges.find((g) => g.toNodeId === m.id) : void 0;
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
      }) : is(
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
  }) : is(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: l
    },
    e.capability
  );
}
function sr(e) {
  return Cs(e.tracks).all.filter((t) => t.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(t.mediaRef.uri));
}
function Rl(e, t) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!t) {
      a(void 0);
      return;
    }
    let l = !0;
    const f = Cs(e.tracks).all, v = /* @__PURE__ */ new Set();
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
  const { video: i, all: r } = Cs(e.tracks), o = t && s?.project === e ? r.filter((l) => s.ids.has(l.id)) : sr(e);
  return {
    pending: !!t && s?.project !== e,
    empty: !i.length,
    missing: o,
    draftLabel: o.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const El = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Os = null;
function Bs(e, t = {}) {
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
function Eo(e, t, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (u) => u.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (u, g) => u + g.clips.length,
    0
  ), l = e.tracks.reduce((u, g) => u + g.clips.length, 0);
  if (t === "otio") {
    const u = bi(e, "otio", s);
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
    const u = bi(e, "fcpxml", s);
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
  const f = Bs(e, s.localRender), v = s.alphaMode ?? "none", m = s.outputDir ?? ".work/renders";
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
function os(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Os;
  if (!a)
    return Eo(e, t, s);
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
async function $l(e, t, s = {}) {
  if (t === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return os(e, t, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Os, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Bs(e, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return os(e, t, {
      ...s,
      overlayAssets: l
    });
  }
  return os(e, t, s);
}
function bi(e, t, s = {}) {
  const a = s.id ?? `exp_${t}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return ss.parse({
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
    return ss.parse({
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
  const r = s.provider !== void 0 ? s.provider : Os, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Bs(e, s.localRender);
  return ss.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const va = 0.25, xa = 8, cs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function $o(e, t) {
  const s = qa(e), a = qa(t);
  return s.num === a.num && s.den === a.den;
}
function Ms(e, t) {
  return $o(e.rate, t) ? { value: e.value, rate: t } : tr(e, t, "nearest");
}
function Al(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const s = t.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Kn(e, t) {
  return Ms(e.sourceRange.duration, t).value;
}
function Ao(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Kn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function gi(e, t) {
  if (t === "in")
    return cs.find((a) => a > e + 1e-6) ?? xa;
  for (let s = cs.length - 1; s >= 0; s--) {
    const a = cs[s];
    if (a < e - 1e-6)
      return a;
  }
  return va;
}
function Do(e) {
  const t = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Ms(i.time, t);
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
        const r = Ms(i.sourceRange.duration, t);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || Hr(o.time, r) > 0) continue;
          const l = Wr(i.timelineStart, o.time, t);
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
function Fo(e, t, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(t)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, l = Math.max(1, Math.round(r * o)), f = [4, 5, 3, 2].find(
    (g) => l >= g && l % g === 0
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), m = [];
  let u = -1;
  for (let g = 0; g <= a; g += l) {
    g !== u && (m.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: Aa(fn(g, t)),
      isMajor: !0
    }), u = g);
    for (let p = 1; p < v; p += 1) {
      const y = f ? g + l / f * p : g + Math.round(l * p / v);
      y <= u || y >= g + l || y > a || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), u = y);
    }
  }
  return m;
}
function Oo(e, t = 48) {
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
const Bo = 550, Po = 320, ls = 1800, vi = 8e3, js = 40, ds = 864e5, Va = 9e4, xi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ya = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], us = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ps(e) {
  let t = 2166136261;
  for (let s = 0; s < e.length; s++)
    t ^= e.charCodeAt(s), t = Math.imul(t, 16777619);
  return t >>> 0;
}
function Lo(e) {
  const t = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(t), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(t, s);
  if (a) return t;
  if (i) return s;
}
function ir(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function rr(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function ms(e, t) {
  if (rr(e)) return e;
  const s = `${e} ${t ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : xi[Ps(e) % xi.length];
}
function hs(e) {
  return rr(e) ? ra[e].colorHex : ya[Ps(e) % ya.length];
}
const yi = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function or(e) {
  let t = e.trim().toLowerCase();
  for (; yi.test(t); )
    t = t.replace(yi, "");
  return t;
}
const Ts = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, zo = {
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
}, Ho = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Wo = /* @__PURE__ */ new Set([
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
]), _s = [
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
], Uo = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Zo = /(https?:\/\/)[^/@\s]+@/gi, Vo = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, fs = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function Ko(e) {
  fs.lastIndex = 0;
  let t;
  const s = [];
  for (; (t = fs.exec(e)) !== null; ) {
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
    s.push({ start: r, end: o }), fs.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function Rs(e) {
  return Ko(
    e.replace(Zo, "$1[redacted]@").replace(Uo, "[redacted]")
  ).replace(Vo, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function cr(e, t, s = 0) {
  for (const a of _s) {
    const i = e[a];
    if (typeof i == "string") {
      const r = Rs(i);
      r && (t[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (t[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && cr(
        i,
        t,
        s + 1
      );
    }
}
function Es(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (cr(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of _s) {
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
        return Es(i);
    } catch {
    }
  const s = {}, a = Ts.exec(t);
  a && (s.targetAnchor = a[1]);
  for (const i of _s) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t);
    if (o && o[2]) {
      const l = Rs(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? Es(s) : t.startsWith("{") || t.startsWith("[") ? "" : Rs(t).slice(0, 200);
}
function qo(e) {
  if (!e) return null;
  const t = Ts.exec(e);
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
  if (r && Ts.test(r))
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
function ki(e, t) {
  if (!e) return null;
  const s = or(e);
  if (!s || Wo.has(s))
    return null;
  const a = qo(t), i = zo[s];
  if (i)
    return a ?? i;
  if (!Ho.has(s))
    return null;
  if (a) return a;
  const r = (t ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function Sn(e, t = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= t ? s : `${s.slice(0, t - 1)}…`;
}
function Ni(e, t, s) {
  const a = s ? or(s) : void 0, i = {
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
    return Sn(o, 16);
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
function Go(e) {
  if (e.length <= 1) return [...e];
  const t = [...e].sort((r, o) => ir(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of t)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Ps(r.botId) % ya.length;
    let l = r.colorHex;
    for (let f = 0; f < ya.length; f++) {
      const v = ya[(o + f) % ya.length];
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
function Xo(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Jo(e) {
  if (e.length <= 1) return [...e];
  const t = /* @__PURE__ */ new Map();
  for (const s of e)
    t.set(s.displayNameZh, (t.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (t.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Xo(s.botId)}`
  });
}
function Ea(e) {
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
      (r, o) => ir(e[r].botId, e[o].botId)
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
      const l = us[o % us.length], f = Math.floor(o / us.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), m = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Jo(Go(s));
}
const Yo = {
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
function Ja(e, t, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, t)))
  };
}
function Qo(e, t, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Ja(360 + t * 110 + r * 80, 555 + o * 24, s, a);
  const l = Yo[e] ?? { x: 480 + t * 90, y: 260 };
  return Ja(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function ec(e, t, s, a, i) {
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
          const y = p.getBoundingClientRect();
          if (y.width > 0 && y.height > 0) {
            const C = y.left - l.left + 12, N = Math.max(
              C,
              y.right - l.left - 36
            );
            u = Math.max(C, Math.min(N, u));
            const I = y.top - l.top + 8, F = Math.max(
              I,
              y.bottom - l.top - 24
            );
            g = Math.max(I, Math.min(F, g));
          }
        }
        return Ja(u, g, a, i);
      }
    }
  }
  return Qo(
    t.targetAnchor,
    s,
    a,
    i,
    t.relativeOffset
  );
}
function lr(e, t) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return t - s <= a;
}
function tc(e, t, s) {
  const a = Ea(
    e.filter((m) => lr(m, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let m = 0; m < a.length; m++) {
    const u = a[m];
    let { x: g, y: p } = ec(t, u, m, r, o);
    for (let y = 0; y < 6 && v.some(
      (I) => Math.abs(I.point.x - g) < 156 && Math.abs(I.point.y - p) < 42
    ); y++) {
      const N = g + 164;
      N <= l ? g = N : (g = Math.max(12, g - 164), p = Math.min(f, Math.max(12, p + (y % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: Ja(g, p, r, o) });
  }
  return v;
}
function Dl(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Ea(s);
  if (s.length === 0) return Ea(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Ea(Array.from(i.values()));
}
function Ci(e) {
  const t = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    t[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${t[a.kind]}`);
  }
  return s;
}
const nc = [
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
], ac = [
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
function Ii(e, t, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(t?.[a]))
      return !0;
  return !1;
}
function Fl(e, t) {
  const s = [], a = {};
  let i = 0;
  const r = Is(e), o = Is(t), l = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), v = Ss(e), m = Ss(t), u = v !== m;
  let g = !1;
  for (const x of o) {
    const A = l.get(x.id);
    A ? A.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Sn(x.name, 8)}`
    }) : (x.id === m && (g = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${Sn(x.name, 8)}`
    }));
  }
  for (const x of r)
    f.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${Sn(x.name, 8)}`
    });
  if (u && !g) {
    const x = f.get(m);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Sn(x?.name ?? m, 8)}`
    });
  }
  const p = u ? l.get(m) : void 0, y = u ? p?.tracks ?? [] : e.tracks, C = e.nodeGraphs, N = new Map(
    y.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of y)
    for (const A of x.clips)
      I.set(A.id, A);
  const F = /* @__PURE__ */ new Map(), q = /* @__PURE__ */ new Set();
  for (const x of t.tracks)
    for (const A of x.clips) {
      F.set(A.id, A);
      for (const w of A.subtitleCues)
        q.add(w.id);
    }
  const X = Ci(t.tracks), _ = Ci(y), k = new Map(
    C.map((x) => [x.id, x])
  ), W = new Map(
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
      const H = I.get(T.id);
      if (x.kind === "subtitle") {
        const je = new Map(
          (H?.subtitleCues ?? []).map((ve) => [ve.id, ve])
        );
        for (const ve of T.subtitleCues) {
          const St = je.get(ve.id);
          !H || !St ? (a[ve.id] = i++, s.push({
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
        if (H)
          for (const ve of H.subtitleCues)
            q.has(ve.id) || s.push({
              targetId: `deleted:${ve.id}`,
              targetAnchor: G,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Sn(ve.text, 8)}`
            });
        continue;
      }
      if (!H) {
        a[T.id] = i++;
        const je = Sn(T.name, 10);
        x.kind === "audio" ? s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${je}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${je}`
        }) : s.push({
          targetId: T.id,
          maskTargetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${je}`
        });
        continue;
      }
      const M = Sn(T.name, 10), B = JSON.stringify(T.mediaRef) !== JSON.stringify(H.mediaRef) || T.activeTakeId !== H.activeTakeId || JSON.stringify(T.takes) !== JSON.stringify(H.takes), ie = JSON.stringify(T.transitionIn) !== JSON.stringify(H.transitionIn) || JSON.stringify(T.transitionOut) !== JSON.stringify(H.transitionOut), ne = JSON.stringify(T.motion3D) !== JSON.stringify(H.motion3D) || JSON.stringify(T.metadata?.commercialMotion) !== JSON.stringify(H.metadata?.commercialMotion) || JSON.stringify(T.metadata?.programmaticMotion) !== JSON.stringify(H.metadata?.programmaticMotion), Y = Ii(
        H.metadata,
        T.metadata,
        nc
      ) || JSON.stringify(T.beatMarkers) !== JSON.stringify(H.beatMarkers), le = (je) => je ? je.nodes.filter(
        (ve) => ve.kind !== "color_grade" && ve.kind !== "lut_3d"
      ) : null, he = T.nodeGraphId !== H.nodeGraphId || JSON.stringify(
        H.nodeGraphId ? le(k.get(H.nodeGraphId)) : null
      ) !== JSON.stringify(
        T.nodeGraphId ? le(W.get(T.nodeGraphId)) : null
      ), K = JSON.stringify(T.postprocessing) !== JSON.stringify(H.postprocessing) || JSON.stringify(T.mathExplainer) !== JSON.stringify(H.mathExplainer) || Ii(
        H.metadata,
        T.metadata,
        ac
      ) || he, ue = T.name !== H.name, Ie = JSON.stringify(T.timelineStart) !== JSON.stringify(H.timelineStart) || JSON.stringify(T.sourceRange) !== JSON.stringify(H.sourceRange) || T.enabled !== H.enabled || JSON.stringify(T.markers) !== JSON.stringify(H.markers);
      if (B || ie || ne || Y || K || ue || Ie) {
        let je = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `调整 ${M}`;
        B ? (je = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `替换镜头 ${M}`) : ie ? (je = "edit-export-bot", ve = "添加转场动效") : ne ? (je = "edit-export-bot", ve = "应用动效参数") : Y ? (je = "audio-beat-bot", ve = `调整音频 ${M}`) : K ? (je = "visual-grade-bot", ve = `调整效果 ${M}`) : ue && (je = "director-bot", ve = `重命名 ${M}`), s.push({
          targetId: T.id,
          targetAnchor: `clip:${T.id}`,
          role: je,
          kind: "modify",
          actionBubbleZh: ve
        });
      }
    }
  }
  for (const x of y) {
    if (x.kind === "subtitle") continue;
    const A = X.get(x.id) ?? _.get(x.id) ?? "V1";
    for (const w of x.clips)
      F.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${A}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Sn(w.name, 10)}`
      });
  }
  const z = /* @__PURE__ */ new Map();
  for (const x of C)
    for (const A of x.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && z.set(`${x.id}:${A.id}`, A.params);
  let te = !1, U = JSON.stringify(e.luts) !== JSON.stringify(t.luts), S = U ? "应用 LUT 调色" : "更新调色";
  for (const x of t.nodeGraphs)
    for (const A of x.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const w = z.get(`${x.id}:${A.id}`);
      if (JSON.stringify(w) !== JSON.stringify(A.params)) {
        if (te = !0, A.kind === "lut_3d")
          U = !0, S = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const G = Number(A.params.temperature ?? 0), T = Number(w?.temperature ?? 0);
          G > T ? S = "应用暖色调" : G < T ? S = "应用冷色调" : U || (S = "调整调色参数");
        }
      }
    }
  return (te || U) && s.push({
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
function Ta(e, t, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : ra[t].displayNameZh;
}
function Si(e) {
  const t = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return t ? `✓ 已落轨 ${Sn(t, 12)}` : "✓ 已落轨";
}
function wi(e, t = js) {
  if (e.length <= t) return e;
  const s = t - 1, a = e.slice(0, s), i = e.slice(s), r = i[i.length - 1], o = [];
  for (const l of i)
    l.maskTargetIds ? o.push(...l.maskTargetIds) : l.maskTargetId && o.push(l.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class Ol {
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
    const i = Es(
      t.argsPreview ?? t.detail
    ), r = i || t.label, o = ki(t.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((u) => u.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = ms(a, f), m = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: t.displayName,
      role: v,
      targetAnchor: o,
      actionBubbleZh: Ni(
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
      let y = Object.keys(m.enteringTargets).length;
      for (const C of r) {
        const I = (C.maskTargetIds ?? (C.maskTargetId ? [C.maskTargetId] : [])).filter(
          (q) => !m.revealedSet.has(q) && m.activeTargetId !== q
        );
        if (!(p.slice(m.stepIndex).some(
          (q) => q.targetId === C.targetId && q.kind === C.kind && q.actionBubbleZh === C.actionBubbleZh
        ) && I.length === 0)) {
          for (const q of I)
            m.pendingSet.add(q), m.enteringTargets[q] === void 0 && (m.enteringTargets[q] = y++);
          p.push({
            ...C,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (p.length === g)
        return;
      if (p.length > js) {
        const C = p.slice(0, m.stepIndex + 1), N = wi(
          p.slice(m.stepIndex + 1),
          Math.max(1, js - C.length)
        );
        m.steps = [...C, ...N];
      } else
        m.steps = p;
      u && g < m.steps.length && (m.phase = "stepping", m.dwellStartedAtMs = void 0, m.stepIndex = g, this.activateCurrentStep(m), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = wi([...r]), l = { ...t.enteringTargets }, f = /* @__PURE__ */ new Set();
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
          actorDisplayName: Ta(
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
          actorDisplayName: l.displayName ?? Ta(l.botId, o.role, void 0, r)
        };
      const f = r.find(
        (v) => v.origin === "orca_real_bot" && ms(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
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
      const v = Math.max(120, vi - i);
      return Math.min(ls, v);
    }
    const r = Math.max(1, a - t.stepIndex), o = Math.max(
      r * 40,
      vi - ls - i
    ), l = Math.floor(o / r), f = a > 8 ? Po : Bo;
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
      const y = g?.toolName ?? p?.toolName, C = g?.detail ?? p?.argsPreview ?? g?.label ?? p?.outputSummary, N = ki(y, C);
      if (!N) continue;
      const I = Lo(l);
      if (I === void 0) continue;
      const F = Math.min(I, t);
      if (!f && t - F > Va) continue;
      const q = i.get(o), X = q ? `${q.role ?? ""} ${q.displayName}` : void 0, _ = ms(o, X), k = f?.state === "working";
      r.set(o, {
        botId: o,
        role: _,
        displayNameZh: Ta(
          o,
          _,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: hs(o),
        status: "working",
        targetAnchor: N,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ni(
          g?.label ?? C,
          _,
          y
        ),
        updatedAtIso: k ? new Date(t).toISOString() : new Date(F).toISOString(),
        ttlMs: k ? ds : Va
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || t - l.timestampMs > Va || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Ta(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: hs(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, t)).toISOString(),
        ttlMs: f?.state === "working" ? ds : Va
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
      const p = s.steps[g], y = !!o && o !== "bot" && (p.role === f || s.steps.length === 1), C = p.actorBotId ?? (y ? o : p.role);
      v.set(C, p);
    }
    const m = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), u = [];
    for (const [g, p] of v.entries()) {
      const y = Ta(
        g,
        p.role,
        p.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), C = g === m, N = i && C || i ? Si(p.actionBubbleZh) : p.actionBubbleZh;
      u.push({
        botId: g,
        role: p.role,
        displayNameZh: y,
        colorHex: hs(g),
        status: "working",
        targetAnchor: p.targetAnchor,
        relativeOffset: C && p.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: N,
        updatedAtIso: r,
        ttlMs: i ? ls : ds
      });
    }
    return u;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Ea(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, m = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], u = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(m);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = m, s && u && this.onChange();
  }
}
const dr = "ovs.workbench.layout.v1", ur = 356, aa = 304, sc = 580, mr = 312, sa = 240, ic = 540, hr = 260, ps = 168, rc = 52, $a = 8, fr = 42, oc = 360, cc = 260, lc = 300, pr = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Ht(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function br(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function dc(e, t, s) {
  const a = (t ? $a : 0) + (s ? $a : 0), o = (t ? aa : 0) + (s ? sa : fr) + a, l = Math.min(
    oc,
    Math.max(cc, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function bs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? $a : 0) + (l ? $a : 0), v = dc(
    i,
    o,
    l
  ), m = Math.max(
    180,
    Math.min(sc, Math.floor(i * 0.45))
  ), u = Math.max(
    180,
    Math.min(ic, Math.floor(i * 0.4))
  );
  let g, p, y, C, N, I;
  if (o && l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    ), te = Math.min(aa, m), U = Math.min(sa, u);
    g = Ht(s.leftHubWidth, te, m), p = Ht(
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
      const w = Math.max(0, g - te), G = Math.min(S, w);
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
    C = Math.max(g, Math.min(m, x)), y = Math.min(aa, C), I = Math.max(p, Math.min(u, A)), N = Math.min(sa, I);
  } else if (o) {
    const z = Math.max(
      0,
      Math.floor(
        i - fr - f - v
      )
    );
    C = Math.max(
      Math.min(aa, z),
      Math.min(m, z)
    ), y = Math.min(aa, C), g = Ht(s.leftHubWidth, y, C), I = u, N = Math.min(sa, I), p = Ht(s.rightDrawerWidth, N, I);
  } else if (l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    );
    I = Math.max(
      Math.min(sa, z),
      Math.min(u, z)
    ), N = Math.min(sa, I), p = Ht(s.rightDrawerWidth, N, I), C = m, y = Math.min(aa, C), g = Ht(s.leftHubWidth, y, C);
  } else
    C = m, y = Math.min(aa, C), g = Ht(s.leftHubWidth, y, C), I = u, N = Math.min(sa, I), p = Ht(s.rightDrawerWidth, N, I);
  const F = rc + $a, q = Math.max(
    0,
    Math.floor(r - F - ps)
  ), X = Math.min(
    lc,
    q
  ), _ = Math.max(
    ps,
    Math.floor(r - F - X)
  ), k = Math.min(ps, _), W = Ht(
    s.timelineHeight,
    k,
    _
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: p,
    timelineHeight: W,
    bounds: {
      leftMin: y,
      leftMax: C,
      rightMin: N,
      rightMax: I,
      timelineMin: k,
      timelineMax: _
    }
  };
}
function uc() {
  const e = {
    leftHubWidth: ur,
    rightDrawerWidth: mr,
    timelineHeight: hr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const t = window.localStorage.getItem(dr);
    if (!t) return e;
    const s = JSON.parse(t);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, l = br(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
function mc(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        dr,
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
function Mi() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, t = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: t };
}
function Bl(e, t) {
  const s = t?.leftHubActive ?? !0, a = t?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => uc()
  ), [o, l] = c.useState(() => Mi()), [f, v] = c.useState("none"), [m, u] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const M = e.current?.getBoundingClientRect(), B = Mi(), ie = M && Number.isFinite(M.width) && M.width > 0 ? Math.round(M.width) : B.width, ne = M && Number.isFinite(M.height) && M.height > 0 ? Math.round(M.height) : B.height;
      l(
        (Y) => Y.width === ie && Y.height === ne ? Y : { width: ie, height: ne }
      );
    };
    G(), window.addEventListener("resize", G);
    let T = null;
    return typeof ResizeObserver < "u" && e.current && (T = new ResizeObserver((H) => {
      const M = H[0];
      if (!M) return;
      const { width: B, height: ie } = M.contentRect;
      if (B > 0 && ie > 0) {
        const ne = Math.round(B), Y = Math.round(ie);
        l(
          (le) => le.width === ne && le.height === Y ? le : { width: ne, height: Y }
        );
      }
    }), T.observe(e.current)), () => {
      window.removeEventListener("resize", G), T?.disconnect();
    };
  }, [e]);
  const g = c.useMemo(
    () => bs(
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
  ), { bounds: p, leftHubWidth: y, rightDrawerWidth: C, timelineHeight: N } = g, I = i.trackDensity, F = pr[I], q = c.useCallback(
    (G) => {
      r((T) => {
        const H = G(T);
        return mc(H), H;
      });
    },
    []
  ), X = c.useCallback(
    (G) => {
      Number.isFinite(G) && q((T) => {
        const H = bs(
          o.width,
          o.height,
          {
            leftHubWidth: T.leftHubWidth,
            rightDrawerWidth: T.rightDrawerWidth,
            timelineHeight: T.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Ht(
          G,
          H.bounds.leftMin,
          H.bounds.leftMax
        ), B = s && a && T.rightDrawerWidth > H.rightDrawerWidth ? H.rightDrawerWidth : T.rightDrawerWidth;
        return T.leftHubWidth === M && T.rightDrawerWidth === B ? T : { ...T, leftHubWidth: M, rightDrawerWidth: B };
      });
    },
    [o.width, o.height, s, a, q]
  ), _ = c.useCallback(() => {
    X(ur);
  }, [X]), k = c.useCallback(
    (G) => {
      Number.isFinite(G) && q((T) => {
        const H = bs(
          o.width,
          o.height,
          {
            leftHubWidth: T.leftHubWidth,
            rightDrawerWidth: T.rightDrawerWidth,
            timelineHeight: T.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), M = Ht(
          G,
          H.bounds.rightMin,
          H.bounds.rightMax
        ), B = s && a && T.leftHubWidth > H.leftHubWidth ? H.leftHubWidth : T.leftHubWidth;
        return T.rightDrawerWidth === M && T.leftHubWidth === B ? T : { ...T, leftHubWidth: B, rightDrawerWidth: M };
      });
    },
    [o.width, o.height, s, a, q]
  ), W = c.useCallback(() => {
    k(mr);
  }, [k]), z = c.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const T = Ht(
        G,
        p.timelineMin,
        p.timelineMax
      );
      q(
        (H) => H.timelineHeight === T ? H : { ...H, timelineHeight: T }
      );
    },
    [p.timelineMin, p.timelineMax, q]
  ), te = c.useCallback(() => {
    const G = Ht(
      hr,
      p.timelineMin,
      p.timelineMax
    );
    q((T) => ({ ...T, timelineHeight: G }));
  }, [p.timelineMin, p.timelineMax, q]), U = c.useCallback(
    (G) => {
      br(G) && q(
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
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${C}px`,
      "--aio-timeline-height": `${N}px`,
      "--aio-track-row-height": `${F}px`
    }),
    [y, C, N, F]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: C,
    timelineHeight: N,
    trackDensity: I,
    trackRowHeight: F,
    bounds: p,
    expandedZone: f,
    isResizing: m,
    layoutStyle: w,
    setLeftHubWidth: X,
    resetLeftHubWidth: _,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: W,
    setTimelineHeight: z,
    resetTimelineHeight: te,
    setTrackDensity: U,
    toggleExpandPreview: S,
    toggleExpandTimeline: x,
    restoreExpandedZone: A,
    setIsResizing: u
  };
}
const ji = 8, Ti = 10, Ya = "data-ovs-preview-media-host";
function hc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Ya}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Ya, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function ia(e, t, s, a) {
  e.setAttribute(t === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = hc();
  i && e.parentElement !== i && i.appendChild(e);
}
function fc(e) {
  const t = e.parentElement;
  t && (e.remove(), t.getAttribute(Ya) === "true" && t.childElementCount === 0 && t.remove());
}
function $s(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Vn(e) {
  $s(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  fc(e);
}
function _i(e, t) {
  const s = Number.isFinite(t) ? Math.max(0, t) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class pc {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Vn(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((u) => u.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((u) => u.id !== r.id), Vn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ia(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq);
    for (const u of o)
      u.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== u.id), Vn(u.element));
    const l = this.entries.filter((u) => u.ownerId === null && u.kind === a && u.url === s).sort((u, g) => g.lastUsedSeq - u.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, $s(l.element), l.element.playbackRate = 1, ia(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? ji : Ti;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), ia(v, a, i?.clipId, i?.role);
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
      $s(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ia(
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
        this.entries = this.entries.filter((m) => m.id !== r.id), Vn(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const m = _i(r.element, i);
          Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
        }
        return;
      }
    const o = a === "video" ? ji : Ti;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), ia(l, a, void 0, "lookahead");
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
        const m = _i(l, i);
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
      a.ownerId === null && ia(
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
      i.url === t ? (Vn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Vn(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? Vn(a.element) : s.push(a);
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
      Vn(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${Ya}="true"]`).forEach((t) => t.remove());
  }
}
const Ce = new pc();
function Ls(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const qn = /^ovs-media:\/\/local\/[a-f0-9]+$/, gr = [400, 1200, 2500], bc = gr.length;
function gc(e) {
  if (typeof e == "string")
    return qn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && qn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function zs(e, t, s, a) {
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
        X || (X = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(q, X)), F.url && qn.test(F.url) && (X.lastNonEmptyUrl !== void 0 && X.lastNonEmptyUrl !== F.url ? X.autoRetryResolvedUrl === F.url ? (X.autoRetryResolvedUrl = void 0, X.lastNonEmptyUrl = F.url) : (X.timer !== null && (clearTimeout(X.timer), X.timer = null), X.gen += 1, X.attempt = 0, X.inFlight = !1, X.exhausted = !1, X.autoRetryResolvedUrl = void 0, X.lastNonEmptyUrl = F.url) : X.lastNonEmptyUrl === void 0 && (X.lastNonEmptyUrl = F.url));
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
  }, []), y = c.useCallback((N, I) => {
    if (!I) return;
    const F = i.current.get(`${N}\0${I}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.gen += 1, F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), C = c.useCallback(
    (N, I, F, q, X) => {
      if (!I) {
        X?.();
        return;
      }
      const _ = `${N}\0${I}`;
      let k = i.current.get(_);
      if (k || (k = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(_, k)), k.timer !== null || k.inFlight) return;
      if (k.exhausted || k.attempt >= bc) {
        k.exhausted = !0, X?.();
        return;
      }
      const { invalidateFn: W, resolveFn: z } = v.current;
      if (!W && !z) {
        k.exhausted = !0, X?.();
        return;
      }
      const te = gr[k.attempt];
      k.attempt += 1;
      const U = k.gen;
      k.timer = setTimeout(() => {
        if (k.timer = null, !r.current || k.gen !== U) return;
        const { invalidateFn: S, resolveFn: x } = v.current, A = S ? S(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!A) {
          k.exhausted = !0, X?.();
          return;
        }
        k.inFlight = !0, A.then(
          (w) => {
            if (!r.current || k.gen !== U) return;
            k.inFlight = !1;
            const G = gc(w);
            if (G.playbackUrl) {
              k.autoRetryResolvedUrl = G.playbackUrl, (!q || !S) && s(
                (T) => T[F] === G.playbackUrl ? T : { ...T, [F]: G.playbackUrl }
              ), f((T) => ({ ...T, [N]: (T[N] ?? 0) + 1 }));
              return;
            }
            if (G.cause === "unauthorized") {
              k.exhausted = !0, X?.();
              return;
            }
            G.cause !== "transcoding" && C(N, I, F, q, X);
          },
          () => {
            !r.current || k.gen !== U || (k.inFlight = !1, C(N, I, F, q, X));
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
    resetForManualRetry: y,
    scheduleRetry: C
  };
}
function Hs(e, t) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return t?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function vc(e) {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return t.includes("UNAUTHORIZED") || t.includes("SANDBOX_VIOLATION") || t.includes("INVALID_FILE_PATH") || t.includes("EACCES") || t.includes("EPERM") ? "unauthorized" : t.includes("ENOENT") || t.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Ri(e) {
  const t = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function vr(e, t, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && t?.({ status: "playing" });
      },
      (a) => {
        s && t?.(Ri(a));
      }
    );
  } catch (a) {
    s && t?.(Ri(a));
  }
}
function Ws(e, t) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function Ei(e, t, s, a, i, r, o, l, f, v = !1, m) {
  const u = `decoded_${c.useId()}`, g = Ls(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", y = g ? o?.[g] : void 0, [C, N] = c.useState(), I = y ?? (C?.uri === g && C?.projectFilePath === f ? C?.url : void 0), [F, q] = c.useState(), X = c.useRef(null), _ = Ws(e, t), k = m?.volume ?? 1, W = m?.onAudioStatus, z = m?.retrySignal ?? 0, te = m?.mediaReloadSignal ?? 0, U = m?.suppressAutoResolve === !0, S = m?.zeroCopy === !0, x = c.useRef({
    sourceTime: _,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: W,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return x.current = {
    sourceTime: _,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: W,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || y || !l || U) return;
    let A = !0;
    return l(g).then((w) => {
      if (A) {
        if (!w || !qn.test(w)) {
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
        cause: vc(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      A = !1;
    };
  }, [g, y, l, f, U, p]), c.useEffect(() => {
    if (!I || !qn.test(I)) {
      x.current.liveHandleRef && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onAudioStatus?.({ status: "idle" }), y !== void 0 && x.current.onError?.({
        uri: g,
        url: y,
        kind: p ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (p) {
      x.current.onAudioStatus?.({ status: "idle" });
      const Y = new Image();
      if (Y.crossOrigin = "anonymous", S) {
        let K = !1;
        const ue = () => {
          K || Y.naturalWidth > 0 && Y.naturalHeight > 0 && (K = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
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
        }), Y.onload = ue, Y.onerror = () => {
          N(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), Y.src = I, Y.complete && Y.naturalWidth > 0 && ue(), () => {
          Y.onload = null, Y.onerror = null, Y.removeAttribute("src"), x.current.liveHandleRef?.current?.element === Y && (x.current.liveHandleRef.current = null);
        };
      }
      const le = document.createElement("canvas");
      le.width = i, le.height = r;
      const he = le.getContext("2d", { willReadFrequently: !0 });
      return he ? (Y.onload = () => {
        const K = Y.naturalWidth, ue = Y.naturalHeight;
        if (!K || !ue) return;
        const Ie = Math.min(i / K, r / ue);
        v ? he.clearRect(0, 0, i, r) : (he.fillStyle = "#000", he.fillRect(0, 0, i, r)), he.drawImage(Y, (i - K * Ie) / 2, (r - ue * Ie) / 2, K * Ie, ue * Ie), x.current.onGetImageDataCall?.(), q({ url: I, frame: he.getImageData(0, 0, i, r) });
      }, Y.onerror = () => {
        N(void 0), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
      }, Y.src = I, () => {
        Y.onload = null, Y.onerror = null, Y.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = Ce.acquire(u, I, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), w = A.element;
    if (X.current = w, S) {
      let Y = !1;
      const le = (K = !1) => {
        const ue = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: ue
        }), ue && !Y && (Y = !0, x.current.onReadyChange?.(!0)), K && ue && x.current.onFrameAvailable?.();
      }, he = () => {
        le(!0), x.current.playing && w.paused && Dt(w, x.current);
      };
      return w.onloadedmetadata = () => {
        Dt(w, x.current, !0), le(!1);
      }, w.onloadeddata = he, w.oncanplay = he, w.onseeked = () => le(!0), w.onerror = () => {
        Y = !1, Ce.evictByUrl(I), N(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
      }, Dt(w, x.current, !0), le(!1), Y || x.current.onReadyChange?.(!1), () => {
        X.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), Ce.release(u), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const G = document.createElement("canvas");
    G.width = i, G.height = r;
    const T = G.getContext("2d", { willReadFrequently: !0 });
    if (!T) {
      Ce.release(u);
      return;
    }
    const H = (Y, le, he) => {
      if (!le || !he) return;
      const K = Math.min(i / le, r / he);
      v ? T.clearRect(0, 0, i, r) : (T.fillStyle = "#000", T.fillRect(0, 0, i, r)), T.drawImage(Y, (i - le * K) / 2, (r - he * K) / 2, le * K, he * K), x.current.onGetImageDataCall?.(), q({ url: I, frame: T.getImageData(0, 0, i, r) });
    };
    let M;
    const B = () => {
      !w.seeking && w.readyState >= 2 && (H(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, ie = () => {
      X.current === w && (B(), M = w.requestVideoFrameCallback(ie));
    }, ne = () => {
      x.current.playing && w.paused && Dt(w, x.current);
    };
    return w.onloadedmetadata = () => Dt(w, x.current, !0), w.onloadeddata = () => {
      B(), ne();
    }, w.oncanplay = () => {
      B(), ne();
    }, w.onseeked = B, w.onerror = () => {
      Ce.evictByUrl(I), N(void 0), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? M = w.requestVideoFrameCallback(ie) : w.ontimeupdate = B, Dt(w, x.current, !0), w.readyState >= 2 && B(), () => {
      X.current = null, M !== void 0 && w.cancelVideoFrameCallback(M), Ce.release(u), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [u, I, p, i, r, v, S, te]), c.useEffect(() => {
    X.current && (e?.id && ia(X.current, "video", e.id, v ? "overlay" : "primary"), S && x.current.liveHandleRef?.current?.element === X.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: X.current.readyState >= 2
    }), Dt(X.current, x.current));
  }, [I, e?.id, _, s, a, k, z, v, S]), S ? void 0 : F?.url === I ? F?.frame : void 0;
}
function xc(e, t, s, a, i, r = !0, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = zs(
    f,
    a,
    g,
    v ?? i ?? ""
  ), y = c.useRef([]), C = c.useRef(/* @__PURE__ */ new Map()), N = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  N.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const I = r ? e.map((k) => {
    const W = Ls(k.clip) ? k.clip.mediaRef.uri : Hs(k.clip, s), z = `${i ?? ""}::${W ?? ""}`, te = W ? s?.[W] ?? u[z] : void 0, U = Ws(k.clip, k.sourceOffset), S = p.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: W, cacheKey: z, url: te, sourceTime: U, reloadNonce: S };
  }) : [], F = I.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(I);
  }, [F, p.syncSpecs]);
  const q = I.filter((k) => k.uri && !k.url && !p.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !q) return;
    let k = !0;
    for (const W of I) {
      if (!W.uri || W.url || p.isRetryingOrExhausted(W.clipId, W.uri)) continue;
      const { uri: z, cacheKey: te } = W;
      a(z).then((U) => {
        !k || !U || g((S) => S[te] === U ? S : { ...S, [te]: U });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, q]);
  const X = I.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|"), _ = () => {
    const k = [];
    for (const W of I) {
      const z = C.current.get(W.clip.id);
      z && k.push({
        clipId: W.clip.id,
        url: z.url,
        kind: z.kind,
        element: z.element,
        ready: z.ready
      });
    }
    y.current = k;
  };
  return c.useEffect(() => {
    const k = C.current, W = /* @__PURE__ */ new Set();
    for (const z of I) {
      if (!z.url || !qn.test(z.url)) continue;
      W.add(z.clip.id);
      const te = k.get(z.clip.id);
      if (te && te.url === z.url && te.reloadNonce === z.reloadNonce) {
        te.sync(z.sourceTime, N.current.playing);
        continue;
      }
      te && (te.cleanup(), k.delete(z.clip.id));
      const { url: U, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", T = `overlay_zc_${m}_${S.id}`;
      if (G) {
        const H = new Image();
        H.crossOrigin = "anonymous";
        const M = {
          ownerId: T,
          url: U,
          reloadNonce: w,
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
          H.naturalWidth > 0 && H.naturalHeight > 0 && (p.markSuccess(S.id, x), M.ready = !0, _(), N.current.onAnyReady?.());
        }, H.onerror = () => {
          M.ready = !1, p.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, k.set(S.id, M), H.src = U, H.complete && H.naturalWidth > 0 && (p.markSuccess(S.id, x), M.ready = !0, N.current.onAnyReady?.());
      } else {
        const { entry: H } = Ce.acquire(T, U, "video", {
          clipId: S.id,
          role: "overlay"
        }), M = H.element;
        let B = { sourceTime: z.sourceTime, playing: N.current.playing, muted: !0 };
        const ie = {
          ownerId: T,
          url: U,
          reloadNonce: w,
          kind: "video",
          element: M,
          ready: M.readyState >= 2,
          sync: (le, he) => {
            B = { sourceTime: le, playing: he, muted: !0 }, Dt(M, B);
          },
          cleanup: () => {
            Ce.release(T);
          }
        }, ne = (le = !1) => {
          const he = M.readyState >= 2 && !M.seeking, K = ie.ready;
          ie.ready = he, he && (p.markSuccess(S.id, x), _(), K || N.current.onAnyReady?.(), le && N.current.onFrameAvailable?.()), B.playing && M.paused && Dt(M, B);
        }, Y = () => ne(!0);
        M.onloadedmetadata = () => {
          Dt(M, B, !0), ne(!1);
        }, M.onloadeddata = Y, M.oncanplay = Y, M.onseeked = Y, M.onerror = () => {
          ie.ready = !1, Ce.evictByUrl(U), p.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, k.set(S.id, ie), Dt(M, B, !0);
      }
    }
    for (const [z, te] of k.entries())
      W.has(z) || (te.cleanup(), k.delete(z));
    _();
  }, [X, r]), c.useEffect(() => {
    for (const k of I)
      C.current.get(k.clip.id)?.sync(k.sourceTime, t);
    _();
  }, [t, e, X]), c.useEffect(() => () => {
    for (const k of C.current.values())
      k.cleanup();
    C.current.clear(), y.current = [];
  }, []), y;
}
function yc(e, t, s, a, i, r, o, l, f, v) {
  const m = c.useId(), [u, g] = c.useState({}), p = zs(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [y, C] = c.useState({}), N = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  I.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const F = e.map((k) => {
    const W = Ls(k.clip) ? k.clip.mediaRef.uri : Hs(k.clip, i), z = `${o ?? ""}::${W ?? ""}`, te = W ? i?.[W] ?? u[z] : void 0, U = Ws(k.clip, k.sourceOffset), S = p.reloadNonces[k.clip.id] ?? 0;
    return { clip: k.clip, clipId: k.clip.id, uri: W, cacheKey: z, url: te, sourceTime: U, reloadNonce: S };
  }), q = F.map((k) => `${k.clipId}:${k.uri ?? ""}:${k.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(F);
  }, [q, p.syncSpecs]);
  const X = F.filter((k) => k.uri && !k.url && !p.isRetryingOrExhausted(k.clipId, k.uri)).map((k) => k.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !X) return;
    let k = !0;
    for (const W of F) {
      if (!W.uri || W.url || p.isRetryingOrExhausted(W.clipId, W.uri)) continue;
      const { uri: z, cacheKey: te } = W;
      r(z).then((U) => {
        !k || !U || g((S) => S[te] === U ? S : { ...S, [te]: U });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [r, X]);
  const _ = F.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}:${k.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const k = N.current, W = /* @__PURE__ */ new Set();
    for (const z of F) {
      if (!z.url || !qn.test(z.url)) continue;
      W.add(z.clip.id);
      const te = k.get(z.clip.id);
      if (te && te.url === z.url && te.reloadNonce === z.reloadNonce) {
        te.sync(z.sourceTime, I.current.playing);
        continue;
      }
      te && (te.cleanup(), k.delete(z.clip.id));
      const { url: U, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", T = document.createElement("canvas");
      T.width = s, T.height = a;
      const H = T.getContext("2d", { willReadFrequently: !0 });
      if (!H) continue;
      const M = (B, ie, ne) => {
        if (!ie || !ne) return;
        const Y = Math.min(s / ie, a / ne);
        H.clearRect(0, 0, s, a), H.drawImage(B, (s - ie * Y) / 2, (a - ne * Y) / 2, ie * Y, ne * Y), I.current.onGetImageDataCall?.();
        const le = H.getImageData(0, 0, s, a);
        C((he) => ({ ...he, [S.id]: le }));
      };
      if (G) {
        const B = new Image();
        B.crossOrigin = "anonymous", B.onload = () => {
          p.markSuccess(S.id, x), M(B, B.naturalWidth, B.naturalHeight);
        }, B.onerror = () => {
          p.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, B.src = U, k.set(S.id, {
          url: U,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            B.onload = null, B.onerror = null, B.removeAttribute("src");
          }
        });
      } else {
        const B = `overlay_rgba_${m}_${S.id}`, { entry: ie } = Ce.acquire(B, U, "video", {
          clipId: S.id,
          role: "overlay"
        }), ne = ie.element;
        let Y = { sourceTime: z.sourceTime, playing: I.current.playing, muted: !0 }, le;
        const he = () => {
          !ne.seeking && ne.readyState >= 2 && (p.markSuccess(S.id, x), M(ne, ne.videoWidth, ne.videoHeight));
        }, K = () => {
          k.has(S.id) && (he(), le = ne.requestVideoFrameCallback(K));
        };
        ne.onloadedmetadata = () => Dt(ne, Y, !0), ne.onloadeddata = he, ne.oncanplay = he, ne.onseeked = he, ne.onerror = () => {
          Ce.evictByUrl(U), p.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, ne.requestVideoFrameCallback ? le = ne.requestVideoFrameCallback(K) : ne.ontimeupdate = he, Dt(ne, Y, !0), ne.readyState >= 2 && he(), k.set(S.id, {
          url: U,
          reloadNonce: w,
          sync: (ue, Ie) => {
            Y = { sourceTime: ue, playing: Ie, muted: !0 }, Dt(ne, Y);
          },
          cleanup: () => {
            le !== void 0 && ne.cancelVideoFrameCallback(le), Ce.release(B);
          }
        });
      }
    }
    for (const [z, te] of k.entries())
      W.has(z) || (te.cleanup(), k.delete(z), C((U) => {
        if (!(z in U)) return U;
        const S = { ...U };
        return delete S[z], S;
      }));
  }, [_, s, a]), c.useEffect(() => {
    for (const k of F)
      N.current.get(k.clip.id)?.sync(k.sourceTime, t);
  }, [t, e, _]), c.useEffect(() => () => {
    for (const k of N.current.values())
      k.cleanup();
    N.current.clear();
  }, []), y;
}
function kc(e, t, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), m = zs(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [u, g] = c.useState({}), p = c.useRef(/* @__PURE__ */ new Map()), y = c.useRef({ clips: [], playing: t }), C = c.useRef(r);
  C.current = r, c.useEffect(() => (Ce.retainConsumer(), () => {
    Ce.releaseConsumer();
  }), []);
  const N = e.map((S) => {
    const x = Hs(S.clip, s), A = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? f[A] : void 0, G = m.reloadNonces[S.clip.id] ?? 0;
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
  y.current = { clips: N, playing: t };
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
  const X = N.map((S) => `${S.clipId}:${S.url ?? ""}:${S.reloadNonce}`).join("|"), _ = N.map((S) => `${S.clipId}:${S.sourceTimeSec.toFixed(3)}:${S.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const S = p.current, x = /* @__PURE__ */ new Set();
    for (const A of y.current.clips) {
      if (!A.url || !qn.test(A.url)) continue;
      x.add(A.clipId);
      let w = S.get(A.clipId);
      if (w && (w.url !== A.url || w.reloadNonce !== A.reloadNonce) && (Ce.release(w.ownerId), S.delete(A.clipId), w = void 0), !w) {
        const G = `audio_${l}_${A.clipId}`, { entry: T } = Ce.acquire(G, A.url, "audio", {
          clipId: A.clipId
        }), H = T.element, M = A.clipId, B = (he) => {
          const K = y.current.clips.find((ue) => ue.clipId === M);
          K && gs(
            H,
            K.sourceTimeSec,
            K.elementVolume,
            y.current.playing,
            he,
            (ue) => F(M, ue)
          );
        }, ie = A.url, ne = A.uri, Y = A.cacheKey, le = () => {
          m.markSuccess(M, ne), y.current.playing && H.paused ? B(!1) : y.current.playing || F(M, { status: "idle" });
        };
        H.onloadedmetadata = () => B(!0), H.onloadeddata = le, H.oncanplay = le, H.onerror = () => {
          Ce.evictByUrl(ie), F(M, { status: "error", message: "音频加载失败，请检查素材文件" }), m.scheduleRetry(M, ne, Y, !!(ne && s?.[ne]), () => {
            F(M, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, B(!0), w = { url: A.url, reloadNonce: A.reloadNonce, ownerId: G, element: H }, S.set(A.clipId, w);
      }
    }
    for (const [A, w] of S.entries())
      x.has(A) || (Ce.release(w.ownerId), S.delete(A));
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
    for (const S of y.current.clips) {
      const x = p.current.get(S.clipId);
      x && gs(
        x.element,
        S.sourceTimeSec,
        S.elementVolume,
        t,
        !1,
        (A) => F(S.clipId, A)
      );
    }
  }, [X, t, _, F]), c.useEffect(() => () => {
    for (const S of p.current.values())
      Ce.release(S.ownerId);
    p.current.clear();
  }, []);
  const k = c.useCallback(() => {
    for (const [S, x] of p.current.entries()) {
      const A = y.current.clips.find((w) => w.clipId === S);
      A && (m.resetForManualRetry(S, A.uri), A.uri && x.element.error && (Ce.evictByUrl(x.url), C.current?.(A.uri, { forceRefresh: !0 })), gs(
        x.element,
        A.sourceTimeSec,
        A.elementVolume,
        y.current.playing,
        !1,
        (w) => F(S, w)
      ));
    }
  }, [F, m.resetForManualRetry]), W = Object.values(u), z = W.find((S) => S.status === "error");
  if (z) return { ...z, retryAudioPlayback: k };
  const te = W.find((S) => S.status === "blocked");
  return te ? { ...te, retryAudioPlayback: k } : {
    status: t && W.some((S) => S.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function gs(e, t, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
    Number.isFinite(f) && (!a || i || !e.seeking) && Math.abs(e.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = f);
  }
  a && e.paused ? vr(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function Dt(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
  Number.isFinite(f) && (!s || o || !e.seeking) && Math.abs(e.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = f), s && e.paused ? vr(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const Nc = 16;
function Pl({
  testId: e,
  orientation: t,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: l = Nc,
  title: f,
  onResizeStart: v,
  onResize: m,
  onResizeEnd: u,
  onReset: g
}) {
  const [p, y] = c.useState(!1), C = c.useRef(null), N = c.useRef(null), I = c.useRef({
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
    const _ = C.current;
    if (_) {
      if (C.current = null, N.current = null, _.cleanup(), _.captureElement && typeof _.captureElement.releasePointerCapture == "function")
        try {
          _.captureElement.releasePointerCapture(_.pointerId);
        } catch {
        }
      y(!1), I.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    F();
  }, [F]);
  const q = (_) => {
    if (typeof _.button == "number" && _.button !== 0) return;
    _.preventDefault(), _.stopPropagation(), F();
    const k = _.currentTarget, W = _.pointerId;
    if (N.current = W, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(W);
      } catch {
      }
    const z = t === "vertical" ? _.clientX : _.clientY, te = a, U = (x) => {
      const A = x;
      if (N.current !== null && typeof A.pointerId == "number" && A.pointerId !== N.current)
        return;
      const w = I.current, G = w.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const T = G - z, H = w.reverseDelta ? -T : T, M = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(te + H))
      );
      w.onResize(M);
    }, S = (x) => {
      x.type !== "blur" && N.current !== null && typeof x.pointerId == "number" && x.pointerId !== N.current || F();
    };
    typeof window < "u" && (window.addEventListener("pointermove", U), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S), window.addEventListener("blur", S)), C.current = {
      startPos: z,
      startValue: te,
      pointerId: _.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), window.removeEventListener("blur", S));
      }
    }, y(!0), v?.();
  }, X = (_) => {
    let k = 0;
    if (t === "vertical" ? _.key === "ArrowRight" ? k = 1 : _.key === "ArrowLeft" && (k = -1) : _.key === "ArrowDown" ? k = 1 : _.key === "ArrowUp" && (k = -1), k === 0) return;
    _.preventDefault();
    const W = (o ? -k : k) * l, z = Math.max(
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
      onPointerDown: q,
      onKeyDown: X,
      onDoubleClick: (_) => {
        _.preventDefault(), _.stopPropagation(), g();
      }
    }
  );
}
function Cc(e, t) {
  const s = t?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Ic(e, t, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : t?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : t?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : t?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Sc(e, t) {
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
function wc() {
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
function Mc() {
  return /* @__PURE__ */ n.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ n.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const Ll = c.memo(function({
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
  orcaPopoverOpen: y,
  githubPopoverOpen: C,
  systemPopoverOpen: N,
  projectMenuOpen: I = !1,
  onRenameProject: F,
  onToggleProjectMenu: q,
  onToggleOrcaPopover: X,
  onToggleGitHubPopover: _,
  onToggleSplitCompare: k,
  onTogglePluginProposals: W,
  onOpenExportModal: z,
  onToggleLocale: te,
  onToggleSystemPopover: U
}) {
  const [S, x] = c.useState(!1), [A, w] = c.useState(t), G = () => {
    x(!1);
    const ie = A.trim();
    ie && ie !== t ? F(ie) : w(t);
  }, T = Cc(v, f), H = Ic(
    s,
    v,
    f,
    m,
    u,
    g
  ), M = Sc(s, p), B = u + g;
  return /* @__PURE__ */ n.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ n.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ n.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          S ? /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: A,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ie) => w(ie.target.value),
              onBlur: G,
              onKeyDown: (ie) => {
                ie.key === "Enter" && G(), ie.key === "Escape" && (w(t), x(!1));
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
                /* @__PURE__ */ n.jsx(wc, {}),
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
              onClick: k,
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
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: X,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${T}`, "aria-hidden": "true" }),
                /* @__PURE__ */ n.jsx("span", { children: H })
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
              onClick: _,
              children: [
                /* @__PURE__ */ n.jsx(Mc, {}),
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
function jc(e, t) {
  let s = Math.abs(Math.round(e)), a = Math.abs(Math.round(t));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function Tc(e, t) {
  const s = jc(e, t);
  return `${Math.round(e / s)}:${Math.round(t / s)}`;
}
function _c(e) {
  let t = 0;
  for (const s of e.tracks)
    for (const a of s.clips) {
      const i = ge(a.timelineStart) + ge(a.sourceRange.duration);
      i > t && (t = i);
    }
  return t;
}
const Rc = c.memo(function({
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
  const m = Is(s), u = Ss(s), [g, p] = c.useState(null), [y, C] = c.useState(""), N = c.useRef(!1), I = (_) => {
    l && (N.current = !1, p(_.id), C(_.name));
  }, F = (_) => {
    if (N.current) return;
    N.current = !0;
    const k = y.trim();
    p(null), k && k !== _.name && l && l(_.id, k);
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
        /* @__PURE__ */ n.jsx("div", { className: "aio-timeline-tabs-scroll", children: m.map((_) => {
          const k = _.id === u, W = g === _.id, z = _c(_), te = Tc(_.settings.width, _.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": k,
              tabIndex: 0,
              className: `aio-tl-tab ${k ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${_.id}`,
              onClick: () => {
                W || i?.(_.id);
              },
              onKeyDown: (U) => {
                !W && (U.key === "Enter" || U.key === " ") && (U.preventDefault(), i?.(_.id));
              },
              onDoubleClick: (U) => {
                U.stopPropagation(), I(_);
              },
              children: [
                W ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${_.id}`,
                    value: y,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (U) => U.stopPropagation(),
                    onChange: (U) => C(U.target.value),
                    onBlur: () => F(_),
                    onKeyDown: (U) => {
                      U.key === "Enter" ? (U.preventDefault(), F(_)) : U.key === "Escape" && (U.preventDefault(), U.stopPropagation(), q());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${_.name} (${te}, ${_.settings.fps}fps)`, children: _.name }),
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
                    "data-testid": `timeline-rename-btn-${_.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${_.name}` : `Rename ${_.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), I(_);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${_.id}`,
                    title: t === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": t === "zh-CN" ? `复制 ${_.name}` : `Duplicate ${_.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), o(_.id);
                    },
                    children: "⧉"
                  }
                ),
                X && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${_.id}`,
                    title: t === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": t === "zh-CN" ? `删除 ${_.name}` : `Delete ${_.name}`,
                    onClick: (U) => {
                      U.stopPropagation(), f?.(_.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            _.id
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
function zl({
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
    const y = typeof requestAnimationFrame == "function" ? requestAnimationFrame(p) : null;
    return () => {
      window.removeEventListener("resize", p), y !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(y);
    };
  }, [e, s]);
  const g = c.useMemo(
    () => s ? [] : tc(e, t?.current, m),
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
      children: g.map(({ bot: p, point: y }) => {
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
              transform: `translate3d(${y.x}px, ${y.y}px, 0)`,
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
const Ec = 8, _a = 0.05, vs = 184;
function $i(e) {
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
function $c() {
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
function Ac(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const t = e.tagName;
  return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Dc(e, t) {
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
function Fc(e) {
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
function Oc(e, t) {
  const s = Math.max(1, Kn(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Bc(e, t) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, t)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Ai(e) {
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
const Pc = (e) => () => {
};
function Us(e, t, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    t ?? Pc,
    a,
    () => e
  );
}
const Lc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const l = Us(t, s, a);
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: Aa(l)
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
        onChange: (f) => o(fn(Number(f.target.value), r))
      }
    )
  ] });
}), zc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = Us(t, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${l}%` },
      title: Aa(o)
    }
  );
}), Hc = c.memo(function({
  fallbackPlayhead: t,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Us(t, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ n.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), Hl = c.memo(function({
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
  choreoActiveTargetId: y = null,
  choreoRevealedTargetIds: C,
  isPlaying: N = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: F = !1,
  onFlushBotChoreography: q,
  canUndo: X = !1,
  canRedo: _ = !1,
  lastTimelineError: k = null,
  nowMs: W,
  onSelectClip: z,
  onScrubPlayhead: te,
  onSplitAtPlayhead: U,
  onSplitClipAtFrame: S,
  onMoveClip: x,
  onTrimClip: A,
  onRippleDeleteClip: w,
  onCloseTrackGaps: G,
  onSnapCutsToBeats: T,
  onToggleTrackSolo: H,
  onToggleTrackMute: M,
  onToggleTrackLock: B,
  onAddVideoTrack: ie,
  onAddAudioTrack: ne,
  onInsertMediaClip: Y,
  onUpsertSubtitleCue: le,
  onUndo: he,
  onRedo: K,
  onBeginTimelineTransaction: ue,
  onEndTimelineTransaction: Ie,
  trackDensity: je,
  onChangeTrackDensity: ve,
  isExpanded: St = !1,
  onToggleExpand: oa,
  onSwitchTimeline: it,
  onCreateTimeline: ca,
  onDuplicateTimeline: Gn,
  onRenameTimeline: la,
  onDeleteTimeline: pn,
  onImportProjectAsTimeline: wn,
  importingTimelineProject: Fn = !1
}) {
  const [nt, rt] = c.useState("select"), [xt, Ft] = c.useState(!0), [Fe, Ot] = c.useState(1), [da, Xn] = c.useState("standard"), ht = je ?? da, Ca = c.useCallback(
    (h) => {
      ve ? ve(h) : Xn(h);
    },
    [ve]
  ), wt = c.useCallback((h) => {
    if (!Number.isFinite(h)) return 1;
    const R = Math.max(va, Math.min(xa, h)), D = Math.round(R / _a) * _a, E = Math.max(va, Math.min(xa, D));
    return Number(E.toFixed(2));
  }, []), [On, Jn] = c.useState(!1), [nn, bn] = c.useState(null), [Mn, Mt] = c.useState(
    null
  ), [Ve, Wt] = c.useState(null), [jt, Ae] = c.useState(null), [jn, Ut] = c.useState(null), [Xe, He] = c.useState(
    () => W ?? Date.now()
  ), Ke = c.useRef(null), an = c.useRef(null), gn = c.useRef(null), Se = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), Yn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), Bt = c.useRef(null), Pt = c.useRef(null), Tt = c.useRef(null);
  Tt.current = Ve;
  const ft = c.useRef(null);
  ft.current = jt;
  const Je = c.useRef(
    $c()
  ), Ye = c.useRef(null), Lt = c.useRef(null), Bn = W ?? Xe;
  c.useEffect(() => {
    if (W !== void 0 || m.length === 0) return;
    He(Date.now());
    const h = setInterval(() => {
      He(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [W, m]), c.useEffect(() => () => {
    Ye.current?.dispose(), Ye.current = null, Bt.current && clearTimeout(Bt.current), Pt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Pt.current);
  }, []);
  const We = c.useCallback((h) => {
    Ut(h), Bt.current && clearTimeout(Bt.current), Bt.current = setTimeout(() => {
      Ut(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!k) {
      Lt.current = null;
      return;
    }
    k !== Lt.current && (Lt.current = k, We(k));
  }, [k, We]);
  const be = i.settings.fps, ot = Ao(i, 15), Me = Fe < 1 ? Math.max(ot, Math.round(ot / Fe)) : ot, sn = c.useMemo(
    () => r.reduce((h, R) => h + R.clips.length, 0),
    [r]
  ) === 0, Tn = c.useMemo(
    () => Dc(r, a),
    [r, a]
  ), _n = c.useMemo(() => Do(i), [i]), Qn = c.useMemo(
    () => _n.filter((h) => h.isDownbeat).map((h) => h.frame),
    [_n]
  ), pt = c.useMemo(
    () => Ur(i),
    [i]
  ), Zt = c.useMemo(
    () => Fo(Me, be, Fe),
    [Me, be, Fe]
  );
  Yn.current = { zoom: Fe, displayTotalFrames: Me };
  const rn = c.useCallback(
    (h, R) => {
      const D = h.getBoundingClientRect(), E = Ke.current?.getBoundingClientRect() ?? null, P = h.scrollLeft, ee = h.clientWidth > 0 ? h.clientWidth : D.width, re = E && E.width > 0 ? Math.max(0, E.left - D.left + P) : vs, ke = E && E.width > 0 ? E.width : h.scrollWidth > re ? h.scrollWidth - re : ee > re ? Math.max(
        1,
        (R > 1 ? ee * R : ee) - re
      ) : 0, Z = h.scrollWidth > ee ? h.scrollWidth - ee : R > 1 && ee > 0 ? Math.max(0, Math.round(ee * R) - ee) : 0;
      return {
        scrollRect: D,
        rulerRect: E,
        oldScrollLeft: P,
        viewportWidth: ee,
        gutterWidth: re,
        trackWidth: ke,
        maxScrollLeft: Z
      };
    },
    []
  ), on = c.useCallback(
    (h) => {
      const R = an.current;
      if (!R) return;
      const D = Yn.current, E = rn(R, D.zoom);
      if (E.trackWidth <= 0) return;
      let P;
      if (typeof h == "number" && Number.isFinite(h))
        P = h;
      else {
        const Z = Math.min(
          100,
          Math.max(0, Se().value / Math.max(1, D.displayTotalFrames) * 100)
        ), me = E.scrollRect.left + E.gutterWidth - E.oldScrollLeft + Z / 100 * E.trackWidth, Te = E.scrollRect.left + E.gutterWidth, _e = E.scrollRect.left + E.viewportWidth;
        me >= Te && me <= _e ? P = me : P = Te + Math.max(0, _e - Te) / 2;
      }
      const ee = P - E.scrollRect.left - E.gutterWidth, ke = (E.oldScrollLeft + ee) / E.trackWidth * Math.max(1, D.displayTotalFrames);
      gn.current = {
        anchorFrame: ke,
        anchorViewportOffset: ee,
        gutterWidth: E.gutterWidth
      };
    },
    [rn, Se]
  ), _t = c.useCallback(
    (h, R) => {
      gn.current || on(R), Ot((D) => {
        const E = typeof h == "function" ? h(D) : h;
        return wt(E);
      });
    },
    [on, wt]
  );
  c.useLayoutEffect(() => {
    const h = gn.current;
    if (!h) return;
    gn.current = null;
    const R = an.current;
    if (!R) return;
    const D = rn(R, Fe);
    if (D.trackWidth <= 0) return;
    const P = h.anchorFrame / Math.max(1, Me) * D.trackWidth - h.anchorViewportOffset, ee = Math.max(
      0,
      Math.min(D.maxScrollLeft, Math.round(P))
    );
    R.scrollLeft = ee;
  }, [Fe, Me, rn]), c.useEffect(() => {
    const h = an.current;
    if (!h) return;
    const R = (D) => {
      if (!(D.ctrlKey || D.metaKey)) return;
      D.preventDefault();
      const E = D.deltaY < 0, P = E ? 1.2 : 1 / 1.2;
      _t((ee) => {
        let re = wt(ee * P);
        return E && re <= ee && ee < xa ? re = wt(ee + _a) : !E && re >= ee && ee > va && (re = wt(ee - _a)), re;
      }, D.clientX);
    };
    return h.addEventListener("wheel", R, { passive: !1 }), () => {
      h.removeEventListener("wheel", R);
    };
  }, [wt, _t]);
  const Rn = c.useCallback(
    (h) => {
      const R = h && h > 0 ? h : Ke.current?.getBoundingClientRect().width || 960, D = Math.max(1, Me / Math.max(1, be));
      return Math.max(10, R / D);
    },
    [Me, be]
  ), Vt = c.useCallback(
    (h) => {
      const R = [];
      for (const D of r)
        for (const E of D.clips) {
          if (h && E.id === h) continue;
          const P = E.timelineStart.value, ee = P + Kn(E, be);
          R.push(P, ee);
        }
      return R;
    },
    [r, be]
  ), Kt = c.useCallback(
    (h, R) => Zr({
      rawFrame: h,
      snappingEnabled: xt,
      snapTolerancePx: Ec,
      zoomPxPerSec: Rn(R?.laneWidthPx),
      fps: be,
      playheadFrame: R?.excludePlayhead ? -1 : Se().value,
      clipEdgeFrames: Vt(R?.excludeClipId),
      downbeatFrames: Qn
    }),
    [
      xt,
      Rn,
      be,
      Se,
      Vt,
      Qn
    ]
  ), qt = c.useCallback(
    (h) => h ? r.find((R) => R.clips.some((D) => D.id === h)) ?? null : null,
    [r]
  ), qe = c.useCallback(
    (h) => {
      if (!h || !h.locked) return !1;
      const D = Tn.get(h.id)?.shortLabel ?? h.name;
      return We(
        a === "zh-CN" ? `「${D}」轨道已锁定，请先解锁后再编辑` : `Track "${D}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Tn, We, a]
  ), vn = c.useCallback(() => {
    if (!v) return;
    const h = qt(v);
    qe(h) || U(v);
  }, [v, qt, qe, U]), Qe = c.useCallback(() => {
    if (!v || !w) return;
    const h = qt(v);
    qe(h) || (w(v), We(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    w,
    qt,
    qe,
    We,
    a
  ]), Pn = c.useCallback(() => {
    const h = qt(v), R = h && h.kind === "video" ? h : r.find((D) => D.kind === "video") ?? r[0];
    R && (qe(R) || G(R.id));
  }, [v, qt, r, qe, G]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const h = (R) => {
      if (Ac(R.target)) return;
      const D = R.key.toLowerCase();
      if ((R.metaKey || R.ctrlKey) && D === "b") {
        R.preventDefault(), vn();
        return;
      }
      if (!(R.metaKey || R.ctrlKey || R.altKey)) {
        if (R.shiftKey && D === "z") {
          R.preventDefault(), Ot(1);
          return;
        }
        if (D === "a" || D === "v") {
          R.preventDefault(), rt("select"), bn(null);
          return;
        }
        if (D === "b") {
          R.preventDefault(), rt("blade");
          return;
        }
        if (D === "n") {
          R.preventDefault(), Ft((E) => !E);
          return;
        }
        (R.key === "Delete" || R.key === "Backspace") && v && w && (R.preventDefault(), Qe());
      }
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [
    vn,
    Qe,
    v,
    w
  ]);
  const En = c.useCallback(
    (h, R) => {
      const D = Math.max(1, R.width), E = Math.min(1, Math.max(0, (h - R.left) / D)), P = Math.min(ot, Math.round(E * Me)), ee = Kt(P, {
        excludePlayhead: !0,
        laneWidthPx: D
      });
      Mt(ee.guideFrame), te(fn(ee.frame, be));
    },
    [ot, Me, Kt, te, be]
  ), ea = (h) => {
    if (h.button !== 0) return;
    const R = Ke.current;
    if (!R) return;
    h.preventDefault(), Ye.current?.dispose(), Ye.current = null;
    let D = null;
    const E = () => {
      Pt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Pt.current), Pt.current = null), D = null;
    }, P = () => {
      Pt.current = null, !(D === null || !Ke.current) && (En(D, Ke.current.getBoundingClientRect()), D = null);
    }, ee = $i({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: ue,
      onEndTransaction: () => {
        Ye.current = null, Ie?.();
      },
      onMove: (re) => {
        D = re.clientX, typeof requestAnimationFrame == "function" ? Pt.current === null && (Pt.current = requestAnimationFrame(P)) : P();
      },
      onCommit: () => {
        const re = D;
        E(), re !== null && Ke.current && En(re, Ke.current.getBoundingClientRect()), Mt(null);
      },
      onAbort: () => {
        E(), Mt(null);
      },
      onCommitError: (re) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", re);
      }
    });
    Ye.current = ee;
    try {
      const re = R.getBoundingClientRect();
      En(h.clientX, re);
    } catch (re) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", re), ee.dispose();
    }
  }, xn = (h, R, D, E) => {
    if (h.button !== 0 || nt === "blade" && R === "move" || (h.stopPropagation(), qe(D))) return;
    Ye.current?.dispose(), Ye.current = null;
    const ee = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), re = Math.max(1, ee?.width ?? 960), ke = E.timelineStart.value, Z = Math.max(1, Kn(E, be)), me = ke + Z, Te = Math.max(0, E.sourceRange.startTime.value), _e = Oc(E, be);
    let et = 0, Ge;
    if (D.kind === "video" || D.kind === "subtitle")
      for (const fe of D.clips) {
        if (fe.id === E.id) continue;
        const oe = fe.timelineStart.value, de = oe + Kn(fe, be);
        de <= ke && de > et && (et = de), oe >= me && (Ge === void 0 || oe < Ge) && (Ge = oe);
      }
    z(E.id);
    const lt = {
      kind: R,
      clipId: E.id,
      sourceTrackId: D.id,
      sourceTrackKind: D.kind,
      startClientX: h.clientX,
      origStartFrame: ke,
      origDurationFrames: Z,
      origSourceInFrame: Te,
      mediaDurationFrames: _e,
      minNeighborStartFrame: et,
      maxNeighborEndFrame: Ge,
      laneWidthPx: re,
      currentStartFrame: ke,
      currentDurationFrames: Z,
      targetTrackId: D.id,
      targetTrackKind: D.kind,
      deltaFrames: 0
    };
    Wt(lt), Tt.current = lt;
    const Be = (fe) => {
      const oe = Tt.current;
      if (!oe) return;
      const de = fe.clientX - oe.startClientX, Re = Math.round(de / oe.laneWidthPx * Me);
      if (oe.kind === "move") {
        const Ee = Math.max(0, oe.origStartFrame + Re), Ze = Kt(Ee, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        });
        Mt(Ze.guideFrame);
        let Nt = oe.targetTrackId, Ct = oe.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const tt = document.elementsFromPoint(
            fe.clientX,
            fe.clientY
          );
          for (const un of tt) {
            const mn = un.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (mn) {
              const It = r.find((Ln) => Ln.id === mn);
              It && (Nt = It.id, Ct = It.kind);
              break;
            }
          }
        }
        const kn = {
          ...oe,
          currentStartFrame: Ze.frame,
          targetTrackId: Nt,
          targetTrackKind: Ct,
          deltaFrames: Ze.frame - oe.origStartFrame
        };
        Tt.current = kn, Wt(kn);
      } else if (oe.kind === "trim-in") {
        const Ee = oe.origStartFrame + Re, Ze = Kt(Ee, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Nt = ii({
          edge: "in",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: oe.origStartFrame + oe.origDurationFrames,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: Ze.frame,
          fps: be,
          minStartFrame: oe.minNeighborStartFrame
        });
        Mt(Ze.snapped ? Nt.clampedFrame : null);
        const Ct = {
          ...oe,
          currentStartFrame: Nt.nextStartFrame,
          currentDurationFrames: Nt.nextEndFrame - Nt.nextStartFrame,
          deltaFrames: Nt.nextStartFrame - oe.origStartFrame
        };
        Tt.current = Ct, Wt(Ct);
      } else {
        const Ee = oe.origStartFrame + oe.origDurationFrames, Ze = Ee + Re, Nt = Kt(Ze, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Ct = ii({
          edge: "out",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: Ee,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: Nt.frame,
          fps: be,
          maxEndFrame: oe.maxNeighborEndFrame
        });
        Mt(Nt.snapped ? Ct.clampedFrame : null);
        const kn = {
          ...oe,
          currentDurationFrames: Ct.nextEndFrame - Ct.nextStartFrame,
          deltaFrames: Ct.nextEndFrame - Ee
        };
        Tt.current = kn, Wt(kn);
      }
    }, Pe = $i({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: ue,
      onEndTransaction: () => {
        Ye.current = null, Ie?.();
      },
      onMove: Be,
      onAbort: () => {
        Tt.current = null, Wt(null), Mt(null);
      },
      onCommit: () => {
        const fe = Tt.current;
        if (Tt.current = null, Wt(null), Mt(null), !!fe)
          if (fe.kind === "move") {
            const oe = r.find(
              (de) => de.id === fe.targetTrackId
            );
            oe && oe.kind !== fe.sourceTrackKind ? We(
              a === "zh-CN" ? `「${Ai(fe.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${fe.sourceTrackKind} clip onto ${oe.kind} track`
            ) : oe && oe.locked ? qe(oe) : x && (fe.currentStartFrame !== fe.origStartFrame || fe.targetTrackId !== fe.sourceTrackId) && x(
              fe.clipId,
              fe.targetTrackId,
              fn(fe.currentStartFrame, be)
            );
          } else fe.kind === "trim-in" && A ? fe.deltaFrames !== 0 && A(
            fe.clipId,
            "in",
            fn(fe.deltaFrames, be)
          ) : fe.kind === "trim-out" && A && fe.deltaFrames !== 0 && A(
            fe.clipId,
            "out",
            fn(fe.deltaFrames, be)
          );
      },
      onCommitError: (fe) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", fe), We(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Ye.current = Pe;
  }, Gt = (h, R) => {
    const D = R.timelineStart.value, E = Math.max(1, Kn(R, be)), P = D + E, re = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ke;
    if (re && re.width > 0) {
      const Te = Math.min(
        1,
        Math.max(0, (h.clientX - re.left) / re.width)
      );
      ke = Math.round(Te * Me);
    } else
      ke = Math.round(D + E / 2);
    const Z = Kt(ke, {
      excludeClipId: R.id,
      laneWidthPx: re?.width
    }), me = si(be);
    return E >= me * 2 ? Math.min(P - me, Math.max(D + me, Z.frame)) : Math.min(P - 1, Math.max(D + 1, Z.frame));
  }, Oe = (h, R, D) => {
    if (nt === "blade") {
      if (h.stopPropagation(), qe(R)) return;
      const E = D.timelineStart.value, P = Math.max(1, Kn(D, be)), ee = E + P, re = si(be), ke = nn && nn.clipId === D.id ? nn.frame : Gt(h, D);
      if (P < re * 2 || ke - E < re || ee - ke < re) {
        We(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${re} 帧` : `Cannot split: both resulting segments must be at least ${re} frames`
        ), bn(null);
        return;
      }
      S ? S(D.id, ke) : (te(fn(ke, be)), U(D.id)), bn(null);
      return;
    }
    z(D.id);
  }, Xt = (h, R, D) => {
    if (!Y) return;
    const E = h.kind === "audio" ? "audio" : "video", P = R ? r.find((re) => re.id === R) : (() => {
      const re = r.filter((Z) => Z.kind === E);
      return re.find((Z) => !Z.locked) ?? re[0];
    })();
    if (!P) return;
    if (P.kind !== E) {
      We(
        a === "zh-CN" ? `「${h.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ai(P.kind)}」轨道` : `Incompatible track kind for ${h.label}`
      );
      return;
    }
    if (qe(P)) return;
    Y(P.id, {
      mediaAssetId: h.mediaAssetId,
      label: h.label,
      kind: h.kind,
      atFrame: D ?? Se().value,
      durationFrames: Math.min(h.durationFrames, Math.round(be * 4)),
      mode: "insert"
    });
    const ee = Tn.get(P.id);
    We(
      a === "zh-CN" ? `已将素材插入到 ${ee?.shortLabel ?? P.name}` : `Inserted media onto ${ee?.shortLabel ?? P.name}`
    );
  }, yn = (h, R) => {
    h.preventDefault();
    const D = h.dataTransfer?.getData("application/x-ovs-media");
    if (D)
      try {
        const E = JSON.parse(D), P = h.currentTarget.getBoundingClientRect(), ee = P.width > 0 ? Math.min(1, Math.max(0, (h.clientX - P.left) / P.width)) : 0, re = Math.round(ee * Me);
        Xt(E, R.id, re);
      } catch {
      }
  }, at = c.useCallback(() => {
    const h = ft.current;
    if (!h || !le) {
      ft.current = null, Ae(null);
      return;
    }
    const R = h.text.trim();
    if (!R) {
      ft.current = null, Ae(null);
      return;
    }
    const D = Math.max(0, Math.round(h.startFrame)), E = Math.max(D + 1, Math.round(h.endFrame));
    ft.current = null, Ae(null), le(h.trackId, h.clipId, {
      id: h.cueId,
      range: ai(
        fn(D, be),
        fn(E - D, be)
      ),
      text: R
    });
  }, [le, be]), L = c.useCallback(() => {
    ft.current = null, Ae(null);
  }, []), bt = (h) => {
    if (qe(h) || !le) return;
    const R = h.clips[0];
    if (!R) return;
    const D = Math.max(0, Se().value), E = Math.max(12, Math.round(be * 2)), P = `cue_custom_${Date.now().toString(36).slice(-5)}`, ee = {
      id: P,
      range: ai(
        fn(D, be),
        fn(E, be)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    le(h.id, R.id, ee), Je.current.open();
    const re = {
      trackId: h.id,
      clipId: R.id,
      cueId: P,
      text: ee.text,
      startFrame: D,
      endFrame: D + E
    };
    ft.current = re, Ae(re);
  }, $n = m.filter(
    (h) => lr(h, Bn)
  ), cn = c.useMemo(
    () => new Set(p ?? []),
    [p]
  ), Jt = c.useMemo(
    () => new Set(C ?? []),
    [C]
  ), ln = (h, R) => {
    if (F)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const D = cn.has(h), E = y === h, P = Jt.has(h);
    return D && !E && !P ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : E ? {
      choreoState: "active",
      choreoClass: R ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : P ? {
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
  }, De = y ? y.startsWith("clip:") || y.startsWith("track:") || y.startsWith("zone:") ? y : `clip:${y}` : $n.find((h) => h.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (F || N || I || Ve !== null)
      return;
    const h = an.current;
    if (!h || !De || !De.startsWith("clip:")) return;
    const R = De.replace(/"/g, '\\"'), D = h.querySelector(
      `[data-ovs-target="${R}"]`
    );
    if (!D) return;
    const E = h.getBoundingClientRect(), P = D.getBoundingClientRect();
    if (E.width <= 0 || P.width <= 0) return;
    const ee = E.left + vs + 12, re = E.right - 12;
    if (P.left >= ee && P.right <= re)
      return;
    const ke = Math.max(
      80,
      E.width - vs
    ), Z = P.left < ee ? P.left - ee - ke * 0.2 : P.right - re + ke * 0.2, me = Math.max(0, h.scrollLeft + Z);
    if (typeof h.scrollTo == "function") {
      const Te = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      h.scrollTo({
        left: me,
        behavior: Te ? "auto" : "smooth"
      });
    } else
      h.scrollLeft = me;
  }, [
    De,
    F,
    N,
    I,
    Ve
  ]);
  const Yt = u.slice(-3).reverse(), dn = Yt.length > 0 ? Yt.map((h) => ({
    id: h.id,
    name: ra[h.role].displayNameZh,
    color: ra[h.role].colorHex,
    text: h.summaryZh
  })) : $n.map((h) => ({
    id: h.botId,
    name: h.displayNameZh,
    color: h.colorHex,
    text: h.actionBubbleZh
  })), Ue = (h) => $n.find((R) => R.targetAnchor === h) ?? null, ct = (h) => {
    const R = Oo(h.id, 36), D = R.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${D} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: R.map((E, P) => {
          const ee = Math.max(2, E * 12);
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
  }, kt = c.useCallback(() => {
    (cn.size > 0 || y !== null || Jt.size > 0 || Object.keys(g ?? {}).length > 0) && q?.();
  }, [
    cn,
    y,
    Jt,
    g,
    q
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${nt === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": nt,
      "data-snapping-enabled": xt ? "true" : "false",
      "data-track-density": ht,
      onPointerDownCapture: kt,
      onMouseDownCapture: kt,
      style: {
        "--aio-track-row-height": `${pr[ht]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          Rc,
          {
            locale: a,
            project: i,
            importingProject: Fn,
            onSwitchTimeline: it,
            onCreateTimeline: ca,
            onDuplicateTimeline: Gn,
            onRenameTimeline: la,
            onDeleteTimeline: pn,
            onImportProjectAsTimeline: wn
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
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: dn.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : dn.map((h) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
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
              jn && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: jn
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
                  className: `aio-tool-btn ${nt === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": nt === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    rt("select"), bn(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${nt === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": nt === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => rt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${xt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": xt,
                title: "磁吸对齐开关 (N)",
                onClick: () => Ft((h) => !h),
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
                disabled: sn || !v,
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
                disabled: sn || !v || !w,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Qe,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: sn,
                onClick: Pn,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: sn,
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
                disabled: !_ || !K,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => K?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${On ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": On,
                onClick: () => Jn((h) => !h),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ n.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ n.jsx(
              Lc,
              {
                fallbackPlayhead: o,
                subscribePlayhead: l,
                getPlayhead: f,
                totalFrames: ot,
                fps: be,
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
                    className: `aio-density-btn ${ht === h.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${h.id}`,
                    "aria-pressed": ht === h.id,
                    title: `${a === "zh-CN" ? h.zh : h.en} (${h.px}px)`,
                    onClick: () => Ca(h.id),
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
                  disabled: Fe <= va,
                  onClick: () => _t((h) => gi(h, "out")),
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
                  min: va,
                  max: xa,
                  step: _a,
                  value: Fe,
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
                  disabled: Fe >= xa,
                  onClick: () => _t((h) => gi(h, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Fe * 100),
                "%"
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Ot(1),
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
                onClick: () => oa?.(),
                children: St ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        On && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: pt.map((h) => {
            const R = Ga(h.label), D = (h.durationFrames / Math.max(1, be)).toFixed(1);
            return /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (E) => {
                  E.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(h)
                  );
                },
                children: [
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: R }),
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
                      onClick: () => Xt(h),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              h.mediaAssetId
            );
          }) })
        ] }),
        sn && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: an, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Fe > 1 ? `${Math.round(Fe * 100)}%` : "100%" },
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
                      disabled: !ie,
                      onClick: () => ie?.(),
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
                    ref: Ke,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ot,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: ea,
                    children: [
                      Zt.map((h) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${h.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${h.pct}%` },
                          children: h.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: h.label })
                        },
                        h.frame
                      )),
                      Mn !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Mn / Math.max(1, Me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        zc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: Me,
                          rulerRef: Ke
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((h) => {
                const R = Tn.get(h.id), D = R?.anchor ?? `track:${h.id}`, E = R?.shortLabel ?? h.name, P = Ue(D), ee = Ve !== null && Ve.kind === "move" && Ve.targetTrackId === h.id && Ve.sourceTrackId !== h.id, re = g?.[h.id], ke = ln(
                  h.id,
                  re !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${h.locked ? "aio-track-locked" : ""} ${ee ? "aio-track-drop-target" : ""} ${ke.choreoClass}`,
                    "data-testid": `track-row-${h.id}`,
                    "data-track-id": h.id,
                    "data-track-kind": h.kind,
                    "data-track-locked": h.locked ? "true" : "false",
                    "data-ovs-target": D,
                    "data-choreo-state": ke.choreoState,
                    "data-ovs-choreo-entering": re !== void 0 ? "true" : void 0,
                    style: P || re !== void 0 || ke.isMaskedPending ? {
                      ...ke.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...P ? {
                        boxShadow: `inset 0 0 0 1.5px ${P.colorHex}`,
                        background: `${P.colorHex}12`
                      } : {},
                      ...re !== void 0 ? { "--stagger-index": re } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: E }),
                          P && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${D}`,
                              style: { background: P.colorHex },
                              children: P.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-btns", children: [
                          h.kind === "subtitle" && le && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => bt(h),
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
                          onDrop: (Z) => yn(Z, h),
                          onMouseLeave: () => {
                            nn?.trackId === h.id && bn(null);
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
                            _n.filter((Z) => Z.isDownbeat).map((Z) => {
                              const me = Math.min(
                                100,
                                Z.frame / Math.max(1, Me) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${me}%` },
                                  "aria-hidden": "true"
                                },
                                `${h.id}-${Z.id}`
                              );
                            }),
                            Mn !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Mn / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            nn && nn.trackId === h.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, nn.frame / Math.max(1, Me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              Hc,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: l,
                                getPlayhead: f,
                                displayTotalFrames: Me
                              }
                            ),
                            h.kind === "subtitle" ? h.clips.flatMap(
                              (Z) => Z.subtitleCues.map((me) => {
                                const Te = me.range.startTime.value, _e = Math.max(1, me.range.duration.value), et = Te / Math.max(1, Me) * 100, Ge = Math.max(
                                  8,
                                  _e / Math.max(1, Me) * 100
                                ), lt = jt !== null && jt.cueId === me.id, Be = g?.[me.id], Pe = `clip:${me.id}`, fe = Ue(Pe), oe = ln(
                                  me.id,
                                  Be !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${lt ? "aio-subtitle-editing" : ""} ${oe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${me.id}`,
                                    "data-ovs-target": Pe,
                                    "data-choreo-state": oe.choreoState,
                                    "data-ovs-choreo-entering": Be !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${et}%`,
                                      width: `${Ge}%`,
                                      opacity: oe.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                      ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...fe ? {
                                        borderColor: fe.colorHex,
                                        boxShadow: `0 0 0 1.5px ${fe.colorHex}`
                                      } : {},
                                      ...Be !== void 0 ? { "--stagger-index": Be } : {}
                                    },
                                    onClick: () => z(Z.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), qe(h)) return;
                                      Je.current.open();
                                      const Re = {
                                        trackId: h.id,
                                        clipId: Z.id,
                                        cueId: me.id,
                                        text: me.text,
                                        startFrame: Te,
                                        endFrame: Te + _e
                                      };
                                      ft.current = Re, Ae(Re);
                                    },
                                    children: lt ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const Re = de.relatedTarget, Ee = !!(Re && de.currentTarget.contains(Re));
                                          Je.current.handleBlur(
                                            Ee,
                                            at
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
                                              onChange: (de) => {
                                                const Re = de.target.value;
                                                Ae((Ee) => {
                                                  const Ze = Ee ? { ...Ee, text: Re } : null;
                                                  return ft.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Je.current.handleKeyDown(
                                                  de.key,
                                                  at,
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
                                              value: jt.startFrame,
                                              onChange: (de) => {
                                                const Re = Number(de.target.value);
                                                Ae((Ee) => {
                                                  const Ze = Ee ? { ...Ee, startFrame: Re } : null;
                                                  return ft.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Je.current.handleKeyDown(
                                                  de.key,
                                                  at,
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
                                              value: jt.endFrame,
                                              onChange: (de) => {
                                                const Re = Number(de.target.value);
                                                Ae((Ee) => {
                                                  const Ze = Ee ? { ...Ee, endFrame: Re } : null;
                                                  return ft.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Je.current.handleKeyDown(
                                                  de.key,
                                                  at,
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
                                                Je.current.handleExplicitSave(
                                                  at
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
                            ) : h.clips.map((Z) => {
                              const me = Ve?.clipId === Z.id, Te = me ? Ve.currentStartFrame : Z.timelineStart.value, _e = me ? Ve.currentDurationFrames : Math.max(1, Kn(Z, be)), et = Te / Math.max(1, Me) * 100, Ge = Math.max(
                                4,
                                _e / Math.max(1, Me) * 100
                              ), lt = Z.id === v, Be = `clip:${Z.id}`, Pe = Ue(Be), fe = g?.[Z.id], oe = ln(
                                Z.id,
                                fe !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": lt,
                                  "data-testid": `timeline-clip-${Z.id}`,
                                  "data-clip-start-frame": Te,
                                  "data-clip-duration-frames": _e,
                                  "data-ovs-target": Be,
                                  "data-choreo-state": oe.choreoState,
                                  "data-ovs-choreo-entering": fe !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Fc(h.kind)} ${lt ? "clip-selected" : ""} ${me ? "clip-dragging" : ""} ${oe.choreoClass}`,
                                  style: {
                                    left: `${et}%`,
                                    width: `${Ge}%`,
                                    opacity: oe.isMaskedPending ? 0 : h.muted ? 0.45 : 1,
                                    ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...Pe ? {
                                      borderColor: Pe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Pe.colorHex}`
                                    } : {},
                                    ...fe !== void 0 ? { "--stagger-index": fe } : {}
                                  },
                                  onPointerDown: (de) => xn(de, "move", h, Z),
                                  onMouseMove: (de) => {
                                    if (nt !== "blade" || h.locked) return;
                                    const Re = Gt(de, Z);
                                    bn({
                                      trackId: h.id,
                                      clipId: Z.id,
                                      frame: Re
                                    });
                                  },
                                  onClick: (de) => Oe(de, h, Z),
                                  onKeyDown: (de) => {
                                    (de.key === "Enter" || de.key === " ") && (de.preventDefault(), z(Z.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${Z.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (de) => xn(de, "trim-in", h, Z)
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
                                      Pe && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${Z.id}`,
                                          style: { background: Pe.colorHex },
                                          children: Pe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    h.kind === "audio" && ct(Z),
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
                                    me && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Bc(Ve.deltaFrames, be)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${Z.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (de) => xn(de, "trim-out", h, Z)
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
}), Wc = [0.5, 1, 1.5];
function Uc({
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
          /* @__PURE__ */ n.jsx("div", { className: "provider-budget-presets", children: Wc.map((u) => {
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
const Zc = {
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
function Vc(e, t) {
  return t ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Kc({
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
  onRollbackConflictAudit: y
}) {
  const [C, N] = c.useState(""), [I, F] = c.useState({}), [q, X] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), _ = c.useRef(!0), k = c.useRef(!1), [W, z] = c.useState(!1);
  c.useEffect(() => (_.current = !0, () => {
    _.current = !1;
  }), []);
  const te = Zc[t.triggerKind], U = i ?? Vr, S = [...t.options].sort((M, B) => M.recommended && !B.recommended ? -1 : !M.recommended && B.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((M, B) => {
      const ie = I[B.stepId], ne = ie?.enabledByUser ?? B.enabledByUser, Y = !!ie?.downgradeToLocal;
      return !ne || Y || B.routeTier !== "external_paid_hero" ? M : M + B.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (M) => {
    M.preventDefault();
    const B = C.trim();
    B && (u(t, B), N(""));
  }, w = a?.candidates[0] ?? null, G = Ga(t.pausedNodeId), T = new Set(o), H = (r ?? []).filter(
    (M) => !T.has(M.auditId)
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
                const B = I[M.stepId], ie = B?.enabledByUser ?? M.enabledByUser, ne = !!B?.downgradeToLocal, Y = Vc(M, ne);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ie ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": ne ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ie,
                            onChange: (le) => F((he) => ({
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
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${Y.cls}`, children: Y.label }),
                        M.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => F((le) => ({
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
          Uc,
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
              /* @__PURE__ */ n.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((M, B) => /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${M.origin}`,
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      B + 1,
                      " ",
                      M.origin === "hybrid_merged" ? "融合最优" : M.authorBotIds.map((ie) => Ga(ie)).join(" + "),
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
              H.length > 0 && y && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: H.slice(-2).map((M, B) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "仲裁记录 #",
                  B + 1,
                  " · ",
                  M.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${M.auditId}`,
                    onClick: () => y(M.auditId),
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
          const B = t.providerBudgetRequest, ne = !!B && M.actionType === "approve_plan" ? B?.pricingUnknown ? `允许并预留 $${q.toFixed(2)} 上限${M.recommended ? "（推荐）" : ""}` : Math.abs(q - (B?.recommendedCeilingUsd ?? 0)) < 1e-3 ? M.labelZh : `确认生成（上限 $${q.toFixed(2)}）${M.recommended ? "（推荐）" : ""}` : M.labelZh;
          return /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${M.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${M.optionId}`,
              "data-action-type": M.actionType,
              disabled: !!(v || W),
              "aria-busy": !!(v || W),
              onClick: () => {
                if (v || k.current) return;
                const Y = t.providerBudgetRequest && M.actionType === "approve_plan" ? {
                  ...M,
                  payload: {
                    ...M.payload,
                    maxBudgetCeilingUsd: q
                  }
                } : M;
                k.current = !0;
                const le = m(
                  t,
                  Y,
                  I
                );
                le && typeof le.then == "function" ? (z(!0), le.finally(() => {
                  k.current = !1, _.current && z(!1);
                }).catch(() => {
                })) : k.current = !1;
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
function qc(e) {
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
const xs = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function Di({
  locale: e,
  snapshot: t,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, m] = c.useState(!1), u = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const C = qc(t.resolvedAtIso), N = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${u}`,
        "data-needme-source": t.source,
        children: [
          /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: xs[t.source] }),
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
  }, y = [...t.options ?? []].sort((C, N) => C.recommended && !N.recommended ? -1 : !C.recommended && N.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${u}`,
      "data-needme-source": t.source,
      "aria-label": xs[t.source],
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: xs[t.source] }),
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
        y.length > 0 && t.multiSelect ? /* @__PURE__ */ n.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${u}`, children: [
          y.map((C) => {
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
                const C = y.filter((N) => r.includes(N.optionId)).map((N) => N.label);
                C.length > 0 && p(C.join(" + "), C);
              },
              children: e === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : y.length > 0 ? /* @__PURE__ */ n.jsx("div", { className: "needs-me-options", children: y.map((C) => /* @__PURE__ */ n.jsxs(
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
function Gc(e) {
  const t = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(t) || t !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function xr(e) {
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
function Na(e, t = 0, s) {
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
      const y = f[u + 2];
      if (y <= u + 1 || e[y + 1] !== "(" || (p = i[y + 1], p <= y + 2)) continue;
      const C = e.slice(u + 2, y).trim();
      let N = e.slice(y + 2, p).trim();
      if (N.startsWith("<") && N.includes(">"))
        N = N.slice(1, N.indexOf(">")).trim();
      else {
        const F = /\s+["']/.exec(N);
        F && (N = N.slice(0, F.index).trim());
      }
      const I = xr(N);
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
      const y = f[u + 1];
      if (y <= u + 1 || e[y + 1] !== "(" || (p = i[y + 1], p <= y + 2)) continue;
      const C = Gc(e.slice(y + 2, p)), N = Na(e.slice(u + 1, y), t + 1, s);
      g = C ? /* @__PURE__ */ n.jsx("a", { href: C, target: "_blank", rel: "noopener noreferrer", children: N }, u) : /* @__PURE__ */ n.jsx(c.Fragment, { children: N }, u);
    } else if (e[u] === "*") {
      const y = e[u + 1] === "*", C = u + (y ? 2 : 1), N = l[C] ?? 0;
      if (N <= C || y && e[N + 1] !== "*") continue;
      const I = Na(e.slice(C, N), t + 1, s);
      p = N + (y ? 1 : 0), g = y ? /* @__PURE__ */ n.jsx("strong", { children: I }, u) : /* @__PURE__ */ n.jsx("em", { children: I }, u);
    } else continue;
    v.push(e.slice(m, u), g), m = p + 1, u = p;
  }
  return v.push(e.slice(m)), v;
}
const yr = /^\s*```/, kr = /^\s*(#{1,6})\s+(.+)$/, As = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ra = /^\s*>\s?/, Fi = (e) => yr.test(e) || kr.test(e) || As.test(e) || Ra.test(e);
function Ds(e) {
  const t = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < t.length; i++)
    t[i] === "\\" ? i++ : t[i] === "|" && (i > 0 && s.push(t.slice(a, i).trim()), a = i + 1);
  return a < t.length && s.push(t.slice(a).trim()), s;
}
function Xc(e, t) {
  if (!e.includes("|") || !t?.includes("-")) return;
  const s = Ds(e), a = Ds(t);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Oi = (e, t) => Na(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Bi(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    Na(s, 0, t)
  ] }, a));
}
function Fs({
  text: e,
  onImageClick: t,
  className: s
}) {
  const a = t ? { onImageClick: t } : void 0, i = e.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, f = i[o++];
    if (!f.trim()) continue;
    const v = f.match(kr), m = f.match(As), u = Xc(f, i[o]);
    if (yr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: Na(v[2], 0, a) }, l));
    } else if (m) {
      const g = m[2] !== void 0, p = [m[3]];
      for (; ; ) {
        const C = i[o]?.match(As);
        if (!C || g !== (C[2] !== void 0)) break;
        p.push(C[3]), o++;
      }
      const y = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(y, { start: g ? Number(m[2]) : void 0, children: p.map((C, N) => /* @__PURE__ */ n.jsx("li", { children: Na(C, 0, a) }, N)) }, l));
    } else if (Ra.test(f)) {
      const g = [f.replace(Ra, "")];
      for (; o < i.length && Ra.test(i[o]); ) g.push(i[o++].replace(Ra, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Bi(g, a) }, l));
    } else if (u) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Fi(i[o]); )
        g.push(Ds(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((p, y) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: u.align[y] }, children: Oi(p, a) }, y)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((p, y) => /* @__PURE__ */ n.jsx("tr", { children: u.cells.map((C, N) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: u.align[N] }, children: Oi(p[N] ?? "", a) }, N)) }, y)) })
      ] }) }, l));
    } else {
      const g = [f];
      for (; o < i.length && i[o].trim() && !Fi(i[o]); ) g.push(i[o++]);
      r.push(/* @__PURE__ */ n.jsx("p", { children: Bi(g, a) }, l));
    }
  }
  return /* @__PURE__ */ n.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${s ? ` ${s}` : ""}`, children: r });
}
function Jc({
  data: e,
  defaultScopeTag: t,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i
}) {
  const { report: r } = e, [o, l] = c.useState(!1), [f, v] = c.useState(!1), [m, u] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [g, p] = c.useState(!1), [y, C] = c.useState(null), N = m ?? e.contactSheetPreviewDataUrl, I = async () => {
    const _ = !o;
    if (l(_), C(null), _ && !N && s && (e.videoPath || e.contactSheetPngPath)) {
      p(!0);
      try {
        const k = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        k && k.startsWith("data:image/png;base64,") && u(k);
      } catch (k) {
        C(
          k instanceof Error ? k.message : "接触表预览加载失败。"
        );
      } finally {
        p(!1);
      }
    }
  }, F = r.gradeTier === "S" ? "ovs-tier-s" : r.gradeTier === "A" ? "ovs-tier-a" : r.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = r.purityHardGatePassed ? r.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${r.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", X = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${F}`,
                "data-testid": "aesthetic-grade-tier",
                children: r.gradeTier
              }
            ),
            /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              r.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ n.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            r.round
          ] })
        ] }),
        r.summaryZh && /* @__PURE__ */ n.jsx("p", { className: "ovs-aesthetic-summary", children: r.summaryZh }),
        /* @__PURE__ */ n.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Kr.map((_) => {
          const k = qr[_], W = r.dimensions[_];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${W.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: k.labelZh }),
                /* @__PURE__ */ n.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  W.earnedPoints,
                  "/",
                  W.maxPoints
                ] })
              ]
            },
            _
          );
        }) }),
        r.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ n.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: r.purityViolationReasonsZh.map((_, k) => /* @__PURE__ */ n.jsx("li", { children: _ }, k)) }),
        /* @__PURE__ */ n.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": o,
              onClick: () => void I(),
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
              onClick: () => v((_) => !_),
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
              y && /* @__PURE__ */ n.jsx("div", { className: "ovs-taste-error", role: "alert", children: y }),
              N ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: N,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !g && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: X ? `已生成本地 1920x1080 接触表（${X}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ n.jsx(
          lo,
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
function Yc({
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
const Qc = /(https?:\/\/)[^/@\s]+@/gi, el = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, ys = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, tl = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function ka(e) {
  if (!e) return;
  let t = e.replace(Qc, "$1[redacted]@").replace(el, "[redacted]");
  ys.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = ys.exec(t)) !== null; ) {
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
    a.push({ start: r, end: o }), ys.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const l of a)
      l.start > o && r.push(t.slice(o, l.start)), r.push("[redacted]"), o = l.end;
    o < t.length && r.push(t.slice(o)), t = r.join("");
  }
  return t.replace(tl, "[path]").replace(/\0/g, "").trim() || void 0;
}
function ga(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Pi(e) {
  return e.toolCalls.map((t) => ({
    stepId: t.callId,
    kind: "tool",
    label: t.toolName,
    toolName: t.toolName,
    state: t.status === "succeeded" ? "completed" : t.status === "running" ? "running" : t.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(t.outputSummary.trim()) ? void 0 : t.outputSummary.trim()
  }));
}
function Nr(e, t) {
  if (!(e === void 0 || t === void 0 || !Number.isFinite(e) || !Number.isFinite(t) || e < 0 || t < e))
    return Math.floor((t - e) / 1e3);
}
const nl = c.memo(function({
  startedAtMs: t
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [t]);
  const i = Nr(t, Math.max(s, t));
  return i !== void 0 ? /* @__PURE__ */ n.jsx(n.Fragment, { children: ` · ${i}s` }) : null;
});
function al(e) {
  return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? null : e < 1e3 ? `${Math.round(e)}ms` : `${(e / 1e3).toFixed(1)}s`;
}
function sl({ messageId: e, steps: t, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, t]), /* @__PURE__ */ n.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: t.map((i) => {
    const r = al(i.durationMs), o = ka(i.argsPreview), l = ka(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : l) || o, v = ka(i.outputPreview);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx(Fs, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          ka(i.label) ?? i.label,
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
function il(e, t) {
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
function rl({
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
        const o = r.authorized && r.playbackUrl ? xr(r.playbackUrl) : void 0;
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
function ol(e, t) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), t === void 0 ? "" : `耗时 ${t}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const cl = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ks = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ll = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function dl(e) {
  return ra[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function ul(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Wl = c.memo(function({
  locale: t,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: f,
  permissionMode: v = "ask_before_generating",
  budgetGuard: m = Qr,
  costLedger: u = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: p,
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: N = [],
  autoApprovePolicy: I,
  conflictAuditLog: F = [],
  rolledBackAuditIds: q = [],
  initialCostLedgerOpen: X = !1,
  roomTitle: _ = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: W,
  orcaConnected: z = !1,
  discoveredBots: te,
  defaultResponderBotId: U = "director-bot",
  roomMessages: S = [],
  harnessManifest: x,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: w,
  projectName: G = "未命名工程",
  environments: T = [],
  activeEnvironmentId: H = "local",
  onSelectEnvironment: M,
  installedEngines: B = [],
  loadingEngines: ie = !1,
  engineModels: ne = [],
  loadingModels: Y = !1,
  selectedAgentId: le = null,
  selectedModelId: he = null,
  selectedEffort: K = null,
  onSelectEngine: ue,
  onSelectModel: Ie,
  onSelectEffort: je,
  memberSessions: ve = [],
  activeSessionId: St = null,
  loadingSessions: oa = !1,
  onOpenSessionsPopover: it,
  onSelectSession: ca,
  onCreateNewSession: Gn,
  onRenameSession: la,
  mentionOnlyMode: pn = !1,
  onToggleMentionOnlyMode: wn,
  onSteerNowMessage: Fn,
  onResolveRuntimeApproval: nt,
  onRecoverFailedMessage: rt,
  onOpenRoleSoulEditor: xt,
  queuedFollowUps: Ft = [],
  nativeFollowUp: Fe = !1,
  canRetryOrcaReply: Ot,
  onRetryOrcaReply: da,
  canUndoChatActions: Xn,
  onUndoChatActions: ht,
  onAdoptChatActions: Ca,
  onConfirmChatMedia: wt,
  onConfirmAllChatMedia: On,
  teamLiveStatus: Jn = [],
  initialTeamMenuOpen: nn = !1,
  initialMoreMenuOpen: bn = !1,
  initialMembersPopoverOpen: Mn = !1,
  onSetDefaultResponderBotId: Mt,
  onOpenManageBotsDrawer: Ve,
  onOpenImportOrcaGroupWizard: Wt,
  onOpenCreateTeamTemplateWizard: jt,
  onRetryOrcaDispatch: Ae,
  onPickAttachments: jn,
  onDropAttachments: Ut,
  onSendRoomMessage: Xe,
  onInterruptTurn: He,
  onQueueFollowUp: Ke,
  onRunFourBotDemo: an,
  onSendInstruction: gn,
  onAcceptPatch: Se,
  onRetryPatch: Yn,
  onRejectPatch: Bt,
  onToggleComparePatch: Pt,
  onPromoteTakeProposal: Tt,
  onChangePermissionMode: ft,
  onUpdateBudgetCap: Je,
  onSelectNeedsMeOption: Ye,
  onFreeformNeedsMeReply: Lt,
  onToggleSplitCompareCandidate: Bn,
  onToggleAutoApprovePolicy: We,
  onRollbackConflictAudit: be,
  shotRoutingPreview: ot = null,
  onOpenModelSettings: Me,
  virtualGroupRelayStatus: yt = null,
  onStopTeamCollaboration: sn,
  defaultAestheticScopeTag: Tn,
  onLoadContactSheetPreview: _n,
  onSubmitTasteCorrection: Qn,
  onDirectExportFromAesthetic: pt,
  hostAdapter: Zt,
  onProviderNeedsMeCard: rn,
  onApproveUniversalProviderBudget: on,
  onRejectUniversalProviderBudget: _t,
  onUpsertNeedsMeCard: Rn,
  onDismissNeedsMeCard: Vt,
  disableProviderNeedsMeSubscription: Kt = !1,
  pendingNeedsMeDecisionIds: qt,
  onResumeApprovedProviderTurn: qe,
  nativeNeedMeSnapshots: vn = [],
  nativeNeedMeErrors: Qe,
  onResolveNativeNeedMe: Pn,
  onAuthorizeIntermediateMedia: En,
  onAddIntermediateMediaToTimeline: ea
}) {
  const xn = c.useRef(0);
  c.useEffect(() => {
    xn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = xn.current);
  });
  const [Gt, Oe] = c.useState(""), [Xt, yn] = c.useState(nn), [at, L] = c.useState(bn), [bt, $n] = c.useState(
    Mn
  ), [cn, Jt] = c.useState(X), [ln, De] = c.useState(!1), [Yt, dn] = c.useState(!1), [Ue, ct] = c.useState(!1), [kt, h] = c.useState(!1), [R, D] = c.useState({}), [E, P] = c.useState([]), [ee, re] = c.useState(null), [ke, Z] = c.useState(!1), [me, Te] = c.useState(!1), [_e, et] = c.useState(!1), [Ge, lt] = c.useState(null), [Be, Pe] = c.useState(), [fe, oe] = c.useState(-1), [de, Re] = c.useState([]), Ee = c.useRef(), [Ze, Nt] = c.useState({}), [Ct, kn] = c.useState({}), [tt, un] = c.useState(null);
  c.useEffect(() => {
    if (!tt) return;
    const d = ($) => {
      $.key === "Escape" && un(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [tt]);
  const [ua, mn] = c.useState([]), [It, Ln] = c.useState(null), [Da, Fa] = c.useState({}), dt = c.useRef(/* @__PURE__ */ new Set()), [ma, ut] = c.useState(() => /* @__PURE__ */ new Set()), zt = c.useRef(Rn);
  zt.current = Rn;
  const Rt = Kt ? void 0 : Zt?.onProviderNeedsMeCard ?? rn;
  c.useEffect(() => {
    if (!Rt) return;
    const d = Rt(($) => {
      if (zt.current) {
        zt.current($);
        return;
      }
      mn((J) => {
        const pe = J.findIndex((O) => O.decisionId === $.decisionId);
        return pe >= 0 ? J.map((O, ce) => ce === pe ? $ : O) : [...J, $];
      });
    });
    return () => {
      d?.();
    };
  }, [Rt]);
  const gt = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const $ of C)
      d.set($.decisionId, $);
    for (const $ of ua)
      d.has($.decisionId) || d.set($.decisionId, $);
    return Array.from(d.values());
  }, [C, ua]), ta = async (d, $, J) => {
    if (dt.current.has(d.decisionId))
      return;
    if (Ln(null), Ye) {
      dt.current.add(d.decisionId), ut(new Set(dt.current));
      try {
        await Ye(d, $, J);
      } finally {
        dt.current.delete(d.decisionId), ut(new Set(dt.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const pe = d.providerBudgetRequest;
    if ($.actionType === "cancel") {
      const O = Zt?.rejectUniversalProviderBudget ?? _t;
      dt.current.add(d.decisionId), ut(new Set(dt.current));
      try {
        O && await Promise.resolve(O({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        dt.current.delete(d.decisionId), ut(new Set(dt.current)), mn(
          (ce) => ce.filter((Le) => Le.decisionId !== d.decisionId)
        ), Vt?.(d.decisionId);
      }
      return;
    }
    if ($.actionType === "approve_plan" || $.actionType === "raise_cap") {
      const O = Zt?.approveUniversalProviderBudget ?? on;
      if (!O) {
        Ln(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ce = $.payload?.maxBudgetCeilingUsd, Le = typeof ce == "number" && Number.isFinite(ce) && ce > 0 ? ce : pe.recommendedCeilingUsd;
      dt.current.add(d.decisionId), ut(new Set(dt.current));
      try {
        const $e = await O({
          projectId: pe.projectId,
          providerId: pe.providerId,
          modelId: pe.modelId,
          inputSha256: pe.inputSha256,
          maxBudgetCeilingUsd: Le,
          decisionId: d.decisionId
        });
        if (!$e.ok) {
          Ln($e.messageZh);
          return;
        }
        mn((st) => st.filter((vt) => vt.decisionId !== d.decisionId)), Vt?.(d.decisionId), qe?.({
          card: d,
          approvalToken: $e.approvalToken,
          maxBudgetCeilingUsd: $e.maxBudgetCeilingUsd
        }), Xe?.({
          content: `已批准 ${pe.modelId} 单次预算上限 $${$e.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${$e.approvalToken} 继续执行。`
        });
      } catch ($e) {
        Ln(
          $e instanceof Error ? $e.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        dt.current.delete(d.decisionId), ut(new Set(dt.current));
      }
    }
  }, An = c.useRef(null), zn = c.useRef(null), ha = c.useRef(null), fa = c.useRef(null), pa = c.useRef(!0), Oa = c.useRef(0), Et = c.useRef(null), Ba = c.useRef(null), Nn = Gr(u);
  c.useEffect(() => {
    const d = fa.current;
    d && pa.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [S]), c.useEffect(() => {
    const d = fa.current;
    if (!d || typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(() => {
      pa.current && (d.scrollTop = d.scrollHeight);
    });
    return $.observe(d), () => $.disconnect();
  }, []);
  const ba = te?.filter((d) => d.origin === "orca_real_bot") ?? [], Hn = k === "orca_linked_group" ? ba.filter(ri) : [], Wn = Hn.length > 0 ? Hn : Xr(U), Pa = Be?.query ?? "", b = Hn.filter(({ displayName: d }) => d.toLowerCase().includes(Pa)), j = /* @__PURE__ */ new Set([...de, ...[...S].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), Q = [
    ...Jr.some((d) => d.includes(Pa)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(j).flatMap((d) => b.filter(({ botId: $ }) => $ === d))
  ], ae = b.filter(({ botId: d }) => !j.has(d)), Ne = [...Q, ...ae], xe = !!(Be && Ne.length);
  c.useEffect(() => {
    if (Ee.current === void 0 || !Et.current) return;
    const d = Ee.current;
    Ee.current = void 0, Et.current.focus(), Et.current.setSelectionRange(d, d);
  }, [Gt]);
  const ye = Hn.filter((d) => !d.paused).length, we = Hn.length > 0 ? "orca_linked_group" : "local_builtin_studio", Qt = we === "local_builtin_studio" && ba.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    ba.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Wt, children: "导入已有团队" })
  ] }), $t = Wn.find((d) => d.botId === U) ?? Wn[0] ?? null, en = x ?? Yr({
    roomMode: we,
    orcaConnected: z,
    linkedBotCount: ye
  }), Un = [...S].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), Dn = () => {
    yn(!1), L(!1), $n(!1);
  }, mt = () => {
    Pe(void 0), Te(!1), et(!1), Jt(!1), De(!1), dn(!1), ct(!1), h(!1);
  }, Ks = Xt || at || bt || xe || me || _e || cn || ln || Yt || Ue || kt;
  c.useEffect(() => {
    if (!Ks) return;
    const d = (J) => {
      J.key === "Escape" && (Dn(), mt());
    }, $ = (J) => {
      const pe = J.target;
      if (pe instanceof Node) {
        if (!An.current?.contains(pe)) {
          Dn(), mt();
          return;
        }
        zn.current?.contains(pe) || Dn(), ha.current?.contains(pe) || mt();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", $), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", $);
    };
  }, [Ks]);
  const jr = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, Qa = (d, $) => {
    const J = d.slice(0, $), pe = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(J), O = pe?.[1]?.toLowerCase();
    if (O === void 0 || O.includes(" ") && !Hn.some(({ displayName: $e }) => $e.toLowerCase().startsWith(O))) {
      Pe(void 0);
      return;
    }
    const ce = $ - (pe?.[1]?.length ?? 0) - 1, Le = d[ce - 1];
    if (Le && /[._%+@-]/.test(Le)) {
      Pe(void 0);
      return;
    }
    Be?.start === ce && Be.end === $ && Be.query === O || (Pe({ start: ce, end: $, query: O }), oe(-1), et(!1), Jt(!1));
  }, Tr = (d, $) => {
    Oe(d), d.startsWith("/") ? (Te(!0), Pe(void 0), et(!1), Jt(!1)) : (Te(!1), Qa(d, $));
  }, es = async (d) => {
    re(null);
    try {
      const $ = await d();
      P((J) => [...new Map(
        [...J, ...$].map((pe) => [pe.filePath, pe])
      ).values()].slice(0, 16));
    } catch ($) {
      re($ instanceof Error ? $.message : String($));
    }
  }, qs = (d) => es(
    async () => d.map(($) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: to($.name),
      filePath: $.name,
      displayName: $.name,
      ...$.type ? { mimeType: $.type } : {},
      sizeBytes: $.size
    }))
  ), _r = (d) => {
    d.preventDefault(), Z(!1);
    const $ = Array.from(d.dataTransfer.files);
    $.length && (Ut ? es(() => Ut($)) : qs($));
  }, La = (d = "idle") => {
    const $ = Gt.trim();
    if (!(!$ && E.length === 0)) {
      if (d === "steer_now" && Fn) {
        Fn({
          content: $,
          ...E.length > 0 ? { attachments: E } : {},
          ...Ge ? { selectedSkillId: Ge } : {}
        }), Oe(""), P([]), lt(null), mt(), Et.current && (Et.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !Fe && Ke) {
        Ke($), Oe(""), lt(null), Et.current && (Et.current.style.height = "auto");
        return;
      }
      Xe ? Xe({
        content: $,
        ...E.length > 0 ? { attachments: E } : {},
        ...Ge ? { selectedSkillId: Ge } : {}
      }) : gn($), Oe(""), P([]), lt(null), mt(), Et.current && (Et.current.style.height = "auto");
    }
  }, Rr = (d) => {
    d.preventDefault(), La(Un ? "queue" : "idle");
  }, Er = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (xe) {
        if (d.key === "Escape") {
          d.preventDefault(), Pe(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const $ = Ne.length, J = fe < 0 ? d.key === "ArrowDown" ? 0 : $ - 1 : (fe + (d.key === "ArrowDown" ? 1 : -1) + $) % $;
          oe(J), document.getElementById(`mention-option-${Ne[J]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const $ = Ne[Math.max(fe, 0)];
          $ && Gs($);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), La(Un ? "queue" : "idle"));
    }
  }, Gs = (d) => {
    if (!Be) return;
    const $ = `@${d.displayName} `, J = Gt.slice(Be.end).replace(/^ +/, "");
    Ee.current = Be.start + $.length, Oe(Gt.slice(0, Be.start) + $ + J), d.botId !== "everyone" && Re((pe) => [d.botId, ...pe.filter((O) => O !== d.botId)]), Pe(void 0);
  }, $r = (d) => {
    Nt(($) => ({
      ...$,
      [d]: !$[d]
    }));
  }, Zn = $t ? $t.displayName : "分镜导演", ts = B.find((d) => d.agentId === le) ?? B.find((d) => d.isDefault) ?? B[0] ?? null, na = ne.find((d) => d.modelId === he) ?? ne.find((d) => d.isDefault) ?? ne[0] ?? null, Ar = T.find((d) => d.id === H) ?? T[0] ?? { label: "本机" }, za = ve.find((d) => d.sessionId === St) ?? null, Ha = z && B.length > 0, Xs = Ha ? [
    ts?.displayName ?? ts?.agentId,
    na?.label ?? na?.modelId,
    na && na.effortsKnown !== !1 && na.efforts.length > 0 ? K ?? na.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Js = new Map(Jn.map((d) => [d.botId, d])), Dr = Jn.filter(({ state: d }) => d === "working").length, Ia = en.mcpServers[0], ns = _?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Sa = we === "orca_linked_group" ? `${ye} 位真实 Bot 已连接 · ${Dr} 位工作中 · 默认负责人：${Zn}` : `本地协作模式 · 默认负责人：${Zn}（连接 Orca 后可切换真实团队）`, Fr = new Set(q), wa = [...F].reverse().find((d) => !Fr.has(d.auditId)), Or = i.length > 0 || r.length > 0, Ys = S.length > 0 || gt.length > 0 || !!(ot && ot.length > 0) || !!(wa && be), Wa = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, Ma = Wa ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Nn.toFixed(2)}/$${ul(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: An,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": we,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: zn,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ye > 0 && z ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ye > 0 && z ? "green" : "muted",
                    title: W ? `${W} · ${Sa}` : Sa,
                    "aria-label": W ? `${W} · ${Sa}` : Sa
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": W ? !0 : void 0, title: W ?? ns, children: W ? `Orca Group · ${W}` : ns }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": bt,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Zn}）`,
                    onClick: () => {
                      const d = !bt;
                      Dn(), $n(d);
                    },
                    children: [
                      we === "local_builtin_studio" ? "内置预览 · " : "",
                      Wn.length,
                      " 人"
                    ]
                  }
                ),
                gt.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      gt.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Xt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Xt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !Xt;
                      Dn(), yn(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${at ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": at,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !at;
                      Dn(), L(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              bt && /* @__PURE__ */ n.jsxs(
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
                        Zn,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: we === "orca_linked_group" ? `${ye} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Wn.map((d) => {
                      const $ = d.botId === $t?.botId, J = z && d.origin === "orca_real_bot" && ri(d) && !d.paused, pe = Js.get(d.botId), O = pe?.state === "waiting" ? "dot-warn" : pe?.state === "offline" ? "dot-muted" : J ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${$ ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String($),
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
                                d.paused ? "暂停" : pe ? ks[pe.state] : J ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${$ ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${d.botId}`,
                                title: $ ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${d.displayName}）`,
                                "aria-label": `设 ${d.displayName} 为默认负责人`,
                                "aria-pressed": $,
                                onClick: () => {
                                  Mt?.(d.botId), $n(!1);
                                },
                                children: $ ? "★ 默认" : "☆ 设为默认"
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
              Xt && /* @__PURE__ */ n.jsxs(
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
                          yn(!1), Wt?.();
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
                          yn(!1), jt?.();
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
                          yn(!1), Ve?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    xt && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          yn(!1), xt($t?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Ia && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ia.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: Ia.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              at && /* @__PURE__ */ n.jsxs(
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
                          L(!1), an("brand-15s-flagship");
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
                          L(!1), an("tech-unboxing-15s");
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
                          L(!1), an("mood-color-demo");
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
                          L(!1), mt(), Jt((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          Ma,
                          "）"
                        ]
                      }
                    ),
                    Me && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          L(!1), Me();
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
        Jn.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Wn.map(({ botId: d, displayName: $ }) => {
          const J = Js.get(d), pe = J ? `${$} · ${ks[J.state]}` : "";
          return J && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": J.state,
              "data-active-chat-id": J.activeChatId,
              title: `${pe}${J.activeSummary ? ` — ${J.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: pe, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: $ }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${ks[J.state]}` })
                ] }),
                J.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: J.activeSummary })
              ]
            },
            d
          );
        }) }),
        Qt,
        yt && !yt.cancelled && (yt.activeRelays.length > 0 || yt.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, yt.hopCount)}/${yt.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, yt.hopCount)}/${yt.maxHops})`,
                yt.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${yt.queuedTargets.length} 项` : ` · ${yt.queuedTargets.length} queued`)
              ] }),
              sn && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: sn,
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
            ref: fa,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? pa.current = !0 : d.scrollTop < Oa.current && (pa.current = !1), Oa.current = d.scrollTop;
            },
            onClick: Dn,
            children: [
              W && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${W}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${W}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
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
              f && !gt.some(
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
              !Ys && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ n.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ n.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Qt,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: cl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Xe ? Xe({ content: d }) : gn(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Map();
                for (const O of S)
                  O.senderType === "bot" && $.set(O.senderId, O.messageId);
                const J = /* @__PURE__ */ new Map();
                for (const O of S) {
                  const ce = O.turnTrace, Le = ce?.activitySteps?.length ? ce.activitySteps : ce ? Pi(ce) : [], $e = /* @__PURE__ */ new Map();
                  for (const st of Le)
                    if (st.kind === "need_me" && st.needMeSnapshot) {
                      const vt = ga(st.needMeSnapshot);
                      $e.set(vt, st.needMeSnapshot), d.add(vt);
                    }
                  for (const st of ce?.needMeSnapshots ?? []) {
                    const vt = ga(st);
                    $e.set(vt, st), d.add(vt);
                  }
                  if (O.senderType === "bot" && $.get(O.senderId) === O.messageId) {
                    for (const st of vn)
                      if (st.botId && st.botId === O.senderId) {
                        const vt = ga(st);
                        !d.has(vt) && !$e.has(vt) && ($e.set(vt, st), d.add(vt));
                      }
                  }
                  $e.size > 0 && J.set(O.messageId, [...$e.values()]);
                }
                const pe = [];
                for (const O of vn) {
                  const ce = ga(O);
                  d.has(ce) || (d.add(ce), pe.push(O));
                }
                return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  S.map((O) => {
                    const ce = O.turnTrace, Le = ce?.actionExecution, $e = w?.[O.messageId], st = !!Ze[O.messageId], vt = !!Ct[O.messageId], Cn = ce?.state === "working", hn = ce?.activitySteps?.length ? ce.activitySteps : ce ? Pi(ce) : [], Qs = [...hn].reverse().find((se) => se.kind === "tool" && se.state === "running"), ei = [...hn].reverse().find((se) => se.kind === "assistant_note"), as = Cn && ce.agentStatusDetail === "waiting_approval", Br = Cn ? void 0 : Nr(ce?.startedAtMs, ce?.completedAtMs), Pr = as ? "等待确认中" : Qs ? `正在执行：${Qs.label}` : "思考中", ti = !Cn || O.content !== ei?.label && O.content !== ei?.detail && !(ce.orcaChatId && hn.length && O.content.startsWith("已发送给「")), Ua = hn.filter(
                      (se) => se.kind === "assistant_note" && (Cn || !ti || se.label.trim() !== O.content.trim())
                    ), Lr = !Cn && Ua.length > 0 && (Ua.length > 1 || Ua.some(
                      (se) => se.state === "info" || !!se.timestampIso || !!se.mediaItems?.length || /[#*\n`![|]/.test(se.label)
                    )), ja = hn.filter((se) => se.kind === "thinking"), zr = il(ce, hn), ni = J.get(O.messageId) ?? [];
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
                                children: ll[ce.state]
                              }
                            )
                          ] }),
                          Cn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${O.messageId}`, title: ce.thinkingSummary, children: [
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              Pr,
                              hn.length > 0 && ` · ${hn.length} 步`,
                              ce?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(nl, { startedAtMs: ce.startedAtMs })
                            ] }),
                            He && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${O.messageId}`,
                                onClick: () => He(O.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          hn.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !Cn && /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${O.messageId}`,
                                "aria-expanded": st,
                                onClick: () => $r(O.messageId),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: st ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsx("span", { children: ol(hn, Br) })
                                ]
                              }
                            ),
                            (Cn || st) && /* @__PURE__ */ n.jsx(sl, { messageId: O.messageId, steps: hn, live: Cn })
                          ] }),
                          Lr && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${O.messageId}`,
                              children: Ua.map((se, ze) => /* @__PURE__ */ n.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${O.messageId}-${ze}`,
                                  children: /* @__PURE__ */ n.jsx(
                                    Fs,
                                    {
                                      text: se.label,
                                      onImageClick: (At, In) => un({ src: At, alt: In })
                                    }
                                  )
                                },
                                se.stepId
                              ))
                            }
                          ),
                          ni.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${O.messageId}`,
                              children: ni.map((se) => {
                                const ze = ga(se);
                                return /* @__PURE__ */ n.jsx(
                                  Di,
                                  {
                                    locale: t,
                                    snapshot: se,
                                    errorMessage: Qe?.[ze] ?? null,
                                    onResolve: Pn
                                  },
                                  ze
                                );
                              })
                            }
                          ),
                          ti && (O.senderType === "bot" && (ce?.state === "done" || !ce) ? uo(O.content).map((se, ze) => {
                            if (se.kind === "treatment") {
                              const At = (In) => {
                                Xe ? Xe({ content: In }) : gn(In);
                              };
                              return /* @__PURE__ */ n.jsx(
                                Yc,
                                {
                                  data: se.data,
                                  onStartShoot: (In) => At(`按视觉方案「${In.title}」立即按此开拍执行`),
                                  onSwitchLook: (In) => At(`保留「${In.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${O.messageId}_t_${ze}`
                              );
                            }
                            return se.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                              Jc,
                              {
                                data: se.data,
                                defaultScopeTag: Tn,
                                onLoadContactSheetPreview: _n,
                                onSubmitTasteCorrection: Qn,
                                onDirectExport: pt
                              },
                              `${O.messageId}_r_${ze}`
                            ) : /* @__PURE__ */ n.jsx(
                              Fs,
                              {
                                text: se.text,
                                onImageClick: (At, In) => un({ src: At, alt: In })
                              },
                              `${O.messageId}_m_${ze}`
                            );
                          }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: O.content })),
                          /* @__PURE__ */ n.jsx(
                            rl,
                            {
                              messageId: O.messageId,
                              items: zr,
                              onOpenLightbox: (se, ze, At) => un({ src: se, alt: ze, media: At }),
                              onAuthorizeMedia: En,
                              onAddToTimeline: ea
                            }
                          ),
                          Le && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ n.jsx("span", { children: Le.summaryZh }),
                            Le.status === "applied" && Xn?.(Le.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ht?.(O.messageId), children: "撤销" }),
                            Le.pendingActions?.some((se) => se.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ca?.(O.messageId), children: "采纳到时间轴" }),
                            Le.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Le.skippedCount,
                              " 项：",
                              Le.warnings?.at(-1)
                            ] }),
                            Le.pendingMediaAuthorizations && Le.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ n.jsxs("label", { children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Da[O.messageId],
                                    onChange: (se) => {
                                      const ze = se.currentTarget.checked;
                                      Fa((At) => ({ ...At, [O.messageId]: ze }));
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
                                  disabled: !On,
                                  onClick: () => On?.(O.messageId, !!Da[O.messageId]),
                                  children: `全部上轨（共 ${Le.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Le.pendingMediaAuthorizations?.map((se) => /* @__PURE__ */ n.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (ze) => {
                                  ze.preventDefault(), wt?.(O.messageId, se.requestId, new FormData(ze.currentTarget).has("directory"));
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
                                  /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !wt, children: "确认授权并导入时间轴" })
                                ]
                              },
                              se.requestId
                            )),
                            Le.pendingActions?.map((se, ze) => se.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              se.prompt
                            ] }, ze))
                          ] }),
                          O.senderType === "system" && O.content === eo && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: Wt,
                              children: "导入已有团队"
                            }
                          ),
                          (O.orcaChatId ?? ce?.orcaChatId) && (as || ce?.state === "blocked" && Ot?.(O.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            as && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${O.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: R[O.messageId] ?? "",
                                    onChange: (se) => {
                                      const ze = se.target.value;
                                      D((At) => ({ ...At, [O.messageId]: ze }));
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
                                      const se = O.orcaChatId ?? ce?.orcaChatId ?? "", ze = (R[O.messageId] ?? "").trim() || "同意继续";
                                      nt && se ? nt({
                                        kind: "chat_waiting_reply",
                                        environmentId: ce?.orcaChatEnvironment ?? H,
                                        sessionId: se,
                                        replyText: ze
                                      }) : Xe && Xe({ content: ze }), D((At) => ({ ...At, [O.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            ce?.state === "blocked" && Ot?.(O.messageId) && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => da?.(O.messageId),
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
                                    rt ? rt(O, { kind: "retry", labelZh: "一键重试投递" }) : Ae?.(O);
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
                                    rt ? rt(O, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Ae?.(O);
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
                                    rt ? rt(O, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (mt(), ct(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          O.attachments && O.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: O.attachments.map((se) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            se.displayName
                          ] }, se.attachmentId)) }),
                          (ce?.thinkingSummary || ja.length > 0) && !Cn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${O.messageId}`,
                                "aria-expanded": vt,
                                onClick: () => kn((se) => ({
                                  ...se,
                                  [O.messageId]: !se[O.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: vt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${O.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        ja.length > 0 ? `（${ja.length} 段）` : ""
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
                                "data-testid": `turn-thinking-drawer-${O.messageId}`,
                                children: ja.length > 0 ? ja.map((se) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ka(se.label) ?? se.label }, se.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: ka(ce?.thinkingSummary) ?? ce?.thinkingSummary })
                              }
                            )
                          ] }),
                          ce?.artifactLinks && ce.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${O.messageId}`,
                              children: ce.artifactLinks.map((se) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                                se.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                se.labelZh
                              ] }, se.artifactId))
                            }
                          ),
                          ce && !ce.orcaChatId && (ce.state === "working" || ce.state === "thinking" || ce.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${O.messageId}`,
                              onClick: () => He?.(O.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      O.messageId
                    );
                  }),
                  pe.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: pe.map((O) => {
                    const ce = ga(O);
                    return /* @__PURE__ */ n.jsx(
                      Di,
                      {
                        locale: t,
                        snapshot: O,
                        errorMessage: Qe?.[ce] ?? null,
                        onResolve: Pn
                      },
                      ce
                    );
                  }) })
                ] });
              })(),
              ot && ot.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ot.reduce((d, $) => d + $.estimatedCostUsd, 0).toFixed(2),
                        ot.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: ot.map((d, $) => {
                      const J = d.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ n.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${$ + 1}`,
                          "data-channel": d.chosenChannel,
                          children: [
                            /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              $ + 1,
                              " 镜 ·",
                              " ",
                              d.shotSemanticClass === "title_typography" ? "标题字卡" : d.shotSemanticClass === "infographic_motion" ? "数据动效" : d.shotSemanticClass === "brand_endcard" ? "品牌落版" : d.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: J ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: J ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((pe) => Ga(pe)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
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
              gt.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: gt.map((d) => {
                const $ = d.conflictId ? N.find(
                  (pe) => pe.conflictId === d.conflictId
                ) ?? null : null, J = (d.planId && y?.planId === d.planId, y);
                return /* @__PURE__ */ n.jsx(
                  Kc,
                  {
                    locale: t,
                    card: d,
                    activePlan: J,
                    conflictSession: $,
                    autoApprovePolicy: I,
                    conflictAuditLog: F,
                    rolledBackAuditIds: q,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? It ?? f : null,
                    actionPending: !!(qt?.has(d.decisionId) || ma.has(d.decisionId)),
                    onSelectOption: (pe, O, ce) => ta(pe, O, ce),
                    onFreeformReply: (pe, O) => Lt?.(pe, O),
                    onToggleSplitComparePatch: Bn,
                    onToggleAutoApprovePolicy: We,
                    onRollbackConflictAudit: be
                  },
                  d.decisionId
                );
              }) }),
              wa && be && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      wa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      wa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => be(wa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ys && Or && /* @__PURE__ */ n.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ n.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ n.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((d) => {
                    const $ = dl(d.authorBotId), J = o === d.patchId;
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${d.patchId}`,
                        style: { borderLeftColor: $.colorHex },
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${$.colorHex}26`,
                                  color: $.colorHex,
                                  borderColor: `${$.colorHex}66`
                                },
                                children: $.displayNameZh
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
                                onClick: () => Se(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => Pt(d.patchId),
                                children: J ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => Yn(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => Bt(d.patchId),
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
                        borderLeftColor: ra["director-bot"].colorHex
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
                              children: ra["director-bot"].displayNameZh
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
            ref: ha,
            className: `ovs-composer-dock${ke ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Rr,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), Z(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && Z(!1);
            },
            onDrop: _r,
            children: [
              /* @__PURE__ */ n.jsx(
                mo,
                {
                  open: cn,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: m,
                  projectSpentUsd: Nn,
                  costLedger: u,
                  vaultRecords: g,
                  onRefreshProviderBalance: p,
                  onChangePermissionMode: ft,
                  onUpdateBudgetCap: Je,
                  onOpenModelSettings: Me
                }
              ),
              /* @__PURE__ */ n.jsx(
                ho,
                {
                  open: ln,
                  locale: t,
                  onPickAttachment: () => {
                    mt(), jn ? es(jn) : Ba.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = Et.current;
                    if (mt(), !d) return;
                    d.focus();
                    const { selectionStart: $, selectionEnd: J } = d, pe = Gt.slice(0, $), O = pe + (pe && !/[\s\p{P}]$/u.test(pe) ? " @" : "@"), ce = O + Gt.slice(J);
                    Ee.current = O.length, Oe(ce), Qa(ce, O.length);
                  },
                  onTriggerSlash: () => {
                    mt(), Te(!0);
                  },
                  onTriggerSkills: () => {
                    mt(), et(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                fo,
                {
                  open: Yt,
                  locale: t,
                  members: Wn,
                  defaultResponderBotId: $t?.botId ?? null,
                  mentionOnly: pn,
                  onSelectResponder: (d) => {
                    wn?.(!1), Mt?.(d), dn(!1);
                  },
                  onSelectMentionOnly: () => {
                    wn?.(!0), dn(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                po,
                {
                  open: Ue,
                  locale: t,
                  orcaConnected: z,
                  loadingEngines: ie,
                  loadingModels: Y,
                  engines: B,
                  models: ne,
                  selectedAgentId: ts?.agentId ?? null,
                  selectedModelId: na?.modelId ?? null,
                  selectedEffort: K,
                  hasActiveSession: !!(St || S.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => ue?.(d),
                  onSelectModel: (d, $) => {
                    Ie?.(d, $), ct(!1);
                  },
                  onSelectEffort: (d) => {
                    je?.(d), ct(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                bo,
                {
                  open: kt,
                  locale: t,
                  memberName: Zn,
                  environments: T,
                  activeEnvironmentId: H,
                  sessions: ve,
                  activeSessionId: St,
                  loading: oa,
                  onClose: () => h(!1),
                  onSelectEnvironment: M,
                  onSelectSession: (d) => {
                    ca?.(d), h(!1);
                  },
                  onCreateNewSession: () => {
                    Gn?.(), h(!1);
                  },
                  onRenameSession: (d, $) => la?.(d, $)
                }
              ),
              !jn && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: Ba,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (d) => {
                    qs(Array.from(d.currentTarget.files ?? [])), d.currentTarget.value = "";
                  }
                }
              ),
              ee && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ee
              ] }),
              xe && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Q], ["BOTS", ae]].map(([d, $]) => $.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    $.map((J, pe) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${J.botId}`,
                        "data-testid": `mention-option-${J.botId}`,
                        "aria-selected": Ne[Math.max(fe, 0)]?.botId === J.botId,
                        onMouseDown: (O) => O.preventDefault(),
                        onClick: () => Gs(J),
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
              me && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: en.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        Oe(`${d.command} `), Te(!1);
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
              _e && (() => {
                const d = en.installedSkills.filter(
                  (J) => J.category !== "director" && !oi(J.skillId)
                ), $ = en.installedSkills.filter(
                  (J) => J.category === "director" || oi(J.skillId)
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
                                  Oe(J.triggerPromptZh), lt(null), et(!1);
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
                      $.length > 0 && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            $.map((J) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${J.skillId}`,
                                onClick: () => {
                                  Oe(J.triggerPromptZh), lt(J.skillId), et(!1);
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
                Ge && (() => {
                  const d = en.installedSkills.find(
                    ($) => $.skillId === Ge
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
                              d?.labelZh ?? Ge
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => lt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                E.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: E.map((d) => /* @__PURE__ */ n.jsxs(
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
                                ($) => $.filter(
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
                Ft.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Ft.length,
                      "）：",
                      Ft[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: Et,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Zn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Gt,
                    "aria-autocomplete": "list",
                    "aria-controls": xe ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": xe && fe >= 0 ? `mention-option-${Ne[fe]?.botId}` : void 0,
                    onChange: (d) => {
                      Tr(d.target.value, d.target.selectionStart), jr(d.target);
                    },
                    onSelect: (d) => {
                      const $ = d.currentTarget;
                      $.selectionStart === $.selectionEnd && !$.value.startsWith("/") ? Qa($.value, $.selectionStart) : Pe(void 0);
                    },
                    onKeyDown: Er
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
                            className: `ovs-composer-icon-btn ${ln ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": ln,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !ln;
                              mt(), De(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Yt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Yt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !Yt;
                              mt(), dn(d);
                            },
                            children: t === "zh-CN" ? `回复：${pn ? "仅 @" : Zn} ▾` : `Replies: ${pn ? "Mentions" : Zn} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Wa ? "ovs-composer-budget-local" : ""} ${cn ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Wa ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${Ma}` : `Guardrail & budget: ${Ma}`,
                            "aria-expanded": cn,
                            title: Wa ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${Ma}）`,
                            onClick: () => {
                              const d = !cn;
                              mt(), Jt(d);
                            },
                            children: [
                              "🛡 ",
                              Ma
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ue ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ha,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ue,
                            title: Xs,
                            onClick: () => {
                              if (!Ha) return;
                              const d = !Ue;
                              mt(), ct(d);
                            },
                            children: [
                              Xs,
                              Ha ? " ▾" : ""
                            ]
                          }
                        ),
                        Un ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Un.turnTrace?.workerLinks?.length || !Un.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => He?.(Un.messageId),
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
                              onClick: () => La("queue"),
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
                              onClick: () => La("steer_now"),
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
                        "aria-expanded": kt,
                        onClick: () => {
                          const d = !kt;
                          mt(), d && it?.(), h(d);
                        },
                        children: [
                          "🖥 ",
                          Ar.label,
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
                        "aria-expanded": kt,
                        onClick: () => {
                          const d = !kt;
                          mt(), d && it?.(), h(d);
                        },
                        children: [
                          "👥 ",
                          W || G || ns,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: za ? za.title : Sa,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ia?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: za ? za.title : Ia?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        tt && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": tt.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => un(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: tt.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      tt.media && ea && (tt.media.kind === "image" || tt.media.kind === "video" || tt.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            ea(tt.media), un(null);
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
                          onClick: () => un(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: tt.media?.kind === "video" ? /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      src: tt.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": tt.alt
                    }
                  ) : /* @__PURE__ */ n.jsx("img", { src: tt.src, alt: tt.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), Cr = [400, 1200, 2500], Ka = Cr.length;
function ml(e) {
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
function hl(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Zs = 0.25, Vs = 4, Ns = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Li = [0.5, 1, 1.5, 2, 3], fl = 960, pl = 540, Ir = 480, Sr = 270, zi = Ir, Hi = Sr, wr = 4;
function bl(e) {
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
function gl(e, t) {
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
            if (!bl(a)) return !1;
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
function vl(e, t, s = wr) {
  const a = [], i = t + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !tn(r)))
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
function xl(e, t, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoWidth : t.naturalWidth, o = typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? t.videoHeight : t.naturalHeight;
  if (!r || !o) return !1;
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, m = (s - f) / 2, u = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, m, u, f, v), !0;
}
function yl({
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
  return /* @__PURE__ */ n.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Aa(e && t ? i : s) });
}
function Wi(e) {
  if (!Number.isFinite(e)) return 1;
  const t = Math.max(Zs, Math.min(Vs, e));
  return Math.round(t * 100) / 100;
}
function Ui(e, t) {
  if (t === "in")
    return Ns.find((a) => a > e + 1e-4) ?? Vs;
  for (let s = Ns.length - 1; s >= 0; s -= 1) {
    const a = Ns[s];
    if (a < e - 1e-4)
      return a;
  }
  return Zs;
}
function kl(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Nl(e, t) {
  const s = qa(e.rate), a = qa(t);
  return s.num === a.num && s.den === a.den ? e.value : tr(e, t, "nearest").value;
}
function Zi(e, t, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Nl(t, a));
  return so(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Cl(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Vi(e, t) {
  const s = Math.max(0, ge(t)), a = e.tracks.filter(
    (l) => l.kind === "video" && tn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || Cl(v)) return !1;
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
function Il(e, t, s) {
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
function Mr(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Ki(e, t) {
  const s = Math.max(0, ge(t)), a = e.filter(
    (l) => l.kind === "audio" && tn(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = Mr(f), m = Math.max(0, Math.min(1, v));
    for (const u of l.clips) {
      if (!u.enabled || u.mediaRef.kind === "missing") continue;
      const g = ge(u.timelineStart), p = ge(u.sourceRange.duration), y = s - g;
      if (y < 0 || y >= p) continue;
      const C = ge(u.sourceRange.startTime) + Math.min(Math.max(0, p - 1e-3), Math.max(0, y));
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
function qi(e, t, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !tn(p))) {
      for (const y of p.clips) {
        if (!y.enabled) continue;
        const C = ge(y.timelineStart), N = C + Math.max(0.04, ge(y.sourceRange.duration));
        if (a >= C - 1e-4 && a <= N + 1e-4) {
          if (y.transitionIn || y.transitionOut) {
            i = y;
            break;
          }
          i || (i = y);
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
    (p) => p.clips.some((y) => y.id === i.id)
  ), v = f ? [...f.clips].sort(
    (p, y) => ge(p.timelineStart) - ge(y.timelineStart)
  ) : [], m = v.findIndex((p) => p.id === i.id), u = m > 0 ? v[m - 1] ?? null : null, g = m >= 0 && m < v.length - 1 ? v[m + 1] ?? null : null;
  if (i.transitionIn) {
    const p = i.transitionIn, y = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), C = a - r;
    if (C >= -1e-4 && C <= y + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, C / y)), I = ci(p.presetId);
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
    const p = i.transitionOut, y = Math.max(0.04, Math.min(p.durationSec, o * 0.5)), C = l - y;
    if (a >= C - 1e-4 && a <= l + 1e-4) {
      const N = Math.max(0.02, Math.min(0.98, (a - C) / y)), I = ci(p.presetId);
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
function Gi(e) {
  const t = e?.metadata?.commercialMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = Mo.safeParse(s.templateId);
  if (!a.success) return null;
  const i = jo(a.data), r = To.safeParse({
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
function Xi(e, t, s, a) {
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !tn(v))) {
      for (const m of v.clips) {
        if (!m.enabled) continue;
        const u = ge(m.timelineStart), g = Math.max(0.04, ge(m.sourceRange.duration)), p = u + g;
        if (i >= u - 1e-4 && i <= p + 1e-4) {
          const y = Gi(m);
          if (y) {
            r = m, o = y;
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
  const l = Gi(t);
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
function Ji(e) {
  const t = e?.metadata?.programmaticMotion;
  if (!t || typeof t != "object" || Array.isArray(t))
    return null;
  const s = t, a = io.safeParse(s.templateId);
  if (!a.success) return null;
  const i = _o(a.data), r = ro.safeParse({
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
function Yi(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !tn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = li(l.mathExplainer.templateId);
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
  const r = li(t.mathExplainer.templateId);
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
function Qi(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !tn(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = mi(l.motion3D.presetId);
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
  const r = mi(t.motion3D.presetId);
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
function er(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !tn(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const m = Ji(l);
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
  const r = Ji(t);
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
const Ul = c.memo(function({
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
  playhead: y,
  subscribePlayhead: C,
  getPlayhead: N,
  isPlaying: I,
  canUndo: F,
  canRedo: q,
  cursorsHidden: X,
  splitCompareOpen: _,
  splitPositionPct: k,
  comparePatch: W,
  isExpanded: z = !1,
  onToggleExpand: te,
  onImportMedia: U,
  onOpenProject: S,
  onGenerateFirstShot: x,
  onTogglePlay: A,
  onUndo: w,
  onRedo: G,
  onToggleCursorsHidden: T,
  onToggleSplitCompare: H,
  onChangeSplitPosition: M
}) {
  const B = i?.enabled && !a.tracks.some((b) => !tn(b) && b.clips.some((j) => j.id === i.id)) ? i : null, [ie, ne] = c.useState("16:9"), [Y, le] = c.useState(!1), [he, K] = c.useState("fit"), [ue, Ie] = c.useState(1), [je, ve] = c.useState({
    x: 0,
    y: 0
  }), [St, oa] = c.useState(!1), [it, ca] = c.useState({ width: 0, height: 0 }), Gn = c.useRef(null), la = c.useRef(null), pn = c.useRef(null), wn = c.useRef(null), Fn = c.useRef(null), nt = c.useRef(null), rt = c.useRef(null), xt = c.useRef(null), Ft = c.useRef(null), Fe = c.useRef(null), Ot = c.useRef(null), [da, Xn] = c.useState(!1), [ht, Ca] = c.useState(!1), [wt, On] = c.useState({ status: "idle" }), [Jn, nn] = c.useState(0), [bn, Mn] = c.useState(0), [Mt, Ve] = c.useState({}), [Wt, jt] = c.useState({}), [Ae, jn] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Ut = c.useRef(null), Xe = c.useRef(0), He = c.useMemo(() => {
    const b = Object.entries(Mt);
    if (b.length === 0) return l;
    const j = { ...l ?? {} };
    for (const [V, Q] of b) {
      const ae = l?.[V];
      ae && ae !== Q.baseUrl || (Q.url ? j[V] = Q.url : delete j[V]);
    }
    return j;
  }, [l, Mt]), Ke = c.useRef({
    key: "",
    time: y
  }), an = c.useCallback((b) => () => {
  }, []), gn = c.useCallback(() => {
    const b = N ? N() : y;
    if (!I) {
      const we = `paused:${b.value}:${b.rate}`;
      return Ke.current.key !== we && (Ke.current = { key: we, time: b }), Ke.current.time;
    }
    const j = Math.max(0, ge(b)), V = Vi(a, b).map((we) => `${we.track.id}:${we.clip.id}`).join(","), Q = Ki(a.tracks, b).map((we) => `${we.track.id}:${we.clip.id}`).join(","), ae = Zi(a.tracks, b, a.settings.fps).map((we) => we.id).join(","), Ne = qi(a, B, b), xe = !!(Xi(a, B, b, !0) || Qi(a, B, b, !0) || Yi(a, B, b, !0) || er(a, B, b, !0)), ye = Ne || xe ? `dyn:${b.value}:${b.rate}` : `play:${V}|${Q}|${ae}|${Math.floor(j)}`;
    return Ke.current.key !== ye && (Ke.current = { key: ye, time: b }), Ke.current.time;
  }, [N, y, I, a, B]), Se = c.useSyncExternalStore(
    C ?? an,
    gn,
    () => y
  ), Yn = c.useRef(Se);
  Yn.current = N ? N() : y;
  const Bt = c.useRef(null), [Pt, Tt] = c.useState(!1), [ft, Je] = c.useState(null), Ye = c.useRef(!1), Lt = c.useRef(null), Bn = c.useRef(void 0), We = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, be = c.useRef(We), [ot, Me] = c.useState(0), yt = c.useRef(I);
  yt.current = I;
  const sn = c.useRef(() => {
  }), Tn = c.useRef(() => {
  }), _n = c.useRef(!0), Qn = c.useRef(!0);
  be.current !== We && (be.current = We, Ye.current = !1, Bt.current = null, Lt.current = null, Bn.current = void 0, Ke.current = { key: "", time: y });
  const pt = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = Gn.current;
    if (!b) return;
    (() => {
      const Q = b.getBoundingClientRect();
      if (Q.width > 0 && Q.height > 0) {
        const ae = Math.floor(Q.width), Ne = Math.floor(Q.height);
        ca(
          (xe) => xe.width === ae && xe.height === Ne ? xe : { width: ae, height: Ne }
        );
      }
    })();
    let V = null;
    return typeof ResizeObserver < "u" && (V = new ResizeObserver((Q) => {
      const ae = Q[0];
      if (!ae) return;
      const Ne = Math.floor(ae.contentRect.width), xe = Math.floor(ae.contentRect.height);
      Ne > 0 && xe > 0 && ca(
        (ye) => ye.width === Ne && ye.height === xe ? ye : { width: Ne, height: xe }
      );
    }), V.observe(b)), () => {
      V?.disconnect();
    };
  }, []);
  const Zt = c.useMemo(() => {
    if (it.width <= 0 || it.height <= 0) return null;
    const b = kl(ie), j = Math.max(1, it.width - 4), V = Math.max(1, it.height - 4), Q = Math.max(1, Math.floor(Math.min(j, V * b))), ae = Math.max(1, Math.floor(Q / b));
    return { width: Q, height: ae };
  }, [it.width, it.height, ie]), rn = he === "fit" ? 1 : ue, on = he === "custom" && ue > 1, _t = c.useMemo(() => {
    if (!on) return { maxX: 0, maxY: 0 };
    const b = Zt?.width ?? zi, j = Zt?.height ?? Hi, V = it.width > 0 ? it.width : b, Q = it.height > 0 ? it.height : j;
    return {
      maxX: Math.max(0, Math.round((b * ue - V) / 2)),
      maxY: Math.max(0, Math.round((j * ue - Q) / 2))
    };
  }, [on, Zt, it.width, it.height, ue]), Rn = c.useCallback(
    (b, j) => ({
      x: Math.max(-_t.maxX, Math.min(_t.maxX, Math.round(b))),
      y: Math.max(-_t.maxY, Math.min(_t.maxY, Math.round(j)))
    }),
    [_t.maxX, _t.maxY]
  ), Vt = c.useMemo(
    () => on ? Rn(je.x, je.y) : { x: 0, y: 0 },
    [on, Rn, je.x, je.y]
  ), Kt = c.useCallback(() => {
    K("fit"), Ie(1), ve({ x: 0, y: 0 });
  }, []), qt = c.useCallback((b) => {
    const j = Wi(b);
    K("custom"), Ie(j), j <= 1 && ve({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = Gn.current;
    if (!b) return;
    const j = (V) => {
      if (!(V.ctrlKey || V.metaKey)) return;
      V.preventDefault();
      const Q = V.deltaY < 0 ? 1.2 : 1 / 1.2;
      K("custom"), Ie((ae) => {
        const Ne = Wi(ae * Q);
        return Ne <= 1 && ve({ x: 0, y: 0 }), Ne;
      });
    };
    return b.addEventListener("wheel", j, { passive: !1 }), () => {
      b.removeEventListener("wheel", j);
    };
  }, []), c.useEffect(() => () => {
    Ft.current?.(), Ft.current = null;
  }, []);
  const qe = c.useMemo(() => Xa(p), [p]), vn = c.useMemo(
    () => Zi(
      a.tracks,
      Se,
      a.settings.fps
    ),
    [a.tracks, Se, a.settings.fps]
  ), Qe = c.useMemo(
    () => qi(a, B, Se),
    [a, B, Se]
  ), Pn = Math.max(2, vn.reduce((b, j) => b + j.text.split(/\r?\n/).length, 0)), En = ge(Se), ea = (b) => b ? a.tracks.filter(tn).flatMap((j) => j.clips).find((j) => j.id === b && j.enabled) : void 0, xn = c.useMemo(
    () => Vi(a, Se),
    [a, Se]
  ), Gt = xn[0]?.clip, Oe = c.useMemo(
    () => r && !I ? [] : xn.slice(1),
    [r, I, xn]
  ), Xt = c.useMemo(
    () => r && !I ? [] : Ki(a.tracks, Se),
    [r, I, a.tracks, Se]
  ), yn = c.useMemo(
    () => ht ? Xt.map((b) => ({ ...b, elementVolume: 0 })) : Xt,
    [Xt, ht]
  ), at = kc(
    yn,
    I,
    He,
    f,
    g,
    m,
    We
  ), L = r && !I ? B : Gt, bt = c.useMemo(
    () => L ? a.tracks.find((b) => b.clips.some((j) => j.id === L.id)) : void 0,
    [a.tracks, L]
  ), $n = c.useMemo(
    () => a.tracks.some((b) => b.kind === "audio" && tn(b) && b.solo),
    [a.tracks]
  ), cn = bt ? typeof bt.volumeDb == "number" ? bt.volumeDb : typeof bt.metadata?.volumeDb == "number" ? bt.metadata.volumeDb : void 0 : void 0, Jt = Math.max(0, Math.min(1, Mr(cn))), ln = ht || !bt || bt.muted || !tn(bt) || $n && !bt.solo || Jt <= 0, De = !!L, Yt = !!(L && !no(L) && Oe.length === 0), dn = Qe?.blendOptions, Ue = L && (L.id === dn?.fromSeed || L.id === dn?.toSeed) ? dn : void 0, ct = Ue ? ea(L?.id === Ue.fromSeed ? Ue.toSeed : Ue.fromSeed) : void 0, kt = c.useMemo(
    () => a.nodeGraphs.find((b) => b.id === L?.nodeGraphId) ?? o,
    [a.nodeGraphs, L?.nodeGraphId, o]
  ), h = L?.metadata?.storyboard === !0, R = !!(!_ && !Ue && gl(kt, qe) && (!L || !h && L.mediaRef.kind !== "missing")), D = !_;
  _n.current = R, Qn.current = D;
  const E = R ? fl : Ir, P = R ? pl : Sr, ee = L?.mediaRef.uri, re = ee ? He?.[ee] : void 0, ke = c.useRef(Ae);
  ke.current = Ae;
  const Z = c.useCallback(() => {
    Ut.current !== null && (clearTimeout(Ut.current), Ut.current = null), Xe.current += 1;
  }, []);
  c.useEffect(() => () => {
    Z();
  }, [Z]), c.useEffect(() => {
    Z(), Ye.current = !1, Bt.current = null, Tt(!1), Je(null), Ve({}), jt({}), jn({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const b of [
      pn.current,
      wn.current,
      Fn.current,
      nt.current
    ]) {
      const j = b?.getContext("2d");
      b && j && j.clearRect(0, 0, b.width, b.height);
    }
    Ce.syncLookaheadPins([]);
  }, [We, Z]);
  const me = c.useCallback(
    (b) => {
      ke.current = b, jn(b);
    },
    []
  ), Te = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), _e = c.useRef(null);
  c.useEffect(() => {
    Z(), _e.current = null, Je(null), me({ clipId: L?.id ?? "", uri: ee ?? "", phase: "idle", attempt: 0 }), Te.current = {
      clipId: L?.id ?? "",
      uri: ee ?? "",
      url: ee ? l?.[ee] : void 0
    };
  }, [L?.id, ee, Z, me]), c.useEffect(() => {
    const b = L?.id ?? "", j = ee ?? "", V = j ? l?.[j] : void 0, Q = Te.current;
    if (Q.clipId !== b || Q.uri !== j) {
      Te.current = { clipId: b, uri: j, url: V };
      return;
    }
    if (V && V !== Q.url) {
      Te.current = { clipId: b, uri: j, url: V }, j && (jt((xe) => {
        if (!xe[j]) return xe;
        const ye = { ...xe };
        return delete ye[j], ye;
      }), Ve((xe) => {
        if (!(j in xe)) return xe;
        const ye = { ...xe };
        return delete ye[j], ye;
      }));
      const ae = _e.current;
      if (!!(ae && ae.clipId === b && ae.uri === j && ae.gen === Xe.current && (ae.resolvedUrl === void 0 || ae.resolvedUrl === V))) {
        ae?.resolvedUrl === V && (_e.current = null);
        return;
      }
      Z(), _e.current = null, Je(null), me({ clipId: b, uri: j, phase: "idle", attempt: 0 });
    }
  }, [L?.id, ee, l, Z, me]), Bn.current !== L?.id && (Bn.current && L?.id && L.mediaRef.kind !== "missing" && !h ? Lt.current = {
    clipId: L.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : Lt.current = null, Bn.current = L?.id), (!L || L.mediaRef.kind === "missing" || ft === L.id) && (Ye.current = !1);
  const et = c.useCallback(
    async (b, j = !0) => {
      if (m)
        return await m(b, { forceRefresh: j });
      if (v)
        return await v(b, { forceRefresh: j });
      if (f)
        try {
          const V = await f(b);
          return V ? { uri: b, playbackUrl: V } : { uri: b, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (V) {
          const Q = (V instanceof Error ? V.message : String(V ?? "")).toUpperCase(), ae = Q.includes("UNAUTHORIZED") || Q.includes("SANDBOX_VIOLATION") || Q.includes("INVALID_FILE_PATH") ? "unauthorized" : Q.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: b, playbackUrl: null, cause: ae, message: V instanceof Error ? V.message : String(V) };
        }
      return { uri: b, playbackUrl: null, cause: "unknown" };
    },
    [m, v, f]
  ), Ge = c.useCallback(
    (b, j, V, Q = "decode_failed") => {
      if (V >= Ka) {
        _e.current = null, me({
          clipId: b.id,
          uri: j,
          phase: "failed",
          attempt: Ka,
          cause: Q
        });
        return;
      }
      Z();
      const ae = Xe.current, Ne = V + 1;
      me({
        clipId: b.id,
        uri: j,
        phase: "retrying",
        attempt: Ne,
        cause: Q
      });
      const xe = Cr[V];
      Ut.current = setTimeout(() => {
        Ut.current = null, Xe.current === ae && (_e.current = { clipId: b.id, uri: j, gen: ae }, et(j, !0).then((ye) => {
          if (Xe.current === ae) {
            if (ye.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(ye.playbackUrl)) {
              _e.current?.gen === ae && (_e.current.resolvedUrl = ye.playbackUrl), m || Ve((we) => ({
                ...we,
                [j]: { url: ye.playbackUrl, baseUrl: l?.[j] }
              })), Je(null), Mn((we) => we + 1);
              return;
            }
            if (_e.current = null, ye.cause === "transcoding") {
              jt((we) => ({ ...we, [j]: !0 })), me({
                clipId: b.id,
                uri: j,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (ye.cause === "unauthorized") {
              me({
                clipId: b.id,
                uri: j,
                phase: "failed",
                attempt: Ne,
                cause: "unauthorized"
              });
              return;
            }
            Ge(b, j, Ne, ye.cause ?? Q);
          }
        }));
      }, xe);
    },
    [Z, et, m, l, me]
  ), lt = c.useCallback(
    (b) => {
      Tt(b), b && (Z(), _e.current = null, Je(null), me({ clipId: L?.id ?? "", uri: ee ?? "", phase: "idle", attempt: 0 }), ee && jt((j) => {
        if (!j[ee]) return j;
        const V = { ...j };
        return delete V[ee], V;
      }));
    },
    [Z, L?.id, ee, me]
  ), Be = c.useCallback(() => {
    yt.current || ((_n.current || Qn.current) && sn.current(), _n.current || Tn.current());
  }, []), Pe = c.useCallback(
    (b) => {
      if (!L?.id) return;
      const j = b?.uri ?? L.mediaRef.uri, V = b?.url ?? re;
      if (V && Ce.evictByUrl(V), Je(L.id), L.mediaRef.kind === "missing") return;
      if (!!!(m || v || f)) {
        me({ clipId: L.id, uri: j, phase: "idle", attempt: 0 });
        return;
      }
      if (!m && j && Ve((xe) => ({
        ...xe,
        [j]: { url: null, baseUrl: l?.[j] }
      })), b?.cause === "unauthorized") {
        Z(), _e.current = null, me({
          clipId: L.id,
          uri: j,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const ae = ke.current;
      if (ae.clipId === L.id && ae.uri === j && ae.phase === "retrying" && Ut.current !== null)
        return;
      _e.current = null;
      const Ne = ae.clipId === L.id && ae.uri === j ? ae.attempt : 0;
      Ge(L, j, Ne, b?.cause ?? "decode_failed");
    },
    [
      L,
      re,
      m,
      v,
      f,
      l,
      Z,
      Ge,
      me
    ]
  ), fe = c.useCallback(() => {
    if (!L || L.mediaRef.kind === "missing") return;
    const b = L.mediaRef.uri;
    Z(), _e.current = null;
    const j = Xe.current;
    re && Ce.evictByUrl(re), Je(null), me({ clipId: L.id, uri: b, phase: "retrying", attempt: 0 }), m || Ve((V) => ({
      ...V,
      [b]: { url: null, baseUrl: l?.[b] }
    })), et(b, !0).then((V) => {
      Xe.current === j && (V.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(V.playbackUrl) ? (m || Ve((Q) => ({
        ...Q,
        [b]: { url: V.playbackUrl, baseUrl: l?.[b] }
      })), Je(null), me({ clipId: L.id, uri: b, phase: "idle", attempt: 0 }), Mn((Q) => Q + 1)) : V.cause === "transcoding" ? (jt((Q) => ({ ...Q, [b]: !0 })), me({ clipId: L.id, uri: b, phase: "idle", attempt: 0 })) : (Je(L.id), me({
        clipId: L.id,
        uri: b,
        phase: "failed",
        attempt: Ka,
        cause: V.cause ?? "missing_file"
      })));
    });
  }, [
    L,
    re,
    Z,
    m,
    l,
    et,
    me
  ]), oe = c.useCallback(() => {
    pt.current.getImageDataCallCount += 1;
  }, []), de = Ei(
    L,
    L ? En - ge(L.timelineStart) : 0,
    I,
    ln,
    E,
    P,
    He,
    f,
    g,
    Yt,
    {
      volume: Jt,
      onAudioStatus: On,
      retrySignal: Jn,
      mediaReloadSignal: bn,
      suppressAutoResolve: !!(L?.id && Ae.clipId === L.id && Ae.phase !== "idle"),
      zeroCopy: R,
      liveHandleRef: Bt,
      onReadyChange: lt,
      onFrameAvailable: Be,
      onError: Pe,
      onGetImageDataCall: oe
    }
  ), Re = at.status === "error" ? at : wt.status === "error" ? wt : at.status === "blocked" ? at : wt.status === "blocked" ? wt : { status: "idle" }, Ee = c.useCallback(() => {
    at.retryAudioPlayback(), nn((b) => b + 1);
  }, [at.retryAudioPlayback]), Ze = c.useCallback(() => {
    Me((b) => b + 1);
  }, []), Nt = xc(
    D ? Oe : [],
    I,
    He,
    f,
    g,
    D,
    Ze,
    Be,
    m,
    We
  ), Ct = yc(
    D ? [] : Oe,
    I,
    E,
    P,
    He,
    f,
    g,
    oe,
    m,
    We
  ), kn = Qe?.transition.durationSec ?? 0, tt = ct ? ge(ct.sourceRange.duration) : 0, un = (ct?.id === Ue?.fromSeed ? tt - kn : 0) + kn * (Ue?.progress ?? 0), ua = Ei(
    ct?.id !== L?.id ? ct : null,
    un,
    !1,
    !0,
    E,
    P,
    He,
    f,
    g,
    !1,
    {
      onGetImageDataCall: oe
    }
  ), mn = c.useMemo(() => ({
    ...L && !R ? { [L.id]: de ?? ws(L, E, P) } : {},
    ...ct && !R ? { [ct.id]: ua ?? ws(ct, E, P) } : {}
  }), [L, de, ct, ua, R, E, P]), It = R ? !!(L && ft !== L.id && (Pt || Ye.current)) : !!(ar(L?.id, mn, Ue) || h), Ln = R ? It ? "true" : void 0 : de ? "true" : void 0;
  c.useEffect(() => {
    const b = R && !!Bt.current?.ready;
    I && De && !It && !b && L?.mediaRef.kind !== "missing" && (pt.current.notReadyFlashCount += 1);
  }, [I, De, It, R, L?.mediaRef.kind]);
  const Da = !!(ee && (u?.[ee] === "pending" || Wt[ee]) && !It), Fa = !!(L && Ae.clipId === L.id && Ae.phase === "retrying"), dt = c.useMemo(() => {
    if (!L || L.mediaRef.kind === "missing" || Ae.clipId !== L.id || Ae.phase !== "failed") return null;
    const b = Ae.cause ?? "decode_failed", j = ml(b), V = hl(L.mediaRef.uri);
    return {
      clipId: L.id,
      clipName: L.name,
      fileName: V,
      uri: L.mediaRef.uri,
      cause: b,
      causeLabelZh: j,
      messageZh: `素材「${L.name}」(${V}) 加载失败：${j}`
    };
  }, [L, Ae]);
  c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (He) {
      const j = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((V) => V.tracks)
      ];
      for (const V of j)
        for (const Q of V.clips) {
          const ae = He[Q.mediaRef.uri];
          ae && b.add(ae);
          for (const Ne of Q.takes) {
            const xe = He[Ne.mediaRef.uri];
            xe && b.add(xe);
          }
        }
    }
    Ce.pruneUnusedUrls(b);
  }, [a.tracks, a.timelines, He]);
  const ma = c.useCallback(
    (b) => {
      if (!He) return;
      const j = vl(a.tracks, b, wr), V = [];
      for (const Q of j) {
        const ae = He[Q.uri];
        !ae || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ae) || V.push({
          pinId: Q.pinId,
          url: ae,
          kind: Q.kind,
          seekTimeSec: Q.sourceStartSec
        });
      }
      Ce.syncLookaheadPins(V);
    },
    [a.tracks, He]
  );
  c.useEffect(() => {
    ma(En);
  }, [ma, En]);
  const ut = c.useMemo(
    () => Xi(
      a,
      B,
      Se,
      I
    ),
    [a, B, Se, I]
  ), zt = c.useMemo(
    () => Qi(a, B, Se, I),
    [a, B, Se, I]
  ), Rt = c.useMemo(
    () => Yi(
      a,
      B,
      Se,
      I
    ),
    [a, B, Se, I]
  ), gt = c.useMemo(
    () => er(
      a,
      B,
      Se,
      I
    ),
    [a, B, Se, I]
  ), ta = c.useMemo(() => {
    if (!_ || !o)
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
      const j = ao(a, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: j.nodeGraphs.find((Q) => Q.id === o.id) ?? j.nodeGraphs[0] ?? o,
        luts: Xa(j.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: qe,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [_, o, W, a, qe]);
  c.useEffect(() => {
    if (R) {
      Xn(!1), rt.current?.dispose(), xt.current?.dispose(), rt.current = null, xt.current = null;
      return;
    }
    let b = !1;
    Xn(!1);
    const j = fi(), V = fi();
    return rt.current = j, xt.current = V, Promise.all([
      j.initialize(pn.current),
      V.initialize(nt.current)
    ]).then(() => {
      b || Xn(!0);
    }), () => {
      b = !0, j.dispose(), V.dispose(), rt.current = null, xt.current = null;
    };
  }, [R]);
  const An = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = Ce.getStats(), j = {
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
      canvasWidth: E,
      canvasHeight: P,
      zeroCopyActive: R
    };
    window.__OVS_PREVIEW_PERF__ = j;
  }, [E, P, R]), zn = c.useCallback(() => {
    if (R && L) {
      const b = pn.current, j = Bt.current;
      if (b && j && j.ready && (j.kind === "image" || j.element.readyState >= 2 && !j.element.seeking)) {
        const Q = b.getContext("2d");
        if (Q && xl(Q, j.element, E, P, Yt) && (Ye.current = !0, pt.current.zeroCopyDrawCount += 1, Lt.current && Lt.current.clipId === L.id)) {
          const ae = typeof performance < "u" ? performance.now() : Date.now();
          pt.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ae - Lt.current.startMs).toFixed(2))
          ), Lt.current = null;
        }
      }
    }
    if (D) {
      const b = wn.current;
      if (b) {
        const j = b.getContext("2d");
        if (j) {
          j.clearRect(0, 0, E, P);
          const V = Nt.current;
          if (V.length > 0) {
            let Q = !1;
            for (const ae of V) {
              if (!(ae.ready && (ae.kind === "image" || ae.element.readyState >= 2 && !ae.element.seeking))) continue;
              const xe = ae.kind === "video" ? ae.element.videoWidth : ae.element.naturalWidth, ye = ae.kind === "video" ? ae.element.videoHeight : ae.element.naturalHeight;
              if (!xe || !ye) continue;
              const we = Math.min(E / xe, P / ye), Qt = xe * we, $t = ye * we;
              j.drawImage(
                ae.element,
                (E - Qt) / 2,
                (P - $t) / 2,
                Qt,
                $t
              ), Q = !0;
            }
            Q && (pt.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    An();
  }, [
    R,
    D,
    L,
    E,
    P,
    Yt,
    An
  ]);
  sn.current = zn, c.useEffect(() => {
    if (!R && !D) {
      An();
      return;
    }
    zn();
  }, [
    R,
    D,
    Pt,
    ot,
    Oe,
    L?.id,
    Se,
    zn,
    An
  ]), c.useEffect(() => {
    if (!I || !R && !D) return;
    let b = !1, j = 0, V = 0;
    const Q = (ae) => {
      b || (zn(), ae - V >= 250 && (V = ae, ma(ge(Yn.current))), j = requestAnimationFrame(Q));
    };
    return j = requestAnimationFrame(Q), () => {
      b = !0, cancelAnimationFrame(j);
    };
  }, [I, R, D, zn, ma]);
  const ha = c.useCallback(() => {
    R || !da || !kt || !It || !hi(kt)?.ok || (pi({
      graph: kt,
      luts: qe,
      activeClip: L ?? null,
      width: E,
      height: P,
      renderer: rt.current ?? void 0,
      transitionBlend: Ue,
      decodedFrames: mn
    }), pt.current.rgbaFallbackDrawCount += 1, _ && ta && nt.current && (xt.current?.attachFallbackCanvas(nt.current), hi(ta.graph)?.ok && pi({
      graph: ta.graph,
      luts: ta.luts,
      activeClip: L ?? null,
      width: E,
      height: P,
      renderer: xt.current ?? void 0,
      transitionBlend: Ue,
      decodedFrames: mn
    })), An());
  }, [
    R,
    da,
    It,
    kt,
    qe,
    L,
    mn,
    Se,
    E,
    P,
    _,
    ta,
    Ue,
    An
  ]);
  Tn.current = ha, c.useEffect(() => {
    ha();
  }, [ha]), c.useEffect(() => {
    if (D) return;
    const b = wn.current;
    if (!b) return;
    const j = b.getContext("2d");
    if (!j) return;
    if (Oe.length === 0) {
      j.clearRect(0, 0, E, P);
      return;
    }
    const V = Oe.map((Ne) => Ct[Ne.clip.id]), Q = Il(E, P, V);
    if (j.clearRect(0, 0, E, P), !Q) return;
    const ae = typeof j.createImageData == "function" ? j.createImageData(E, P) : new ImageData(E, P);
    ae.data.set(Q.data), j.putImageData(ae, 0, 0);
  }, [D, Oe, Ct, E, P]), c.useEffect(() => {
    const b = Fn.current;
    if (!b) return;
    const j = b.getContext("2d");
    if (!j) return;
    if (Rt) {
      const Q = Co({
        scene: Rt.scene,
        timeSec: Rt.localTimeSec,
        width: E,
        height: P
      });
      Za(j, Q);
      return;
    }
    if (zt) {
      const Q = Io({
        scene: zt.scene,
        timeSec: zt.localTimeSec,
        width: E,
        height: P
      });
      Za(j, Q);
      return;
    }
    if (gt) {
      const Q = So({
        templateId: gt.templateId,
        timeSec: gt.localTimeSec,
        params: gt.params,
        width: E,
        height: P
      });
      Za(j, Q);
      return;
    }
    if (!ut) {
      j.clearRect(0, 0, E, P);
      return;
    }
    const V = wo({
      templateId: ut.templateId,
      timeSec: ut.localTimeSec,
      params: ut.params,
      width: E,
      height: P
    });
    Za(j, V);
  }, [Rt, zt, gt, ut, E, P]);
  const fa = (b) => {
    const j = la.current;
    if (!j) return;
    const V = j.getBoundingClientRect();
    if (V.width <= 0) return;
    const Q = Math.round(
      Math.max(0, Math.min(100, (b - V.left) / V.width * 100))
    );
    M(Q);
  }, pa = (b) => {
    if (b.stopPropagation(), b.preventDefault(), Ot.current = b.pointerId, le(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    fa(b.clientX);
  }, Oa = (b) => {
    Y && (Ot.current !== null && typeof b.pointerId == "number" && b.pointerId !== Ot.current || (b.stopPropagation(), fa(b.clientX)));
  }, Et = (b) => {
    if (Y && !(Ot.current !== null && typeof b.pointerId == "number" && b.pointerId !== Ot.current) && (b.stopPropagation(), Ot.current = null, le(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Ba = (b) => {
    if (!on || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), Ft.current?.(), Ft.current = null;
    const j = b.currentTarget, V = b.pointerId;
    if (Fe.current = V, typeof j.setPointerCapture == "function")
      try {
        j.setPointerCapture(V);
      } catch {
      }
    const Q = b.clientX, ae = b.clientY, Ne = Vt.x, xe = Vt.y, ye = ($t) => {
      const en = $t;
      if (Fe.current !== null && typeof en.pointerId == "number" && en.pointerId !== Fe.current || !Number.isFinite(en.clientX) || !Number.isFinite(en.clientY))
        return;
      const Un = en.clientX - Q, Dn = en.clientY - ae;
      ve(Rn(Ne + Un, xe + Dn));
    }, we = () => {
      if (Fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ye), window.removeEventListener("pointerup", Qt), window.removeEventListener("pointercancel", Qt), window.removeEventListener("blur", Qt)), typeof j.releasePointerCapture == "function")
        try {
          j.releasePointerCapture(V);
        } catch {
        }
    }, Qt = ($t) => {
      $t.type !== "blur" && Fe.current !== null && typeof $t.pointerId == "number" && $t.pointerId !== Fe.current || (Ft.current = null, we(), oa(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ye), window.addEventListener("pointerup", Qt), window.addEventListener("pointercancel", Qt), window.addEventListener("blur", Qt)), Ft.current = we, oa(!0);
  }, Nn = Math.max(0, Math.min(100, k)), ba = sr(a).length, Hn = he === "custom" && Li.some((b) => Math.abs(b - ue) < 1e-4), Wn = he === "fit" ? "fit" : String(ue), Pa = {
    ...Zt ? {
      width: `${Zt.width}px`,
      height: `${Zt.height}px`
    } : {},
    ...he === "custom" ? {
      transform: `translate3d(${Vt.x}px, ${Vt.y}px, 0) scale(${rn})`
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
                  disabled: he === "custom" && ue <= Zs,
                  onClick: () => qt(Ui(rn, "out")),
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
                  onChange: (b) => {
                    const j = b.target.value;
                    j === "fit" ? Kt() : qt(Number(j));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    he === "custom" && !Hn && /* @__PURE__ */ n.jsxs("option", { value: String(ue), children: [
                      Math.round(ue * 100),
                      "%"
                    ] }),
                    Li.map((b) => /* @__PURE__ */ n.jsxs("option", { value: String(b), children: [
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
                  disabled: he === "custom" && ue >= Vs,
                  onClick: () => qt(Ui(rn, "in")),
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
                  onClick: Kt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${_ ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": _,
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
                onClick: () => te?.(),
                children: z ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ba && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => U?.(),
            children: [
              "含未绑定占位分镜 (",
              ba,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsx(
            "div",
            {
              ref: Gn,
              className: `aio-viewport-stage-box ${on ? "aio-viewport-pannable" : ""} ${St ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ n.jsxs(
                "div",
                {
                  ref: la,
                  className: `aio-viewport-frame aio-aspect-${ie.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": he,
                  "data-preview-zoom-scale": rn.toFixed(2),
                  "data-preview-pan-x": String(Vt.x),
                  "data-preview-pan-y": String(Vt.y),
                  style: Pa,
                  onDragOver: (b) => {
                    !De && U && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !De && U && b.dataTransfer.files.length && (b.preventDefault(), U(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Ba,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || Kt();
                  },
                  children: [
                    !De && /* @__PURE__ */ n.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                    De && !It && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: L?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : Da ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                      "素材未就绪或待解码 · ",
                      /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                    ] }) : Fa ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: pn,
                        width: E,
                        height: P,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": L?.metadata?.storyboard === !0 ? L.name : void 0,
                        "data-decoded-media": Ln,
                        "data-active-transition-preset": Qe?.transition.presetId ?? "",
                        hidden: !It,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      R ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: wn,
                        width: E,
                        height: P,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Oe.length,
                        "data-overlay-clip-ids": Oe.map((b) => b.clip.id).join(","),
                        hidden: !De || Oe.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ n.jsx(
                      "canvas",
                      {
                        ref: Fn,
                        width: E,
                        height: P,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ut?.templateId ?? "",
                        "data-motion-window-mode": ut?.mode ?? "",
                        hidden: !De,
                        "aria-hidden": "true"
                      }
                    ),
                    De && Qe && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Qe.displayNameZh} ${Math.round(Qe.progress * 100)}%` : `Transition · ${Qe.displayNameEn} ${Math.round(Qe.progress * 100)}%`
                      }
                    ),
                    De && !Qe && Rt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Rt.titleZh}` : `Math Motion · ${Rt.titleEn}`
                      }
                    ),
                    De && !Qe && !Rt && zt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${zt.titleZh}` : `3D · ${zt.titleEn}`
                      }
                    ),
                    De && !Qe && !Rt && !zt && gt && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${gt.titleZh}` : `Motion Canvas · ${gt.titleEn}`
                      }
                    ),
                    De && !Qe && !Rt && !zt && !gt && ut && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ut.nameZh}` : `Motion · ${ut.nameEn}`
                      }
                    ),
                    De && vn.length > 0 && /* @__PURE__ */ n.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: Pn > 2 ? {
                          WebkitLineClamp: Pn,
                          fontSize: `${10.5 / Pn}cqh`
                        } : void 0, children: vn.map((b, j) => /* @__PURE__ */ n.jsxs(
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
                    De && _ && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Nn}%)` },
                              children: /* @__PURE__ */ n.jsx(
                                "canvas",
                                {
                                  ref: nt,
                                  width: zi,
                                  height: Hi,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !It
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
                              "aria-valuenow": Nn,
                              tabIndex: 0,
                              style: { left: `${Nn}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: pa,
                              onPointerMove: Oa,
                              onPointerUp: Et,
                              onPointerCancel: Et,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), M(Math.max(0, Nn - 5))) : b.key === "ArrowRight" && (b.preventDefault(), M(Math.min(100, Nn + 5)));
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
          De && _ && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Nn,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => M(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Nn,
              "%）"
            ] })
          ] })
        ] }),
        Fa && !dt && /* @__PURE__ */ n.jsx(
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
              Ka,
              " 次）"
            ] })
          }
        ),
        dt && /* @__PURE__ */ n.jsxs(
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
              /* @__PURE__ */ n.jsx("span", { children: dt.messageZh }),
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
                  onClick: Ee,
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
                onClick: () => Ca((b) => !b),
                children: ht ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              yl,
              {
                subscribePlayhead: C,
                getPlayhead: N,
                fallbackPlayhead: Se
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${ie === b ? "aio-ratio-active" : ""}`,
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
}), Sl = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Zl({ project: e, clip: t, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: l, openSettings: f, focusPrompt: v }) {
  const [m, u] = c.useState(!1), [g, p] = c.useState([]), [y, C] = c.useState(""), N = c.useRef(null);
  c.useEffect(() => {
    v && N.current?.focus();
  }, [v]);
  const [I, F] = c.useState(5), [q, X] = c.useState("480p"), [_, k] = c.useState("16:9"), [W, z] = c.useState(!1), [te, U] = c.useState({}), [S, x] = c.useState(), [A, w] = c.useState(!1), [G, T] = c.useState(), H = e.modelPoolConfig ?? oo, M = c.useMemo(() => co(H.customFalEndpoints).filter((K) => K.modality === "video" && H.enabledModelIds.includes(K.modelId)), [H]), B = t?.id ?? "new-shot", ie = c.useMemo(() => {
    const K = g.filter((Ie) => M.some((je) => je.modelId === Ie)), ue = (Ie) => te[Ie]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: B,
      prompt: y.trim(),
      endpointIds: (K.length ? K : M.slice(0, 1).map((Ie) => Ie.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: I,
      resolution: q,
      aspectRatio: _,
      audio: W,
      startImageUrl: te.startImageUrl?.trim() || void 0,
      endImageUrl: te.endImageUrl?.trim() || void 0,
      videoUrl: te.videoUrl?.trim() || void 0,
      referenceImageUrls: ue("referenceImageUrls"),
      referenceVideoUrls: ue("referenceVideoUrls"),
      referenceAudioUrls: ue("referenceAudioUrls")
    };
  }, [y, M, g, m, B, e.id, I, q, _, W, te]);
  c.useEffect(() => {
    if (!s || !a || !i || !ie.prompt || !ie.endpointIds.length || !ie.durationSec || ie.durationSec < 2 || ie.durationSec > 45) return;
    let K = !0;
    const ue = setTimeout(() => {
      i(ie).then((Ie) => {
        K && x({ request: ie, quote: Ie });
      }).catch(() => {
        K && x({ request: ie, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(ue);
    };
  }, [s, a, i, ie, e.costLedger, e.budgetGuard]);
  const ne = S?.request === ie ? S.quote : void 0, Y = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, le = e.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((ue) => ue.takes.filter((Ie) => Ie.mediaRef.metadata?.gatewayProviderId === "fal").map((Ie) => ({ carrier: ue, take: Ie })))), he = async () => {
    if (!(A || !ne?.ok)) {
      w(!0), T(void 0);
      try {
        T(await r({ ...ie, confirmedMaxCostUsd: ne.reservedCostUsd }));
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
      /* @__PURE__ */ n.jsx("textarea", { ref: N, value: y, maxLength: 4e3, disabled: A, onChange: (K) => C(K.target.value) })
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
            value: m ? [...ie.endpointIds] : ie.endpointIds[0] ?? "",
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
        /* @__PURE__ */ n.jsx("select", { value: q, onChange: (K) => X(di.parse(K.target.value)), children: di.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: _, onChange: (K) => k(ui.parse(K.target.value)), children: ui.options.map((K) => /* @__PURE__ */ n.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: W, onChange: (K) => z(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Sl.map(([K, ue]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          ue,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: te[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Ie) => U({ ...te, [K]: Ie.target.value })
            }
          )
        ] }, K))
      ] }),
      /* @__PURE__ */ n.jsxs("p", { "aria-live": "polite", children: [
        Y !== void 0 && `预占 $${Y.toFixed(2)} · `,
        ne?.ok ? "预算充足" : ne?.messageZh ?? "填写生成参数后显示预算与费用。",
        ne?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void he(), disabled: !ne?.ok, children: "确认费用并生成" })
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
    le.map(({ carrier: K, take: ue }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: ue.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(K.id, ue.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(ue.id), children: "采用到主轨 V1" })
    ] }, ue.id))
  ] });
}
export {
  Ll as A,
  Ol as B,
  Zl as F,
  Mc as G,
  zl as M,
  Kc as N,
  Ul as P,
  El as S,
  Yc as V,
  $l as a,
  os as b,
  _c as c,
  Fl as d,
  Ro as e,
  Tc as f,
  Xa as g,
  Al as h,
  bi as i,
  ms as j,
  Bl as k,
  Ce as l,
  Dl as m,
  lr as n,
  Wl as o,
  _l as p,
  Pl as q,
  pi as r,
  Hl as s,
  Ao as t,
  Rl as u,
  Es as v,
  Jc as w,
  qi as x,
  Gi as y
};
