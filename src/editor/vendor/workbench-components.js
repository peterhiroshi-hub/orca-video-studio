/* Bundled offline from IcestoneTech/video-studio-core@72afcd23e0ebf07c20297ab6a487bcb167c11287 (@ovs/workbench-ui) */
import { r as c, j as n } from "./react-vendor.js";
import { Y as La, B as ge, y as Ts, Z as us, o as Wr, u as Ur, createRationalTime as hn, D as rr, w as ns, getProjectTimelines as Rs, getActiveTimelineId as Es, _ as ma, $ as Zr, a0 as Vr, createTimeRange as ci, a1 as as, a2 as li, a3 as di, a4 as Kr, AESTHETIC_DIMENSION_KEYS as qr, AESTHETIC_DIMENSION_SPECS as Gr, a5 as Xr, a6 as ui, a7 as Jr, BROADCAST_MENTION_ALIASES as Yr, a8 as Qr, a9 as eo, aa as to, isBuiltinDirectorSkillId as mi, ab as no, z as en, ac as ao, ad as so, ae as io, E as hi, getMathExplainerTemplate as pi, e as ro, d as oo, af as co, ag as lo, H as fi, i as bi } from "./core-schema.js";
import { A as uo, s as mo, C as ho, a as po, b as fo, c as bo, M as go } from "./workbench-modals.js";
import { c as vo, a as xo, e as or, N as yo, r as ms, C as ko, b as hs, W as No, p as Co, d as Io, f as Qa, g as So, h as wo, i as Mo, j as gi, k as jo, l as _o, m as To, n as Ro } from "./ovs-engines.js";
const Eo = vo();
function ss(e) {
  const t = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...Eo])
    t.has(a.id) || (t.add(a.id), s.push(a));
  return s;
}
function vi(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: or(e) };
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
function xi() {
  return new No();
}
function El(e) {
  return Co(e);
}
function cr(e, t, s) {
  const a = e ? t?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? t?.[s.fromSeed] : a, r = s?.toSeed ? t?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function $s(e, t, s) {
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
  const p = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const g = p.length - 1, b = p[g] + h;
    if (r.measureText(b).width <= f) p[g] = b;
    else if (g === 0 && p[g] && r.measureText(h).width <= f) p.push(h.trimStart());
    else {
      let k = p[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > f; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const C = Array.from(new Intl.Segmenter().segment(k || b.trimEnd()), (S) => S.segment);
      for (; C.length && r.measureText(C.join("") + "…").width > f; ) C.pop();
      p[g] = C.join("") + "…";
      break;
    }
  }
  return p.forEach((h, g) => r.fillText(h, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + p.length * 0.092), f), r.restore(), { width: t, height: s, data: r.getImageData(0, 0, t, s).data };
}
function yi(e) {
  const t = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = cr(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : $s(e.activeClip, t, s);
  if (r) {
    const f = { graph: e.graph, sourceFrame: r, luts: ss(e.luts) };
    return e.renderer?.renderFrame(f) ?? ms(f, e.capability);
  }
  if (!i)
    return {
      frame: hs(t, s, [10, 14, 24, 255]),
      plan: or(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? ko,
      renderTimeMs: 0
    };
  const { source: o } = i, l = ss(e.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : hs(t, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : hs(t, s, [10, 14, 24, 255]), p = e.graph.nodes.find((g) => g.kind === "output"), h = p ? e.graph.edges.find((g) => g.toNodeId === p.id) : void 0;
    if (p && h) {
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
            position: { x: p.position.x - 120, y: p.position.y },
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
          ...e.graph.edges.filter((b) => b.id !== h.id),
          {
            id: "__tr_e_primary",
            fromNodeId: h.fromNodeId,
            fromPort: h.fromPort,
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
            toNodeId: p.id,
            toPort: h.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: g,
        sourceFrame: f,
        secondarySources: { secondary: v },
        luts: l
      }) : ms(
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
  }) : ms(
    {
      graph: e.graph,
      sourceFrame: o,
      luts: l
    },
    e.capability
  );
}
function lr(e) {
  return Ts(e.tracks).all.filter((t) => t.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(t.mediaRef.uri));
}
function $l(e, t) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!t) {
      a(void 0);
      return;
    }
    let l = !0;
    const f = Ts(e.tracks).all, v = /* @__PURE__ */ new Set();
    return Promise.all(f.map(async (p) => {
      if (p.mediaRef.kind === "missing") v.add(p.id);
      else try {
        await t(p.mediaRef.uri);
      } catch {
        v.add(p.id);
      }
    })).then(() => {
      l && a({ project: e, ids: v });
    }), () => {
      l = !1;
    };
  }, [e, t]);
  const { video: i, all: r } = Ts(e.tracks), o = t && s?.project === e ? r.filter((l) => s.ids.has(l.id)) : lr(e);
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
let Us = null;
function Zs(e, t = {}) {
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
    (h) => h.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, o = i.reduce(
    (h, g) => h + g.clips.length,
    0
  ), l = e.tracks.reduce((h, g) => h + g.clips.length, 0);
  if (t === "otio") {
    const h = ki(e, "otio", s);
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
          manifest: h,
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
        { label: "Schema", value: `OTIO ${h.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (t === "fcpxml") {
    const h = ki(e, "fcpxml", s);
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
          manifest: h,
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
  const f = Zs(e, s.localRender), v = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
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
        outputDir: p,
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
function ps(e, t, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Us;
  if (!a)
    return $o(e, t, s);
  const i = `${e.id}-rev${e.revision}`;
  if (t === "otio") {
    const h = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = a.validateOtioDocument(h.json);
    return {
      format: t,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (t === "fcpxml") {
    const h = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = a.validateFcpxmlDocument(
      h.xml,
      e
    );
    return {
      format: t,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: h.xml,
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Resources", value: String(h.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            h.summary.committedVideoClips + h.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(h.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(h.summary.excludedUnadoptedTakes)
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
    const h = s.captureOverlayAssets(e, r, { outputDir: o });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (l = h);
  }
  const f = l !== void 0 && Object.keys(l).length > 0, v = a.planFfmpegRender(e, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...f ? { commercialMotionOverlayMap: l } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), p = [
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
    content: p.join(`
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
      return ps(e, t, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Us, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Zs(e, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ps(e, t, {
      ...s,
      overlayAssets: l
    });
  }
  return ps(e, t, s);
}
function ki(e, t, s = {}) {
  const a = s.id ?? `exp_${t}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (t === "otio")
    return us.parse({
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
    return us.parse({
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
  const r = s.provider !== void 0 ? s.provider : Us, o = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Zs(e, s.localRender);
  return us.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const ya = 0.25, ka = 8, fs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ao(e, t) {
  const s = ns(e), a = ns(t);
  return s.num === a.num && s.den === a.den;
}
function As(e, t) {
  return Ao(e.rate, t) ? { value: e.value, rate: t } : rr(e, t, "nearest");
}
function Fl(e) {
  if (!e.selectedClipId) return null;
  for (const t of e.tracks) {
    const s = t.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Yn(e, t) {
  return As(e.sourceRange.duration, t).value;
}
function Do(e, t = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * t;
  for (const r of e.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Yn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function Ni(e, t) {
  if (t === "in")
    return fs.find((a) => a > e + 1e-6) ?? ka;
  for (let s = fs.length - 1; s >= 0; s--) {
    const a = fs[s];
    if (a < e - 1e-6)
      return a;
  }
  return ya;
}
function Fo(e) {
  const t = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = As(i.time, t);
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
        const r = As(i.sourceRange.duration, t);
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
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), p = [];
  let h = -1;
  for (let g = 0; g <= a; g += l) {
    g !== h && (p.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: La(hn(g, t)),
      isMajor: !0
    }), h = g);
    for (let b = 1; b < v; b += 1) {
      const k = f ? g + l / f * b : g + Math.round(l * b / v);
      k <= h || k >= g + l || k > a || (p.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), h = k);
    }
  }
  return p;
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
const Po = 550, zo = 320, bs = 1800, Ci = 8e3, Ds = 40, gs = 864e5, es = 9e4, Ii = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Na = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], vs = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Vs(e) {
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
function dr(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function ur(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function xs(e, t) {
  if (ur(e)) return e;
  const s = `${e} ${t ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : Ii[Vs(e) % Ii.length];
}
function ys(e) {
  return ur(e) ? ma[e].colorHex : Na[Vs(e) % Na.length];
}
const Si = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function mr(e) {
  let t = e.trim().toLowerCase();
  for (; Si.test(t); )
    t = t.replace(Si, "");
  return t;
}
const Fs = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, Ho = {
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
]), Os = [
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
], Zo = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Vo = /(https?:\/\/)[^/@\s]+@/gi, Ko = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, ks = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function qo(e) {
  ks.lastIndex = 0;
  let t;
  const s = [];
  for (; (t = ks.exec(e)) !== null; ) {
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
    s.push({ start: r, end: o }), ks.lastIndex = o;
  }
  if (s.length === 0) return e;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(e.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < e.length && a.push(e.slice(i)), a.join("");
}
function Bs(e) {
  return qo(
    e.replace(Vo, "$1[redacted]@").replace(Zo, "[redacted]")
  ).replace(Ko, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function hr(e, t, s = 0) {
  for (const a of Os) {
    const i = e[a];
    if (typeof i == "string") {
      const r = Bs(i);
      r && (t[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (t[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = e[a];
      i && typeof i == "object" && !Array.isArray(i) && hr(
        i,
        t,
        s + 1
      );
    }
}
function Ps(e) {
  if (e == null) return "";
  if (typeof e == "object" && !Array.isArray(e)) {
    const i = {};
    if (hr(e, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of Os) {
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
        return Ps(i);
    } catch {
    }
  const s = {}, a = Fs.exec(t);
  a && (s.targetAnchor = a[1]);
  for (const i of Os) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t);
    if (o && o[2]) {
      const l = Bs(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? Ps(s) : t.startsWith("{") || t.startsWith("[") ? "" : Bs(t).slice(0, 200);
}
function Go(e) {
  if (!e) return null;
  const t = Fs.exec(e);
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
  if (r && Fs.test(r))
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
  const p = i("zone");
  return p === "preview" || p === "split_compare" || p === "pro_inspector" || p === "timeline_tabs" ? `zone:${p}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function wi(e, t) {
  if (!e) return null;
  const s = mr(e);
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
function Sn(e, t = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= t ? s : `${s.slice(0, t - 1)}…`;
}
function Mi(e, t, s) {
  const a = s ? mr(s) : void 0, i = {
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
function Xo(e) {
  if (e.length <= 1) return [...e];
  const t = [...e].sort((r, o) => dr(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of t)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = Vs(r.botId) % Na.length;
    let l = r.colorHex;
    for (let f = 0; f < Na.length; f++) {
      const v = Na[(o + f) % Na.length];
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
function Pa(e) {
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
      (r, o) => dr(e[r].botId, e[o].botId)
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
      const l = vs[o % vs.length], f = Math.floor(o / vs.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), p = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(p.toFixed(2)) }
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
function is(e, t, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, t)))
  };
}
function ec(e, t, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return is(360 + t * 110 + r * 80, 555 + o * 24, s, a);
  const l = Qo[e] ?? { x: 480 + t * 90, y: 260 };
  return is(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function tc(e, t, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = t.targetAnchor.replace(/"/g, '\\"'), o = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const l = e.getBoundingClientRect(), f = o.getBoundingClientRect();
      if (f.width > 0 && f.height > 0) {
        const v = t.relativeOffset?.x ?? 0.5, p = t.relativeOffset?.y ?? 0.5;
        let h = f.left - l.left + f.width * v, g = f.top - l.top + f.height * p;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const k = b.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const C = k.left - l.left + 12, S = Math.max(
              C,
              k.right - l.left - 36
            );
            h = Math.max(C, Math.min(S, h));
            const I = k.top - l.top + 8, A = Math.max(
              I,
              k.bottom - l.top - 24
            );
            g = Math.max(I, Math.min(A, g));
          }
        }
        return is(h, g, a, i);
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
function pr(e, t) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return t - s <= a;
}
function nc(e, t, s) {
  const a = Pa(
    e.filter((p) => pr(p, s))
  );
  if (a.length === 0) return [];
  const i = t?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let p = 0; p < a.length; p++) {
    const h = a[p];
    let { x: g, y: b } = tc(t, h, p, r, o);
    for (let k = 0; k < 6 && v.some(
      (I) => Math.abs(I.point.x - g) < 156 && Math.abs(I.point.y - b) < 42
    ); k++) {
      const S = g + 164;
      S <= l ? g = S : (g = Math.max(12, g - 164), b = Math.min(f, Math.max(12, b + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: h, point: is(g, b, r, o) });
  }
  return v;
}
function Ol(e, t) {
  const s = e ?? [], a = t ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Pa(s);
  if (s.length === 0) return Pa(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Pa(Array.from(i.values()));
}
function ji(e) {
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
function _i(e, t, s) {
  for (const a of s)
    if (JSON.stringify(e?.[a]) !== JSON.stringify(t?.[a]))
      return !0;
  return !1;
}
function Bl(e, t) {
  const s = [], a = {};
  let i = 0;
  const r = Rs(e), o = Rs(t), l = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), v = Es(e), p = Es(t), h = v !== p;
  let g = !1;
  for (const x of o) {
    const E = l.get(x.id);
    E ? E.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${Sn(x.name, 8)}`
    }) : (x.id === p && (g = !0), s.push({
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
  if (h && !g) {
    const x = f.get(p);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${Sn(x?.name ?? p, 8)}`
    });
  }
  const b = h ? l.get(p) : void 0, k = h ? b?.tracks ?? [] : e.tracks, C = e.nodeGraphs, S = new Map(
    k.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of k)
    for (const E of x.clips)
      I.set(E.id, E);
  const A = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Set();
  for (const x of t.tracks)
    for (const E of x.clips) {
      A.set(E.id, E);
      for (const N of E.subtitleCues)
        U.add(N.id);
    }
  const G = ji(t.tracks), Z = ji(k), y = new Map(
    C.map((x) => [x.id, x])
  ), B = new Map(
    t.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of t.tracks) {
    const E = S.get(x.id), N = G.get(x.id) ?? "V1", q = `track:${N}`;
    !E && x.clips.length === 0 && (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: q,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${N}`
    }));
    for (const R of x.clips) {
      const z = I.get(R.id);
      if (x.kind === "subtitle") {
        const ke = new Map(
          (z?.subtitleCues ?? []).map((ve) => [ve.id, ve])
        );
        for (const ve of R.subtitleCues) {
          const Fe = ke.get(ve.id);
          !z || !Fe ? (a[ve.id] = i++, s.push({
            targetId: ve.id,
            maskTargetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (ve.text !== Fe.text || JSON.stringify(ve.range) !== JSON.stringify(Fe.range)) && s.push({
            targetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (z)
          for (const ve of z.subtitleCues)
            U.has(ve.id) || s.push({
              targetId: `deleted:${ve.id}`,
              targetAnchor: q,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${Sn(ve.text, 8)}`
            });
        continue;
      }
      if (!z) {
        a[R.id] = i++;
        const ke = Sn(R.name, 10);
        x.kind === "audio" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${ke}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${ke}`
        }) : s.push({
          targetId: R.id,
          maskTargetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${ke}`
        });
        continue;
      }
      const j = Sn(R.name, 10), W = JSON.stringify(R.mediaRef) !== JSON.stringify(z.mediaRef) || R.activeTakeId !== z.activeTakeId || JSON.stringify(R.takes) !== JSON.stringify(z.takes), ie = JSON.stringify(R.transitionIn) !== JSON.stringify(z.transitionIn) || JSON.stringify(R.transitionOut) !== JSON.stringify(z.transitionOut), ae = JSON.stringify(R.motion3D) !== JSON.stringify(z.motion3D) || JSON.stringify(R.metadata?.commercialMotion) !== JSON.stringify(z.metadata?.commercialMotion) || JSON.stringify(R.metadata?.programmaticMotion) !== JSON.stringify(z.metadata?.programmaticMotion), te = _i(
        z.metadata,
        R.metadata,
        ac
      ) || JSON.stringify(R.beatMarkers) !== JSON.stringify(z.beatMarkers), ne = (ke) => ke ? ke.nodes.filter(
        (ve) => ve.kind !== "color_grade" && ve.kind !== "lut_3d"
      ) : null, pe = R.nodeGraphId !== z.nodeGraphId || JSON.stringify(
        z.nodeGraphId ? ne(y.get(z.nodeGraphId)) : null
      ) !== JSON.stringify(
        R.nodeGraphId ? ne(B.get(R.nodeGraphId)) : null
      ), V = JSON.stringify(R.postprocessing) !== JSON.stringify(z.postprocessing) || JSON.stringify(R.mathExplainer) !== JSON.stringify(z.mathExplainer) || _i(
        z.metadata,
        R.metadata,
        sc
      ) || pe, fe = R.name !== z.name, Me = JSON.stringify(R.timelineStart) !== JSON.stringify(z.timelineStart) || JSON.stringify(R.sourceRange) !== JSON.stringify(z.sourceRange) || R.enabled !== z.enabled || JSON.stringify(R.markers) !== JSON.stringify(z.markers);
      if (W || ie || ae || te || V || fe || Me) {
        let ke = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `调整 ${j}`;
        W ? (ke = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `替换镜头 ${j}`) : ie ? (ke = "edit-export-bot", ve = "添加转场动效") : ae ? (ke = "edit-export-bot", ve = "应用动效参数") : te ? (ke = "audio-beat-bot", ve = `调整音频 ${j}`) : V ? (ke = "visual-grade-bot", ve = `调整效果 ${j}`) : fe && (ke = "director-bot", ve = `重命名 ${j}`), s.push({
          targetId: R.id,
          targetAnchor: `clip:${R.id}`,
          role: ke,
          kind: "modify",
          actionBubbleZh: ve
        });
      }
    }
  }
  for (const x of k) {
    if (x.kind === "subtitle") continue;
    const E = G.get(x.id) ?? Z.get(x.id) ?? "V1";
    for (const N of x.clips)
      A.has(N.id) || s.push({
        targetId: `deleted:${N.id}`,
        targetAnchor: `track:${E}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${Sn(N.name, 10)}`
      });
  }
  const P = /* @__PURE__ */ new Map();
  for (const x of C)
    for (const E of x.nodes)
      (E.kind === "color_grade" || E.kind === "lut_3d") && P.set(`${x.id}:${E.id}`, E.params);
  let F = !1, J = JSON.stringify(e.luts) !== JSON.stringify(t.luts), w = J ? "应用 LUT 调色" : "更新调色";
  for (const x of t.nodeGraphs)
    for (const E of x.nodes) {
      if (E.kind !== "color_grade" && E.kind !== "lut_3d") continue;
      const N = P.get(`${x.id}:${E.id}`);
      if (JSON.stringify(N) !== JSON.stringify(E.params)) {
        if (F = !0, E.kind === "lut_3d")
          J = !0, w = "应用 LUT 调色";
        else if (E.kind === "color_grade") {
          const q = Number(E.params.temperature ?? 0), R = Number(N?.temperature ?? 0);
          q > R ? w = "应用暖色调" : q < R ? w = "应用冷色调" : J || (w = "调整调色参数");
        }
      }
    }
  return (F || J) && s.push({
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
function Fa(e, t, s, a) {
  const i = a?.find((f) => f.botId === e)?.displayName, r = s?.trim(), l = ((r && r !== e && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== e ? l : ma[t].displayNameZh;
}
function Ti(e) {
  const t = e.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return t ? `✓ 已落轨 ${Sn(t, 12)}` : "✓ 已落轨";
}
function Ri(e, t = Ds) {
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
    const i = Ps(
      t.argsPreview ?? t.detail
    ), r = i || t.label, o = wi(t.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((h) => h.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = xs(a, f), p = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: t.displayName,
      role: v,
      targetAnchor: o,
      actionBubbleZh: Mi(
        t.label ?? i,
        v,
        t.toolName
      ),
      timestampMs: t.timestampMs ?? p
    }), this.recompute(p, s);
  }
  startChoreography(t, s, a = !0) {
    if (this.disposed || t.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(t.steps, s);
    if (this.activeChoreo) {
      const p = this.activeChoreo;
      s?.bots?.length && (p.actor = {
        ...p.actor ?? {},
        bots: s.bots
      });
      const h = p.phase === "dwelling", g = p.steps.length, b = [...p.steps];
      let k = Object.keys(p.enteringTargets).length;
      for (const C of r) {
        const I = (C.maskTargetIds ?? (C.maskTargetId ? [C.maskTargetId] : [])).filter(
          (U) => !p.revealedSet.has(U) && p.activeTargetId !== U
        );
        if (!(b.slice(p.stepIndex).some(
          (U) => U.targetId === C.targetId && U.kind === C.kind && U.actionBubbleZh === C.actionBubbleZh
        ) && I.length === 0)) {
          for (const U of I)
            p.pendingSet.add(U), p.enteringTargets[U] === void 0 && (p.enteringTargets[U] = k++);
          b.push({
            ...C,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (b.length === g)
        return;
      if (b.length > Ds) {
        const C = b.slice(0, p.stepIndex + 1), S = Ri(
          b.slice(p.stepIndex + 1),
          Math.max(1, Ds - C.length)
        );
        p.steps = [...C, ...S];
      } else
        p.steps = b;
      h && g < p.steps.length && (p.phase = "stepping", p.dwellStartedAtMs = void 0, p.stepIndex = g, this.activateCurrentStep(p), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Ri([...r]), l = { ...t.enteringTargets }, f = /* @__PURE__ */ new Set();
    for (const p of o) {
      const h = p.maskTargetIds ?? (p.maskTargetId ? [p.maskTargetId] : []);
      for (const g of h)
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
          actorDisplayName: Fa(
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
          actorDisplayName: l.displayName ?? Fa(l.botId, o.role, void 0, r)
        };
      const f = r.find(
        (v) => v.origin === "orca_real_bot" && xs(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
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
      const v = Math.max(120, Ci - i);
      return Math.min(bs, v);
    }
    const r = Math.max(1, a - t.stepIndex), o = Math.max(
      r * 40,
      Ci - bs - i
    ), l = Math.floor(o / r), f = a > 8 ? zo : Po;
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
      const p = l.turnTrace?.activitySteps ?? [], h = l.turnTrace?.toolCalls ?? [], g = [...p].reverse().find((B) => B.kind === "tool" && B.state === "running"), b = [...h].reverse().find((B) => B.status === "running");
      if (!g && !b) continue;
      const k = g?.toolName ?? b?.toolName, C = g?.detail ?? b?.argsPreview ?? g?.label ?? b?.outputSummary, S = wi(k, C);
      if (!S) continue;
      const I = Lo(l);
      if (I === void 0) continue;
      const A = Math.min(I, t);
      if (!f && t - A > es) continue;
      const U = i.get(o), G = U ? `${U.role ?? ""} ${U.displayName}` : void 0, Z = xs(o, G), y = f?.state === "working";
      r.set(o, {
        botId: o,
        role: Z,
        displayNameZh: Fa(
          o,
          Z,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: ys(o),
        status: "working",
        targetAnchor: S,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Mi(
          g?.label ?? C,
          Z,
          k
        ),
        updatedAtIso: y ? new Date(t).toISOString() : new Date(A).toISOString(),
        ttlMs: y ? gs : es
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || t - l.timestampMs > es || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Fa(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: ys(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, t)).toISOString(),
        ttlMs: f?.state === "working" ? gs : es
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
      const b = s.steps[g], k = !!o && o !== "bot" && (b.role === f || s.steps.length === 1), C = b.actorBotId ?? (k ? o : b.role);
      v.set(C, b);
    }
    const p = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), h = [];
    for (const [g, b] of v.entries()) {
      const k = Fa(
        g,
        b.role,
        b.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), C = g === p, S = i && C || i ? Ti(b.actionBubbleZh) : b.actionBubbleZh;
      h.push({
        botId: g,
        role: b.role,
        displayNameZh: k,
        colorHex: ys(g),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: C && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: S,
        updatedAtIso: r,
        ttlMs: i ? bs : gs
      });
    }
    return h;
  }
  recompute(t, s) {
    const a = this.buildWorkingCursors(t), i = this.buildChoreographyCursors(t), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Pa(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, p = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], h = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(p);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = p, s && h && this.onChange();
  }
}
const fr = "ovs.workbench.layout.v1", br = 356, la = 304, ic = 580, gr = 312, da = 240, rc = 540, vr = 260, Ns = 168, oc = 52, za = 8, xr = 42, cc = 360, lc = 260, dc = 300, yr = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Wt(e, t, s) {
  const a = Math.max(t, s), i = Math.round(e);
  return Math.max(t, Math.min(a, i));
}
function kr(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function uc(e, t, s) {
  const a = (t ? za : 0) + (s ? za : 0), o = (t ? la : 0) + (s ? da : xr) + a, l = Math.min(
    cc,
    Math.max(lc, e - o)
  );
  return e < 480 ? Math.min(l, Math.max(180, Math.floor(e * 0.45))) : l;
}
function Cs(e, t, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(t) && t > 0 ? t : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? za : 0) + (l ? za : 0), v = uc(
    i,
    o,
    l
  ), p = Math.max(
    180,
    Math.min(ic, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(rc, Math.floor(i * 0.4))
  );
  let g, b, k, C, S, I;
  if (o && l) {
    const P = Math.max(
      0,
      Math.floor(i - f - v)
    ), F = Math.min(la, p), J = Math.min(da, h);
    g = Wt(s.leftHubWidth, F, p), b = Wt(
      s.rightDrawerWidth,
      J,
      h
    );
    let w = g + b - P;
    if (w > 0) {
      const N = Math.max(0, b - J), q = Math.min(w, N);
      b -= q, w -= q;
    }
    if (w > 0) {
      const N = Math.max(0, g - F), q = Math.min(w, N);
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
      Math.floor(i - b - f - v)
    ), E = Math.max(
      0,
      Math.floor(i - g - f - v)
    );
    C = Math.max(g, Math.min(p, x)), k = Math.min(la, C), I = Math.max(b, Math.min(h, E)), S = Math.min(da, I);
  } else if (o) {
    const P = Math.max(
      0,
      Math.floor(
        i - xr - f - v
      )
    );
    C = Math.max(
      Math.min(la, P),
      Math.min(p, P)
    ), k = Math.min(la, C), g = Wt(s.leftHubWidth, k, C), I = h, S = Math.min(da, I), b = Wt(s.rightDrawerWidth, S, I);
  } else if (l) {
    const P = Math.max(
      0,
      Math.floor(i - f - v)
    );
    I = Math.max(
      Math.min(da, P),
      Math.min(h, P)
    ), S = Math.min(da, I), b = Wt(s.rightDrawerWidth, S, I), C = p, k = Math.min(la, C), g = Wt(s.leftHubWidth, k, C);
  } else
    C = p, k = Math.min(la, C), g = Wt(s.leftHubWidth, k, C), I = h, S = Math.min(da, I), b = Wt(s.rightDrawerWidth, S, I);
  const A = oc + za, U = Math.max(
    0,
    Math.floor(r - A - Ns)
  ), G = Math.min(
    dc,
    U
  ), Z = Math.max(
    Ns,
    Math.floor(r - A - G)
  ), y = Math.min(Ns, Z), B = Wt(
    s.timelineHeight,
    y,
    Z
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: b,
    timelineHeight: B,
    bounds: {
      leftMin: k,
      leftMax: C,
      rightMin: S,
      rightMax: I,
      timelineMin: y,
      timelineMax: Z
    }
  };
}
function mc() {
  const e = {
    leftHubWidth: br,
    rightDrawerWidth: gr,
    timelineHeight: vr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const t = window.localStorage.getItem(fr);
    if (!t) return e;
    const s = JSON.parse(t);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, l = kr(a.trackDensity) ? a.trackDensity : e.trackDensity;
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
        fr,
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
function Ei() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, t = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: t };
}
function zl(e, t) {
  const s = t?.leftHubActive ?? !0, a = t?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => mc()
  ), [o, l] = c.useState(() => Ei()), [f, v] = c.useState("none"), [p, h] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const q = () => {
      const j = e.current?.getBoundingClientRect(), W = Ei(), ie = j && Number.isFinite(j.width) && j.width > 0 ? Math.round(j.width) : W.width, ae = j && Number.isFinite(j.height) && j.height > 0 ? Math.round(j.height) : W.height;
      l(
        (te) => te.width === ie && te.height === ae ? te : { width: ie, height: ae }
      );
    };
    q(), window.addEventListener("resize", q);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((z) => {
      const j = z[0];
      if (!j) return;
      const { width: W, height: ie } = j.contentRect;
      if (W > 0 && ie > 0) {
        const ae = Math.round(W), te = Math.round(ie);
        l(
          (ne) => ne.width === ae && ne.height === te ? ne : { width: ae, height: te }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", q), R?.disconnect();
    };
  }, [e]);
  const g = c.useMemo(
    () => Cs(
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
  ), { bounds: b, leftHubWidth: k, rightDrawerWidth: C, timelineHeight: S } = g, I = i.trackDensity, A = yr[I], U = c.useCallback(
    (q) => {
      r((R) => {
        const z = q(R);
        return hc(z), z;
      });
    },
    []
  ), G = c.useCallback(
    (q) => {
      Number.isFinite(q) && U((R) => {
        const z = Cs(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), j = Wt(
          q,
          z.bounds.leftMin,
          z.bounds.leftMax
        ), W = s && a && R.rightDrawerWidth > z.rightDrawerWidth ? z.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === j && R.rightDrawerWidth === W ? R : { ...R, leftHubWidth: j, rightDrawerWidth: W };
      });
    },
    [o.width, o.height, s, a, U]
  ), Z = c.useCallback(() => {
    G(br);
  }, [G]), y = c.useCallback(
    (q) => {
      Number.isFinite(q) && U((R) => {
        const z = Cs(
          o.width,
          o.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), j = Wt(
          q,
          z.bounds.rightMin,
          z.bounds.rightMax
        ), W = s && a && R.leftHubWidth > z.leftHubWidth ? z.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === j && R.leftHubWidth === W ? R : { ...R, leftHubWidth: W, rightDrawerWidth: j };
      });
    },
    [o.width, o.height, s, a, U]
  ), B = c.useCallback(() => {
    y(gr);
  }, [y]), P = c.useCallback(
    (q) => {
      if (!Number.isFinite(q)) return;
      const R = Wt(
        q,
        b.timelineMin,
        b.timelineMax
      );
      U(
        (z) => z.timelineHeight === R ? z : { ...z, timelineHeight: R }
      );
    },
    [b.timelineMin, b.timelineMax, U]
  ), F = c.useCallback(() => {
    const q = Wt(
      vr,
      b.timelineMin,
      b.timelineMax
    );
    U((R) => ({ ...R, timelineHeight: q }));
  }, [b.timelineMin, b.timelineMax, U]), J = c.useCallback(
    (q) => {
      kr(q) && U(
        (R) => R.trackDensity === q ? R : { ...R, trackDensity: q }
      );
    },
    [U]
  ), w = c.useCallback(() => {
    v((q) => q === "preview" ? "none" : "preview");
  }, []), x = c.useCallback(() => {
    v((q) => q === "timeline" ? "none" : "timeline");
  }, []), E = c.useCallback(() => {
    v("none");
  }, []), N = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${C}px`,
      "--aio-timeline-height": `${S}px`,
      "--aio-track-row-height": `${A}px`
    }),
    [k, C, S, A]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: C,
    timelineHeight: S,
    trackDensity: I,
    trackRowHeight: A,
    bounds: b,
    expandedZone: f,
    isResizing: p,
    layoutStyle: N,
    setLeftHubWidth: G,
    resetLeftHubWidth: Z,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: B,
    setTimelineHeight: P,
    resetTimelineHeight: F,
    setTrackDensity: J,
    toggleExpandPreview: w,
    toggleExpandTimeline: x,
    restoreExpandedZone: E,
    setIsResizing: h
  };
}
const $i = 8, Ai = 10, rs = "data-ovs-preview-media-host";
function pc() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${rs}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(rs, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function ua(e, t, s, a) {
  e.setAttribute(t === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = pc();
  i && e.parentElement !== i && i.appendChild(e);
}
function fc(e) {
  const t = e.parentElement;
  t && (e.remove(), t.getAttribute(rs) === "true" && t.childElementCount === 0 && t.remove());
}
function zs(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Jn(e) {
  zs(e);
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
function Di(e, t) {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Jn(i.element), !0) : !1;
  }
  acquire(t, s, a, i) {
    const r = this.entries.find((h) => h.ownerId === t);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), Jn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ua(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(t);
    const o = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, g) => g.lastUsedSeq - h.lastUsedSeq);
    for (const h of o)
      h.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== h.id), Jn(h.element));
    const l = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, g) => g.lastUsedSeq - h.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = t, l.lastUsedSeq = ++this.seqCounter, zs(l.element), l.element.playbackRate = 1, ua(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? $i : Ai;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), ua(v, a, i?.clipId, i?.role);
    const p = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: v,
      ownerId: t,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(p), v.src = s, { entry: p, hit: !1, reusedSameOwner: !1 };
  }
  release(t) {
    const s = this.entries.find((a) => a.ownerId === t);
    if (s) {
      zs(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ua(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(t, s, a, i) {
    const r = this.entries.find((p) => p.kind === a && p.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((p) => p.id !== r.id), Jn(r.element);
      else {
        if (r.pinnedBy.add(t), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const p = Di(r.element, i);
          Math.abs(r.element.currentTime - p) > 0.05 && (r.element.currentTime = p);
        }
        return;
      }
    const o = a === "video" ? $i : Ai;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), ua(l, a, void 0, "lookahead");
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
        const p = Di(l, i);
        Math.abs(l.currentTime - p) > 2e-3 && (l.currentTime = p);
      }
    };
    l.onloadedmetadata = v, l.src = s, l.readyState >= 1 && v();
  }
  syncLookaheadPins(t) {
    const s = new Set(t.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && ua(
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
      i.url === t ? (Jn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(t) {
    const s = this.entries.findIndex((i) => i.ownerId === t);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Jn(a.element), !0) : !1;
  }
  pruneUnusedUrls(t) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !t.has(a.url) ? Jn(a.element) : s.push(a);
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
      Jn(t.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${rs}="true"]`).forEach((t) => t.remove());
  }
}
const Ie = new bc();
function Ks(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const Qn = /^ovs-media:\/\/local\/[a-f0-9]+$/, Nr = [400, 1200, 2500], gc = Nr.length;
function vc(e) {
  if (typeof e == "string")
    return Qn.test(e) ? { playbackUrl: e } : { playbackUrl: null, cause: "expired" };
  if (e && typeof e == "object") {
    const t = e, s = typeof t.playbackUrl == "string" && Qn.test(t.playbackUrl) ? t.playbackUrl : null, a = typeof t.cause == "string" ? t.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function qs(e, t, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, f] = c.useState({}), v = c.useRef({ invalidateFn: e, resolveFn: t });
  v.current = { invalidateFn: e, resolveFn: t };
  const p = c.useCallback(() => {
    for (const S of i.current.values())
      S.timer !== null && (clearTimeout(S.timer), S.timer = null), S.gen += 1, S.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, p();
  }), [p]), c.useEffect(() => {
    o.current !== a && (o.current = a, p(), f({}), s({}));
  }, [a, p, s]);
  const h = c.useCallback(
    (S) => {
      const I = /* @__PURE__ */ new Set();
      for (const A of S) {
        if (!A.uri) continue;
        const U = `${A.clipId}\0${A.uri}`;
        I.add(U);
        let G = i.current.get(U);
        G || (G = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(U, G)), A.url && Qn.test(A.url) && (G.lastNonEmptyUrl !== void 0 && G.lastNonEmptyUrl !== A.url ? G.autoRetryResolvedUrl === A.url ? (G.autoRetryResolvedUrl = void 0, G.lastNonEmptyUrl = A.url) : (G.timer !== null && (clearTimeout(G.timer), G.timer = null), G.gen += 1, G.attempt = 0, G.inFlight = !1, G.exhausted = !1, G.autoRetryResolvedUrl = void 0, G.lastNonEmptyUrl = A.url) : G.lastNonEmptyUrl === void 0 && (G.lastNonEmptyUrl = A.url));
      }
      for (const [A, U] of i.current.entries())
        I.has(A) || (U.timer !== null && (clearTimeout(U.timer), U.timer = null), U.gen += 1, U.inFlight = !1, i.current.delete(A));
    },
    []
  ), g = c.useCallback((S, I) => {
    if (!I) return !1;
    const A = i.current.get(`${S}\0${I}`);
    return A ? A.timer !== null || A.inFlight || A.exhausted : !1;
  }, []), b = c.useCallback((S, I) => {
    if (!I) return;
    const A = i.current.get(`${S}\0${I}`);
    A && (A.timer !== null && (clearTimeout(A.timer), A.timer = null), A.attempt = 0, A.inFlight = !1, A.exhausted = !1, A.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((S, I) => {
    if (!I) return;
    const A = i.current.get(`${S}\0${I}`);
    A && (A.timer !== null && (clearTimeout(A.timer), A.timer = null), A.gen += 1, A.attempt = 0, A.inFlight = !1, A.exhausted = !1, A.autoRetryResolvedUrl = void 0);
  }, []), C = c.useCallback(
    (S, I, A, U, G) => {
      if (!I) {
        G?.();
        return;
      }
      const Z = `${S}\0${I}`;
      let y = i.current.get(Z);
      if (y || (y = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(Z, y)), y.timer !== null || y.inFlight) return;
      if (y.exhausted || y.attempt >= gc) {
        y.exhausted = !0, G?.();
        return;
      }
      const { invalidateFn: B, resolveFn: P } = v.current;
      if (!B && !P) {
        y.exhausted = !0, G?.();
        return;
      }
      const F = Nr[y.attempt];
      y.attempt += 1;
      const J = y.gen;
      y.timer = setTimeout(() => {
        if (y.timer = null, !r.current || y.gen !== J) return;
        const { invalidateFn: w, resolveFn: x } = v.current, E = w ? w(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!E) {
          y.exhausted = !0, G?.();
          return;
        }
        y.inFlight = !0, E.then(
          (N) => {
            if (!r.current || y.gen !== J) return;
            y.inFlight = !1;
            const q = vc(N);
            if (q.playbackUrl) {
              y.autoRetryResolvedUrl = q.playbackUrl, (!U || !w) && s(
                (R) => R[A] === q.playbackUrl ? R : { ...R, [A]: q.playbackUrl }
              ), f((R) => ({ ...R, [S]: (R[S] ?? 0) + 1 }));
              return;
            }
            if (q.cause === "unauthorized") {
              y.exhausted = !0, G?.();
              return;
            }
            q.cause !== "transcoding" && C(S, I, A, U, G);
          },
          () => {
            !r.current || y.gen !== J || (y.inFlight = !1, C(S, I, A, U, G));
          }
        );
      }, F);
    },
    [s]
  );
  return {
    reloadNonces: l,
    syncSpecs: h,
    isRetryingOrExhausted: g,
    markSuccess: b,
    resetForManualRetry: k,
    scheduleRetry: C
  };
}
function Gs(e, t) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return t?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function xc(e) {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toUpperCase();
  return t.includes("UNAUTHORIZED") || t.includes("SANDBOX_VIOLATION") || t.includes("INVALID_FILE_PATH") || t.includes("EACCES") || t.includes("EPERM") ? "unauthorized" : t.includes("ENOENT") || t.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function Fi(e) {
  const t = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function Cr(e, t, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && t?.({ status: "playing" });
      },
      (a) => {
        s && t?.(Fi(a));
      }
    );
  } catch (a) {
    s && t?.(Fi(a));
  }
}
function Xs(e, t) {
  return e ? ge(e.sourceRange.startTime) + Math.min(Math.max(0, ge(e.sourceRange.duration) - 1e-3), Math.max(0, t)) : 0;
}
function Oi(e, t, s, a, i, r, o, l, f, v = !1, p) {
  const h = `decoded_${c.useId()}`, g = Ks(e) ? e.mediaRef.uri : void 0, b = e?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [C, S] = c.useState(), I = k ?? (C?.uri === g && C?.projectFilePath === f ? C?.url : void 0), [A, U] = c.useState(), G = c.useRef(null), Z = Xs(e, t), y = p?.volume ?? 1, B = p?.onAudioStatus, P = p?.retrySignal ?? 0, F = p?.mediaReloadSignal ?? 0, J = p?.suppressAutoResolve === !0, w = p?.zeroCopy === !0, x = c.useRef({
    sourceTime: Z,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: B,
    onReadyChange: p?.onReadyChange,
    onFrameAvailable: p?.onFrameAvailable,
    onError: p?.onError,
    onGetImageDataCall: p?.onGetImageDataCall,
    liveHandleRef: p?.liveHandleRef,
    clipId: e?.id
  });
  return x.current = {
    sourceTime: Z,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: B,
    onReadyChange: p?.onReadyChange,
    onFrameAvailable: p?.onFrameAvailable,
    onError: p?.onError,
    onGetImageDataCall: p?.onGetImageDataCall,
    liveHandleRef: p?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (Ie.retainConsumer(), () => {
    Ie.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || k || !l || J) return;
    let E = !0;
    return l(g).then((N) => {
      if (E) {
        if (!N || !Qn.test(N)) {
          S(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: g,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        S({ uri: g, url: N, projectFilePath: f });
      }
    }).catch((N) => {
      E && (S(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: g,
        kind: b ? "image" : "video",
        cause: xc(N),
        message: N instanceof Error ? N.message : String(N)
      }));
    }), () => {
      E = !1;
    };
  }, [g, k, l, f, J, b]), c.useEffect(() => {
    if (!I || !Qn.test(I)) {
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
      const te = new Image();
      if (te.crossOrigin = "anonymous", w) {
        let V = !1;
        const fe = () => {
          V || te.naturalWidth > 0 && te.naturalHeight > 0 && (V = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: te,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: te,
          ready: !1
        }), te.onload = fe, te.onerror = () => {
          S(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), te.src = I, te.complete && te.naturalWidth > 0 && fe(), () => {
          te.onload = null, te.onerror = null, te.removeAttribute("src"), x.current.liveHandleRef?.current?.element === te && (x.current.liveHandleRef.current = null);
        };
      }
      const ne = document.createElement("canvas");
      ne.width = i, ne.height = r;
      const pe = ne.getContext("2d", { willReadFrequently: !0 });
      return pe ? (te.onload = () => {
        const V = te.naturalWidth, fe = te.naturalHeight;
        if (!V || !fe) return;
        const Me = Math.min(i / V, r / fe);
        v ? pe.clearRect(0, 0, i, r) : (pe.fillStyle = "#000", pe.fillRect(0, 0, i, r)), pe.drawImage(te, (i - V * Me) / 2, (r - fe * Me) / 2, V * Me, fe * Me), x.current.onGetImageDataCall?.(), U({ url: I, frame: pe.getImageData(0, 0, i, r) });
      }, te.onerror = () => {
        S(void 0), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
      }, te.src = I, () => {
        te.onload = null, te.onerror = null, te.removeAttribute("src");
      }) : void 0;
    }
    const { entry: E } = Ie.acquire(h, I, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), N = E.element;
    if (G.current = N, w) {
      let te = !1;
      const ne = (V = !1) => {
        const fe = N.readyState >= 2 && !N.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: N,
          ready: fe
        }), fe && !te && (te = !0, x.current.onReadyChange?.(!0)), V && fe && x.current.onFrameAvailable?.();
      }, pe = () => {
        ne(!0), x.current.playing && N.paused && jt(N, x.current);
      };
      return N.onloadedmetadata = () => {
        jt(N, x.current, !0), ne(!1);
      }, N.onloadeddata = pe, N.oncanplay = pe, N.onseeked = () => ne(!0), N.onerror = () => {
        te = !1, Ie.evictByUrl(I), S(void 0), x.current.liveHandleRef?.current?.element === N && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
      }, jt(N, x.current, !0), ne(!1), te || x.current.onReadyChange?.(!1), () => {
        G.current = null, x.current.liveHandleRef?.current?.element === N && (x.current.liveHandleRef.current = null), Ie.release(h), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const q = document.createElement("canvas");
    q.width = i, q.height = r;
    const R = q.getContext("2d", { willReadFrequently: !0 });
    if (!R) {
      Ie.release(h);
      return;
    }
    const z = (te, ne, pe) => {
      if (!ne || !pe) return;
      const V = Math.min(i / ne, r / pe);
      v ? R.clearRect(0, 0, i, r) : (R.fillStyle = "#000", R.fillRect(0, 0, i, r)), R.drawImage(te, (i - ne * V) / 2, (r - pe * V) / 2, ne * V, pe * V), x.current.onGetImageDataCall?.(), U({ url: I, frame: R.getImageData(0, 0, i, r) });
    };
    let j;
    const W = () => {
      !N.seeking && N.readyState >= 2 && (z(N, N.videoWidth, N.videoHeight), x.current.onFrameAvailable?.());
    }, ie = () => {
      G.current === N && (W(), j = N.requestVideoFrameCallback(ie));
    }, ae = () => {
      x.current.playing && N.paused && jt(N, x.current);
    };
    return N.onloadedmetadata = () => jt(N, x.current, !0), N.onloadeddata = () => {
      W(), ae();
    }, N.oncanplay = () => {
      W(), ae();
    }, N.onseeked = W, N.onerror = () => {
      Ie.evictByUrl(I), S(void 0), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
    }, N.requestVideoFrameCallback ? j = N.requestVideoFrameCallback(ie) : N.ontimeupdate = W, jt(N, x.current, !0), N.readyState >= 2 && W(), () => {
      G.current = null, j !== void 0 && N.cancelVideoFrameCallback(j), Ie.release(h), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [h, I, b, i, r, v, w, F]), c.useEffect(() => {
    G.current && (e?.id && ua(G.current, "video", e.id, v ? "overlay" : "primary"), w && x.current.liveHandleRef?.current?.element === G.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: e?.id,
      ready: G.current.readyState >= 2
    }), jt(G.current, x.current));
  }, [I, e?.id, Z, s, a, y, P, v, w]), w ? void 0 : A?.url === I ? A?.frame : void 0;
}
function yc(e, t, s, a, i, r = !0, o, l, f, v) {
  const p = c.useId(), [h, g] = c.useState({}), b = qs(
    f,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), C = c.useRef(/* @__PURE__ */ new Map()), S = c.useRef({ playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  S.current = { playing: t, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ie.retainConsumer(), () => {
    Ie.releaseConsumer();
  }), []);
  const I = r ? e.map((y) => {
    const B = Ks(y.clip) ? y.clip.mediaRef.uri : Gs(y.clip, s), P = `${i ?? ""}::${B ?? ""}`, F = B ? s?.[B] ?? h[P] : void 0, J = Xs(y.clip, y.sourceOffset), w = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: B, cacheKey: P, url: F, sourceTime: J, reloadNonce: w };
  }) : [], A = I.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(I);
  }, [A, b.syncSpecs]);
  const U = I.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !U) return;
    let y = !0;
    for (const B of I) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: P, cacheKey: F } = B;
      a(P).then((J) => {
        !y || !J || g((w) => w[F] === J ? w : { ...w, [F]: J });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [a, U]);
  const G = I.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|"), Z = () => {
    const y = [];
    for (const B of I) {
      const P = C.current.get(B.clip.id);
      P && y.push({
        clipId: B.clip.id,
        url: P.url,
        kind: P.kind,
        element: P.element,
        ready: P.ready
      });
    }
    k.current = y;
  };
  return c.useEffect(() => {
    const y = C.current, B = /* @__PURE__ */ new Set();
    for (const P of I) {
      if (!P.url || !Qn.test(P.url)) continue;
      B.add(P.clip.id);
      const F = y.get(P.clip.id);
      if (F && F.url === P.url && F.reloadNonce === P.reloadNonce) {
        F.sync(P.sourceTime, S.current.playing);
        continue;
      }
      F && (F.cleanup(), y.delete(P.clip.id));
      const { url: J, clip: w, uri: x, cacheKey: E, reloadNonce: N } = P, q = w.mediaRef.kind === "image", R = `overlay_zc_${p}_${w.id}`;
      if (q) {
        const z = new Image();
        z.crossOrigin = "anonymous";
        const j = {
          ownerId: R,
          url: J,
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
          z.naturalWidth > 0 && z.naturalHeight > 0 && (b.markSuccess(w.id, x), j.ready = !0, Z(), S.current.onAnyReady?.());
        }, z.onerror = () => {
          j.ready = !1, b.scheduleRetry(w.id, x, E, !!(x && s?.[x]));
        }, y.set(w.id, j), z.src = J, z.complete && z.naturalWidth > 0 && (b.markSuccess(w.id, x), j.ready = !0, S.current.onAnyReady?.());
      } else {
        const { entry: z } = Ie.acquire(R, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), j = z.element;
        let W = { sourceTime: P.sourceTime, playing: S.current.playing, muted: !0 };
        const ie = {
          ownerId: R,
          url: J,
          reloadNonce: N,
          kind: "video",
          element: j,
          ready: j.readyState >= 2,
          sync: (ne, pe) => {
            W = { sourceTime: ne, playing: pe, muted: !0 }, jt(j, W);
          },
          cleanup: () => {
            Ie.release(R);
          }
        }, ae = (ne = !1) => {
          const pe = j.readyState >= 2 && !j.seeking, V = ie.ready;
          ie.ready = pe, pe && (b.markSuccess(w.id, x), Z(), V || S.current.onAnyReady?.(), ne && S.current.onFrameAvailable?.()), W.playing && j.paused && jt(j, W);
        }, te = () => ae(!0);
        j.onloadedmetadata = () => {
          jt(j, W, !0), ae(!1);
        }, j.onloadeddata = te, j.oncanplay = te, j.onseeked = te, j.onerror = () => {
          ie.ready = !1, Ie.evictByUrl(J), b.scheduleRetry(w.id, x, E, !!(x && s?.[x]));
        }, y.set(w.id, ie), jt(j, W, !0);
      }
    }
    for (const [P, F] of y.entries())
      B.has(P) || (F.cleanup(), y.delete(P));
    Z();
  }, [G, r]), c.useEffect(() => {
    for (const y of I)
      C.current.get(y.clip.id)?.sync(y.sourceTime, t);
    Z();
  }, [t, e, G]), c.useEffect(() => () => {
    for (const y of C.current.values())
      y.cleanup();
    C.current.clear(), k.current = [];
  }, []), k;
}
function kc(e, t, s, a, i, r, o, l, f, v) {
  const p = c.useId(), [h, g] = c.useState({}), b = qs(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [k, C] = c.useState({}), S = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  I.current = { playing: t, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Ie.retainConsumer(), () => {
    Ie.releaseConsumer();
  }), []);
  const A = e.map((y) => {
    const B = Ks(y.clip) ? y.clip.mediaRef.uri : Gs(y.clip, i), P = `${o ?? ""}::${B ?? ""}`, F = B ? i?.[B] ?? h[P] : void 0, J = Xs(y.clip, y.sourceOffset), w = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: B, cacheKey: P, url: F, sourceTime: J, reloadNonce: w };
  }), U = A.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(A);
  }, [U, b.syncSpecs]);
  const G = A.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !G) return;
    let y = !0;
    for (const B of A) {
      if (!B.uri || B.url || b.isRetryingOrExhausted(B.clipId, B.uri)) continue;
      const { uri: P, cacheKey: F } = B;
      r(P).then((J) => {
        !y || !J || g((w) => w[F] === J ? w : { ...w, [F]: J });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [r, G]);
  const Z = A.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const y = S.current, B = /* @__PURE__ */ new Set();
    for (const P of A) {
      if (!P.url || !Qn.test(P.url)) continue;
      B.add(P.clip.id);
      const F = y.get(P.clip.id);
      if (F && F.url === P.url && F.reloadNonce === P.reloadNonce) {
        F.sync(P.sourceTime, I.current.playing);
        continue;
      }
      F && (F.cleanup(), y.delete(P.clip.id));
      const { url: J, clip: w, uri: x, cacheKey: E, reloadNonce: N } = P, q = w.mediaRef.kind === "image", R = document.createElement("canvas");
      R.width = s, R.height = a;
      const z = R.getContext("2d", { willReadFrequently: !0 });
      if (!z) continue;
      const j = (W, ie, ae) => {
        if (!ie || !ae) return;
        const te = Math.min(s / ie, a / ae);
        z.clearRect(0, 0, s, a), z.drawImage(W, (s - ie * te) / 2, (a - ae * te) / 2, ie * te, ae * te), I.current.onGetImageDataCall?.();
        const ne = z.getImageData(0, 0, s, a);
        C((pe) => ({ ...pe, [w.id]: ne }));
      };
      if (q) {
        const W = new Image();
        W.crossOrigin = "anonymous", W.onload = () => {
          b.markSuccess(w.id, x), j(W, W.naturalWidth, W.naturalHeight);
        }, W.onerror = () => {
          b.scheduleRetry(w.id, x, E, !!(x && i?.[x]));
        }, W.src = J, y.set(w.id, {
          url: J,
          reloadNonce: N,
          sync: () => {
          },
          cleanup: () => {
            W.onload = null, W.onerror = null, W.removeAttribute("src");
          }
        });
      } else {
        const W = `overlay_rgba_${p}_${w.id}`, { entry: ie } = Ie.acquire(W, J, "video", {
          clipId: w.id,
          role: "overlay"
        }), ae = ie.element;
        let te = { sourceTime: P.sourceTime, playing: I.current.playing, muted: !0 }, ne;
        const pe = () => {
          !ae.seeking && ae.readyState >= 2 && (b.markSuccess(w.id, x), j(ae, ae.videoWidth, ae.videoHeight));
        }, V = () => {
          y.has(w.id) && (pe(), ne = ae.requestVideoFrameCallback(V));
        };
        ae.onloadedmetadata = () => jt(ae, te, !0), ae.onloadeddata = pe, ae.oncanplay = pe, ae.onseeked = pe, ae.onerror = () => {
          Ie.evictByUrl(J), b.scheduleRetry(w.id, x, E, !!(x && i?.[x]));
        }, ae.requestVideoFrameCallback ? ne = ae.requestVideoFrameCallback(V) : ae.ontimeupdate = pe, jt(ae, te, !0), ae.readyState >= 2 && pe(), y.set(w.id, {
          url: J,
          reloadNonce: N,
          sync: (fe, Me) => {
            te = { sourceTime: fe, playing: Me, muted: !0 }, jt(ae, te);
          },
          cleanup: () => {
            ne !== void 0 && ae.cancelVideoFrameCallback(ne), Ie.release(W);
          }
        });
      }
    }
    for (const [P, F] of y.entries())
      B.has(P) || (F.cleanup(), y.delete(P), C((J) => {
        if (!(P in J)) return J;
        const w = { ...J };
        return delete w[P], w;
      }));
  }, [Z, s, a]), c.useEffect(() => {
    for (const y of A)
      S.current.get(y.clip.id)?.sync(y.sourceTime, t);
  }, [t, e, Z]), c.useEffect(() => () => {
    for (const y of S.current.values())
      y.cleanup();
    S.current.clear();
  }, []), k;
}
function Nc(e, t, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), p = qs(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [h, g] = c.useState({}), b = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: t }), C = c.useRef(r);
  C.current = r, c.useEffect(() => (Ie.retainConsumer(), () => {
    Ie.releaseConsumer();
  }), []);
  const S = e.map((w) => {
    const x = Gs(w.clip, s), E = `${i ?? ""}::${x ?? ""}`, N = x ? s?.[x] ?? f[E] : void 0, q = p.reloadNonces[w.clip.id] ?? 0;
    return {
      clipId: w.clip.id,
      uri: x,
      cacheKey: E,
      url: N,
      reloadNonce: q,
      sourceTimeSec: w.sourceTimeSec,
      elementVolume: w.elementVolume
    };
  });
  k.current = { clips: S, playing: t };
  const I = S.map((w) => `${w.clipId}:${w.uri ?? ""}:${w.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(S);
  }, [I, p.syncSpecs]);
  const A = c.useCallback((w, x) => {
    g((E) => {
      const N = E[w];
      return N?.status === x.status && N?.message === x.message ? E : { ...E, [w]: x };
    });
  }, []), U = S.filter((w) => w.uri && !w.url && !p.isRetryingOrExhausted(w.clipId, w.uri)).map((w) => w.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !U) return;
    let w = !0;
    for (const x of S) {
      if (!x.uri || x.url || p.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: E, cacheKey: N } = x;
      a(E).then((q) => {
        !w || !q || v((R) => R[N] === q ? R : { ...R, [N]: q });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [a, U]);
  const G = S.map((w) => `${w.clipId}:${w.url ?? ""}:${w.reloadNonce}`).join("|"), Z = S.map((w) => `${w.clipId}:${w.sourceTimeSec.toFixed(3)}:${w.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const w = b.current, x = /* @__PURE__ */ new Set();
    for (const E of k.current.clips) {
      if (!E.url || !Qn.test(E.url)) continue;
      x.add(E.clipId);
      let N = w.get(E.clipId);
      if (N && (N.url !== E.url || N.reloadNonce !== E.reloadNonce) && (Ie.release(N.ownerId), w.delete(E.clipId), N = void 0), !N) {
        const q = `audio_${l}_${E.clipId}`, { entry: R } = Ie.acquire(q, E.url, "audio", {
          clipId: E.clipId
        }), z = R.element, j = E.clipId, W = (pe) => {
          const V = k.current.clips.find((fe) => fe.clipId === j);
          V && Is(
            z,
            V.sourceTimeSec,
            V.elementVolume,
            k.current.playing,
            pe,
            (fe) => A(j, fe)
          );
        }, ie = E.url, ae = E.uri, te = E.cacheKey, ne = () => {
          p.markSuccess(j, ae), k.current.playing && z.paused ? W(!1) : k.current.playing || A(j, { status: "idle" });
        };
        z.onloadedmetadata = () => W(!0), z.onloadeddata = ne, z.oncanplay = ne, z.onerror = () => {
          Ie.evictByUrl(ie), A(j, { status: "error", message: "音频加载失败，请检查素材文件" }), p.scheduleRetry(j, ae, te, !!(ae && s?.[ae]), () => {
            A(j, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, W(!0), N = { url: E.url, reloadNonce: E.reloadNonce, ownerId: q, element: z }, w.set(E.clipId, N);
      }
    }
    for (const [E, N] of w.entries())
      x.has(E) || (Ie.release(N.ownerId), w.delete(E));
    g((E) => {
      let N = !1;
      const q = {};
      for (const R of x)
        E[R] && (q[R] = E[R]);
      for (const R of Object.keys(E))
        x.has(R) || (N = !0);
      return N ? q : E;
    });
  }, [G, l, A]), c.useEffect(() => {
    for (const w of k.current.clips) {
      const x = b.current.get(w.clipId);
      x && Is(
        x.element,
        w.sourceTimeSec,
        w.elementVolume,
        t,
        !1,
        (E) => A(w.clipId, E)
      );
    }
  }, [G, t, Z, A]), c.useEffect(() => () => {
    for (const w of b.current.values())
      Ie.release(w.ownerId);
    b.current.clear();
  }, []);
  const y = c.useCallback(() => {
    for (const [w, x] of b.current.entries()) {
      const E = k.current.clips.find((N) => N.clipId === w);
      E && (p.resetForManualRetry(w, E.uri), E.uri && x.element.error && (Ie.evictByUrl(x.url), C.current?.(E.uri, { forceRefresh: !0 })), Is(
        x.element,
        E.sourceTimeSec,
        E.elementVolume,
        k.current.playing,
        !1,
        (N) => A(w, N)
      ));
    }
  }, [A, p.resetForManualRetry]), B = Object.values(h), P = B.find((w) => w.status === "error");
  if (P) return { ...P, retryAudioPlayback: y };
  const F = B.find((w) => w.status === "blocked");
  return F ? { ...F, retryAudioPlayback: y } : {
    status: t && B.some((w) => w.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: y
  };
}
function Is(e, t, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = o <= 0, e.volume = o, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
    Number.isFinite(f) && (!a || i || !e.seeking) && Math.abs(e.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = f);
  }
  a && e.paused ? Cr(e, r, o > 0) : a && !e.paused && r?.({ status: "playing" });
}
function jt(e, { sourceTime: t, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const l = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : t, f = Math.min(Math.max(0, t), l);
  Number.isFinite(f) && (!s || o || !e.seeking) && Math.abs(e.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (e.currentTime = f), s && e.paused ? Cr(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const Cc = 16;
function Ll({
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
  onResize: p,
  onResizeEnd: h,
  onReset: g
}) {
  const [b, k] = c.useState(!1), C = c.useRef(null), S = c.useRef(null), I = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: p,
    onResizeEnd: h
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: t,
    onResize: p,
    onResizeEnd: h
  };
  const A = c.useCallback(() => {
    const Z = C.current;
    if (Z) {
      if (C.current = null, S.current = null, Z.cleanup(), Z.captureElement && typeof Z.captureElement.releasePointerCapture == "function")
        try {
          Z.captureElement.releasePointerCapture(Z.pointerId);
        } catch {
        }
      k(!1), I.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    A();
  }, [A]);
  const U = (Z) => {
    if (typeof Z.button == "number" && Z.button !== 0) return;
    Z.preventDefault(), Z.stopPropagation(), A();
    const y = Z.currentTarget, B = Z.pointerId;
    if (S.current = B, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(B);
      } catch {
      }
    const P = t === "vertical" ? Z.clientX : Z.clientY, F = a, J = (x) => {
      const E = x;
      if (S.current !== null && typeof E.pointerId == "number" && E.pointerId !== S.current)
        return;
      const N = I.current, q = N.orientation === "vertical" ? E.clientX : E.clientY;
      if (!Number.isFinite(q)) return;
      const R = q - P, z = N.reverseDelta ? -R : R, j = Math.max(
        N.min,
        Math.min(Math.max(N.min, N.max), Math.round(F + z))
      );
      N.onResize(j);
    }, w = (x) => {
      x.type !== "blur" && S.current !== null && typeof x.pointerId == "number" && x.pointerId !== S.current || A();
    };
    typeof window < "u" && (window.addEventListener("pointermove", J), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), C.current = {
      startPos: P,
      startValue: F,
      pointerId: Z.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", J), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, k(!0), v?.();
  }, G = (Z) => {
    let y = 0;
    if (t === "vertical" ? Z.key === "ArrowRight" ? y = 1 : Z.key === "ArrowLeft" && (y = -1) : Z.key === "ArrowDown" ? y = 1 : Z.key === "ArrowUp" && (y = -1), y === 0) return;
    Z.preventDefault();
    const B = (o ? -y : y) * l, P = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + B))
    );
    p(P);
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
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${t === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: U,
      onKeyDown: G,
      onDoubleClick: (Z) => {
        Z.preventDefault(), Z.stopPropagation(), g();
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
  const s = t?.status ?? "not_connected", a = t?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = t?.branch || "main", o = t?.pendingChangeSummary?.length ?? 0, l = t?.behindCount ?? 0, f = t?.aheadCount ?? 0, v = !!t?.diverged;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: v ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : l > 0 ? e === "zh-CN" ? `${i} · 云端有新版本` : `${i} · Cloud Updates` : `${i} · ${r}`,
        dotClass: v || l > 0 ? "dot-warn" : "dot-ok",
        title: a
      } : {
        label: e === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: o > 0 ? `${i} · ${o} 待同步` : v ? e === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : f > 0 ? e === "zh-CN" ? `${i} · ${f} 待上传` : `${i} · ${f} Ahead` : `${i} · 待同步`,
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
  orcaConnection: f,
  orcaHostProbe: v,
  activeBotCount: p,
  pendingProposalCount: h,
  pendingNeedsMeCount: g = 0,
  githubBinding: b,
  orcaPopoverOpen: k,
  githubPopoverOpen: C,
  systemPopoverOpen: S,
  projectMenuOpen: I = !1,
  onRenameProject: A,
  onToggleProjectMenu: U,
  onToggleOrcaPopover: G,
  onToggleGitHubPopover: Z,
  onToggleSplitCompare: y,
  onTogglePluginProposals: B,
  onOpenExportModal: P,
  onToggleLocale: F,
  onToggleSystemPopover: J
}) {
  const [w, x] = c.useState(!1), [E, N] = c.useState(t), q = () => {
    x(!1);
    const ie = E.trim();
    ie && ie !== t ? A(ie) : N(t);
  }, R = Ic(v, f), z = Sc(
    s,
    v,
    f,
    p,
    h,
    g
  ), j = wc(s, b), W = h + g;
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
              value: E,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ie) => N(ie.target.value),
              onBlur: q,
              onKeyDown: (ie) => {
                ie.key === "Enter" && q(), ie.key === "Escape" && (N(t), x(!1));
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
              className: `aio-pill-btn aio-open-project-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: U,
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
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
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
              children: /* @__PURE__ */ n.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${W})` : `Proposals / Needs Me (${W})` })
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
              className: `aio-icon-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: J,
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
                /* @__PURE__ */ n.jsx("span", { className: `aio-status-dot ${R}`, "aria-hidden": "true" }),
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
              title: j.title,
              onClick: Z,
              children: [
                /* @__PURE__ */ n.jsx(_c, {}),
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
              onClick: F,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ n.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: J,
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
  onDeleteTimeline: f,
  onImportProjectAsTimeline: v,
  onMultiAspectReframe: p,
  reframingTimeline: h = !1,
  onScoreTimelineSfx: g,
  scoringTimelineSfx: b = !1
}) {
  const k = Rs(s), C = Es(s), [S, I] = c.useState(null), [A, U] = c.useState(""), G = c.useRef(!1), Z = (F) => {
    l && (G.current = !1, I(F.id), U(F.name));
  }, y = (F) => {
    if (G.current) return;
    G.current = !0;
    const J = A.trim();
    I(null), J && J !== F.name && l && l(F.id, J);
  }, B = () => {
    G.current || (G.current = !0, I(null));
  }, P = k.length > 1 && !!f;
  return /* @__PURE__ */ n.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": t === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ n.jsx("div", { className: "aio-timeline-tabs-scroll", children: k.map((F) => {
          const J = F.id === C, w = S === F.id, x = Ec(F), E = Rc(F.settings.width, F.settings.height);
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": J,
              tabIndex: 0,
              className: `aio-tl-tab ${J ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${F.id}`,
              onClick: () => {
                w || i?.(F.id);
              },
              onKeyDown: (N) => {
                !w && (N.key === "Enter" || N.key === " ") && (N.preventDefault(), i?.(F.id));
              },
              onDoubleClick: (N) => {
                N.stopPropagation(), Z(F);
              },
              children: [
                w ? /* @__PURE__ */ n.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${F.id}`,
                    value: A,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (N) => N.stopPropagation(),
                    onChange: (N) => U(N.target.value),
                    onBlur: () => y(F),
                    onKeyDown: (N) => {
                      N.key === "Enter" ? (N.preventDefault(), y(F)) : N.key === "Escape" && (N.preventDefault(), N.stopPropagation(), B());
                    }
                  }
                ) : /* @__PURE__ */ n.jsx("span", { className: "aio-tl-tab-name", title: `${F.name} (${E}, ${F.settings.fps}fps)`, children: F.name }),
                /* @__PURE__ */ n.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  E,
                  " · ",
                  x.toFixed(1),
                  "s"
                ] }),
                l && !w && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${F.id}`,
                    title: t === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": t === "zh-CN" ? `重命名 ${F.name}` : `Rename ${F.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), Z(F);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${F.id}`,
                    title: t === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": t === "zh-CN" ? `复制 ${F.name}` : `Duplicate ${F.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), o(F.id);
                    },
                    children: "⧉"
                  }
                ),
                P && /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${F.id}`,
                    title: t === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": t === "zh-CN" ? `删除 ${F.name}` : `Delete ${F.name}`,
                    onClick: (N) => {
                      N.stopPropagation(), f?.(F.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            F.id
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
          p && /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: h,
              onClick: p,
              children: h ? t === "zh-CN" ? "重构中…" : "Reframing…" : t === "zh-CN" ? "多画幅" : "Multi-Aspect"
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
  ), [f, v] = c.useState(0), p = a ?? o, h = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
    () => s ? [] : nc(e, t?.current, p),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, p, t, f, s]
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
        const C = b.actionBubbleZh.startsWith("✓"), S = !h && !C, I = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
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
              transition: h ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: h ? "auto" : "transform"
            },
            children: [
              S && /* @__PURE__ */ n.jsx(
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
const Ac = 8, Oa = 0.05, Ss = 184;
function Bi(e) {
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
  const s = Math.max(1, Yn(e, t)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const o = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function zc(e, t) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, t)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Pi(e) {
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
const Lc = (e) => () => {
};
function Js(e, t, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    t ?? Lc,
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
  const l = Js(t, s, a);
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
        onChange: (f) => o(hn(Number(f.target.value), r))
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
  const o = Js(t, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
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
  const r = Js(t, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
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
  botPresence: p,
  botActions: h,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: C,
  isPlaying: S = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: A = !1,
  onFlushBotChoreography: U,
  canUndo: G = !1,
  canRedo: Z = !1,
  lastTimelineError: y = null,
  nowMs: B,
  onSelectClip: P,
  onScrubPlayhead: F,
  onSplitAtPlayhead: J,
  onSplitClipAtFrame: w,
  onMoveClip: x,
  onTrimClip: E,
  onRippleDeleteClip: N,
  onCloseTrackGaps: q,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: z,
  onToggleTrackMute: j,
  onToggleTrackLock: W,
  onAddVideoTrack: ie,
  onAddAudioTrack: ae,
  onInsertMediaClip: te,
  onUpsertSubtitleCue: ne,
  onUndo: pe,
  onRedo: V,
  onBeginTimelineTransaction: fe,
  onEndTimelineTransaction: Me,
  trackDensity: ke,
  onChangeTrackDensity: ve,
  isExpanded: Fe = !1,
  onToggleExpand: ea,
  onSwitchTimeline: wn,
  onCreateTimeline: Bn,
  onDuplicateTimeline: Sa,
  onRenameTimeline: ha,
  onDeleteTimeline: et,
  onImportProjectAsTimeline: ta,
  importingTimelineProject: Pn = !1,
  onCutDeadAir: zn,
  cuttingDeadAir: vt = !1,
  onMultiAspectReframe: Mn,
  reframingTimeline: jn = !1,
  onScoreTimelineSfx: _n,
  scoringTimelineSfx: pn = !1
}) {
  const [tt, _t] = c.useState("select"), [xt, tn] = c.useState(!0), [Ye, fn] = c.useState(1), [ut, wa] = c.useState("standard"), nn = ke ?? ut, Ma = c.useCallback(
    (m) => {
      ve ? ve(m) : wa(m);
    },
    [ve]
  ), an = c.useCallback((m) => {
    if (!Number.isFinite(m)) return 1;
    const _ = Math.max(ya, Math.min(ka, m)), T = Math.round(_ / Oa) * Oa, O = Math.max(ya, Math.min(ka, T));
    return Number(O.toFixed(2));
  }, []), [na, aa] = c.useState(!1), [Ut, Zt] = c.useState(null), [mt, Tt] = c.useState(
    null
  ), [Ee, Be] = c.useState(null), [Vt, Xe] = c.useState(null), [yt, nt] = c.useState(null), [sn, pa] = c.useState(
    () => B ?? Date.now()
  ), Rt = c.useRef(null), je = c.useRef(null), Tn = c.useRef(null), kt = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), Ln = c.useRef({ zoom: 1, displayTotalFrames: 1 }), bn = c.useRef(null), Et = c.useRef(null), Ze = c.useRef(null);
  Ze.current = Ee;
  const He = c.useRef(null);
  He.current = Vt;
  const Pe = c.useRef(
    Dc()
  ), Qe = c.useRef(null), ze = c.useRef(null), sa = B ?? sn;
  c.useEffect(() => {
    if (B !== void 0 || p.length === 0) return;
    pa(Date.now());
    const m = setInterval(() => {
      pa(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [B, p]), c.useEffect(() => () => {
    Qe.current?.dispose(), Qe.current = null, bn.current && clearTimeout(bn.current), Et.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Et.current);
  }, []);
  const ht = c.useCallback((m) => {
    nt(m), bn.current && clearTimeout(bn.current), bn.current = setTimeout(() => {
      nt(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!y) {
      ze.current = null;
      return;
    }
    y !== ze.current && (ze.current = y, ht(y));
  }, [y, ht]);
  const xe = i.settings.fps, Kt = Do(i, 15), $e = Ye < 1 ? Math.max(Kt, Math.round(Kt / Ye)) : Kt, $t = c.useMemo(
    () => r.reduce((m, _) => m + _.clips.length, 0),
    [r]
  ) === 0, Rn = c.useMemo(
    () => Oc(r, a),
    [r, a]
  ), at = c.useMemo(() => Fo(i), [i]), rn = c.useMemo(
    () => at.filter((m) => m.isDownbeat).map((m) => m.frame),
    [at]
  ), En = c.useMemo(
    () => Zr(i),
    [i]
  ), on = c.useMemo(
    () => Oo($e, xe, Ye),
    [$e, xe, Ye]
  );
  Ln.current = { zoom: Ye, displayTotalFrames: $e };
  const At = c.useCallback(
    (m, _) => {
      const T = m.getBoundingClientRect(), O = Rt.current?.getBoundingClientRect() ?? null, se = m.scrollLeft, le = m.clientWidth > 0 ? m.clientWidth : T.width, ee = O && O.width > 0 ? Math.max(0, O.left - T.left + se) : Ss, ue = O && O.width > 0 ? O.width : m.scrollWidth > ee ? m.scrollWidth - ee : le > ee ? Math.max(
        1,
        (_ > 1 ? le * _ : le) - ee
      ) : 0, X = m.scrollWidth > le ? m.scrollWidth - le : _ > 1 && le > 0 ? Math.max(0, Math.round(le * _) - le) : 0;
      return {
        scrollRect: T,
        rulerRect: O,
        oldScrollLeft: se,
        viewportWidth: le,
        gutterWidth: ee,
        trackWidth: ue,
        maxScrollLeft: X
      };
    },
    []
  ), Hn = c.useCallback(
    (m) => {
      const _ = je.current;
      if (!_) return;
      const T = Ln.current, O = At(_, T.zoom);
      if (O.trackWidth <= 0) return;
      let se;
      if (typeof m == "number" && Number.isFinite(m))
        se = m;
      else {
        const X = Math.min(
          100,
          Math.max(0, kt().value / Math.max(1, T.displayTotalFrames) * 100)
        ), me = O.scrollRect.left + O.gutterWidth - O.oldScrollLeft + X / 100 * O.trackWidth, Se = O.scrollRect.left + O.gutterWidth, Le = O.scrollRect.left + O.viewportWidth;
        me >= Se && me <= Le ? se = me : se = Se + Math.max(0, Le - Se) / 2;
      }
      const le = se - O.scrollRect.left - O.gutterWidth, ue = (O.oldScrollLeft + le) / O.trackWidth * Math.max(1, T.displayTotalFrames);
      Tn.current = {
        anchorFrame: ue,
        anchorViewportOffset: le,
        gutterWidth: O.gutterWidth
      };
    },
    [At, kt]
  ), Nt = c.useCallback(
    (m, _) => {
      Tn.current || Hn(_), fn((T) => {
        const O = typeof m == "function" ? m(T) : m;
        return an(O);
      });
    },
    [Hn, an]
  );
  c.useLayoutEffect(() => {
    const m = Tn.current;
    if (!m) return;
    Tn.current = null;
    const _ = je.current;
    if (!_) return;
    const T = At(_, Ye);
    if (T.trackWidth <= 0) return;
    const se = m.anchorFrame / Math.max(1, $e) * T.trackWidth - m.anchorViewportOffset, le = Math.max(
      0,
      Math.min(T.maxScrollLeft, Math.round(se))
    );
    _.scrollLeft = le;
  }, [Ye, $e, At]), c.useEffect(() => {
    const m = je.current;
    if (!m) return;
    const _ = (T) => {
      if (!(T.ctrlKey || T.metaKey)) return;
      T.preventDefault();
      const O = T.deltaY < 0, se = O ? 1.2 : 1 / 1.2;
      Nt((le) => {
        let ee = an(le * se);
        return O && ee <= le && le < ka ? ee = an(le + Oa) : !O && ee >= le && le > ya && (ee = an(le - Oa)), ee;
      }, T.clientX);
    };
    return m.addEventListener("wheel", _, { passive: !1 }), () => {
      m.removeEventListener("wheel", _);
    };
  }, [an, Nt]);
  const $n = c.useCallback(
    (m) => {
      const _ = m && m > 0 ? m : Rt.current?.getBoundingClientRect().width || 960, T = Math.max(1, $e / Math.max(1, xe));
      return Math.max(10, _ / T);
    },
    [$e, xe]
  ), An = c.useCallback(
    (m) => {
      const _ = [];
      for (const T of r)
        for (const O of T.clips) {
          if (m && O.id === m) continue;
          const se = O.timelineStart.value, le = se + Yn(O, xe);
          _.push(se, le);
        }
      return _;
    },
    [r, xe]
  ), pt = c.useCallback(
    (m, _) => Vr({
      rawFrame: m,
      snappingEnabled: xt,
      snapTolerancePx: Ac,
      zoomPxPerSec: $n(_?.laneWidthPx),
      fps: xe,
      playheadFrame: _?.excludePlayhead ? -1 : kt().value,
      clipEdgeFrames: An(_?.excludeClipId),
      downbeatFrames: rn
    }),
    [
      xt,
      $n,
      xe,
      kt,
      An,
      rn
    ]
  ), qt = c.useCallback(
    (m) => m ? r.find((_) => _.clips.some((T) => T.id === m)) ?? null : null,
    [r]
  ), _e = c.useCallback(
    (m) => {
      if (!m || !m.locked) return !1;
      const T = Rn.get(m.id)?.shortLabel ?? m.name;
      return ht(
        a === "zh-CN" ? `「${T}」轨道已锁定，请先解锁后再编辑` : `Track "${T}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Rn, ht, a]
  ), gn = c.useCallback(() => {
    if (!v) return;
    const m = qt(v);
    _e(m) || J(v);
  }, [v, qt, _e, J]), ft = c.useCallback(() => {
    if (!v || !N) return;
    const m = qt(v);
    _e(m) || (N(v), ht(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    N,
    qt,
    _e,
    ht,
    a
  ]), Dt = c.useCallback(() => {
    const m = qt(v), _ = m && m.kind === "video" ? m : r.find((T) => T.kind === "video") ?? r[0];
    _ && (_e(_) || q(_.id));
  }, [v, qt, r, _e, q]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const m = (_) => {
      if (Fc(_.target)) return;
      const T = _.key.toLowerCase();
      if ((_.metaKey || _.ctrlKey) && T === "b") {
        _.preventDefault(), gn();
        return;
      }
      if (!(_.metaKey || _.ctrlKey || _.altKey)) {
        if (_.shiftKey && T === "z") {
          _.preventDefault(), fn(1);
          return;
        }
        if (T === "a" || T === "v") {
          _.preventDefault(), _t("select"), Zt(null);
          return;
        }
        if (T === "b") {
          _.preventDefault(), _t("blade");
          return;
        }
        if (T === "n") {
          _.preventDefault(), tn((O) => !O);
          return;
        }
        (_.key === "Delete" || _.key === "Backspace") && v && N && (_.preventDefault(), ft());
      }
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    gn,
    ft,
    v,
    N
  ]);
  const Ft = c.useCallback(
    (m, _) => {
      const T = Math.max(1, _.width), O = Math.min(1, Math.max(0, (m - _.left) / T)), se = Math.min(Kt, Math.round(O * $e)), le = pt(se, {
        excludePlayhead: !0,
        laneWidthPx: T
      });
      Tt(le.guideFrame), F(hn(le.frame, xe));
    },
    [Kt, $e, pt, F, xe]
  ), vn = (m) => {
    if (m.button !== 0) return;
    const _ = Rt.current;
    if (!_) return;
    m.preventDefault(), Qe.current?.dispose(), Qe.current = null;
    let T = null;
    const O = () => {
      Et.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Et.current), Et.current = null), T = null;
    }, se = () => {
      Et.current = null, !(T === null || !Rt.current) && (Ft(T, Rt.current.getBoundingClientRect()), T = null);
    }, le = Bi({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: fe,
      onEndTransaction: () => {
        Qe.current = null, Me?.();
      },
      onMove: (ee) => {
        T = ee.clientX, typeof requestAnimationFrame == "function" ? Et.current === null && (Et.current = requestAnimationFrame(se)) : se();
      },
      onCommit: () => {
        const ee = T;
        O(), ee !== null && Rt.current && Ft(ee, Rt.current.getBoundingClientRect()), Tt(null);
      },
      onAbort: () => {
        O(), Tt(null);
      },
      onCommitError: (ee) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", ee);
      }
    });
    Qe.current = le;
    try {
      const ee = _.getBoundingClientRect();
      Ft(m.clientX, ee);
    } catch (ee) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", ee), le.dispose();
    }
  }, Je = (m, _, T, O) => {
    if (m.button !== 0 || tt === "blade" && _ === "move" || (m.stopPropagation(), _e(T))) return;
    Qe.current?.dispose(), Qe.current = null;
    const le = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), ee = Math.max(1, le?.width ?? 960), ue = O.timelineStart.value, X = Math.max(1, Yn(O, xe)), me = ue + X, Se = Math.max(0, O.sourceRange.startTime.value), Le = Pc(O, xe);
    let ct = 0, It;
    if (T.kind === "video" || T.kind === "subtitle")
      for (const be of T.clips) {
        if (be.id === O.id) continue;
        const oe = be.timelineStart.value, de = oe + Yn(be, xe);
        de <= ue && de > ct && (ct = de), oe >= me && (It === void 0 || oe < It) && (It = oe);
      }
    P(O.id);
    const Jt = {
      kind: _,
      clipId: O.id,
      sourceTrackId: T.id,
      sourceTrackKind: T.kind,
      startClientX: m.clientX,
      origStartFrame: ue,
      origDurationFrames: X,
      origSourceInFrame: Se,
      mediaDurationFrames: Le,
      minNeighborStartFrame: ct,
      maxNeighborEndFrame: It,
      laneWidthPx: ee,
      currentStartFrame: ue,
      currentDurationFrames: X,
      targetTrackId: T.id,
      targetTrackKind: T.kind,
      deltaFrames: 0
    };
    Be(Jt), Ze.current = Jt;
    const zt = (be) => {
      const oe = Ze.current;
      if (!oe) return;
      const de = be.clientX - oe.startClientX, Ge = Math.round(de / oe.laneWidthPx * $e);
      if (oe.kind === "move") {
        const ye = Math.max(0, oe.origStartFrame + Ge), Te = pt(ye, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        });
        Tt(Te.guideFrame);
        let rt = oe.targetTrackId, lt = oe.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Fn = document.elementsFromPoint(
            be.clientX,
            be.clientY
          );
          for (const On of Fn) {
            const st = On.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (st) {
              const ia = r.find((ln) => ln.id === st);
              ia && (rt = ia.id, lt = ia.kind);
              break;
            }
          }
        }
        const Dn = {
          ...oe,
          currentStartFrame: Te.frame,
          targetTrackId: rt,
          targetTrackKind: lt,
          deltaFrames: Te.frame - oe.origStartFrame
        };
        Ze.current = Dn, Be(Dn);
      } else if (oe.kind === "trim-in") {
        const ye = oe.origStartFrame + Ge, Te = pt(ye, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), rt = di({
          edge: "in",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: oe.origStartFrame + oe.origDurationFrames,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: Te.frame,
          fps: xe,
          minStartFrame: oe.minNeighborStartFrame
        });
        Tt(Te.snapped ? rt.clampedFrame : null);
        const lt = {
          ...oe,
          currentStartFrame: rt.nextStartFrame,
          currentDurationFrames: rt.nextEndFrame - rt.nextStartFrame,
          deltaFrames: rt.nextStartFrame - oe.origStartFrame
        };
        Ze.current = lt, Be(lt);
      } else {
        const ye = oe.origStartFrame + oe.origDurationFrames, Te = ye + Ge, rt = pt(Te, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), lt = di({
          edge: "out",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: ye,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: rt.frame,
          fps: xe,
          maxEndFrame: oe.maxNeighborEndFrame
        });
        Tt(rt.snapped ? lt.clampedFrame : null);
        const Dn = {
          ...oe,
          currentDurationFrames: lt.nextEndFrame - lt.nextStartFrame,
          deltaFrames: lt.nextEndFrame - ye
        };
        Ze.current = Dn, Be(Dn);
      }
    }, qe = Bi({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: fe,
      onEndTransaction: () => {
        Qe.current = null, Me?.();
      },
      onMove: zt,
      onAbort: () => {
        Ze.current = null, Be(null), Tt(null);
      },
      onCommit: () => {
        const be = Ze.current;
        if (Ze.current = null, Be(null), Tt(null), !!be)
          if (be.kind === "move") {
            const oe = r.find(
              (de) => de.id === be.targetTrackId
            );
            oe && oe.kind !== be.sourceTrackKind ? ht(
              a === "zh-CN" ? `「${Pi(be.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${be.sourceTrackKind} clip onto ${oe.kind} track`
            ) : oe && oe.locked ? _e(oe) : x && (be.currentStartFrame !== be.origStartFrame || be.targetTrackId !== be.sourceTrackId) && x(
              be.clipId,
              be.targetTrackId,
              hn(be.currentStartFrame, xe)
            );
          } else be.kind === "trim-in" && E ? be.deltaFrames !== 0 && E(
            be.clipId,
            "in",
            hn(be.deltaFrames, xe)
          ) : be.kind === "trim-out" && E && be.deltaFrames !== 0 && E(
            be.clipId,
            "out",
            hn(be.deltaFrames, xe)
          );
      },
      onCommitError: (be) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", be), ht(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Qe.current = qe;
  }, Ct = (m, _) => {
    const T = _.timelineStart.value, O = Math.max(1, Yn(_, xe)), se = T + O, ee = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ue;
    if (ee && ee.width > 0) {
      const Se = Math.min(
        1,
        Math.max(0, (m.clientX - ee.left) / ee.width)
      );
      ue = Math.round(Se * $e);
    } else
      ue = Math.round(T + O / 2);
    const X = pt(ue, {
      excludeClipId: _.id,
      laneWidthPx: ee?.width
    }), me = li(xe);
    return O >= me * 2 ? Math.min(se - me, Math.max(T + me, X.frame)) : Math.min(se - 1, Math.max(T + 1, X.frame));
  }, Wn = (m, _, T) => {
    if (tt === "blade") {
      if (m.stopPropagation(), _e(_)) return;
      const O = T.timelineStart.value, se = Math.max(1, Yn(T, xe)), le = O + se, ee = li(xe), ue = Ut && Ut.clipId === T.id ? Ut.frame : Ct(m, T);
      if (se < ee * 2 || ue - O < ee || le - ue < ee) {
        ht(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${ee} 帧` : `Cannot split: both resulting segments must be at least ${ee} frames`
        ), Zt(null);
        return;
      }
      w ? w(T.id, ue) : (F(hn(ue, xe)), J(T.id)), Zt(null);
      return;
    }
    P(T.id);
  }, Ot = (m, _, T) => {
    if (!te) return;
    const O = m.kind === "audio" ? "audio" : "video", se = _ ? r.find((ee) => ee.id === _) : (() => {
      const ee = r.filter((X) => X.kind === O);
      return ee.find((X) => !X.locked) ?? ee[0];
    })();
    if (!se) return;
    if (se.kind !== O) {
      ht(
        a === "zh-CN" ? `「${m.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Pi(se.kind)}」轨道` : `Incompatible track kind for ${m.label}`
      );
      return;
    }
    if (_e(se)) return;
    te(se.id, {
      mediaAssetId: m.mediaAssetId,
      label: m.label,
      kind: m.kind,
      atFrame: T ?? kt().value,
      durationFrames: Math.min(m.durationFrames, Math.round(xe * 4)),
      mode: "insert"
    });
    const le = Rn.get(se.id);
    ht(
      a === "zh-CN" ? `已将素材插入到 ${le?.shortLabel ?? se.name}` : `Inserted media onto ${le?.shortLabel ?? se.name}`
    );
  }, L = (m, _) => {
    m.preventDefault();
    const T = m.dataTransfer?.getData("application/x-ovs-media");
    if (T)
      try {
        const O = JSON.parse(T), se = m.currentTarget.getBoundingClientRect(), le = se.width > 0 ? Math.min(1, Math.max(0, (m.clientX - se.left) / se.width)) : 0, ee = Math.round(le * $e);
        Ot(O, _.id, ee);
      } catch {
      }
  }, Ve = c.useCallback(() => {
    const m = He.current;
    if (!m || !ne) {
      He.current = null, Xe(null);
      return;
    }
    const _ = m.text.trim();
    if (!_) {
      He.current = null, Xe(null);
      return;
    }
    const T = Math.max(0, Math.round(m.startFrame)), O = Math.max(T + 1, Math.round(m.endFrame));
    He.current = null, Xe(null), ne(m.trackId, m.clipId, {
      id: m.cueId,
      range: ci(
        hn(T, xe),
        hn(O - T, xe)
      ),
      text: _
    });
  }, [ne, xe]), cn = c.useCallback(() => {
    He.current = null, Xe(null);
  }, []), fa = (m) => {
    if (_e(m) || !ne) return;
    const _ = m.clips[0];
    if (!_) return;
    const T = Math.max(0, kt().value), O = Math.max(12, Math.round(xe * 2)), se = `cue_custom_${Date.now().toString(36).slice(-5)}`, le = {
      id: se,
      range: ci(
        hn(T, xe),
        hn(O, xe)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    ne(m.id, _.id, le), Pe.current.open();
    const ee = {
      trackId: m.id,
      clipId: _.id,
      cueId: se,
      text: le.text,
      startFrame: T,
      endFrame: T + O
    };
    He.current = ee, Xe(ee);
  }, Gt = p.filter(
    (m) => pr(m, sa)
  ), xn = c.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Ae = c.useMemo(
    () => new Set(C ?? []),
    [C]
  ), Bt = (m, _) => {
    if (A)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const T = xn.has(m), O = k === m, se = Ae.has(m);
    return T && !O && !se ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : O ? {
      choreoState: "active",
      choreoClass: _ ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : se ? {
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
  }, bt = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : Gt.find((m) => m.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (A || S || I || Ee !== null)
      return;
    const m = je.current;
    if (!m || !bt || !bt.startsWith("clip:")) return;
    const _ = bt.replace(/"/g, '\\"'), T = m.querySelector(
      `[data-ovs-target="${_}"]`
    );
    if (!T) return;
    const O = m.getBoundingClientRect(), se = T.getBoundingClientRect();
    if (O.width <= 0 || se.width <= 0) return;
    const le = O.left + Ss + 12, ee = O.right - 12;
    if (se.left >= le && se.right <= ee)
      return;
    const ue = Math.max(
      80,
      O.width - Ss
    ), X = se.left < le ? se.left - le - ue * 0.2 : se.right - ee + ue * 0.2, me = Math.max(0, m.scrollLeft + X);
    if (typeof m.scrollTo == "function") {
      const Se = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.scrollTo({
        left: me,
        behavior: Se ? "auto" : "smooth"
      });
    } else
      m.scrollLeft = me;
  }, [
    bt,
    A,
    S,
    I,
    Ee
  ]);
  const Ke = h.slice(-3).reverse(), gt = Ke.length > 0 ? Ke.map((m) => ({
    id: m.id,
    name: ma[m.role].displayNameZh,
    color: ma[m.role].colorHex,
    text: m.summaryZh
  })) : Gt.map((m) => ({
    id: m.botId,
    name: m.displayNameZh,
    color: m.colorHex,
    text: m.actionBubbleZh
  })), Xt = (m) => Gt.find((_) => _.targetAnchor === m) ?? null, Pt = (m) => {
    const _ = Bo(m.id, 36), T = _.length * 4;
    return /* @__PURE__ */ n.jsx(
      "svg",
      {
        viewBox: `0 0 ${T} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: _.map((O, se) => {
          const le = Math.max(2, O * 12);
          return /* @__PURE__ */ n.jsx(
            "rect",
            {
              x: se * 4 + 0.5,
              y: (14 - le) / 2,
              width: 2.5,
              height: le,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            se
          );
        })
      }
    );
  }, Ne = c.useCallback(() => {
    (xn.size > 0 || k !== null || Ae.size > 0 || Object.keys(g ?? {}).length > 0) && U?.();
  }, [
    xn,
    k,
    Ae,
    g,
    U
  ]);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${tt === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": tt,
      "data-snapping-enabled": xt ? "true" : "false",
      "data-track-density": nn,
      onPointerDownCapture: Ne,
      onMouseDownCapture: Ne,
      style: {
        "--aio-track-row-height": `${yr[nn]}px`
      },
      children: [
        /* @__PURE__ */ n.jsx(
          $c,
          {
            locale: a,
            project: i,
            importingProject: Pn,
            onSwitchTimeline: wn,
            onCreateTimeline: Bn,
            onDuplicateTimeline: Sa,
            onRenameTimeline: ha,
            onDeleteTimeline: et,
            onImportProjectAsTimeline: ta,
            onMultiAspectReframe: Mn,
            reframingTimeline: jn,
            onScoreTimelineSfx: _n,
            scoringTimelineSfx: pn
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
              /* @__PURE__ */ n.jsx("div", { className: "aio-ticker-items", children: gt.length === 0 ? /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : gt.map((m) => /* @__PURE__ */ n.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: m.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ n.jsx("strong", { children: m.name }),
                /* @__PURE__ */ n.jsx("span", { children: m.text })
              ] }, m.id)) }),
              yt && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: yt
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
                  className: `aio-tool-btn ${tt === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": tt === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    _t("select"), Zt(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${tt === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": tt === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => _t("blade"),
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
                onClick: () => tn((m) => !m),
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
                disabled: $t || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: gn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: $t || !v || !N,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: ft,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: $t,
                onClick: Dt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: $t,
                onClick: R,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!vt || !zn || !r.some(
                  (m) => (m.kind === "audio" || m.kind === "video") && m.clips.some(
                    (_) => _.enabled && _.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(_.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => zn?.(),
                children: vt ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ n.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !G || !pe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => pe?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !Z || !V,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => V?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${na ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": na,
                onClick: () => aa((m) => !m),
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
                totalFrames: Kt,
                fps: xe,
                onScrubPlayhead: F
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
                ].map((m) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${nn === m.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${m.id}`,
                    "aria-pressed": nn === m.id,
                    title: `${a === "zh-CN" ? m.zh : m.en} (${m.px}px)`,
                    onClick: () => Ma(m.id),
                    children: a === "zh-CN" ? m.zh : m.en
                  },
                  m.id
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
                  disabled: Ye <= ya,
                  onClick: () => Nt((m) => Ni(m, "out")),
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
                  min: ya,
                  max: ka,
                  step: Oa,
                  value: Ye,
                  onChange: (m) => Nt(Number(m.target.value))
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
                  disabled: Ye >= ka,
                  onClick: () => Nt((m) => Ni(m, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Ye * 100),
                "%"
              ] }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => fn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Fe ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Fe,
                title: Fe ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ea?.(),
                children: Fe ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        na && /* @__PURE__ */ n.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-media-bin-list", children: En.map((m) => {
            const _ = as(m.label), T = (m.durationFrames / Math.max(1, xe)).toFixed(1);
            return /* @__PURE__ */ n.jsxs(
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
                  /* @__PURE__ */ n.jsx("span", { className: "aio-media-bin-name", children: _ }),
                  /* @__PURE__ */ n.jsxs("span", { className: "aio-media-bin-dur", children: [
                    T,
                    "s"
                  ] }),
                  /* @__PURE__ */ n.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${m.mediaAssetId}`,
                      onClick: () => Ot(m),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              m.mediaAssetId
            );
          }) })
        ] }),
        $t && /* @__PURE__ */ n.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ n.jsx("div", { className: "aio-tracks-scroll", ref: je, children: /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Ye > 1 ? `${Math.round(Ye * 100)}%` : "100%" },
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
                      disabled: !ae,
                      onClick: () => ae?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    ref: Rt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Kt,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: vn,
                    children: [
                      on.map((m) => /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${m.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${m.pct}%` },
                          children: m.isMajor && /* @__PURE__ */ n.jsx("span", { className: "aio-ruler-tick-label", children: m.label })
                        },
                        m.frame
                      )),
                      mt !== null && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, mt / Math.max(1, $e) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        Wc,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: $e,
                          rulerRef: Rt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((m) => {
                const _ = Rn.get(m.id), T = _?.anchor ?? `track:${m.id}`, O = _?.shortLabel ?? m.name, se = Xt(T), le = Ee !== null && Ee.kind === "move" && Ee.targetTrackId === m.id && Ee.sourceTrackId !== m.id, ee = g?.[m.id], ue = Bt(
                  m.id,
                  ee !== void 0
                );
                return /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${m.locked ? "aio-track-locked" : ""} ${le ? "aio-track-drop-target" : ""} ${ue.choreoClass}`,
                    "data-testid": `track-row-${m.id}`,
                    "data-track-id": m.id,
                    "data-track-kind": m.kind,
                    "data-track-locked": m.locked ? "true" : "false",
                    "data-ovs-target": T,
                    "data-choreo-state": ue.choreoState,
                    "data-ovs-choreo-entering": ee !== void 0 ? "true" : void 0,
                    style: se || ee !== void 0 || ue.isMaskedPending ? {
                      ...ue.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...se ? {
                        boxShadow: `inset 0 0 0 1.5px ${se.colorHex}`,
                        background: `${se.colorHex}12`
                      } : {},
                      ...ee !== void 0 ? { "--stagger-index": ee } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ n.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ n.jsx("span", { className: "aio-track-name", children: O }),
                          se && /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${T}`,
                              style: { background: se.colorHex },
                              children: se.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ n.jsxs("div", { className: "aio-track-btns", children: [
                          m.kind === "subtitle" && ne && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => fa(m),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${m.id}`,
                              "aria-pressed": m.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => z?.(m.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${m.id}`,
                              "aria-pressed": m.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => j(m.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${m.id}`,
                              "aria-pressed": m.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => W(m.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${m.id}`,
                          onDragOver: (X) => X.preventDefault(),
                          onDrop: (X) => L(X, m),
                          onMouseLeave: () => {
                            Ut?.trackId === m.id && Zt(null);
                          },
                          children: [
                            m.locked && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${m.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            at.filter((X) => X.isDownbeat).map((X) => {
                              const me = Math.min(
                                100,
                                X.frame / Math.max(1, $e) * 100
                              );
                              return /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${me}%` },
                                  "aria-hidden": "true"
                                },
                                `${m.id}-${X.id}`
                              );
                            }),
                            mt !== null && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, mt / Math.max(1, $e) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ut && Ut.trackId === m.id && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ut.frame / Math.max(1, $e) * 100)}%`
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
                                displayTotalFrames: $e
                              }
                            ),
                            m.kind === "subtitle" ? m.clips.flatMap(
                              (X) => X.subtitleCues.map((me) => {
                                const Se = me.range.startTime.value, Le = Math.max(1, me.range.duration.value), ct = Se / Math.max(1, $e) * 100, It = Math.max(
                                  8,
                                  Le / Math.max(1, $e) * 100
                                ), Jt = Vt !== null && Vt.cueId === me.id, zt = g?.[me.id], qe = `clip:${me.id}`, be = Xt(qe), oe = Bt(
                                  me.id,
                                  zt !== void 0
                                );
                                return /* @__PURE__ */ n.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Jt ? "aio-subtitle-editing" : ""} ${oe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${me.id}`,
                                    "data-ovs-target": qe,
                                    "data-choreo-state": oe.choreoState,
                                    "data-ovs-choreo-entering": zt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${ct}%`,
                                      width: `${It}%`,
                                      opacity: oe.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                      ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...be ? {
                                        borderColor: be.colorHex,
                                        boxShadow: `0 0 0 1.5px ${be.colorHex}`
                                      } : {},
                                      ...zt !== void 0 ? { "--stagger-index": zt } : {}
                                    },
                                    onClick: () => P(X.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), _e(m)) return;
                                      Pe.current.open();
                                      const Ge = {
                                        trackId: m.id,
                                        clipId: X.id,
                                        cueId: me.id,
                                        text: me.text,
                                        startFrame: Se,
                                        endFrame: Se + Le
                                      };
                                      He.current = Ge, Xe(Ge);
                                    },
                                    children: Jt ? /* @__PURE__ */ n.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const Ge = de.relatedTarget, ye = !!(Ge && de.currentTarget.contains(Ge));
                                          Pe.current.handleBlur(
                                            ye,
                                            Ve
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
                                              value: Vt.text,
                                              onChange: (de) => {
                                                const Ge = de.target.value;
                                                Xe((ye) => {
                                                  const Te = ye ? { ...ye, text: Ge } : null;
                                                  return He.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Pe.current.handleKeyDown(
                                                  de.key,
                                                  Ve,
                                                  cn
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
                                              value: Vt.startFrame,
                                              onChange: (de) => {
                                                const Ge = Number(de.target.value);
                                                Xe((ye) => {
                                                  const Te = ye ? { ...ye, startFrame: Ge } : null;
                                                  return He.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Pe.current.handleKeyDown(
                                                  de.key,
                                                  Ve,
                                                  cn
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
                                              value: Vt.endFrame,
                                              onChange: (de) => {
                                                const Ge = Number(de.target.value);
                                                Xe((ye) => {
                                                  const Te = ye ? { ...ye, endFrame: Ge } : null;
                                                  return He.current = Te, Te;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), Pe.current.handleKeyDown(
                                                  de.key,
                                                  Ve,
                                                  cn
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
                                                Pe.current.handleExplicitSave(
                                                  Ve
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
                            ) : m.clips.map((X) => {
                              const me = Ee?.clipId === X.id, Se = me ? Ee.currentStartFrame : X.timelineStart.value, Le = me ? Ee.currentDurationFrames : Math.max(1, Yn(X, xe)), ct = Se / Math.max(1, $e) * 100, It = Math.max(
                                4,
                                Le / Math.max(1, $e) * 100
                              ), Jt = X.id === v, zt = `clip:${X.id}`, qe = Xt(zt), be = g?.[X.id], oe = Bt(
                                X.id,
                                be !== void 0
                              );
                              return /* @__PURE__ */ n.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Jt,
                                  "data-testid": `timeline-clip-${X.id}`,
                                  "data-clip-start-frame": Se,
                                  "data-clip-duration-frames": Le,
                                  "data-ovs-target": zt,
                                  "data-choreo-state": oe.choreoState,
                                  "data-ovs-choreo-entering": be !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Bc(m.kind)} ${Jt ? "clip-selected" : ""} ${me ? "clip-dragging" : ""} ${oe.choreoClass}`,
                                  style: {
                                    left: `${ct}%`,
                                    width: `${It}%`,
                                    opacity: oe.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                    ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...qe ? {
                                      borderColor: qe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${qe.colorHex}`
                                    } : {},
                                    ...be !== void 0 ? { "--stagger-index": be } : {}
                                  },
                                  onPointerDown: (de) => Je(de, "move", m, X),
                                  onMouseMove: (de) => {
                                    if (tt !== "blade" || m.locked) return;
                                    const Ge = Ct(de, X);
                                    Zt({
                                      trackId: m.id,
                                      clipId: X.id,
                                      frame: Ge
                                    });
                                  },
                                  onClick: (de) => Wn(de, m, X),
                                  onKeyDown: (de) => {
                                    (de.key === "Enter" || de.key === " ") && (de.preventDefault(), P(X.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${X.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (de) => Je(de, "trim-in", m, X)
                                      }
                                    ),
                                    X.transitionIn && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${X.id}`,
                                        title: `入场转场 · ${X.transitionIn.presetId} (${X.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          X.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ n.jsx("span", { className: "clip-name", children: X.name }),
                                      X.mathExplainer && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${X.id}`,
                                          title: `公式与架构动效 · ${X.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      X.motion3D && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${X.id}`,
                                          title: `3D 动效 · ${X.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!X.metadata?.programmaticMotion && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${X.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      qe && /* @__PURE__ */ n.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${X.id}`,
                                          style: { background: qe.colorHex },
                                          children: qe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    m.kind === "audio" && Pt(X),
                                    X.transitionOut && /* @__PURE__ */ n.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${X.id}`,
                                        title: `出场转场 · ${X.transitionOut.presetId} (${X.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          X.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    me && /* @__PURE__ */ n.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: zc(Ee.deltaFrames, xe)
                                      }
                                    ),
                                    /* @__PURE__ */ n.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${X.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (de) => Je(de, "trim-out", m, X)
                                      }
                                    )
                                  ]
                                },
                                X.id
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
}), Zc = [0.5, 1, 1.5];
function Vc({
  locale: e,
  request: t,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = t.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [l, f] = c.useState(() => o.toFixed(2)), [v, p] = c.useState(!1);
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
                onFocus: () => p(!0),
                onChange: (h) => {
                  const g = h.target.value;
                  f(g);
                  const b = Number.parseFloat(g);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  p(!1);
                  const h = Number.parseFloat(l);
                  if (Number.isFinite(h) && h > 0) {
                    const g = Math.min(1e3, Math.max(0.01, h));
                    a(g), f(g.toFixed(2));
                  } else
                    f(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "provider-budget-presets", children: Zc.map((h) => {
            const g = Math.abs(o - h) < 1e-3, b = Math.abs(h - r) < 1e-3;
            return /* @__PURE__ */ n.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${g ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  p(!1), f(h.toFixed(2)), a(h);
                },
                children: [
                  "$",
                  h.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
                ]
              },
              h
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
  onSelectOption: p,
  onFreeformReply: h,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: k
}) {
  const [C, S] = c.useState(""), [I, A] = c.useState({}), [U, G] = c.useState(
    t.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), Z = c.useRef(!0), y = c.useRef(!1), [B, P] = c.useState(!1);
  c.useEffect(() => (Z.current = !0, () => {
    Z.current = !1;
  }), []);
  const F = Kc[t.triggerKind], J = i ?? Kr, w = [...t.options].sort((j, W) => j.recommended && !W.recommended ? -1 : !j.recommended && W.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((j, W) => {
      const ie = I[W.stepId], ae = ie?.enabledByUser ?? W.enabledByUser, te = !!ie?.downgradeToLocal;
      return !ae || te || W.routeTier !== "external_paid_hero" ? j : j + W.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, E = (j) => {
    j.preventDefault();
    const W = C.trim();
    W && (h(t, W), S(""));
  }, N = a?.candidates[0] ?? null, q = as(t.pausedNodeId), R = new Set(o), z = (r ?? []).filter(
    (j) => !R.has(j.auditId)
  );
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: `needs-me-card ${F.toneClass}`,
      "data-testid": `needs-me-card-${t.triggerKind}`,
      "data-decision-id": t.decisionId,
      "data-paused-node": t.pausedNodeId,
      "data-orca-needs-you-sync": t.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": F.badgeZh,
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? F.badgeZh : F.badgeEn }),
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
              /* @__PURE__ */ n.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((j) => {
                const W = I[j.stepId], ie = W?.enabledByUser ?? j.enabledByUser, ae = !!W?.downgradeToLocal, te = qc(j, ae);
                return /* @__PURE__ */ n.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ie ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${j.stepId}`,
                    "data-route-tier": ae ? "local_zero_cost" : j.routeTier,
                    children: [
                      /* @__PURE__ */ n.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ n.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ie,
                            onChange: (ne) => A((pe) => ({
                              ...pe,
                              [j.stepId]: {
                                ...pe[j.stepId],
                                enabledByUser: ne.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ n.jsx("span", { className: "needs-me-step-label", children: j.labelZh })
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ n.jsx("span", { className: `needs-route-pill ${te.cls}`, children: te.label }),
                        j.routeTier === "external_paid_hero" && !ae && /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${j.stepId}`,
                            onClick: () => A((ne) => ({
                              ...ne,
                              [j.stepId]: {
                                ...ne[j.stepId],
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
          Vc,
          {
            locale: e,
            request: t.providerBudgetRequest,
            ceilingUsd: U,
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
                /* @__PURE__ */ n.jsx("ul", { children: a.failingQcItemsZh.map((j) => /* @__PURE__ */ n.jsx("li", { children: j }, j)) })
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
              /* @__PURE__ */ n.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((j, W) => /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${j.origin}`,
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      W + 1,
                      " ",
                      j.origin === "hybrid_merged" ? "融合最优" : j.authorBotIds.map((ie) => as(ie)).join(" + "),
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
                        checked: J.mode === "authorized_bot_auto",
                        onChange: (j) => b(j.target.checked)
                      }
                    ),
                    /* @__PURE__ */ n.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      J.mode === "authorized_bot_auto" ? `开启 · >=${J.minOutcomeScore}分且领先+${J.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              z.length > 0 && k && /* @__PURE__ */ n.jsx("div", { className: "needs-me-audit-mini", children: z.slice(-2).map((j, W) => /* @__PURE__ */ n.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ n.jsxs("span", { children: [
                  "仲裁记录 #",
                  W + 1,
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
          const W = t.providerBudgetRequest, ae = !!W && j.actionType === "approve_plan" ? W?.pricingUnknown ? `允许并预留 $${U.toFixed(2)} 上限${j.recommended ? "（推荐）" : ""}` : Math.abs(U - (W?.recommendedCeilingUsd ?? 0)) < 1e-3 ? j.labelZh : `确认生成（上限 $${U.toFixed(2)}）${j.recommended ? "（推荐）" : ""}` : j.labelZh;
          return /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${j.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${j.optionId}`,
              "data-action-type": j.actionType,
              disabled: !!(v || B),
              "aria-busy": !!(v || B),
              onClick: () => {
                if (v || y.current) return;
                const te = t.providerBudgetRequest && j.actionType === "approve_plan" ? {
                  ...j,
                  payload: {
                    ...j.payload,
                    maxBudgetCeilingUsd: U
                  }
                } : j;
                y.current = !0;
                const ne = p(
                  t,
                  te,
                  I
                );
                ne && typeof ne.then == "function" ? (P(!0), ne.finally(() => {
                  y.current = !1, Z.current && P(!1);
                }).catch(() => {
                })) : y.current = !1;
              },
              children: ae
            },
            j.optionId
          );
        }) }),
        t.allowFreeformReply && /* @__PURE__ */ n.jsxs("form", { className: "needs-me-reply-form", onSubmit: E, children: [
          /* @__PURE__ */ n.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${t.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: C,
              onChange: (j) => S(j.target.value)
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
const ws = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function zi({
  locale: e,
  snapshot: t,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, p] = c.useState(!1), h = t.snapshotId ?? t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? "native", g = s || v;
  if (t.status === "resolved") {
    const C = Xc(t.resolvedAtIso), S = t.selectedSummary || "已确认";
    return /* @__PURE__ */ n.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${h}`,
        "data-needme-source": t.source,
        children: [
          /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: ws[t.source] }),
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
              "data-testid": `native-needs-me-lock-${h}`,
              children: [
                "✓ 已确认：",
                S,
                C ? ` · ${C}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (C, S) => {
    const I = C.trim();
    if (!(!I || g || !i)) {
      p(!0);
      try {
        await i(t, I, S);
      } finally {
        p(!1);
      }
    }
  }, k = [...t.options ?? []].sort((C, S) => C.recommended && !S.recommended ? -1 : !C.recommended && S.recommended ? 1 : 0);
  return /* @__PURE__ */ n.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${h}`,
      "data-needme-source": t.source,
      "aria-label": ws[t.source],
      children: [
        /* @__PURE__ */ n.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ n.jsx("span", { className: "needs-me-badge", children: ws[t.source] }),
          (t.botName || t.botId || t.itemId) && /* @__PURE__ */ n.jsxs("span", { className: "needs-me-paused-pill", children: [
            [t.botName ?? t.botId, t.itemId ? `#${t.itemId}` : ""].filter(Boolean).join(" · "),
            t.version !== void 0 ? ` v${t.version}` : ""
          ] })
        ] }),
        t.title && /* @__PURE__ */ n.jsx("div", { className: "needs-me-native-title", children: t.title }),
        t.context && /* @__PURE__ */ n.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${h}`, children: t.context }),
        /* @__PURE__ */ n.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${h}`, children: t.question }),
        a && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${h}`,
            children: a
          }
        ),
        k.length > 0 && t.multiSelect ? /* @__PURE__ */ n.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${h}`, children: [
          k.map((C) => {
            const S = r.includes(C.optionId);
            return /* @__PURE__ */ n.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: S,
                  disabled: g,
                  "data-testid": `native-needs-me-checkbox-${C.optionId}`,
                  onChange: (I) => {
                    const A = I.target.checked;
                    o(
                      (U) => A ? [...U, C.optionId] : U.filter((G) => G !== C.optionId)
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
              "data-testid": `native-needs-me-multi-submit-${h}`,
              disabled: g || r.length === 0,
              onClick: () => {
                const C = k.filter((S) => r.includes(S.optionId)).map((S) => S.label);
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
              const S = l.trim();
              S && (f(""), b(S));
            },
            children: [
              /* @__PURE__ */ n.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${h}`,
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
function Ir(e) {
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
function Ia(e, t = 0, s) {
  if (t >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), i = new Int32Array(e.length), r = [];
  for (let h = 0; h < e.length; h++)
    e[h] === "\\" && /[\\`*_[\]()]/.test(e[h + 1] ?? "") ? a[++h] = 1 : e[h] === "(" ? r.push(h) : e[h] === ")" && r.length && (i[r.pop()] = h);
  const o = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), f = new Int32Array(e.length + 1);
  for (let h = e.length - 1; h >= 0; h--)
    o[h] = e[h] === "`" ? h : o[h + 1], l[h] = !a[h] && e[h] === "*" ? h : l[h + 1], f[h] = !a[h] && e[h] === "]" ? h : f[h + 1];
  const v = [];
  let p = 0;
  for (let h = 0; h < e.length; h++) {
    let g, b;
    if (a[h + 1])
      b = h + 1, g = e[b];
    else if (e[h] === "`" && o[h + 1] > h + 1)
      b = o[h + 1], g = /* @__PURE__ */ n.jsx("code", { children: e.slice(h + 1, b) }, h);
    else if (e[h] === "!" && e[h + 1] === "[") {
      const k = f[h + 2];
      if (k <= h + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = e.slice(h + 2, k).trim();
      let S = e.slice(k + 2, b).trim();
      if (S.startsWith("<") && S.includes(">"))
        S = S.slice(1, S.indexOf(">")).trim();
      else {
        const A = /\s+["']/.exec(S);
        A && (S = S.slice(0, A.index).trim());
      }
      const I = Ir(S);
      g = I ? /* @__PURE__ */ n.jsx(
        "img",
        {
          className: "ovs-chat-md-image",
          src: I,
          alt: C,
          loading: "lazy",
          onClick: s?.onImageClick ? () => s.onImageClick(I, C) : void 0
        },
        h
      ) : /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-md-blocked-img", children: C || "未授权媒体" }, h);
    } else if (e[h] === "[") {
      const k = f[h + 1];
      if (k <= h + 1 || e[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const C = Jc(e.slice(k + 2, b)), S = Ia(e.slice(h + 1, k), t + 1, s);
      g = C ? /* @__PURE__ */ n.jsx("a", { href: C, target: "_blank", rel: "noopener noreferrer", children: S }, h) : /* @__PURE__ */ n.jsx(c.Fragment, { children: S }, h);
    } else if (e[h] === "*") {
      const k = e[h + 1] === "*", C = h + (k ? 2 : 1), S = l[C] ?? 0;
      if (S <= C || k && e[S + 1] !== "*") continue;
      const I = Ia(e.slice(C, S), t + 1, s);
      b = S + (k ? 1 : 0), g = k ? /* @__PURE__ */ n.jsx("strong", { children: I }, h) : /* @__PURE__ */ n.jsx("em", { children: I }, h);
    } else continue;
    v.push(e.slice(p, h), g), p = b + 1, h = b;
  }
  return v.push(e.slice(p)), v;
}
const Sr = /^\s*```/, wr = /^\s*(#{1,6})\s+(.+)$/, Ls = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ba = /^\s*>\s?/, Li = (e) => Sr.test(e) || wr.test(e) || Ls.test(e) || Ba.test(e);
function Hs(e) {
  const t = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < t.length; i++)
    t[i] === "\\" ? i++ : t[i] === "|" && (i > 0 && s.push(t.slice(a, i).trim()), a = i + 1);
  return a < t.length && s.push(t.slice(a).trim()), s;
}
function Yc(e, t) {
  if (!e.includes("|") || !t?.includes("-")) return;
  const s = Hs(e), a = Hs(t);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Hi = (e, t) => Ia(e.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, t);
function Wi(e, t) {
  return e.map((s, a) => /* @__PURE__ */ n.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ n.jsx("br", {}),
    Ia(s, 0, t)
  ] }, a));
}
function Ws({
  text: e,
  onImageClick: t,
  className: s
}) {
  const a = t ? { onImageClick: t } : void 0, i = e.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, f = i[o++];
    if (!f.trim()) continue;
    const v = f.match(wr), p = f.match(Ls), h = Yc(f, i[o]);
    if (Sr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ n.jsx("pre", { children: /* @__PURE__ */ n.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ n.jsx(g, { children: Ia(v[2], 0, a) }, l));
    } else if (p) {
      const g = p[2] !== void 0, b = [p[3]];
      for (; ; ) {
        const C = i[o]?.match(Ls);
        if (!C || g !== (C[2] !== void 0)) break;
        b.push(C[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ n.jsx(k, { start: g ? Number(p[2]) : void 0, children: b.map((C, S) => /* @__PURE__ */ n.jsx("li", { children: Ia(C, 0, a) }, S)) }, l));
    } else if (Ba.test(f)) {
      const g = [f.replace(Ba, "")];
      for (; o < i.length && Ba.test(i[o]); ) g.push(i[o++].replace(Ba, ""));
      r.push(/* @__PURE__ */ n.jsx("blockquote", { children: Wi(g, a) }, l));
    } else if (h) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !Li(i[o]); )
        g.push(Hs(i[o++]));
      r.push(/* @__PURE__ */ n.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ n.jsxs("table", { children: [
        /* @__PURE__ */ n.jsx("thead", { children: /* @__PURE__ */ n.jsx("tr", { children: h.cells.map((b, k) => /* @__PURE__ */ n.jsx("th", { scope: "col", style: { textAlign: h.align[k] }, children: Hi(b, a) }, k)) }) }),
        /* @__PURE__ */ n.jsx("tbody", { children: g.map((b, k) => /* @__PURE__ */ n.jsx("tr", { children: h.cells.map((C, S) => /* @__PURE__ */ n.jsx("td", { style: { textAlign: h.align[S] }, children: Hi(b[S] ?? "", a) }, S)) }, k)) })
      ] }) }, l));
    } else {
      const g = [f];
      for (; o < i.length && i[o].trim() && !Li(i[o]); ) g.push(i[o++]);
      r.push(/* @__PURE__ */ n.jsx("p", { children: Wi(g, a) }, l));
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
  const { report: o } = e, [l, f] = c.useState(!1), [v, p] = c.useState(!1), [h, g] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [b, k] = c.useState(!1), [C, S] = c.useState(null), I = h ?? e.contactSheetPreviewDataUrl, A = async () => {
    const y = !l;
    if (f(y), S(null), y && !I && s && (e.videoPath || e.contactSheetPngPath)) {
      k(!0);
      try {
        const B = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        B && B.startsWith("data:image/png;base64,") && g(B);
      } catch (B) {
        S(
          B instanceof Error ? B.message : "接触表预览加载失败。"
        );
      } finally {
        k(!1);
      }
    }
  }, U = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", G = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", Z = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${U}`,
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
          const B = Gr[y], P = o.dimensions[y];
          return /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${P.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ n.jsx("span", { className: "ovs-aesthetic-dim-name", children: B.labelZh }),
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
              onClick: () => void A(),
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
              onClick: () => p((y) => !y),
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
              I ? /* @__PURE__ */ n.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: I,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ n.jsx("div", { className: "ovs-contact-sheet-status", children: Z ? `已生成本地 1920x1080 接触表（${Z}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ n.jsx(
          uo,
          {
            open: v,
            report: o,
            defaultScopeTag: e.scopeTag ?? t,
            onClose: () => p(!1),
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
const tl = /(https?:\/\/)[^/@\s]+@/gi, nl = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, Ms = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, al = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Ca(e) {
  if (!e) return;
  let t = e.replace(tl, "$1[redacted]@").replace(nl, "[redacted]");
  Ms.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = Ms.exec(t)) !== null; ) {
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
    a.push({ start: r, end: o }), Ms.lastIndex = o;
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
function xa(e) {
  return e.snapshotId ?? `${e.source}:${e.itemId ?? e.gateId ?? e.approvalId ?? e.sessionId ?? e.question}`;
}
function Ui(e) {
  return e.toolCalls.map((t) => ({
    stepId: t.callId,
    kind: "tool",
    label: t.toolName,
    toolName: t.toolName,
    state: t.status === "succeeded" ? "completed" : t.status === "running" ? "running" : t.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(t.outputSummary.trim()) ? void 0 : t.outputSummary.trim()
  }));
}
function Mr(e, t) {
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
  const i = Mr(t, Math.max(s, t));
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
    const r = il(i.durationMs), o = Ca(i.argsPreview), l = Ca(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : l) || o, v = Ca(i.outputPreview);
    return /* @__PURE__ */ n.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ n.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ n.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ n.jsx(Ws, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ n.jsxs("span", { children: [
          Ca(i.label) ?? i.label,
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
        const o = r.authorized && r.playbackUrl ? Ir(r.playbackUrl) : void 0;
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
], js = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, ul = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ml(e) {
  return ma[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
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
  budgetGuard: p = eo,
  costLedger: h = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: C = [],
  conflictSessions: S = [],
  autoApprovePolicy: I,
  conflictAuditLog: A = [],
  rolledBackAuditIds: U = [],
  initialCostLedgerOpen: G = !1,
  roomTitle: Z = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: B,
  orcaConnected: P = !1,
  discoveredBots: F,
  defaultResponderBotId: J = "director-bot",
  roomMessages: w = [],
  harnessManifest: x,
  continueInOrcaNote: E = null,
  orcaDispatchFeedback: N,
  projectName: q = "未命名工程",
  environments: R = [],
  activeEnvironmentId: z = "local",
  onSelectEnvironment: j,
  installedEngines: W = [],
  loadingEngines: ie = !1,
  engineModels: ae = [],
  loadingModels: te = !1,
  selectedAgentId: ne = null,
  selectedModelId: pe = null,
  selectedEffort: V = null,
  onSelectEngine: fe,
  onSelectModel: Me,
  onSelectEffort: ke,
  memberSessions: ve = [],
  activeSessionId: Fe = null,
  loadingSessions: ea = !1,
  onOpenSessionsPopover: wn,
  onSelectSession: Bn,
  onCreateNewSession: Sa,
  onRenameSession: ha,
  mentionOnlyMode: et = !1,
  onToggleMentionOnlyMode: ta,
  onSteerNowMessage: Pn,
  onResolveRuntimeApproval: zn,
  onRecoverFailedMessage: vt,
  onOpenRoleSoulEditor: Mn,
  queuedFollowUps: jn = [],
  nativeFollowUp: _n = !1,
  canRetryOrcaReply: pn,
  onRetryOrcaReply: tt,
  canUndoChatActions: _t,
  onUndoChatActions: xt,
  onAdoptChatActions: tn,
  onConfirmChatMedia: Ye,
  onConfirmAllChatMedia: fn,
  teamLiveStatus: ut = [],
  initialTeamMenuOpen: wa = !1,
  initialMoreMenuOpen: nn = !1,
  initialMembersPopoverOpen: Ma = !1,
  onSetDefaultResponderBotId: an,
  onOpenManageBotsDrawer: na,
  onOpenImportOrcaGroupWizard: aa,
  onOpenCreateTeamTemplateWizard: Ut,
  onRetryOrcaDispatch: Zt,
  onPickAttachments: mt,
  onDropAttachments: Tt,
  onSendRoomMessage: Ee,
  onInterruptTurn: Be,
  onQueueFollowUp: Vt,
  onRunFourBotDemo: Xe,
  onSendInstruction: yt,
  onAcceptPatch: nt,
  onRetryPatch: sn,
  onRejectPatch: pa,
  onToggleComparePatch: Rt,
  onPromoteTakeProposal: je,
  onChangePermissionMode: Tn,
  onUpdateBudgetCap: kt,
  onSelectNeedsMeOption: Ln,
  onFreeformNeedsMeReply: bn,
  onToggleSplitCompareCandidate: Et,
  onToggleAutoApprovePolicy: Ze,
  onRollbackConflictAudit: He,
  shotRoutingPreview: Pe = null,
  onOpenModelSettings: Qe,
  virtualGroupRelayStatus: ze = null,
  onStopTeamCollaboration: sa,
  defaultAestheticScopeTag: ht,
  onLoadContactSheetPreview: xe,
  onSubmitTasteCorrection: Kt,
  onDirectExportFromAesthetic: $e,
  onLocalizedClipRedo: ja,
  hostAdapter: $t,
  onProviderNeedsMeCard: Rn,
  onApproveUniversalProviderBudget: at,
  onRejectUniversalProviderBudget: rn,
  onUpsertNeedsMeCard: En,
  onDismissNeedsMeCard: on,
  disableProviderNeedsMeSubscription: At = !1,
  pendingNeedsMeDecisionIds: Hn,
  onResumeApprovedProviderTurn: Nt,
  nativeNeedMeSnapshots: $n = [],
  nativeNeedMeErrors: An,
  onResolveNativeNeedMe: pt,
  onAuthorizeIntermediateMedia: qt,
  onAddIntermediateMediaToTimeline: _e
}) {
  const gn = c.useRef(0);
  c.useEffect(() => {
    gn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = gn.current);
  });
  const [ft, Dt] = c.useState(""), [Ft, vn] = c.useState(wa), [Je, Ct] = c.useState(nn), [Wn, Ot] = c.useState(
    Ma
  ), [L, Ve] = c.useState(G), [cn, fa] = c.useState(!1), [Gt, xn] = c.useState(!1), [Ae, Bt] = c.useState(!1), [bt, Ke] = c.useState(!1), [gt, Xt] = c.useState({}), [Pt, Ne] = c.useState([]), [m, _] = c.useState(null), [T, O] = c.useState(!1), [se, le] = c.useState(!1), [ee, ue] = c.useState(!1), [X, me] = c.useState(null), [Se, Le] = c.useState(), [ct, It] = c.useState(-1), [Jt, zt] = c.useState([]), qe = c.useRef(), [be, oe] = c.useState({}), [de, Ge] = c.useState({}), [ye, Te] = c.useState(null);
  c.useEffect(() => {
    if (!ye) return;
    const d = ($) => {
      $.key === "Escape" && Te(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [ye]);
  const [rt, lt] = c.useState([]), [Dn, Fn] = c.useState(null), [On, Yt] = c.useState({}), st = c.useRef(/* @__PURE__ */ new Set()), [ia, ln] = c.useState(() => /* @__PURE__ */ new Set()), ra = c.useRef(En);
  ra.current = En;
  const Un = At ? void 0 : $t?.onProviderNeedsMeCard ?? Rn;
  c.useEffect(() => {
    if (!Un) return;
    const d = Un(($) => {
      if (ra.current) {
        ra.current($);
        return;
      }
      lt((Q) => {
        const he = Q.findIndex((D) => D.decisionId === $.decisionId);
        return he >= 0 ? Q.map((D, ce) => ce === he ? $ : D) : [...Q, $];
      });
    });
    return () => {
      d?.();
    };
  }, [Un]);
  const ot = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const $ of C)
      d.set($.decisionId, $);
    for (const $ of rt)
      d.has($.decisionId) || d.set($.decisionId, $);
    return Array.from(d.values());
  }, [C, rt]), dn = async (d, $, Q) => {
    if (st.current.has(d.decisionId))
      return;
    if (Fn(null), Ln) {
      st.current.add(d.decisionId), ln(new Set(st.current));
      try {
        await Ln(d, $, Q);
      } finally {
        st.current.delete(d.decisionId), ln(new Set(st.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const he = d.providerBudgetRequest;
    if ($.actionType === "cancel") {
      const D = $t?.rejectUniversalProviderBudget ?? rn;
      st.current.add(d.decisionId), ln(new Set(st.current));
      try {
        D && await Promise.resolve(D({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        st.current.delete(d.decisionId), ln(new Set(st.current)), lt(
          (ce) => ce.filter((We) => We.decisionId !== d.decisionId)
        ), on?.(d.decisionId);
      }
      return;
    }
    if ($.actionType === "approve_plan" || $.actionType === "raise_cap") {
      const D = $t?.approveUniversalProviderBudget ?? at;
      if (!D) {
        Fn(
          t === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ce = $.payload?.maxBudgetCeilingUsd, We = typeof ce == "number" && Number.isFinite(ce) && ce > 0 ? ce : he.recommendedCeilingUsd;
      st.current.add(d.decisionId), ln(new Set(st.current));
      try {
        const De = await D({
          projectId: he.projectId,
          providerId: he.providerId,
          modelId: he.modelId,
          inputSha256: he.inputSha256,
          maxBudgetCeilingUsd: We,
          decisionId: d.decisionId
        });
        if (!De.ok) {
          Fn(De.messageZh);
          return;
        }
        lt((it) => it.filter((dt) => dt.decisionId !== d.decisionId)), on?.(d.decisionId), Nt?.({
          card: d,
          approvalToken: De.approvalToken,
          maxBudgetCeilingUsd: De.maxBudgetCeilingUsd
        }), Ee?.({
          content: `已批准 ${he.modelId} 单次预算上限 $${De.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${De.approvalToken} 继续执行。`
        });
      } catch (De) {
        Fn(
          De instanceof Error ? De.message : t === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        st.current.delete(d.decisionId), ln(new Set(st.current));
      }
    }
  }, Lt = c.useRef(null), Qt = c.useRef(null), Zn = c.useRef(null), yn = c.useRef(null), kn = c.useRef(!0), ba = c.useRef(0), St = c.useRef(null), Ha = c.useRef(null), Wa = Xr(h);
  c.useEffect(() => {
    const d = yn.current;
    d && kn.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [w]), c.useEffect(() => {
    const d = yn.current;
    if (!d || typeof ResizeObserver > "u") return;
    const $ = new ResizeObserver(() => {
      kn.current && (d.scrollTop = d.scrollHeight);
    });
    return $.observe(d), () => $.disconnect();
  }, []);
  const ga = F?.filter((d) => d.origin === "orca_real_bot") ?? [], Vn = y === "orca_linked_group" ? ga.filter(ui) : [], wt = Vn.length > 0 ? Vn : Jr(J), _a = Se?.query ?? "", Ua = Vn.filter(({ displayName: d }) => d.toLowerCase().includes(_a)), Za = /* @__PURE__ */ new Set([...Jt, ...[...w].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), Va = [
    ...Yr.some((d) => d.includes(_a)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Za).flatMap((d) => Ua.filter(({ botId: $ }) => $ === d))
  ], Ka = Ua.filter(({ botId: d }) => !Za.has(d)), Kn = [...Va, ...Ka], Nn = !!(Se && Kn.length);
  c.useEffect(() => {
    if (qe.current === void 0 || !St.current) return;
    const d = qe.current;
    qe.current = void 0, St.current.focus(), St.current.setSelectionRange(d, d);
  }, [ft]);
  const oa = Vn.filter((d) => !d.paused).length, qn = Vn.length > 0 ? "orca_linked_group" : "local_builtin_studio", qa = qn === "local_builtin_studio" && ga.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    ga.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: aa, children: "导入已有团队" })
  ] }), u = wt.find((d) => d.botId === J) ?? wt[0] ?? null, M = x ?? Qr({
    roomMode: qn,
    orcaConnected: P,
    linkedBotCount: oa
  }), H = [...w].reverse().find(
    (d) => d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), Y = () => {
    vn(!1), Ct(!1), Ot(!1);
  }, K = () => {
    Le(void 0), le(!1), ue(!1), Ve(!1), fa(!1), xn(!1), Bt(!1), Ke(!1);
  }, Re = Ft || Je || Wn || Nn || se || ee || L || cn || Gt || Ae || bt;
  c.useEffect(() => {
    if (!Re) return;
    const d = (Q) => {
      Q.key === "Escape" && (Y(), K());
    }, $ = (Q) => {
      const he = Q.target;
      if (he instanceof Node) {
        if (!Lt.current?.contains(he)) {
          Y(), K();
          return;
        }
        Qt.current?.contains(he) || Y(), Zn.current?.contains(he) || K();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", $), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", $);
    };
  }, [Re]);
  const Ce = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, we = (d, $) => {
    const Q = d.slice(0, $), he = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(Q), D = he?.[1]?.toLowerCase();
    if (D === void 0 || D.includes(" ") && !Vn.some(({ displayName: De }) => De.toLowerCase().startsWith(D))) {
      Le(void 0);
      return;
    }
    const ce = $ - (he?.[1]?.length ?? 0) - 1, We = d[ce - 1];
    if (We && /[._%+@-]/.test(We)) {
      Le(void 0);
      return;
    }
    Se?.start === ce && Se.end === $ && Se.query === D || (Le({ start: ce, end: $, query: D }), It(-1), ue(!1), Ve(!1));
  }, Oe = (d, $) => {
    Dt(d), d.startsWith("/") ? (le(!0), Le(void 0), ue(!1), Ve(!1)) : (le(!1), we(d, $));
  }, Ht = async (d) => {
    _(null);
    try {
      const $ = await d();
      Ne((Q) => [...new Map(
        [...Q, ...$].map((he) => [he.filePath, he])
      ).values()].slice(0, 16));
    } catch ($) {
      _($ instanceof Error ? $.message : String($));
    }
  }, un = (d) => Ht(
    async () => d.map(($) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: no($.name),
      filePath: $.name,
      displayName: $.name,
      ...$.type ? { mimeType: $.type } : {},
      sizeBytes: $.size
    }))
  ), Gn = (d) => {
    d.preventDefault(), O(!1);
    const $ = Array.from(d.dataTransfer.files);
    $.length && (Tt ? Ht(() => Tt($)) : un($));
  }, va = (d = "idle") => {
    const $ = ft.trim();
    if (!(!$ && Pt.length === 0)) {
      if (d === "steer_now" && Pn) {
        Pn({
          content: $,
          ...Pt.length > 0 ? { attachments: Pt } : {},
          ...X ? { selectedSkillId: X } : {}
        }), Dt(""), Ne([]), me(null), K(), St.current && (St.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !_n && Vt) {
        Vt($), Dt(""), me(null), St.current && (St.current.style.height = "auto");
        return;
      }
      Ee ? Ee({
        content: $,
        ...Pt.length > 0 ? { attachments: Pt } : {},
        ...X ? { selectedSkillId: X } : {}
      }) : yt($), Dt(""), Ne([]), me(null), K(), St.current && (St.current.style.height = "auto");
    }
  }, os = (d) => {
    d.preventDefault(), va(H ? "queue" : "idle");
  }, $r = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (Nn) {
        if (d.key === "Escape") {
          d.preventDefault(), Le(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const $ = Kn.length, Q = ct < 0 ? d.key === "ArrowDown" ? 0 : $ - 1 : (ct + (d.key === "ArrowDown" ? 1 : -1) + $) % $;
          It(Q), document.getElementById(`mention-option-${Kn[Q]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const $ = Kn[Math.max(ct, 0)];
          $ && ei($);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), va(H ? "queue" : "idle"));
    }
  }, ei = (d) => {
    if (!Se) return;
    const $ = `@${d.displayName} `, Q = ft.slice(Se.end).replace(/^ +/, "");
    qe.current = Se.start + $.length, Dt(ft.slice(0, Se.start) + $ + Q), d.botId !== "everyone" && zt((he) => [d.botId, ...he.filter((D) => D !== d.botId)]), Le(void 0);
  }, Ar = (d) => {
    oe(($) => ({
      ...$,
      [d]: !$[d]
    }));
  }, Xn = u ? u.displayName : "分镜导演", cs = W.find((d) => d.agentId === ne) ?? W.find((d) => d.isDefault) ?? W[0] ?? null, ca = ae.find((d) => d.modelId === pe) ?? ae.find((d) => d.isDefault) ?? ae[0] ?? null, Dr = R.find((d) => d.id === z) ?? R[0] ?? { label: "本机" }, Ga = ve.find((d) => d.sessionId === Fe) ?? null, Xa = P && W.length > 0, ti = Xa ? [
    cs?.displayName ?? cs?.agentId,
    ca?.label ?? ca?.modelId,
    ca && ca.effortsKnown !== !1 && ca.efforts.length > 0 ? V ?? ca.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", ni = new Map(ut.map((d) => [d.botId, d])), Fr = ut.filter(({ state: d }) => d === "working").length, Ra = M.mcpServers[0], ls = Z?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ea = qn === "orca_linked_group" ? `${oa} 位真实 Bot 已连接 · ${Fr} 位工作中 · 默认负责人：${Xn}` : `本地协作模式 · 默认负责人：${Xn}（连接 Orca 后可切换真实团队）`, Or = new Set(U), $a = [...A].reverse().find((d) => !Or.has(d.auditId)), Br = i.length > 0 || r.length > 0, ai = w.length > 0 || ot.length > 0 || !!(Pe && Pe.length > 0) || !!($a && He), Ja = p.projectCostCapUsd <= 0 || p.runCostCapUsd <= 0, Aa = Ja ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Wa.toFixed(2)}/$${hl(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ n.jsxs(
    "aside",
    {
      ref: Lt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": qn,
      children: [
        /* @__PURE__ */ n.jsxs(
          "header",
          {
            ref: Qt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ n.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${oa > 0 && P ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": oa > 0 && P ? "green" : "muted",
                    title: B ? `${B} · ${Ea}` : Ea,
                    "aria-label": B ? `${B} · ${Ea}` : Ea
                  }
                ),
                /* @__PURE__ */ n.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? ls, children: B ? `Orca Group · ${B}` : ls }),
                /* @__PURE__ */ n.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Wn,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Xn}）`,
                    onClick: () => {
                      const d = !Wn;
                      Y(), Ot(d);
                    },
                    children: [
                      qn === "local_builtin_studio" ? "内置预览 · " : "",
                      wt.length,
                      " 人"
                    ]
                  }
                ),
                ot.length > 0 && /* @__PURE__ */ n.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      ot.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ft ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ft,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !Ft;
                      Y(), vn(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Je ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Je,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !Je;
                      Y(), Ct(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              Wn && /* @__PURE__ */ n.jsxs(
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
                        Xn,
                        "）"
                      ] }),
                      /* @__PURE__ */ n.jsx("span", { className: "ovs-header-popover-sub", children: qn === "orca_linked_group" ? `${oa} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    wt.map((d) => {
                      const $ = d.botId === u?.botId, Q = P && d.origin === "orca_real_bot" && ui(d) && !d.paused, he = ni.get(d.botId), D = he?.state === "waiting" ? "dot-warn" : he?.state === "offline" ? "dot-muted" : Q ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${$ ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String($),
                          "data-online-dot": Q ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ n.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${D}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ n.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : he ? js[he.state] : Q ? "在线" : "待命"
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
                                  an?.(d.botId), Ot(!1);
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
              Ft && /* @__PURE__ */ n.jsxs(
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
                          vn(!1), aa?.();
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
                          vn(!1), Ut?.();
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
                          vn(!1), na?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Mn && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          vn(!1), Mn(u?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Ra && /* @__PURE__ */ n.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ra.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { children: Ra.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Je && /* @__PURE__ */ n.jsxs(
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
                          Ct(!1), Xe("brand-15s-flagship");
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
                          Ct(!1), Xe("tech-unboxing-15s");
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
                          Ct(!1), Xe("mood-color-demo");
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
                          Ct(!1), K(), Ve((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          Aa,
                          "）"
                        ]
                      }
                    ),
                    Qe && /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          Ct(!1), Qe();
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
        ut.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: wt.map(({ botId: d, displayName: $ }) => {
          const Q = ni.get(d), he = Q ? `${$} · ${js[Q.state]}` : "";
          return Q && /* @__PURE__ */ n.jsxs(
            "div",
            {
              className: "ovs-team-live-item",
              "data-state": Q.state,
              "data-active-chat-id": Q.activeChatId,
              title: `${he}${Q.activeSummary ? ` — ${Q.activeSummary}` : ""}`,
              children: [
                /* @__PURE__ */ n.jsxs("div", { className: "ovs-team-live-head", title: he, children: [
                  /* @__PURE__ */ n.jsx("strong", { className: "ovs-team-live-label", children: $ }),
                  " ",
                  /* @__PURE__ */ n.jsx("span", { className: "ovs-team-live-status", children: `· ${js[Q.state]}` })
                ] }),
                Q.activeSummary && /* @__PURE__ */ n.jsx("small", { className: "ovs-team-live-summary", children: Q.activeSummary })
              ]
            },
            d
          );
        }) }),
        qa,
        ze && !ze.cancelled && (ze.activeRelays.length > 0 || ze.queuedTargets.length > 0) && /* @__PURE__ */ n.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ n.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, ze.hopCount)}/${ze.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, ze.hopCount)}/${ze.maxHops})`,
                ze.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${ze.queuedTargets.length} 项` : ` · ${ze.queuedTargets.length} queued`)
              ] }),
              sa && /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: sa,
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
            ref: yn,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? kn.current = !0 : d.scrollTop < ba.current && (kn.current = !1), ba.current = d.scrollTop;
            },
            onClick: Y,
            children: [
              B && /* @__PURE__ */ n.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${B}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${B}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              E && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: E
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
              f && !ot.some(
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
              !ai && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ n.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ n.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                qa,
                /* @__PURE__ */ n.jsx("div", { className: "ovs-chat-empty-chips", children: dl.map((d) => /* @__PURE__ */ n.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ee ? Ee({ content: d }) : yt(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Map();
                for (const D of w)
                  D.senderType === "bot" && $.set(D.senderId, D.messageId);
                const Q = /* @__PURE__ */ new Map();
                for (const D of w) {
                  const ce = D.turnTrace, We = ce?.activitySteps?.length ? ce.activitySteps : ce ? Ui(ce) : [], De = /* @__PURE__ */ new Map();
                  for (const it of We)
                    if (it.kind === "need_me" && it.needMeSnapshot) {
                      const dt = xa(it.needMeSnapshot);
                      De.set(dt, it.needMeSnapshot), d.add(dt);
                    }
                  for (const it of ce?.needMeSnapshots ?? []) {
                    const dt = xa(it);
                    De.set(dt, it), d.add(dt);
                  }
                  if (D.senderType === "bot" && $.get(D.senderId) === D.messageId) {
                    for (const it of $n)
                      if (it.botId && it.botId === D.senderId) {
                        const dt = xa(it);
                        !d.has(dt) && !De.has(dt) && (De.set(dt, it), d.add(dt));
                      }
                  }
                  De.size > 0 && Q.set(D.messageId, [...De.values()]);
                }
                const he = [];
                for (const D of $n) {
                  const ce = xa(D);
                  d.has(ce) || (d.add(ce), he.push(D));
                }
                return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                  w.map((D) => {
                    const ce = D.turnTrace, We = ce?.actionExecution, De = N?.[D.messageId], it = !!be[D.messageId], dt = !!de[D.messageId], Cn = ce?.state === "working", mn = ce?.activitySteps?.length ? ce.activitySteps : ce ? Ui(ce) : [], si = [...mn].reverse().find((re) => re.kind === "tool" && re.state === "running"), ii = [...mn].reverse().find((re) => re.kind === "assistant_note"), ds = Cn && ce.agentStatusDetail === "waiting_approval", Pr = Cn ? void 0 : Mr(ce?.startedAtMs, ce?.completedAtMs), zr = ds ? "等待确认中" : si ? `正在执行：${si.label}` : "思考中", ri = !Cn || D.content !== ii?.label && D.content !== ii?.detail && !(ce.orcaChatId && mn.length && D.content.startsWith("已发送给「")), Ya = mn.filter(
                      (re) => re.kind === "assistant_note" && (Cn || !ri || re.label.trim() !== D.content.trim())
                    ), Lr = !Cn && Ya.length > 0 && (Ya.length > 1 || Ya.some(
                      (re) => re.state === "info" || !!re.timestampIso || !!re.mediaItems?.length || /[#*\n`![|]/.test(re.label)
                    )), Da = mn.filter((re) => re.kind === "thinking"), Hr = ol(ce, mn), oi = Q.get(D.messageId) ?? [];
                    return /* @__PURE__ */ n.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${D.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${D.messageId}`,
                        children: [
                          /* @__PURE__ */ n.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ n.jsx("strong", { children: D.senderName }),
                            ce && /* @__PURE__ */ n.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${ce.state}`,
                                "data-testid": `turn-state-pill-${D.messageId}`,
                                children: ul[ce.state]
                              }
                            )
                          ] }),
                          Cn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${D.messageId}`, title: ce.thinkingSummary, children: [
                              /* @__PURE__ */ n.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              zr,
                              mn.length > 0 && ` · ${mn.length} 步`,
                              ce?.startedAtMs !== void 0 && /* @__PURE__ */ n.jsx(sl, { startedAtMs: ce.startedAtMs })
                            ] }),
                            Be && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${D.messageId}`,
                                onClick: () => Be(D.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          mn.length > 0 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !Cn && /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${D.messageId}`,
                                "aria-expanded": it,
                                onClick: () => Ar(D.messageId),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: it ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsx("span", { children: ll(mn, Pr) })
                                ]
                              }
                            ),
                            (Cn || it) && /* @__PURE__ */ n.jsx(rl, { messageId: D.messageId, steps: mn, live: Cn })
                          ] }),
                          Lr && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${D.messageId}`,
                              children: Ya.map((re, Ue) => /* @__PURE__ */ n.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${D.messageId}-${Ue}`,
                                  children: /* @__PURE__ */ n.jsx(
                                    Ws,
                                    {
                                      text: re.label,
                                      onImageClick: (Mt, In) => Te({ src: Mt, alt: In })
                                    }
                                  )
                                },
                                re.stepId
                              ))
                            }
                          ),
                          oi.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${D.messageId}`,
                              children: oi.map((re) => {
                                const Ue = xa(re);
                                return /* @__PURE__ */ n.jsx(
                                  zi,
                                  {
                                    locale: t,
                                    snapshot: re,
                                    errorMessage: An?.[Ue] ?? null,
                                    onResolve: pt
                                  },
                                  Ue
                                );
                              })
                            }
                          ),
                          ri && (D.senderType === "bot" && (ce?.state === "done" || !ce) ? mo(D.content).map((re, Ue) => {
                            if (re.kind === "treatment") {
                              const Mt = (In) => {
                                Ee ? Ee({ content: In }) : yt(In);
                              };
                              return /* @__PURE__ */ n.jsx(
                                el,
                                {
                                  data: re.data,
                                  onStartShoot: (In) => Mt(`按视觉方案「${In.title}」立即按此开拍执行`),
                                  onSwitchLook: (In) => Mt(`保留「${In.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${D.messageId}_t_${Ue}`
                              );
                            }
                            return re.kind === "aesthetic-report" ? /* @__PURE__ */ n.jsx(
                              Qc,
                              {
                                data: re.data,
                                defaultScopeTag: ht,
                                onLoadContactSheetPreview: xe,
                                onSubmitTasteCorrection: Kt,
                                onDirectExport: $e,
                                onLocalizedClipRedo: ja
                              },
                              `${D.messageId}_r_${Ue}`
                            ) : /* @__PURE__ */ n.jsx(
                              Ws,
                              {
                                text: re.text,
                                onImageClick: (Mt, In) => Te({ src: Mt, alt: In })
                              },
                              `${D.messageId}_m_${Ue}`
                            );
                          }) : /* @__PURE__ */ n.jsx("p", { className: "ovs-room-bubble-content", children: D.content })),
                          /* @__PURE__ */ n.jsx(
                            cl,
                            {
                              messageId: D.messageId,
                              items: Hr,
                              onOpenLightbox: (re, Ue, Mt) => Te({ src: re, alt: Ue, media: Mt }),
                              onAuthorizeMedia: qt,
                              onAddToTimeline: _e
                            }
                          ),
                          We && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ n.jsx("span", { children: We.summaryZh }),
                            We.status === "applied" && _t?.(We.batchKey) && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => xt?.(D.messageId), children: "撤销" }),
                            We.pendingActions?.some((re) => re.type !== "propose_ai_generation") && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => tn?.(D.messageId), children: "采纳到时间轴" }),
                            We.skippedCount > 0 && /* @__PURE__ */ n.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              We.skippedCount,
                              " 项：",
                              We.warnings?.at(-1)
                            ] }),
                            We.pendingMediaAuthorizations && We.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ n.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ n.jsxs("label", { children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!On[D.messageId],
                                    onChange: (re) => {
                                      const Ue = re.currentTarget.checked;
                                      Yt((Mt) => ({ ...Mt, [D.messageId]: Ue }));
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
                                  disabled: !fn,
                                  onClick: () => fn?.(D.messageId, !!On[D.messageId]),
                                  children: `全部上轨（共 ${We.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            We.pendingMediaAuthorizations?.map((re) => /* @__PURE__ */ n.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (Ue) => {
                                  Ue.preventDefault(), Ye?.(D.messageId, re.requestId, new FormData(Ue.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: re.title ?? re.fileName }),
                                  /* @__PURE__ */ n.jsx("small", { title: re.filePath, children: re.filePath }),
                                  /* @__PURE__ */ n.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[re.mediaKind],
                                    " · ",
                                    re.sizeBytes.toLocaleString(),
                                    " B · ",
                                    re.targetTrack ?? (re.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    re.startFrame !== void 0 ? `${re.startFrame} 帧` : re.startSec !== void 0 ? `${re.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ n.jsxs("label", { children: [
                                    /* @__PURE__ */ n.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ n.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Ye, children: "确认授权并导入时间轴" })
                                ]
                              },
                              re.requestId
                            )),
                            We.pendingActions?.map((re, Ue) => re.type === "propose_ai_generation" && /* @__PURE__ */ n.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              re.prompt
                            ] }, Ue))
                          ] }),
                          D.senderType === "system" && D.content === to && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: aa,
                              children: "导入已有团队"
                            }
                          ),
                          (D.orcaChatId ?? ce?.orcaChatId) && (ds || ce?.state === "blocked" && pn?.(D.messageId)) && /* @__PURE__ */ n.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            ds && /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ n.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ n.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ n.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${D.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: gt[D.messageId] ?? "",
                                    onChange: (re) => {
                                      const Ue = re.target.value;
                                      Xt((Mt) => ({ ...Mt, [D.messageId]: Ue }));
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
                                      const re = D.orcaChatId ?? ce?.orcaChatId ?? "", Ue = (gt[D.messageId] ?? "").trim() || "同意继续";
                                      zn && re ? zn({
                                        kind: "chat_waiting_reply",
                                        environmentId: ce?.orcaChatEnvironment ?? z,
                                        sessionId: re,
                                        replyText: Ue
                                      }) : Ee && Ee({ content: Ue }), Xt((Mt) => ({ ...Mt, [D.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            ce?.state === "blocked" && pn?.(D.messageId) && /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => tt?.(D.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          De && /* @__PURE__ */ n.jsxs("div", { role: "error" in De ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in De ? `未能投递至执行引擎：${De.error}` : `已投递 · 回执：${De.messageId}`,
                            "error" in De && /* @__PURE__ */ n.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ n.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    vt ? vt(D, { kind: "retry", labelZh: "一键重试投递" }) : Zt?.(D);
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
                                    vt ? vt(D, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Zt?.(D);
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
                                    vt ? vt(D, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (K(), Bt(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          D.attachments && D.attachments.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "ovs-bubble-attachments", children: D.attachments.map((re) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            re.displayName
                          ] }, re.attachmentId)) }),
                          (ce?.thinkingSummary || Da.length > 0) && !Cn && /* @__PURE__ */ n.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${D.messageId}`,
                                "aria-expanded": dt,
                                onClick: () => Ge((re) => ({
                                  ...re,
                                  [D.messageId]: !re[D.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", children: dt ? "▾" : "▸" }),
                                  /* @__PURE__ */ n.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${D.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        Da.length > 0 ? `（${Da.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            dt && /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${D.messageId}`,
                                children: Da.length > 0 ? Da.map((re) => /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: Ca(re.label) ?? re.label }, re.stepId)) : /* @__PURE__ */ n.jsx("div", { className: "ovs-thinking-detail-item", children: Ca(ce?.thinkingSummary) ?? ce?.thinkingSummary })
                              }
                            )
                          ] }),
                          ce?.artifactLinks && ce.artifactLinks.length > 0 && /* @__PURE__ */ n.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${D.messageId}`,
                              children: ce.artifactLinks.map((re) => /* @__PURE__ */ n.jsxs("span", { className: "ovs-artifact-pill", children: [
                                re.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                re.labelZh
                              ] }, re.artifactId))
                            }
                          ),
                          ce && !ce.orcaChatId && (ce.state === "working" || ce.state === "thinking" || ce.state === "queued") && /* @__PURE__ */ n.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${D.messageId}`,
                              onClick: () => Be?.(D.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      D.messageId
                    );
                  }),
                  he.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: he.map((D) => {
                    const ce = xa(D);
                    return /* @__PURE__ */ n.jsx(
                      zi,
                      {
                        locale: t,
                        snapshot: D,
                        errorMessage: An?.[ce] ?? null,
                        onResolve: pt
                      },
                      ce
                    );
                  }) })
                ] });
              })(),
              Pe && Pe.length > 0 && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ n.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ n.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Pe.reduce((d, $) => d + $.estimatedCostUsd, 0).toFixed(2),
                        Pe.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ n.jsx("ul", { className: "ovs-shot-routing-list", children: Pe.map((d, $) => {
                      const Q = d.chosenChannel === "local_motion_graphic_ae";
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
                                className: Q ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: Q ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((he) => as(he)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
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
              ot.length > 0 && /* @__PURE__ */ n.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: ot.map((d) => {
                const $ = d.conflictId ? S.find(
                  (he) => he.conflictId === d.conflictId
                ) ?? null : null, Q = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ n.jsx(
                  Gc,
                  {
                    locale: t,
                    card: d,
                    activePlan: Q,
                    conflictSession: $,
                    autoApprovePolicy: I,
                    conflictAuditLog: A,
                    rolledBackAuditIds: U,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? Dn ?? f : null,
                    actionPending: !!(Hn?.has(d.decisionId) || ia.has(d.decisionId)),
                    onSelectOption: (he, D, ce) => dn(he, D, ce),
                    onFreeformReply: (he, D) => bn?.(he, D),
                    onToggleSplitComparePatch: Et,
                    onToggleAutoApprovePolicy: Ze,
                    onRollbackConflictAudit: He
                  },
                  d.decisionId
                );
              }) }),
              $a && He && /* @__PURE__ */ n.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ n.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      $a.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      $a.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ n.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => He($a.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ai && Br && /* @__PURE__ */ n.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ n.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ n.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ n.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ n.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((d) => {
                    const $ = ml(d.authorBotId), Q = o === d.patchId;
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
                                onClick: () => nt(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => Rt(d.patchId),
                                children: Q ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => sn(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => pa(d.patchId),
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
                        borderLeftColor: ma["director-bot"].colorHex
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
                              children: ma["director-bot"].displayNameZh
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
                            onClick: () => je(d.clipId, d.takeId),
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
            ref: Zn,
            className: `ovs-composer-dock${T ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: os,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), O(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && O(!1);
            },
            onDrop: Gn,
            children: [
              /* @__PURE__ */ n.jsx(
                ho,
                {
                  open: L,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: p,
                  projectSpentUsd: Wa,
                  costLedger: h,
                  vaultRecords: g,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: Tn,
                  onUpdateBudgetCap: kt,
                  onOpenModelSettings: Qe
                }
              ),
              /* @__PURE__ */ n.jsx(
                po,
                {
                  open: cn,
                  locale: t,
                  onPickAttachment: () => {
                    K(), mt ? Ht(mt) : Ha.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = St.current;
                    if (K(), !d) return;
                    d.focus();
                    const { selectionStart: $, selectionEnd: Q } = d, he = ft.slice(0, $), D = he + (he && !/[\s\p{P}]$/u.test(he) ? " @" : "@"), ce = D + ft.slice(Q);
                    qe.current = D.length, Dt(ce), we(ce, D.length);
                  },
                  onTriggerSlash: () => {
                    K(), le(!0);
                  },
                  onTriggerSkills: () => {
                    K(), ue(!0);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                fo,
                {
                  open: Gt,
                  locale: t,
                  members: wt,
                  defaultResponderBotId: u?.botId ?? null,
                  mentionOnly: et,
                  onSelectResponder: (d) => {
                    ta?.(!1), an?.(d), xn(!1);
                  },
                  onSelectMentionOnly: () => {
                    ta?.(!0), xn(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                bo,
                {
                  open: Ae,
                  locale: t,
                  orcaConnected: P,
                  loadingEngines: ie,
                  loadingModels: te,
                  engines: W,
                  models: ae,
                  selectedAgentId: cs?.agentId ?? null,
                  selectedModelId: ca?.modelId ?? null,
                  selectedEffort: V,
                  hasActiveSession: !!(Fe || w.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => fe?.(d),
                  onSelectModel: (d, $) => {
                    Me?.(d, $), Bt(!1);
                  },
                  onSelectEffort: (d) => {
                    ke?.(d), Bt(!1);
                  }
                }
              ),
              /* @__PURE__ */ n.jsx(
                go,
                {
                  open: bt,
                  locale: t,
                  memberName: Xn,
                  environments: R,
                  activeEnvironmentId: z,
                  sessions: ve,
                  activeSessionId: Fe,
                  loading: ea,
                  onClose: () => Ke(!1),
                  onSelectEnvironment: j,
                  onSelectSession: (d) => {
                    Bn?.(d), Ke(!1);
                  },
                  onCreateNewSession: () => {
                    Sa?.(), Ke(!1);
                  },
                  onRenameSession: (d, $) => ha?.(d, $)
                }
              ),
              !mt && /* @__PURE__ */ n.jsx(
                "input",
                {
                  ref: Ha,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (d) => {
                    un(Array.from(d.currentTarget.files ?? [])), d.currentTarget.value = "";
                  }
                }
              ),
              m && /* @__PURE__ */ n.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                m
              ] }),
              Nn && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Va], ["BOTS", Ka]].map(([d, $]) => $.length > 0 && /* @__PURE__ */ n.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ n.jsx("div", { className: "ovs-mention-heading", children: d }),
                    $.map((Q, he) => /* @__PURE__ */ n.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${Q.botId}`,
                        "data-testid": `mention-option-${Q.botId}`,
                        "aria-selected": Kn[Math.max(ct, 0)]?.botId === Q.botId,
                        onMouseDown: (D) => D.preventDefault(),
                        onClick: () => ei(Q),
                        children: [
                          /* @__PURE__ */ n.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${he % 3}`, children: Q.botId === "everyone" ? "👥" : Q.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ n.jsx("span", { children: Q.displayName }),
                          Q.paused && /* @__PURE__ */ n.jsx("small", { children: "已暂停" })
                        ]
                      },
                      Q.botId
                    ))
                  ] }, d))
                }
              ),
              se && /* @__PURE__ */ n.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: M.slashCommands.map((d) => /* @__PURE__ */ n.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        Dt(`${d.command} `), le(!1);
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
              ee && (() => {
                const d = M.installedSkills.filter(
                  (Q) => Q.category !== "director" && !mi(Q.skillId)
                ), $ = M.installedSkills.filter(
                  (Q) => Q.category === "director" || mi(Q.skillId)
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
                            d.map((Q) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${Q.skillId}`,
                                onClick: () => {
                                  Dt(Q.triggerPromptZh), me(null), ue(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: Q.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: Q.descriptionZh })
                                ]
                              },
                              Q.skillId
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
                            $.map((Q) => /* @__PURE__ */ n.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${Q.skillId}`,
                                onClick: () => {
                                  Dt(Q.triggerPromptZh), me(Q.skillId), ue(!1);
                                },
                                children: [
                                  /* @__PURE__ */ n.jsx("strong", { children: Q.labelZh }),
                                  /* @__PURE__ */ n.jsx("span", { children: Q.descriptionZh })
                                ]
                              },
                              Q.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-card", children: [
                X && (() => {
                  const d = M.installedSkills.find(
                    ($) => $.skillId === X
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
                              d?.labelZh ?? X
                            ] }),
                            /* @__PURE__ */ n.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => me(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                Pt.length > 0 && /* @__PURE__ */ n.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Pt.map((d) => /* @__PURE__ */ n.jsxs(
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
                              onClick: () => Ne(
                                ($) => $.filter(
                                  (Q) => Q.attachmentId !== d.attachmentId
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
                jn.length > 0 && /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      jn.length,
                      "）：",
                      jn[0]
                    ]
                  }
                ),
                /* @__PURE__ */ n.jsx(
                  "textarea",
                  {
                    ref: St,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Xn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ft,
                    "aria-autocomplete": "list",
                    "aria-controls": Nn ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Nn && ct >= 0 ? `mention-option-${Kn[ct]?.botId}` : void 0,
                    onChange: (d) => {
                      Oe(d.target.value, d.target.selectionStart), Ce(d.target);
                    },
                    onSelect: (d) => {
                      const $ = d.currentTarget;
                      $.selectionStart === $.selectionEnd && !$.value.startsWith("/") ? we($.value, $.selectionStart) : Le(void 0);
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
                            className: `ovs-composer-icon-btn ${cn ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": cn,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !cn;
                              K(), fa(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ n.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Gt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Gt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !Gt;
                              K(), xn(d);
                            },
                            children: t === "zh-CN" ? `回复：${et ? "仅 @" : Xn} ▾` : `Replies: ${et ? "Mentions" : Xn} ▾`
                          }
                        ),
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ja ? "ovs-composer-budget-local" : ""} ${L ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": Ja ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${Aa}` : `Guardrail & budget: ${Aa}`,
                            "aria-expanded": L,
                            title: Ja ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${p.runCostCapUsd.toFixed(2)} · 工程 ${Aa}）`,
                            onClick: () => {
                              const d = !L;
                              K(), Ve(d);
                            },
                            children: [
                              "🛡 ",
                              Aa
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ n.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ae ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Xa,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ae,
                            title: ti,
                            onClick: () => {
                              if (!Xa) return;
                              const d = !Ae;
                              K(), Bt(d);
                            },
                            children: [
                              ti,
                              Xa ? " ▾" : ""
                            ]
                          }
                        ),
                        H ? /* @__PURE__ */ n.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!H.turnTrace?.workerLinks?.length || !H.turnTrace?.orcaChatId) && /* @__PURE__ */ n.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Be?.(H.messageId),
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
                              onClick: () => va("queue"),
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
                              onClick: () => va("steer_now"),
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
                        "aria-expanded": bt,
                        onClick: () => {
                          const d = !bt;
                          K(), d && wn?.(), Ke(d);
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
                        "aria-expanded": bt,
                        onClick: () => {
                          const d = !bt;
                          K(), d && wn?.(), Ke(d);
                        },
                        children: [
                          "👥 ",
                          B || q || ls,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ n.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ga ? Ga.title : Ea,
                        children: [
                          /* @__PURE__ */ n.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ra?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("span", { className: "ovs-footer-status-text", children: Ga ? Ga.title : Ra?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        ye && /* @__PURE__ */ n.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": ye.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => Te(null),
            children: /* @__PURE__ */ n.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ n.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ n.jsx("strong", { children: ye.alt }),
                    /* @__PURE__ */ n.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      ye.media && _e && (ye.media.kind === "image" || ye.media.kind === "video" || ye.media.kind === "audio") && /* @__PURE__ */ n.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            _e(ye.media), Te(null);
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
                          onClick: () => Te(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ n.jsx("div", { className: "ovs-media-lightbox-body", children: ye.media?.kind === "video" ? /* @__PURE__ */ n.jsx(
                    "video",
                    {
                      src: ye.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": ye.alt
                    }
                  ) : /* @__PURE__ */ n.jsx("img", { src: ye.src, alt: ye.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), jr = [400, 1200, 2500], ts = jr.length;
function pl(e) {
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
function fl(e) {
  const s = (e.split(/[?#]/)[0] ?? e).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? e;
}
const Ys = 0.25, Qs = 4, _s = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Zi = [0.5, 1, 1.5, 2, 3], bl = 960, gl = 540, _r = 480, Tr = 270, Vi = _r, Ki = Tr, Rr = 4;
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
function yl(e, t, s = Rr) {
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
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, p = (s - f) / 2, h = (a - v) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(t, p, h, f, v), !0;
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
function qi(e) {
  if (!Number.isFinite(e)) return 1;
  const t = Math.max(Ys, Math.min(Qs, e));
  return Math.round(t * 100) / 100;
}
function Gi(e, t) {
  if (t === "in")
    return _s.find((a) => a > e + 1e-4) ?? Qs;
  for (let s = _s.length - 1; s >= 0; s -= 1) {
    const a = _s[s];
    if (a < e - 1e-4)
      return a;
  }
  return Ys;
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
  const s = ns(e.rate), a = ns(t);
  return s.num === a.num && s.den === a.den ? e.value : rr(e, t, "nearest").value;
}
function Xi(e, t, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Il(t, a));
  return io(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Sl(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function Ji(e, t) {
  const s = Math.max(0, ge(t)), a = e.tracks.filter(
    (l) => l.kind === "video" && en(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || Sl(v)) return !1;
      const p = s - ge(v.timelineStart);
      return p >= 0 && p < ge(v.sourceRange.duration);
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
      const v = f / 255, p = (i[l + 3] ?? 0) / 255, h = v + p * (1 - v);
      h <= 0 || (i[l] = Math.round((o[l] * v + i[l] * p * (1 - v)) / h), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * p * (1 - v)) / h), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * p * (1 - v)) / h), i[l + 3] = Math.round(h * 255));
    }
  }
  return { width: e, height: t, data: i };
}
function Er(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Yi(e, t) {
  const s = Math.max(0, ge(t)), a = e.filter(
    (l) => l.kind === "audio" && en(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = Er(f), p = Math.max(0, Math.min(1, v));
    for (const h of l.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const g = ge(h.timelineStart), b = ge(h.sourceRange.duration), k = s - g;
      if (k < 0 || k >= b) continue;
      const C = ge(h.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, k));
      o.push({
        track: l,
        clip: h,
        sourceTimeSec: C,
        gain: v,
        elementVolume: p
      });
    }
  }
  return o;
}
function Qi(e, t, s) {
  const a = Math.max(0, ge(s));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !en(b))) {
      for (const k of b.clips) {
        if (!k.enabled) continue;
        const C = ge(k.timelineStart), S = C + Math.max(0.04, ge(k.sourceRange.duration));
        if (a >= C - 1e-4 && a <= S + 1e-4) {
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
    (b) => b.clips.some((k) => k.id === i.id)
  ), v = f ? [...f.clips].sort(
    (b, k) => ge(b.timelineStart) - ge(k.timelineStart)
  ) : [], p = v.findIndex((b) => b.id === i.id), h = p > 0 ? v[p - 1] ?? null : null, g = p >= 0 && p < v.length - 1 ? v[p + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), C = a - r;
    if (C >= -1e-4 && C <= k + 1e-4) {
      const S = Math.max(0.02, Math.min(0.98, C / k)), I = hi(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: S,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: S,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: h?.id,
          toSeed: i.id,
          fadeFromBlack: h === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const b = i.transitionOut, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), C = l - k;
    if (a >= C - 1e-4 && a <= l + 1e-4) {
      const S = Math.max(0.02, Math.min(0.98, (a - C) / k)), I = hi(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: S,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: S,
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
function er(e) {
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
function tr(e, t, s, a) {
  const i = Math.max(0, ge(s));
  let r = null, o = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !en(v))) {
      for (const p of v.clips) {
        if (!p.enabled) continue;
        const h = ge(p.timelineStart), g = Math.max(0.04, ge(p.sourceRange.duration)), b = h + g;
        if (i >= h - 1e-4 && i <= b + 1e-4) {
          const k = er(p);
          if (k) {
            r = p, o = k;
            break;
          }
        }
      }
      if (r && o)
        break;
    }
  if (r && o) {
    const v = ge(r.timelineStart), p = Math.max(0, i - v), h = Math.min(o.params.durationSec, p);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (a)
    return null;
  const l = er(t);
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
function nr(e) {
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
function ar(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = pi(l.mathExplainer.templateId);
          return {
            clipId: l.id,
            scene: l.mathExplainer,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              l.mathExplainer.durationSec,
              Math.max(0, i - f)
            )
          };
        }
      }
  if (a || !t?.mathExplainer) return null;
  const r = pi(t.mathExplainer.templateId);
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
function sr(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = gi(l.motion3D.presetId);
          return {
            clipId: l.id,
            scene: l.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(l.motion3D.durationSec, Math.max(0, i - f))
          };
        }
      }
  if (a || !t?.motion3D) return null;
  const r = gi(t.motion3D.presetId);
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
function ir(e, t, s, a) {
  const i = Math.max(0, ge(s));
  for (const o of e.tracks)
    if (!(o.kind !== "video" || !en(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = ge(l.timelineStart), v = Math.max(0.04, ge(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = nr(l);
          if (p)
            return {
              clipId: l.id,
              ...p,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, i - f))
            };
        }
      }
  if (a) return null;
  const r = nr(t);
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
  onInvalidatePlaybackUrl: p,
  previewProxyStatusByUri: h,
  projectFilePath: g,
  luts: b,
  playhead: k,
  subscribePlayhead: C,
  getPlayhead: S,
  isPlaying: I,
  canUndo: A,
  canRedo: U,
  cursorsHidden: G,
  splitCompareOpen: Z,
  splitPositionPct: y,
  comparePatch: B,
  isExpanded: P = !1,
  onToggleExpand: F,
  onImportMedia: J,
  onOpenProject: w,
  onGenerateFirstShot: x,
  onTogglePlay: E,
  onUndo: N,
  onRedo: q,
  onToggleCursorsHidden: R,
  onToggleSplitCompare: z,
  onChangeSplitPosition: j,
  onOpenEditingRoom: W,
  viralityReport: ie = null,
  viralityOverlayOpen: ae,
  onToggleViralityOverlay: te
}) {
  const ne = i?.enabled && !a.tracks.some((u) => !en(u) && u.clips.some((M) => M.id === i.id)) ? i : null, [pe, V] = c.useState("16:9"), [fe, Me] = c.useState(!1), [ke, ve] = c.useState("fit"), [Fe, ea] = c.useState(1), [wn, Bn] = c.useState({
    x: 0,
    y: 0
  }), [Sa, ha] = c.useState(!1), [et, ta] = c.useState({ width: 0, height: 0 }), Pn = c.useRef(null), zn = c.useRef(null), vt = c.useRef(null), Mn = c.useRef(null), jn = c.useRef(null), _n = c.useRef(null), pn = c.useRef(null), tt = c.useRef(null), _t = c.useRef(null), xt = c.useRef(null), tn = c.useRef(null), [Ye, fn] = c.useState(!1), [ut, wa] = c.useState(!1), [nn, Ma] = c.useState({ status: "idle" }), [an, na] = c.useState(0), [aa, Ut] = c.useState(0), [Zt, mt] = c.useState({}), [Tt, Ee] = c.useState({}), [Be, Vt] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), Xe = c.useRef(null), yt = c.useRef(0), nt = c.useMemo(() => {
    const u = Object.entries(Zt);
    if (u.length === 0) return l;
    const M = { ...l ?? {} };
    for (const [H, Y] of u) {
      const K = l?.[H];
      K && K !== Y.baseUrl || (Y.url ? M[H] = Y.url : delete M[H]);
    }
    return M;
  }, [l, Zt]), sn = c.useRef({
    key: "",
    time: k
  }), pa = c.useCallback((u) => () => {
  }, []), Rt = c.useCallback(() => {
    const u = S ? S() : k;
    if (!I) {
      const Oe = `paused:${u.value}:${u.rate}`;
      return sn.current.key !== Oe && (sn.current = { key: Oe, time: u }), sn.current.time;
    }
    const M = Math.max(0, ge(u)), H = Ji(a, u).map((Oe) => `${Oe.track.id}:${Oe.clip.id}`).join(","), Y = Yi(a.tracks, u).map((Oe) => `${Oe.track.id}:${Oe.clip.id}`).join(","), K = Xi(a.tracks, u, a.settings.fps).map((Oe) => Oe.id).join(","), Re = Qi(a, ne, u), Ce = !!(tr(a, ne, u, !0) || sr(a, ne, u, !0) || ar(a, ne, u, !0) || ir(a, ne, u, !0)), we = Re || Ce ? `dyn:${u.value}:${u.rate}` : `play:${H}|${Y}|${K}|${Math.floor(M)}`;
    return sn.current.key !== we && (sn.current = { key: we, time: u }), sn.current.time;
  }, [S, k, I, a, ne]), je = c.useSyncExternalStore(
    C ?? pa,
    Rt,
    () => k
  ), Tn = c.useRef(je);
  Tn.current = S ? S() : k;
  const kt = c.useRef(null), [Ln, bn] = c.useState(!1), [Et, Ze] = c.useState(null), He = c.useRef(!1), Pe = c.useRef(null), Qe = c.useRef(void 0), ze = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, sa = c.useRef(ze), [ht, xe] = c.useState(0), Kt = c.useRef(I);
  Kt.current = I;
  const $e = c.useRef(() => {
  }), ja = c.useRef(() => {
  }), $t = c.useRef(!0), Rn = c.useRef(!0);
  sa.current !== ze && (sa.current = ze, He.current = !1, kt.current = null, Pe.current = null, Qe.current = void 0, sn.current = { key: "", time: k });
  const at = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const u = Pn.current;
    if (!u) return;
    (() => {
      const Y = u.getBoundingClientRect();
      if (Y.width > 0 && Y.height > 0) {
        const K = Math.floor(Y.width), Re = Math.floor(Y.height);
        ta(
          (Ce) => Ce.width === K && Ce.height === Re ? Ce : { width: K, height: Re }
        );
      }
    })();
    let H = null;
    return typeof ResizeObserver < "u" && (H = new ResizeObserver((Y) => {
      const K = Y[0];
      if (!K) return;
      const Re = Math.floor(K.contentRect.width), Ce = Math.floor(K.contentRect.height);
      Re > 0 && Ce > 0 && ta(
        (we) => we.width === Re && we.height === Ce ? we : { width: Re, height: Ce }
      );
    }), H.observe(u)), () => {
      H?.disconnect();
    };
  }, []);
  const rn = c.useMemo(() => {
    if (et.width <= 0 || et.height <= 0) return null;
    const u = Cl(pe), M = Math.max(1, et.width - 4), H = Math.max(1, et.height - 4), Y = Math.max(1, Math.floor(Math.min(M, H * u))), K = Math.max(1, Math.floor(Y / u));
    return { width: Y, height: K };
  }, [et.width, et.height, pe]), En = ke === "fit" ? 1 : Fe, on = ke === "custom" && Fe > 1, At = c.useMemo(() => {
    if (!on) return { maxX: 0, maxY: 0 };
    const u = rn?.width ?? Vi, M = rn?.height ?? Ki, H = et.width > 0 ? et.width : u, Y = et.height > 0 ? et.height : M;
    return {
      maxX: Math.max(0, Math.round((u * Fe - H) / 2)),
      maxY: Math.max(0, Math.round((M * Fe - Y) / 2))
    };
  }, [on, rn, et.width, et.height, Fe]), Hn = c.useCallback(
    (u, M) => ({
      x: Math.max(-At.maxX, Math.min(At.maxX, Math.round(u))),
      y: Math.max(-At.maxY, Math.min(At.maxY, Math.round(M)))
    }),
    [At.maxX, At.maxY]
  ), Nt = c.useMemo(
    () => on ? Hn(wn.x, wn.y) : { x: 0, y: 0 },
    [on, Hn, wn.x, wn.y]
  ), $n = c.useCallback(() => {
    ve("fit"), ea(1), Bn({ x: 0, y: 0 });
  }, []), An = c.useCallback((u) => {
    const M = qi(u);
    ve("custom"), ea(M), M <= 1 && Bn({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const u = Pn.current;
    if (!u) return;
    const M = (H) => {
      if (!(H.ctrlKey || H.metaKey)) return;
      H.preventDefault();
      const Y = H.deltaY < 0 ? 1.2 : 1 / 1.2;
      ve("custom"), ea((K) => {
        const Re = qi(K * Y);
        return Re <= 1 && Bn({ x: 0, y: 0 }), Re;
      });
    };
    return u.addEventListener("wheel", M, { passive: !1 }), () => {
      u.removeEventListener("wheel", M);
    };
  }, []), c.useEffect(() => () => {
    _t.current?.(), _t.current = null;
  }, []);
  const pt = c.useMemo(() => ss(b), [b]), qt = c.useMemo(
    () => Xi(
      a.tracks,
      je,
      a.settings.fps
    ),
    [a.tracks, je, a.settings.fps]
  ), _e = c.useMemo(
    () => Qi(a, ne, je),
    [a, ne, je]
  ), gn = Math.max(2, qt.reduce((u, M) => u + M.text.split(/\r?\n/).length, 0)), ft = ge(je), Dt = (u) => u ? a.tracks.filter(en).flatMap((M) => M.clips).find((M) => M.id === u && M.enabled) : void 0, Ft = c.useMemo(
    () => Ji(a, je),
    [a, je]
  ), vn = Ft[0]?.clip, Je = c.useMemo(
    () => r && !I ? [] : Ft.slice(1),
    [r, I, Ft]
  ), Ct = c.useMemo(
    () => r && !I ? [] : Yi(a.tracks, je),
    [r, I, a.tracks, je]
  ), Wn = c.useMemo(
    () => ut ? Ct.map((u) => ({ ...u, elementVolume: 0 })) : Ct,
    [Ct, ut]
  ), Ot = Nc(
    Wn,
    I,
    nt,
    f,
    g,
    p,
    ze
  ), L = r && !I ? ne : vn, Ve = c.useMemo(
    () => L ? a.tracks.find((u) => u.clips.some((M) => M.id === L.id)) : void 0,
    [a.tracks, L]
  ), cn = c.useMemo(
    () => a.tracks.some((u) => u.kind === "audio" && en(u) && u.solo),
    [a.tracks]
  ), fa = Ve ? typeof Ve.volumeDb == "number" ? Ve.volumeDb : typeof Ve.metadata?.volumeDb == "number" ? Ve.metadata.volumeDb : void 0 : void 0, Gt = Math.max(0, Math.min(1, Er(fa))), xn = ut || !Ve || Ve.muted || !en(Ve) || cn && !Ve.solo || Gt <= 0, Ae = !!L, Bt = !!(L && !ao(L) && Je.length === 0), bt = _e?.blendOptions, Ke = L && (L.id === bt?.fromSeed || L.id === bt?.toSeed) ? bt : void 0, gt = Ke ? Dt(L?.id === Ke.fromSeed ? Ke.toSeed : Ke.fromSeed) : void 0, Xt = c.useMemo(
    () => a.nodeGraphs.find((u) => u.id === L?.nodeGraphId) ?? o,
    [a.nodeGraphs, L?.nodeGraphId, o]
  ), Pt = L?.metadata?.storyboard === !0, Ne = !!(!Z && !Ke && xl(Xt, pt) && (!L || !Pt && L.mediaRef.kind !== "missing")), m = !Z;
  $t.current = Ne, Rn.current = m;
  const _ = Ne ? bl : _r, T = Ne ? gl : Tr, O = L?.mediaRef.uri, se = O ? nt?.[O] : void 0, le = c.useRef(Be);
  le.current = Be;
  const ee = c.useCallback(() => {
    Xe.current !== null && (clearTimeout(Xe.current), Xe.current = null), yt.current += 1;
  }, []);
  c.useEffect(() => () => {
    ee();
  }, [ee]), c.useEffect(() => {
    ee(), He.current = !1, kt.current = null, bn(!1), Ze(null), mt({}), Ee({}), Vt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const u of [
      vt.current,
      Mn.current,
      jn.current,
      _n.current
    ]) {
      const M = u?.getContext("2d");
      u && M && M.clearRect(0, 0, u.width, u.height);
    }
    Ie.syncLookaheadPins([]);
  }, [ze, ee]);
  const ue = c.useCallback(
    (u) => {
      le.current = u, Vt(u);
    },
    []
  ), X = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), me = c.useRef(null);
  c.useEffect(() => {
    ee(), me.current = null, Ze(null), ue({ clipId: L?.id ?? "", uri: O ?? "", phase: "idle", attempt: 0 }), X.current = {
      clipId: L?.id ?? "",
      uri: O ?? "",
      url: O ? l?.[O] : void 0
    };
  }, [L?.id, O, ee, ue]), c.useEffect(() => {
    const u = L?.id ?? "", M = O ?? "", H = M ? l?.[M] : void 0, Y = X.current;
    if (Y.clipId !== u || Y.uri !== M) {
      X.current = { clipId: u, uri: M, url: H };
      return;
    }
    if (H && H !== Y.url) {
      X.current = { clipId: u, uri: M, url: H }, M && (Ee((Ce) => {
        if (!Ce[M]) return Ce;
        const we = { ...Ce };
        return delete we[M], we;
      }), mt((Ce) => {
        if (!(M in Ce)) return Ce;
        const we = { ...Ce };
        return delete we[M], we;
      }));
      const K = me.current;
      if (!!(K && K.clipId === u && K.uri === M && K.gen === yt.current && (K.resolvedUrl === void 0 || K.resolvedUrl === H))) {
        K?.resolvedUrl === H && (me.current = null);
        return;
      }
      ee(), me.current = null, Ze(null), ue({ clipId: u, uri: M, phase: "idle", attempt: 0 });
    }
  }, [L?.id, O, l, ee, ue]), Qe.current !== L?.id && (Qe.current && L?.id && L.mediaRef.kind !== "missing" && !Pt ? Pe.current = {
    clipId: L.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : Pe.current = null, Qe.current = L?.id), (!L || L.mediaRef.kind === "missing" || Et === L.id) && (He.current = !1);
  const Se = c.useCallback(
    async (u, M = !0) => {
      if (p)
        return await p(u, { forceRefresh: M });
      if (v)
        return await v(u, { forceRefresh: M });
      if (f)
        try {
          const H = await f(u);
          return H ? { uri: u, playbackUrl: H } : { uri: u, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (H) {
          const Y = (H instanceof Error ? H.message : String(H ?? "")).toUpperCase(), K = Y.includes("UNAUTHORIZED") || Y.includes("SANDBOX_VIOLATION") || Y.includes("INVALID_FILE_PATH") ? "unauthorized" : Y.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: u, playbackUrl: null, cause: K, message: H instanceof Error ? H.message : String(H) };
        }
      return { uri: u, playbackUrl: null, cause: "unknown" };
    },
    [p, v, f]
  ), Le = c.useCallback(
    (u, M, H, Y = "decode_failed") => {
      if (H >= ts) {
        me.current = null, ue({
          clipId: u.id,
          uri: M,
          phase: "failed",
          attempt: ts,
          cause: Y
        });
        return;
      }
      ee();
      const K = yt.current, Re = H + 1;
      ue({
        clipId: u.id,
        uri: M,
        phase: "retrying",
        attempt: Re,
        cause: Y
      });
      const Ce = jr[H];
      Xe.current = setTimeout(() => {
        Xe.current = null, yt.current === K && (me.current = { clipId: u.id, uri: M, gen: K }, Se(M, !0).then((we) => {
          if (yt.current === K) {
            if (we.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(we.playbackUrl)) {
              me.current?.gen === K && (me.current.resolvedUrl = we.playbackUrl), p || mt((Oe) => ({
                ...Oe,
                [M]: { url: we.playbackUrl, baseUrl: l?.[M] }
              })), Ze(null), Ut((Oe) => Oe + 1);
              return;
            }
            if (me.current = null, we.cause === "transcoding") {
              Ee((Oe) => ({ ...Oe, [M]: !0 })), ue({
                clipId: u.id,
                uri: M,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (we.cause === "unauthorized") {
              ue({
                clipId: u.id,
                uri: M,
                phase: "failed",
                attempt: Re,
                cause: "unauthorized"
              });
              return;
            }
            Le(u, M, Re, we.cause ?? Y);
          }
        }));
      }, Ce);
    },
    [ee, Se, p, l, ue]
  ), ct = c.useCallback(
    (u) => {
      bn(u), u && (ee(), me.current = null, Ze(null), ue({ clipId: L?.id ?? "", uri: O ?? "", phase: "idle", attempt: 0 }), O && Ee((M) => {
        if (!M[O]) return M;
        const H = { ...M };
        return delete H[O], H;
      }));
    },
    [ee, L?.id, O, ue]
  ), It = c.useCallback(() => {
    Kt.current || (($t.current || Rn.current) && $e.current(), $t.current || ja.current());
  }, []), Jt = c.useCallback(
    (u) => {
      if (!L?.id) return;
      const M = u?.uri ?? L.mediaRef.uri, H = u?.url ?? se;
      if (H && Ie.evictByUrl(H), Ze(L.id), L.mediaRef.kind === "missing") return;
      if (!!!(p || v || f)) {
        ue({ clipId: L.id, uri: M, phase: "idle", attempt: 0 });
        return;
      }
      if (!p && M && mt((Ce) => ({
        ...Ce,
        [M]: { url: null, baseUrl: l?.[M] }
      })), u?.cause === "unauthorized") {
        ee(), me.current = null, ue({
          clipId: L.id,
          uri: M,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const K = le.current;
      if (K.clipId === L.id && K.uri === M && K.phase === "retrying" && Xe.current !== null)
        return;
      me.current = null;
      const Re = K.clipId === L.id && K.uri === M ? K.attempt : 0;
      Le(L, M, Re, u?.cause ?? "decode_failed");
    },
    [
      L,
      se,
      p,
      v,
      f,
      l,
      ee,
      Le,
      ue
    ]
  ), zt = c.useCallback(() => {
    if (!L || L.mediaRef.kind === "missing") return;
    const u = L.mediaRef.uri;
    ee(), me.current = null;
    const M = yt.current;
    se && Ie.evictByUrl(se), Ze(null), ue({ clipId: L.id, uri: u, phase: "retrying", attempt: 0 }), p || mt((H) => ({
      ...H,
      [u]: { url: null, baseUrl: l?.[u] }
    })), Se(u, !0).then((H) => {
      yt.current === M && (H.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(H.playbackUrl) ? (p || mt((Y) => ({
        ...Y,
        [u]: { url: H.playbackUrl, baseUrl: l?.[u] }
      })), Ze(null), ue({ clipId: L.id, uri: u, phase: "idle", attempt: 0 }), Ut((Y) => Y + 1)) : H.cause === "transcoding" ? (Ee((Y) => ({ ...Y, [u]: !0 })), ue({ clipId: L.id, uri: u, phase: "idle", attempt: 0 })) : (Ze(L.id), ue({
        clipId: L.id,
        uri: u,
        phase: "failed",
        attempt: ts,
        cause: H.cause ?? "missing_file"
      })));
    });
  }, [
    L,
    se,
    ee,
    p,
    l,
    Se,
    ue
  ]), qe = c.useCallback(() => {
    at.current.getImageDataCallCount += 1;
  }, []), be = Oi(
    L,
    L ? ft - ge(L.timelineStart) : 0,
    I,
    xn,
    _,
    T,
    nt,
    f,
    g,
    Bt,
    {
      volume: Gt,
      onAudioStatus: Ma,
      retrySignal: an,
      mediaReloadSignal: aa,
      suppressAutoResolve: !!(L?.id && Be.clipId === L.id && Be.phase !== "idle"),
      zeroCopy: Ne,
      liveHandleRef: kt,
      onReadyChange: ct,
      onFrameAvailable: It,
      onError: Jt,
      onGetImageDataCall: qe
    }
  ), oe = Ot.status === "error" ? Ot : nn.status === "error" ? nn : Ot.status === "blocked" ? Ot : nn.status === "blocked" ? nn : { status: "idle" }, de = c.useCallback(() => {
    Ot.retryAudioPlayback(), na((u) => u + 1);
  }, [Ot.retryAudioPlayback]), Ge = c.useCallback(() => {
    xe((u) => u + 1);
  }, []), ye = yc(
    m ? Je : [],
    I,
    nt,
    f,
    g,
    m,
    Ge,
    It,
    p,
    ze
  ), Te = kc(
    m ? [] : Je,
    I,
    _,
    T,
    nt,
    f,
    g,
    qe,
    p,
    ze
  ), rt = _e?.transition.durationSec ?? 0, lt = gt ? ge(gt.sourceRange.duration) : 0, Dn = (gt?.id === Ke?.fromSeed ? lt - rt : 0) + rt * (Ke?.progress ?? 0), Fn = Oi(
    gt?.id !== L?.id ? gt : null,
    Dn,
    !1,
    !0,
    _,
    T,
    nt,
    f,
    g,
    !1,
    {
      onGetImageDataCall: qe
    }
  ), On = c.useMemo(() => ({
    ...L && !Ne ? { [L.id]: be ?? $s(L, _, T) } : {},
    ...gt && !Ne ? { [gt.id]: Fn ?? $s(gt, _, T) } : {}
  }), [L, be, gt, Fn, Ne, _, T]), Yt = Ne ? !!(L && Et !== L.id && (Ln || He.current)) : !!(cr(L?.id, On, Ke) || Pt), st = Ne ? Yt ? "true" : void 0 : be ? "true" : void 0;
  c.useEffect(() => {
    const u = Ne && !!kt.current?.ready;
    I && Ae && !Yt && !u && L?.mediaRef.kind !== "missing" && (at.current.notReadyFlashCount += 1);
  }, [I, Ae, Yt, Ne, L?.mediaRef.kind]);
  const ia = !!(O && (h?.[O] === "pending" || Tt[O]) && !Yt), ln = !!(L && Be.clipId === L.id && Be.phase === "retrying"), ra = c.useMemo(() => {
    if (!L || L.mediaRef.kind === "missing" || Be.clipId !== L.id || Be.phase !== "failed") return null;
    const u = Be.cause ?? "decode_failed", M = pl(u), H = fl(L.mediaRef.uri);
    return {
      clipId: L.id,
      clipName: L.name,
      fileName: H,
      uri: L.mediaRef.uri,
      cause: u,
      causeLabelZh: M,
      messageZh: `素材「${L.name}」(${H}) 加载失败：${M}`
    };
  }, [L, Be]);
  c.useEffect(() => {
    const u = /* @__PURE__ */ new Set();
    if (nt) {
      const M = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((H) => H.tracks)
      ];
      for (const H of M)
        for (const Y of H.clips) {
          const K = nt[Y.mediaRef.uri];
          K && u.add(K);
          for (const Re of Y.takes) {
            const Ce = nt[Re.mediaRef.uri];
            Ce && u.add(Ce);
          }
        }
    }
    Ie.pruneUnusedUrls(u);
  }, [a.tracks, a.timelines, nt]);
  const Un = c.useCallback(
    (u) => {
      if (!nt) return;
      const M = yl(a.tracks, u, Rr), H = [];
      for (const Y of M) {
        const K = nt[Y.uri];
        !K || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(K) || H.push({
          pinId: Y.pinId,
          url: K,
          kind: Y.kind,
          seekTimeSec: Y.sourceStartSec
        });
      }
      Ie.syncLookaheadPins(H);
    },
    [a.tracks, nt]
  );
  c.useEffect(() => {
    Un(ft);
  }, [Un, ft]);
  const ot = c.useMemo(
    () => tr(
      a,
      ne,
      je,
      I
    ),
    [a, ne, je, I]
  ), dn = c.useMemo(
    () => sr(a, ne, je, I),
    [a, ne, je, I]
  ), Lt = c.useMemo(
    () => ar(
      a,
      ne,
      je,
      I
    ),
    [a, ne, je, I]
  ), Qt = c.useMemo(
    () => ir(
      a,
      ne,
      je,
      I
    ),
    [a, ne, je, I]
  ), Zn = c.useMemo(() => {
    if (!Z || !o)
      return null;
    const u = B ?? {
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
      const M = so(a, {
        ...u,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: M.nodeGraphs.find((Y) => Y.id === o.id) ?? M.nodeGraphs[0] ?? o,
        luts: ss(M.luts),
        label: u.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: pt,
        label: u.summaryZh ?? "Bot 新方案"
      };
    }
  }, [Z, o, B, a, pt]);
  c.useEffect(() => {
    if (Ne) {
      fn(!1), pn.current?.dispose(), tt.current?.dispose(), pn.current = null, tt.current = null;
      return;
    }
    let u = !1;
    fn(!1);
    const M = xi(), H = xi();
    return pn.current = M, tt.current = H, Promise.all([
      M.initialize(vt.current),
      H.initialize(_n.current)
    ]).then(() => {
      u || fn(!0);
    }), () => {
      u = !0, M.dispose(), H.dispose(), pn.current = null, tt.current = null;
    };
  }, [Ne]);
  const yn = c.useCallback(() => {
    if (typeof window > "u") return;
    const u = Ie.getStats(), M = {
      zeroCopyDrawCount: at.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: at.current.rgbaFallbackDrawCount,
      getImageDataCallCount: at.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: at.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: at.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...at.current.cutTransitionLatenciesMs],
      poolHits: u.hits,
      poolMisses: u.misses,
      videoPoolSize: u.videoPoolSize,
      audioPoolSize: u.audioPoolSize,
      canvasWidth: _,
      canvasHeight: T,
      zeroCopyActive: Ne
    };
    window.__OVS_PREVIEW_PERF__ = M;
  }, [_, T, Ne]), kn = c.useCallback(() => {
    if (Ne && L) {
      const u = vt.current, M = kt.current;
      if (u && M && M.ready && (M.kind === "image" || M.element.readyState >= 2 && !M.element.seeking)) {
        const Y = u.getContext("2d");
        if (Y && kl(Y, M.element, _, T, Bt) && (He.current = !0, at.current.zeroCopyDrawCount += 1, Pe.current && Pe.current.clipId === L.id)) {
          const K = typeof performance < "u" ? performance.now() : Date.now();
          at.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, K - Pe.current.startMs).toFixed(2))
          ), Pe.current = null;
        }
      }
    }
    if (m) {
      const u = Mn.current;
      if (u) {
        const M = u.getContext("2d");
        if (M) {
          M.clearRect(0, 0, _, T);
          const H = ye.current;
          if (H.length > 0) {
            let Y = !1;
            for (const K of H) {
              if (!(K.ready && (K.kind === "image" || K.element.readyState >= 2 && !K.element.seeking))) continue;
              const Ce = K.kind === "video" ? K.element.videoWidth : K.element.naturalWidth, we = K.kind === "video" ? K.element.videoHeight : K.element.naturalHeight;
              if (!Ce || !we) continue;
              const Oe = Math.min(_ / Ce, T / we), Ht = Ce * Oe, un = we * Oe;
              M.drawImage(
                K.element,
                (_ - Ht) / 2,
                (T - un) / 2,
                Ht,
                un
              ), Y = !0;
            }
            Y && (at.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    yn();
  }, [
    Ne,
    m,
    L,
    _,
    T,
    Bt,
    yn
  ]);
  $e.current = kn, c.useEffect(() => {
    if (!Ne && !m) {
      yn();
      return;
    }
    kn();
  }, [
    Ne,
    m,
    Ln,
    ht,
    Je,
    L?.id,
    je,
    kn,
    yn
  ]), c.useEffect(() => {
    if (!I || !Ne && !m) return;
    let u = !1, M = 0, H = 0;
    const Y = (K) => {
      u || (kn(), K - H >= 250 && (H = K, Un(ge(Tn.current))), M = requestAnimationFrame(Y));
    };
    return M = requestAnimationFrame(Y), () => {
      u = !0, cancelAnimationFrame(M);
    };
  }, [I, Ne, m, kn, Un]);
  const ba = c.useCallback(() => {
    Ne || !Ye || !Xt || !Yt || !vi(Xt)?.ok || (yi({
      graph: Xt,
      luts: pt,
      activeClip: L ?? null,
      width: _,
      height: T,
      renderer: pn.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: On
    }), at.current.rgbaFallbackDrawCount += 1, Z && Zn && _n.current && (tt.current?.attachFallbackCanvas(_n.current), vi(Zn.graph)?.ok && yi({
      graph: Zn.graph,
      luts: Zn.luts,
      activeClip: L ?? null,
      width: _,
      height: T,
      renderer: tt.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: On
    })), yn());
  }, [
    Ne,
    Ye,
    Yt,
    Xt,
    pt,
    L,
    On,
    je,
    _,
    T,
    Z,
    Zn,
    Ke,
    yn
  ]);
  ja.current = ba, c.useEffect(() => {
    ba();
  }, [ba]), c.useEffect(() => {
    if (m) return;
    const u = Mn.current;
    if (!u) return;
    const M = u.getContext("2d");
    if (!M) return;
    if (Je.length === 0) {
      M.clearRect(0, 0, _, T);
      return;
    }
    const H = Je.map((Re) => Te[Re.clip.id]), Y = wl(_, T, H);
    if (M.clearRect(0, 0, _, T), !Y) return;
    const K = typeof M.createImageData == "function" ? M.createImageData(_, T) : new ImageData(_, T);
    K.data.set(Y.data), M.putImageData(K, 0, 0);
  }, [m, Je, Te, _, T]), c.useEffect(() => {
    const u = jn.current;
    if (!u) return;
    const M = u.getContext("2d");
    if (!M) return;
    if (Lt) {
      const Y = Io({
        scene: Lt.scene,
        timeSec: Lt.localTimeSec,
        width: _,
        height: T
      });
      Qa(M, Y);
      return;
    }
    if (dn) {
      const Y = So({
        scene: dn.scene,
        timeSec: dn.localTimeSec,
        width: _,
        height: T
      });
      Qa(M, Y);
      return;
    }
    if (Qt) {
      const Y = wo({
        templateId: Qt.templateId,
        timeSec: Qt.localTimeSec,
        params: Qt.params,
        width: _,
        height: T
      });
      Qa(M, Y);
      return;
    }
    if (!ot) {
      M.clearRect(0, 0, _, T);
      return;
    }
    const H = Mo({
      templateId: ot.templateId,
      timeSec: ot.localTimeSec,
      params: ot.params,
      width: _,
      height: T
    });
    Qa(M, H);
  }, [Lt, dn, Qt, ot, _, T]);
  const St = (u) => {
    const M = zn.current;
    if (!M) return;
    const H = M.getBoundingClientRect();
    if (H.width <= 0) return;
    const Y = Math.round(
      Math.max(0, Math.min(100, (u - H.left) / H.width * 100))
    );
    j(Y);
  }, Ha = (u) => {
    if (u.stopPropagation(), u.preventDefault(), tn.current = u.pointerId, Me(!0), typeof u.currentTarget.setPointerCapture == "function")
      try {
        u.currentTarget.setPointerCapture(u.pointerId);
      } catch {
      }
    St(u.clientX);
  }, Wa = (u) => {
    fe && (tn.current !== null && typeof u.pointerId == "number" && u.pointerId !== tn.current || (u.stopPropagation(), St(u.clientX)));
  }, ga = (u) => {
    if (fe && !(tn.current !== null && typeof u.pointerId == "number" && u.pointerId !== tn.current) && (u.stopPropagation(), tn.current = null, Me(!1), typeof u.currentTarget.releasePointerCapture == "function"))
      try {
        u.currentTarget.releasePointerCapture(u.pointerId);
      } catch {
      }
  }, Vn = (u) => {
    if (!on || typeof u.button == "number" && u.button !== 0 || u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]'))
      return;
    u.preventDefault(), _t.current?.(), _t.current = null;
    const M = u.currentTarget, H = u.pointerId;
    if (xt.current = H, typeof M.setPointerCapture == "function")
      try {
        M.setPointerCapture(H);
      } catch {
      }
    const Y = u.clientX, K = u.clientY, Re = Nt.x, Ce = Nt.y, we = (un) => {
      const Gn = un;
      if (xt.current !== null && typeof Gn.pointerId == "number" && Gn.pointerId !== xt.current || !Number.isFinite(Gn.clientX) || !Number.isFinite(Gn.clientY))
        return;
      const va = Gn.clientX - Y, os = Gn.clientY - K;
      Bn(Hn(Re + va, Ce + os));
    }, Oe = () => {
      if (xt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", we), window.removeEventListener("pointerup", Ht), window.removeEventListener("pointercancel", Ht), window.removeEventListener("blur", Ht)), typeof M.releasePointerCapture == "function")
        try {
          M.releasePointerCapture(H);
        } catch {
        }
    }, Ht = (un) => {
      un.type !== "blur" && xt.current !== null && typeof un.pointerId == "number" && un.pointerId !== xt.current || (_t.current = null, Oe(), ha(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", we), window.addEventListener("pointerup", Ht), window.addEventListener("pointercancel", Ht), window.addEventListener("blur", Ht)), _t.current = Oe, ha(!0);
  }, wt = Math.max(0, Math.min(100, y)), _a = lr(a).length, Ua = ke === "custom" && Zi.some((u) => Math.abs(u - Fe) < 1e-4), Za = ke === "fit" ? "fit" : String(Fe), [Ta, Va] = c.useState(!1), [Ka, Kn] = c.useState(!1), Nn = ae ?? Ka, oa = I === !0 && !Ta && !Nn, qn = () => {
    te ? te() : Kn((u) => !u);
  }, qa = {
    ...rn ? {
      width: `${rn.width}px`,
      height: `${rn.height}px`
    } : {},
    ...ke === "custom" ? {
      transform: `translate3d(${Nt.x}px, ${Nt.y}px, 0) scale(${En})`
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
          /* @__PURE__ */ n.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ n.jsx("span", { className: "aio-preview-clip-name", children: ne?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: ke === "custom" && Fe <= Ys,
                  onClick: () => An(Gi(En, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ n.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Za,
                  onChange: (u) => {
                    const M = u.target.value;
                    M === "fit" ? $n() : An(Number(M));
                  },
                  children: [
                    /* @__PURE__ */ n.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    ke === "custom" && !Ua && /* @__PURE__ */ n.jsxs("option", { value: String(Fe), children: [
                      Math.round(Fe * 100),
                      "%"
                    ] }),
                    Zi.map((u) => /* @__PURE__ */ n.jsxs("option", { value: String(u), children: [
                      Math.round(u * 100),
                      "%"
                    ] }, u))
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
                  disabled: ke === "custom" && Fe >= Qs,
                  onClick: () => An(Gi(En, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${ke === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: $n,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Z ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": Z,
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
                onClick: R,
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
                onClick: () => F?.(),
                children: P ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!_a && /* @__PURE__ */ n.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => J?.(),
            children: [
              "含未绑定占位分镜 (",
              _a,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ n.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ n.jsxs(
            "div",
            {
              ref: Pn,
              className: `aio-viewport-stage-box ${on ? "aio-viewport-pannable" : ""} ${Sa ? "aio-viewport-panning" : ""} ${oa ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ n.jsx(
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
                      u.stopPropagation(), qn();
                    },
                    children: t === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ n.jsxs(
                  "div",
                  {
                    ref: zn,
                    className: `aio-viewport-frame aio-aspect-${pe.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-preview-zoom-mode": ke,
                    "data-preview-zoom-scale": En.toFixed(2),
                    "data-preview-pan-x": String(Nt.x),
                    "data-preview-pan-y": String(Nt.y),
                    style: qa,
                    onDragOver: (u) => {
                      !Ae && J && u.dataTransfer.types.includes("Files") && u.preventDefault();
                    },
                    onDrop: (u) => {
                      !Ae && J && u.dataTransfer.files.length && (u.preventDefault(), J(Array.from(u.dataTransfer.files)));
                    },
                    onPointerDown: Vn,
                    onDoubleClick: (u) => {
                      u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]') || $n();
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
                              disabled: !J,
                              onClick: () => J?.(),
                              children: "+ 导入本地素材"
                            }
                          ),
                          /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                          w && /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary", onClick: w, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ n.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      Ae && !Yt && /* @__PURE__ */ n.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: L?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : ia ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ n.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : ln ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ n.jsx(
                        "canvas",
                        {
                          ref: vt,
                          width: _,
                          height: T,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": L?.metadata?.storyboard === !0 ? L.name : void 0,
                          "data-decoded-media": st,
                          "data-active-transition-preset": _e?.transition.presetId ?? "",
                          hidden: !Yt,
                          "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        Ne ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ n.jsx(
                        "canvas",
                        {
                          ref: Mn,
                          width: _,
                          height: T,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": Je.length,
                          "data-overlay-clip-ids": Je.map((u) => u.clip.id).join(","),
                          hidden: !Ae || Je.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ n.jsx(
                        "canvas",
                        {
                          ref: jn,
                          width: _,
                          height: T,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": ot?.templateId ?? "",
                          "data-motion-window-mode": ot?.mode ?? "",
                          hidden: !Ae,
                          "aria-hidden": "true"
                        }
                      ),
                      Ae && _e && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: t === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                        }
                      ),
                      Ae && !_e && Lt && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: t === "zh-CN" ? `公式动效 · ${Lt.titleZh}` : `Math Motion · ${Lt.titleEn}`
                        }
                      ),
                      Ae && !_e && !Lt && dn && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: t === "zh-CN" ? `3D · ${dn.titleZh}` : `3D · ${dn.titleEn}`
                        }
                      ),
                      Ae && !_e && !Lt && !dn && Qt && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: t === "zh-CN" ? `编程动效 · ${Qt.titleZh}` : `Motion Canvas · ${Qt.titleEn}`
                        }
                      ),
                      Ae && !_e && !Lt && !dn && !Qt && ot && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: t === "zh-CN" ? `动效 · ${ot.nameZh}` : `Motion · ${ot.nameEn}`
                        }
                      ),
                      Ae && qt.length > 0 && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ n.jsx("div", { className: "aio-preview-subtitle-text", style: gn > 2 ? {
                            WebkitLineClamp: gn,
                            fontSize: `${10.5 / gn}cqh`
                          } : void 0, children: qt.map((u, M) => /* @__PURE__ */ n.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: u.style && /^#[0-9a-f]{6}$/i.test(u.style.color) ? u.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${u.id}`,
                              children: [
                                M > 0 && /* @__PURE__ */ n.jsx("br", {}),
                                u.text
                              ]
                            },
                            u.id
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
                                className: `aio-layer-mask-pill ${Ta ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": Ta,
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), Va((M) => !M);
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
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), W?.();
                                },
                                children: t === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      Ta && /* @__PURE__ */ n.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ n.jsx("span", { className: "aio-layer-mask-badge", children: t === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      Nn && /* @__PURE__ */ n.jsxs(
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
                            /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  background: ie?.attentionHeatmap?.peakHotspots?.length ? `radial-gradient(circle at ${Math.round(ie.attentionHeatmap.peakHotspots[0].xNorm * 100)}% ${Math.round(ie.attentionHeatmap.peakHotspots[0].yNorm * 100)}%, rgba(239, 68, 68, 0.30), rgba(245, 158, 11, 0.18) 32%, rgba(56, 189, 248, 0.10) 64%, transparent 86%)` : "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.12) 45%, transparent 78%)"
                                }
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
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
                            /* @__PURE__ */ n.jsx(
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
                                children: t === "zh-CN" ? "交互禁区" : "UI Rail"
                              }
                            ),
                            /* @__PURE__ */ n.jsx(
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
                                children: ie?.dualBrainGate ? `${ie.dualBrainGate.releaseVerdict} · Hook ${ie.hookScore ?? 0}` : t === "zh-CN" ? "底部文案/安全区" : "Safe-Zone Bottom"
                              }
                            )
                          ]
                        }
                      ),
                      Ae && Z && /* @__PURE__ */ n.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ n.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${wt}%)` },
                                children: /* @__PURE__ */ n.jsx(
                                  "canvas",
                                  {
                                    ref: _n,
                                    width: Vi,
                                    height: Ki,
                                    className: "aio-preview-canvas aio-preview-canvas-after",
                                    "data-testid": "split-compare-after-canvas",
                                    hidden: !Yt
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
                                "aria-valuenow": wt,
                                tabIndex: 0,
                                style: { left: `${wt}%` },
                                onMouseDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onPointerDown: Ha,
                                onPointerMove: Wa,
                                onPointerUp: ga,
                                onPointerCancel: ga,
                                onKeyDown: (u) => {
                                  u.key === "ArrowLeft" ? (u.preventDefault(), j(Math.max(0, wt - 5))) : u.key === "ArrowRight" && (u.preventDefault(), j(Math.min(100, wt + 5)));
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
              ]
            }
          ),
          Ae && Z && /* @__PURE__ */ n.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ n.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ n.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: wt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (u) => j(Number(u.target.value))
              }
            ),
            /* @__PURE__ */ n.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              wt,
              "%）"
            ] })
          ] })
        ] }),
        ln && !ra && /* @__PURE__ */ n.jsx(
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
              Math.max(1, Be.attempt),
              "/",
              ts,
              " 次）"
            ] })
          }
        ),
        ra && /* @__PURE__ */ n.jsxs(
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
              /* @__PURE__ */ n.jsx("span", { children: ra.messageZh }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: zt,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !ut && (oe.status === "blocked" || oe.status === "error") && /* @__PURE__ */ n.jsxs(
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
              background: oe.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: oe.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ n.jsx("span", { children: oe.message ?? (oe.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ n.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: de,
                  children: oe.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !A,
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
                disabled: !U,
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
                onClick: E,
                children: I ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ n.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ut ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": ut,
                "aria-label": ut ? t === "zh-CN" ? "取消静音" : "Unmute" : t === "zh-CN" ? "静音预览" : "Mute",
                title: ut ? t === "zh-CN" ? "取消静音" : "Unmute preview" : t === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => wa((u) => !u),
                children: ut ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ n.jsx(
              Nl,
              {
                subscribePlayhead: C,
                getPlayhead: S,
                fallbackPlayhead: je
              }
            )
          ] }),
          /* @__PURE__ */ n.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((u) => /* @__PURE__ */ n.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${pe === u ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${u}`,
              onClick: () => V(u),
              children: u
            },
            u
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
  const [p, h] = c.useState(!1), [g, b] = c.useState([]), [k, C] = c.useState(""), S = c.useRef(null);
  c.useEffect(() => {
    v && S.current?.focus();
  }, [v]);
  const [I, A] = c.useState(5), [U, G] = c.useState("480p"), [Z, y] = c.useState("16:9"), [B, P] = c.useState(!1), [F, J] = c.useState({}), [w, x] = c.useState(), [E, N] = c.useState(!1), [q, R] = c.useState(), z = e.modelPoolConfig ?? co, j = c.useMemo(() => lo(z.customFalEndpoints).filter((V) => V.modality === "video" && z.enabledModelIds.includes(V.modelId)), [z]), W = t?.id ?? "new-shot", ie = c.useMemo(() => {
    const V = g.filter((Me) => j.some((ke) => ke.modelId === Me)), fe = (Me) => F[Me]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: W,
      prompt: k.trim(),
      endpointIds: (V.length ? V : j.slice(0, 1).map((Me) => Me.modelId)).slice(0, p ? 3 : 1),
      dispatchMode: p ? "multi_model" : "single",
      durationSec: I,
      resolution: U,
      aspectRatio: Z,
      audio: B,
      startImageUrl: F.startImageUrl?.trim() || void 0,
      endImageUrl: F.endImageUrl?.trim() || void 0,
      videoUrl: F.videoUrl?.trim() || void 0,
      referenceImageUrls: fe("referenceImageUrls"),
      referenceVideoUrls: fe("referenceVideoUrls"),
      referenceAudioUrls: fe("referenceAudioUrls")
    };
  }, [k, j, g, p, W, e.id, I, U, Z, B, F]);
  c.useEffect(() => {
    if (!s || !a || !i || !ie.prompt || !ie.endpointIds.length || !ie.durationSec || ie.durationSec < 2 || ie.durationSec > 45) return;
    let V = !0;
    const fe = setTimeout(() => {
      i(ie).then((Me) => {
        V && x({ request: ie, quote: Me });
      }).catch(() => {
        V && x({ request: ie, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      V = !1, clearTimeout(fe);
    };
  }, [s, a, i, ie, e.costLedger, e.budgetGuard]);
  const ae = w?.request === ie ? w.quote : void 0, te = ae?.ok ? ae.reservedCostUsd : ae?.estimatedCostUsd, ne = e.tracks.filter((V) => V.kind === "take-candidates").flatMap((V) => V.clips.flatMap((fe) => fe.takes.filter((Me) => Me.mediaRef.metadata?.gatewayProviderId === "fal").map((Me) => ({ carrier: fe, take: Me })))), pe = async () => {
    if (!(E || !ae?.ok)) {
      N(!0), R(void 0);
      try {
        R(await r({ ...ie, confirmedMaxCostUsd: ae.reservedCostUsd }));
      } catch {
        R({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        N(!1);
      }
    }
  };
  return /* @__PURE__ */ n.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ n.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ n.jsx("textarea", { ref: S, value: k, maxLength: 4e3, disabled: E, onChange: (V) => C(V.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ n.jsxs("fieldset", { disabled: E, children: [
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: p, onChange: (V) => h(V.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ n.jsxs(
          "select",
          {
            multiple: p,
            value: p ? [...ie.endpointIds] : ie.endpointIds[0] ?? "",
            onChange: (V) => b(Array.from(V.target.selectedOptions, (fe) => fe.value).slice(0, 3)),
            children: [
              !j.length && /* @__PURE__ */ n.jsx("option", { value: "", children: "未启用视频模型" }),
              j.map((V) => /* @__PURE__ */ n.jsx("option", { value: V.modelId, children: V.displayName }, V.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ n.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (V) => A(Number(V.target.value)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ n.jsx("select", { value: U, onChange: (V) => G(fi.parse(V.target.value)), children: fi.options.map((V) => /* @__PURE__ */ n.jsx("option", { children: V }, V)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ n.jsx("select", { value: Z, onChange: (V) => y(bi.parse(V.target.value)), children: bi.options.map((V) => /* @__PURE__ */ n.jsx("option", { children: V }, V)) })
      ] }),
      /* @__PURE__ */ n.jsxs("label", { children: [
        /* @__PURE__ */ n.jsx("input", { type: "checkbox", checked: B, onChange: (V) => P(V.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ n.jsxs("details", { children: [
        /* @__PURE__ */ n.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ml.map(([V, fe]) => /* @__PURE__ */ n.jsxs("label", { className: "aio-inline-label", children: [
          fe,
          /* @__PURE__ */ n.jsx(
            "input",
            {
              value: F[V] ?? "",
              placeholder: V.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Me) => J({ ...F, [V]: Me.target.value })
            }
          )
        ] }, V))
      ] }),
      /* @__PURE__ */ n.jsxs("p", { "aria-live": "polite", children: [
        te !== void 0 && `预占 $${te.toFixed(2)} · `,
        ae?.ok ? "预算充足" : ae?.messageZh ?? "填写生成参数后显示预算与费用。",
        ae?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pe(), disabled: !ae?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ n.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ n.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (E || q) && /* @__PURE__ */ n.jsx("p", { role: "status", children: E ? "正在生成并下载候选镜头…" : q?.messageZh }),
    q?.lanes?.filter((V) => !V.ok).map((V) => /* @__PURE__ */ n.jsxs("small", { children: [
      V.endpointId,
      "：",
      V.errorMessage ?? "生成失败"
    ] }, V.endpointId)),
    ne.map(({ carrier: V, take: fe }) => /* @__PURE__ */ n.jsxs("div", { children: [
      /* @__PURE__ */ n.jsx("span", { children: fe.label }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => l(V.id, fe.id), children: "预览" }),
      " ",
      /* @__PURE__ */ n.jsx("button", { type: "button", onClick: () => o(fe.id), children: "采用到主轨 V1" })
    ] }, fe.id))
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
  ps as b,
  Ec as c,
  Bl as d,
  Eo as e,
  Rc as f,
  ss as g,
  Fl as h,
  ki as i,
  xs as j,
  zl as k,
  Ie as l,
  Ol as m,
  pr as n,
  Zl as o,
  El as p,
  Ll as q,
  yi as r,
  Ul as s,
  Do as t,
  $l as u,
  Ps as v,
  Qc as w,
  Qi as x,
  er as y
};
