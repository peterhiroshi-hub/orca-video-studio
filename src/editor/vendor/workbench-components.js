/* Bundled offline from IcestoneTech/video-studio-core@51f5f744daffb51db9cc77c76e68ecd30421c63c (@ovs/workbench-ui) */
import { r as l, j as t } from "./react-vendor.js";
import { Y as Qn, B as me, y as Aa, Z as wa, o as Ui, u as Vi, createRationalTime as Ht, D as ui, w as la, _ as Cn, $ as qi, a0 as Ki, createTimeRange as gs, a1 as da, a2 as vs, a3 as xs, a4 as Xi, a5 as Gi, a6 as Yi, a7 as Ji, a8 as ys, a9 as Qi, BROADCAST_MENTION_ALIASES as er, aa as tr, ab as nr, ac as ar, isBuiltinDirectorSkillId as Ns, ad as sr, z as Ft, ae as ir, af as rr, ag as or, E as Cs, getMathExplainerTemplate as ks, e as cr, d as lr, ah as dr, ai as ur, H as ws, i as Ss } from "./core-schema.js";
import { A as mr, s as hr, C as pr, a as fr, b as br, c as gr, M as vr } from "./workbench-modals.js";
import { c as xr, a as yr, e as mi, N as Nr, r as Sa, C as Cr, b as Ma, W as kr, p as wr, d as Sr, f as ca, g as Mr, h as Ir, i as jr, j as Ms, k as Tr, l as Er, m as $r, n as Rr } from "./ovs-engines.js";
const _r = xr();
function ua(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ..._r])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function Is(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: mi(e) };
  } catch (n) {
    return n instanceof Nr ? {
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
function js() {
  return new kr();
}
function bc(e) {
  return wr(e);
}
function hi(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function Fa(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = yr(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const c = r.createImageData(n, s);
  c.data.set(a.data), r.putImageData(c, 0, 0);
  const d = n * 0.075, b = n - 2 * d, h = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(d, 0, b, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${h * 0.036}px monospace`, r.fillText(`STORYBOARD · ${Qn(e.timelineStart)} · ${me(e.sourceRange.duration).toFixed(2)}s`, d, s * 0.14, b), r.fillStyle = "#f1ede7", r.font = `600 ${h * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, v = m[f] + p;
    if (r.measureText(v).width <= b) m[f] = v;
    else if (f === 0 && m[f] && r.measureText(p).width <= b) m.push(p.trimStart());
    else {
      let y = m[f].trimEnd();
      for (; y.includes(" ") && r.measureText(y + "…").width > b; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const w = Array.from(new Intl.Segmenter().segment(y || v.trimEnd()), (P) => P.segment);
      for (; w.length && r.measureText(w.join("") + "…").width > b; ) w.pop();
      m[f] = w.join("") + "…";
      break;
    }
  }
  return m.forEach((p, f) => r.fillText(p, d, s * (0.25 + f * 0.092), b)), r.fillStyle = "#c3bbb1", r.font = `${h * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", d, s * (0.26 + m.length * 0.092), b), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function Ts(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, i = hi(e.activeClip?.id, e.decodedFrames, a), r = i ? void 0 : Fa(e.activeClip, n, s);
  if (r) {
    const b = { graph: e.graph, sourceFrame: r, luts: ua(e.luts) };
    return e.renderer?.renderFrame(b) ?? Sa(b, e.capability);
  }
  if (!i)
    return {
      frame: Ma(n, s, [10, 14, 24, 255]),
      plan: mi(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Cr,
      renderTimeMs: 0
    };
  const { source: c } = i, d = ua(e.luts);
  if (a) {
    const b = i.from && !a.fadeFromBlack ? i.from : Ma(n, s, [10, 14, 24, 255]), h = i.to && !a.fadeToBlack ? i.to : Ma(n, s, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), p = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
    if (m && p) {
      const f = {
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
          ...e.graph.edges.filter((v) => v.id !== p.id),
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
            toNodeId: m.id,
            toPort: p.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: f,
        sourceFrame: b,
        secondarySources: { secondary: h },
        luts: d
      }) : Sa(
        {
          graph: f,
          sourceFrame: b,
          secondarySources: { secondary: h },
          luts: d
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: c,
    luts: d
  }) : Sa(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: d
    },
    e.capability
  );
}
function pi(e) {
  return Aa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function gc(e, n) {
  const [s, a] = l.useState();
  l.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let d = !0;
    const b = Aa(e.tracks).all, h = /* @__PURE__ */ new Set();
    return Promise.all(b.map(async (m) => {
      if (m.mediaRef.kind === "missing") h.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        h.add(m.id);
      }
    })).then(() => {
      d && a({ project: e, ids: h });
    }), () => {
      d = !1;
    };
  }, [e, n]);
  const { video: i, all: r } = Aa(e.tracks), c = n && s?.project === e ? r.filter((d) => s.ids.has(d.id)) : pi(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const vc = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Wa = null;
function Za(e, n = {}) {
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
function Dr(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), r = e.tracks.length - i.length, c = i.reduce(
    (p, f) => p + f.clips.length,
    0
  ), d = e.tracks.reduce((p, f) => p + f.clips.length, 0);
  if (n === "otio") {
    const p = Es(e, "otio", s);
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
            clips: d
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
        { label: "Clips", value: String(d) },
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = Es(e, "fcpxml", s);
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
  const b = Za(e, s.localRender), h = s.alphaMode ?? "none", m = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: b.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: m,
        alphaMode: h,
        localRender: b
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
      { label: "Codec", value: b.videoCodec },
      { label: "Container", value: b.container },
      { label: "Alpha", value: h }
    ]
  };
}
function Ia(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Wa;
  if (!a)
    return Dr(e, n, s);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const p = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = a.validateOtioDocument(p.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(f.summary.trackCount) },
        { label: "Clips", value: String(f.summary.clipCount) },
        { label: "Gaps", value: String(f.summary.gapCount) },
        { label: "Markers", value: String(f.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = a.validateFcpxmlDocument(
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
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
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
  ), c = s.outputDir ?? ".work/renders";
  let d = s.overlayAssets;
  if (!d && s.captureOverlayAssets) {
    const p = s.captureOverlayAssets(e, r, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (d = p);
  }
  const b = d !== void 0 && Object.keys(d).length > 0, h = a.planFfmpegRender(e, r, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...b ? { commercialMotionOverlayMap: d } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), m = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${h.outputPath}`,
    `# Codec: ${h.videoCodec} (${h.pixelFormat}, alpha=${h.alphaMode}) + ${h.audioCodec}`,
    `# Duration: ${h.durationSeconds.toFixed(2)}s @ ${h.fps} fps (${h.width}x${h.height})`,
    "",
    h.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(h.args, null, 2)
  ];
  return {
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: m.join(`
`),
    validationValid: h.args.length > 0 && h.executable === "ffmpeg",
    validationIssues: [],
    warnings: h.warnings,
    metrics: [
      { label: "Codec", value: h.videoCodec },
      { label: "Pixel Format", value: h.pixelFormat },
      { label: "Alpha", value: h.alphaMode },
      { label: "argv Tokens", value: String(h.args.length) }
    ]
  };
}
async function xc(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Ia(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Wa, i = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Za(e, s.localRender), r = s.outputDir ?? ".work/renders", d = {
      ...await s.captureOverlayAssets(e, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Ia(e, n, {
      ...s,
      overlayAssets: d
    });
  }
  return Ia(e, n, s);
}
function Es(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return wa.parse({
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
    return wa.parse({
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
  const r = s.provider !== void 0 ? s.provider : Wa, c = r ? r.createDefaultLocalRenderSpec(e, s.localRender) : Za(e, s.localRender);
  return wa.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const _n = 0.25, Dn = 8, ja = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ar(e, n) {
  const s = la(e), a = la(n);
  return s.num === a.num && s.den === a.den;
}
function Pa(e, n) {
  return Ar(e.rate, n) ? { value: e.value, rate: n } : ui(e, n, "nearest");
}
function yc(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function sn(e, n) {
  return Pa(e.sourceRange.duration, n).value;
}
function Fr(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of e.tracks)
    for (const c of r.clips) {
      const d = c.timelineStart.value + sn(c, s);
      d > i && (i = d);
    }
  return Math.max(a, i);
}
function $s(e, n) {
  if (n === "in")
    return ja.find((a) => a > e + 1e-6) ?? Dn;
  for (let s = ja.length - 1; s >= 0; s--) {
    const a = ja[s];
    if (a < e - 1e-6)
      return a;
  }
  return _n;
}
function Pr(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Pa(i.time, n);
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
        const r = Pa(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Ui(c.time, r) > 0) continue;
          const d = Vi(i.timelineStart, c.time, n);
          d.value >= 0 && s.push({
            id: c.id,
            frame: d.value,
            time: d,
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
function Lr(e, n, s) {
  const a = Math.max(0, Math.floor(e)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(r * c)), b = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), h = b ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let p = -1;
  for (let f = 0; f <= a; f += d) {
    f !== p && (m.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: Qn(Ht(f, n)),
      isMajor: !0
    }), p = f);
    for (let v = 1; v < h; v += 1) {
      const y = b ? f + d / b * v : f + Math.round(d * v / h);
      y <= p || y >= f + d || y > a || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), p = y);
    }
  }
  return m;
}
function Br(e, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < e.length; r++)
    s ^= e.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), b = 0.2 + (0.45 * c + 0.3 * d);
    a.push(Number(Math.min(0.95, Math.max(0.18, b)).toFixed(3)));
  }
  return a;
}
const Or = 220, Rs = 750, _s = 864e5, Ds = 9e4, As = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], An = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Ta = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ua(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function zr(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function fi(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function bi(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Hr(e, n) {
  if (bi(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : As[Ua(e) % As.length];
}
function Fs(e) {
  return bi(e) ? Cn[e].colorHex : An[Ua(e) % An.length];
}
const Wr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Zr = {
  add_shot_clip: "track:V1",
  "studio.promote_take": "track:V1",
  ovs_promote_take: "track:V1",
  upsert_subtitle: "track:S1",
  upsert_subtitle_cue: "track:S1",
  update_color_grade: "zone:pro_inspector",
  "studio.update_grade": "zone:pro_inspector",
  ovs_update_grade: "zone:pro_inspector",
  snap_to_beats: "track:A1",
  "studio.propose_av_sync": "track:A1",
  ovs_propose_av_sync: "track:A1"
}, Ur = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Vr = /* @__PURE__ */ new Set([
  "ovs_extract_aesthetic_contact_sheet",
  "extract_aesthetic_contact_sheet",
  "extractaestheticcontactsheet",
  "ovs_manage_aesthetic_sim",
  "manage_aesthetic_sim",
  "manageaestheticsim",
  "aesthetic_self_inspect",
  "aesthetic_eval",
  "background_render",
  "ffmpeg_render",
  "export_run_ffmpeg"
]);
function qr(e, n) {
  const s = e?.trim().toLowerCase();
  if (!s || Vr.has(s))
    return null;
  const a = n ? Wr.exec(n) : null, i = a ? a[1] : null, r = Zr[s];
  if (r)
    return i ?? r;
  if (!Ur.has(s))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function La(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function Kr(e, n, s) {
  const a = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, i = (e ?? "").replace(/\s+/g, " ").trim();
  if (i && /[\u4e00-\u9fff]/.test(i)) {
    const r = i.split(/[。；;\n]/)[0]?.trim() || i;
    return La(r, 16);
  }
  if (s && a[s]) return a[s];
  if (i && a[i]) return a[i];
  if (i && i.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(i))
    return i;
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
function Xr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((r, c) => fi(r.botId, c.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const c = Ua(r.botId) % An.length;
    let d = r.colorHex;
    for (let b = 0; b < An.length; b++) {
      const h = An[(c + b) % An.length];
      if (!s.has(h)) {
        d = h;
        break;
      }
    }
    s.add(d), a.set(r.botId, d);
  }
  return e.map((r) => {
    const c = a.get(r.botId) ?? r.colorHex;
    return c === r.colorHex ? r : { ...r, colorHex: c };
  });
}
function Gr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Yr(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Gr(s.botId)}`
  });
}
function Yn(e) {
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
      (r, c) => fi(e[r].botId, e[c].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const c = e[a[r]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let d = r + 1; d < a.length; d++) {
        const b = e[a[d]].relativeOffset;
        if (!b || Math.abs(c.x - b.x) < 0.16 && Math.abs(c.y - b.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, c) => {
      const d = Ta[c % Ta.length], b = Math.floor(c / Ta.length), h = Math.min(0.92, Math.max(0.08, d.x + b * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(h.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Yr(Xr(s));
}
const Jr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Ba(e, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Qr(e, n, s, a, i) {
  const r = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Ba(360 + n * 110 + r * 80, 555 + c * 24, s, a);
  const d = Jr[e] ?? { x: 480 + n * 90, y: 260 };
  return Ba(d.x + (r - 0.5) * 90, d.y + (c - 0.5) * 40, s, a);
}
function eo(e, n, s, a, i) {
  if (e && typeof e.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (c) {
      const d = e.getBoundingClientRect(), b = c.getBoundingClientRect();
      if (b.width > 0 && b.height > 0) {
        const h = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, p = b.left - d.left + b.width * h, f = b.top - d.top + b.height * m;
        return Ba(p, f, a, i);
      }
    }
  }
  return Qr(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function gi(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function to(e, n, s) {
  const a = Yn(
    e.filter((h) => gi(h, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, d = Math.max(24, c - 88), b = [];
  for (let h = 0; h < a.length; h++) {
    const m = a[h];
    let { x: p, y: f } = eo(n, m, h, r, c);
    for (let v = 0; v < 6 && b.some(
      (P) => Math.abs(P.point.x - p) < 156 && Math.abs(P.point.y - f) < 42
    ); v++) {
      const w = p + 164;
      w <= Math.max(40, r - 200) ? p = w : (p = Math.max(12, p - 164), f = Math.min(d, Math.max(12, f + (v % 2 === 0 ? 44 : -44))));
    }
    b.push({ bot: m, point: { x: p, y: f } });
  }
  return b;
}
function Nc(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Yn(s);
  if (s.length === 0) return Yn(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Yn(Array.from(i.values()));
}
function no(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
function Cc(e, n) {
  const s = [], a = {};
  let i = 0;
  const r = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const f of p.clips)
      c.set(f.id, f);
  const d = no(n.tracks);
  for (const p of n.tracks) {
    const f = r.get(p.id), v = d.get(p.id) ?? "V1", y = `track:${v}`;
    f || (a[p.id] = i++, p.clips.length === 0 && s.push({
      targetId: p.id,
      targetAnchor: y,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${v}`
    }));
    for (const w of p.clips) {
      const P = c.get(w.id);
      if (p.kind === "subtitle") {
        const H = new Map(
          (P?.subtitleCues ?? []).map((j) => [j.id, j])
        );
        for (const j of w.subtitleCues) {
          const k = H.get(j.id);
          (!P || !k || j.text !== k.text || JSON.stringify(j.range) !== JSON.stringify(k.range)) && (a[j.id] = i++, s.push({
            targetId: j.id,
            targetAnchor: `clip:${j.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!P) {
        a[w.id] = i++;
        const H = La(w.name, 10);
        p.kind === "audio" ? s.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${H}`
        }) : p.kind === "take-candidates" ? s.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${H}`
        }) : s.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${H}`
        });
        continue;
      }
      const M = JSON.stringify(w.transitionIn) !== JSON.stringify(P.transitionIn) || JSON.stringify(w.transitionOut) !== JSON.stringify(P.transitionOut), T = JSON.stringify(w.motion3D) !== JSON.stringify(P.motion3D) || JSON.stringify(w.metadata?.commercialMotion) !== JSON.stringify(P.metadata?.commercialMotion), A = JSON.stringify(w.timelineStart) !== JSON.stringify(P.timelineStart) || JSON.stringify(w.sourceRange) !== JSON.stringify(P.sourceRange);
      (M || T || A) && (a[w.id] = i++, s.push({
        targetId: w.id,
        targetAnchor: `clip:${w.id}`,
        role: M || T ? "edit-export-bot" : "director-bot",
        actionBubbleZh: M ? "添加转场动效" : T ? "应用动效参数" : `调整 ${La(w.name, 10)}`
      }));
    }
  }
  const b = /* @__PURE__ */ new Map();
  for (const p of e.nodeGraphs)
    for (const f of p.nodes)
      (f.kind === "color_grade" || f.kind === "lut_3d") && b.set(`${p.id}:${f.id}`, f.params);
  let h = !1, m = "更新调色";
  for (const p of n.nodeGraphs)
    for (const f of p.nodes) {
      if (f.kind !== "color_grade" && f.kind !== "lut_3d") continue;
      const v = b.get(`${p.id}:${f.id}`);
      if (JSON.stringify(v) !== JSON.stringify(f.params) && (h = !0, f.kind === "color_grade")) {
        const y = Number(f.params.temperature ?? 0), w = Number(v?.temperature ?? 0);
        y > w ? m = "应用暖色调" : y < w ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return h && (a["zone:pro_inspector"] = i++, s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: m
  })), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function Ps(e, n, s, a) {
  const i = a?.find((c) => c.botId === e)?.displayName, r = (s || i || "").trim();
  return r && r !== e ? r : Cn[n].displayNameZh;
}
class kc {
  constructor(n, s) {
    this.onChange = n, this.reducedMotionOverride = s;
  }
  teamLiveStatus = [];
  roomMessages = [];
  discoveredBots = [];
  activeChoreo = null;
  choreoTimer = null;
  paused = !1;
  disposed = !1;
  cachedPresence = [];
  cachedEnteringTargets = {};
  isReducedMotion() {
    return this.reducedMotionOverride !== void 0 ? this.reducedMotionOverride : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
  }
  getPresence() {
    return this.cachedPresence;
  }
  getEnteringTargets() {
    return this.cachedEnteringTargets;
  }
  syncLiveState(n, s = !0) {
    this.disposed || (this.teamLiveStatus = n.teamLiveStatus, this.roomMessages = n.roomMessages, n.discoveredBots && (this.discoveredBots = n.discoveredBots), this.recompute(Date.now(), s));
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.clearChoreoTimer(), this.isReducedMotion()) {
      this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now();
    this.activeChoreo = {
      steps: n.steps,
      enteringTargets: n.enteringTargets,
      actor: s,
      stepIndex: 0,
      phase: n.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, a);
  }
  cancelChoreography(n = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), n));
  }
  setPaused(n) {
    if (this.disposed || this.paused === n) return;
    if (this.paused = n, n) {
      this.clearChoreoTimer();
      return;
    }
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(n = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [];
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, n && s && this.onChange();
  }
  dispose() {
    this.disposed = !0, this.clearChoreoTimer(), this.activeChoreo = null, this.cachedPresence = [], this.cachedEnteringTargets = {};
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const n = this.activeChoreo;
    if (this.disposed || this.paused || !n) return;
    const s = n.phase === "stepping" ? Or : Rs;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const a = this.activeChoreo, i = Date.now();
      if (a.phase === "stepping") {
        if (a.stepIndex + 1 < a.steps.length) {
          a.stepIndex += 1, this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        a.phase = "dwelling", this.scheduleNextChoreoTick(), this.recompute(i, !0);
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
    ), r = [];
    for (const [c, d] of s.entries()) {
      const b = a.get(c);
      if (b && b.state !== "working") continue;
      const h = d.turnTrace?.state;
      if (h !== "working" && h !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], p = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((E) => E.kind === "tool" && E.state === "running"), v = [...p].reverse().find((E) => E.status === "running");
      if (!f && !v) continue;
      const y = f?.toolName ?? v?.toolName, w = f?.label ?? f?.detail ?? v?.outputSummary ?? v?.argsPreview, P = qr(y, w);
      if (!P) continue;
      const M = zr(d);
      if (M === void 0) continue;
      const T = Math.min(M, n);
      if (!b && n - T > Ds) continue;
      const A = i.get(c), H = A ? `${A.role ?? ""} ${A.displayName}` : void 0, j = Hr(c, H), k = b?.state === "working";
      r.push({
        botId: c,
        role: j,
        displayNameZh: Ps(
          c,
          j,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: Fs(c),
        status: "working",
        targetAnchor: P,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Kr(w, j, y),
        updatedAtIso: k ? new Date(n).toISOString() : new Date(T).toISOString(),
        ttlMs: k ? _s : Ds
      });
    }
    return r;
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = new Date(n).toISOString(), r = s.phase === "dwelling", c = s.actor?.botId, d = s.actor?.bots ?? this.discoveredBots, b = s.steps[0].role, h = /* @__PURE__ */ new Map();
    for (let p = 0; p <= s.stepIndex; p++) {
      const f = s.steps[p];
      h.set(f.role, f);
    }
    const m = [];
    for (const [p, f] of h.entries()) {
      const v = !!c && c !== "bot" && (p === b || h.size === 1), y = v ? c : p, w = Ps(
        y,
        p,
        v ? s.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: y,
        role: p,
        displayNameZh: w,
        colorHex: Fs(y),
        status: "working",
        targetAnchor: f.targetAnchor,
        relativeOffset: f.role === a.role && f.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: r ? Rs : _s
      });
    }
    return m;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const h of a) r.set(h.botId, h);
    for (const h of i) r.set(h.botId, h);
    const c = Yn(Array.from(r.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, b = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = c, this.cachedEnteringTargets = d, s && b && this.onChange();
  }
}
const vi = "ovs.workbench.layout.v1", xi = 356, xn = 304, ao = 580, yi = 312, yn = 240, so = 540, Ni = 260, Ea = 168, io = 52, Jn = 8, Ci = 42, ro = 360, oo = 260, co = 300, ki = {
  compact: 38,
  standard: 52,
  wide: 74
};
function jt(e, n, s) {
  const a = Math.max(n, s), i = Math.round(e);
  return Math.max(n, Math.min(a, i));
}
function wi(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function lo(e, n, s) {
  const a = (n ? Jn : 0) + (s ? Jn : 0), c = (n ? xn : 0) + (s ? yn : Ci) + a, d = Math.min(
    ro,
    Math.max(oo, e - c)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function $a(e, n, s, a) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, c = a?.leftHubActive ?? !0, d = a?.rightDrawerOpen ?? !0, b = (c ? Jn : 0) + (d ? Jn : 0), h = lo(
    i,
    c,
    d
  ), m = Math.max(
    180,
    Math.min(ao, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(so, Math.floor(i * 0.4))
  );
  let f, v, y, w, P, M;
  if (c && d) {
    const O = Math.max(
      0,
      Math.floor(i - b - h)
    ), W = Math.min(xn, m), I = Math.min(yn, p);
    f = jt(s.leftHubWidth, W, m), v = jt(
      s.rightDrawerWidth,
      I,
      p
    );
    let U = f + v - O;
    if (U > 0) {
      const L = Math.max(0, v - I), V = Math.min(U, L);
      v -= V, U -= V;
    }
    if (U > 0) {
      const L = Math.max(0, f - W), V = Math.min(U, L);
      f -= V, U -= V;
    }
    if (U > 0) {
      const L = Math.min(U, Math.max(0, v - 160));
      v -= L, U -= L;
    }
    if (U > 0) {
      const L = Math.min(U, Math.max(0, f - 180));
      f -= L, U -= L;
    }
    if (U > 0) {
      const L = Math.min(U, v);
      v -= L, U -= L, f = Math.max(0, f - U);
    }
    const _ = Math.max(
      0,
      Math.floor(i - v - b - h)
    ), ie = Math.max(
      0,
      Math.floor(i - f - b - h)
    );
    w = Math.max(f, Math.min(m, _)), y = Math.min(xn, w), M = Math.max(v, Math.min(p, ie)), P = Math.min(yn, M);
  } else if (c) {
    const O = Math.max(
      0,
      Math.floor(
        i - Ci - b - h
      )
    );
    w = Math.max(
      Math.min(xn, O),
      Math.min(m, O)
    ), y = Math.min(xn, w), f = jt(s.leftHubWidth, y, w), M = p, P = Math.min(yn, M), v = jt(s.rightDrawerWidth, P, M);
  } else if (d) {
    const O = Math.max(
      0,
      Math.floor(i - b - h)
    );
    M = Math.max(
      Math.min(yn, O),
      Math.min(p, O)
    ), P = Math.min(yn, M), v = jt(s.rightDrawerWidth, P, M), w = m, y = Math.min(xn, w), f = jt(s.leftHubWidth, y, w);
  } else
    w = m, y = Math.min(xn, w), f = jt(s.leftHubWidth, y, w), M = p, P = Math.min(yn, M), v = jt(s.rightDrawerWidth, P, M);
  const T = io + Jn, A = Math.max(
    0,
    Math.floor(r - T - Ea)
  ), H = Math.min(
    co,
    A
  ), j = Math.max(
    Ea,
    Math.floor(r - T - H)
  ), k = Math.min(Ea, j), E = jt(
    s.timelineHeight,
    k,
    j
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: v,
    timelineHeight: E,
    bounds: {
      leftMin: y,
      leftMax: w,
      rightMin: P,
      rightMax: M,
      timelineMin: k,
      timelineMax: j
    }
  };
}
function uo() {
  const e = {
    leftHubWidth: xi,
    rightDrawerWidth: yi,
    timelineHeight: Ni,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(vi);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, c = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, d = wi(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: c,
      trackDensity: d
    };
  } catch {
    return e;
  }
}
function mo(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        vi,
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
function Ls() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function wc(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = l.useState(
    () => uo()
  ), [c, d] = l.useState(() => Ls()), [b, h] = l.useState("none"), [m, p] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const V = () => {
      const S = e.current?.getBoundingClientRect(), ee = Ls(), q = S && Number.isFinite(S.width) && S.width > 0 ? Math.round(S.width) : ee.width, Q = S && Number.isFinite(S.height) && S.height > 0 ? Math.round(S.height) : ee.height;
      d(
        (ce) => ce.width === q && ce.height === Q ? ce : { width: q, height: Q }
      );
    };
    V(), window.addEventListener("resize", V);
    let $ = null;
    return typeof ResizeObserver < "u" && e.current && ($ = new ResizeObserver((G) => {
      const S = G[0];
      if (!S) return;
      const { width: ee, height: q } = S.contentRect;
      if (ee > 0 && q > 0) {
        const Q = Math.round(ee), ce = Math.round(q);
        d(
          (ae) => ae.width === Q && ae.height === ce ? ae : { width: Q, height: ce }
        );
      }
    }), $.observe(e.current)), () => {
      window.removeEventListener("resize", V), $?.disconnect();
    };
  }, [e]);
  const f = l.useMemo(
    () => $a(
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
  ), { bounds: v, leftHubWidth: y, rightDrawerWidth: w, timelineHeight: P } = f, M = i.trackDensity, T = ki[M], A = l.useCallback(
    (V) => {
      r(($) => {
        const G = V($);
        return mo(G), G;
      });
    },
    []
  ), H = l.useCallback(
    (V) => {
      Number.isFinite(V) && A(($) => {
        const G = $a(
          c.width,
          c.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), S = jt(
          V,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), ee = s && a && $.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : $.rightDrawerWidth;
        return $.leftHubWidth === S && $.rightDrawerWidth === ee ? $ : { ...$, leftHubWidth: S, rightDrawerWidth: ee };
      });
    },
    [c.width, c.height, s, a, A]
  ), j = l.useCallback(() => {
    H(xi);
  }, [H]), k = l.useCallback(
    (V) => {
      Number.isFinite(V) && A(($) => {
        const G = $a(
          c.width,
          c.height,
          {
            leftHubWidth: $.leftHubWidth,
            rightDrawerWidth: $.rightDrawerWidth,
            timelineHeight: $.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), S = jt(
          V,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), ee = s && a && $.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : $.leftHubWidth;
        return $.rightDrawerWidth === S && $.leftHubWidth === ee ? $ : { ...$, leftHubWidth: ee, rightDrawerWidth: S };
      });
    },
    [c.width, c.height, s, a, A]
  ), E = l.useCallback(() => {
    k(yi);
  }, [k]), O = l.useCallback(
    (V) => {
      if (!Number.isFinite(V)) return;
      const $ = jt(
        V,
        v.timelineMin,
        v.timelineMax
      );
      A(
        (G) => G.timelineHeight === $ ? G : { ...G, timelineHeight: $ }
      );
    },
    [v.timelineMin, v.timelineMax, A]
  ), W = l.useCallback(() => {
    const V = jt(
      Ni,
      v.timelineMin,
      v.timelineMax
    );
    A(($) => ({ ...$, timelineHeight: V }));
  }, [v.timelineMin, v.timelineMax, A]), I = l.useCallback(
    (V) => {
      wi(V) && A(
        ($) => $.trackDensity === V ? $ : { ...$, trackDensity: V }
      );
    },
    [A]
  ), U = l.useCallback(() => {
    h((V) => V === "preview" ? "none" : "preview");
  }, []), _ = l.useCallback(() => {
    h((V) => V === "timeline" ? "none" : "timeline");
  }, []), ie = l.useCallback(() => {
    h("none");
  }, []), L = l.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${w}px`,
      "--aio-timeline-height": `${P}px`,
      "--aio-track-row-height": `${T}px`
    }),
    [y, w, P, T]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: w,
    timelineHeight: P,
    trackDensity: M,
    trackRowHeight: T,
    bounds: v,
    expandedZone: b,
    isResizing: m,
    layoutStyle: L,
    setLeftHubWidth: H,
    resetLeftHubWidth: j,
    setRightDrawerWidth: k,
    resetRightDrawerWidth: E,
    setTimelineHeight: O,
    resetTimelineHeight: W,
    setTrackDensity: I,
    toggleExpandPreview: U,
    toggleExpandTimeline: _,
    restoreExpandedZone: ie,
    setIsResizing: p
  };
}
const Bs = 8, Os = 10, ma = "data-ovs-preview-media-host";
function ho() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${ma}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(ma, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Nn(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = ho();
  i && e.parentElement !== i && i.appendChild(e);
}
function po(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(ma) === "true" && n.childElementCount === 0 && n.remove());
}
function Oa(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Ra(e) {
  Oa(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  po(e);
}
function zs(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class fo {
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
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Ra(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((m) => m.ownerId === n);
    if (r && r.kind === a && r.url === s)
      return r.lastUsedSeq = ++this.seqCounter, Nn(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    r && this.release(n);
    const c = this.entries.filter((m) => m.ownerId === null && m.kind === a && m.url === s).sort((m, p) => p.lastUsedSeq - m.lastUsedSeq)[0];
    if (c)
      return this.poolHits += 1, c.ownerId = n, c.lastUsedSeq = ++this.seqCounter, Oa(c.element), Nn(c.element, a, i?.clipId, i?.role), { entry: c, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const d = a === "video" ? Bs : Os;
    for (; this.countKind(a) >= d && this.evictOne(a, !0); )
      ;
    const b = document.createElement(a);
    b.crossOrigin = "anonymous", b.preload = "auto", a === "video" && (b.playsInline = !0), Nn(b, a, i?.clipId, i?.role);
    const h = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: b,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(h), b.src = s, { entry: h, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      Oa(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, Nn(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((m) => m.kind === a && m.url === s);
    if (r) {
      if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.readyState >= 1)) {
        const m = zs(r.element, i);
        Math.abs(r.element.currentTime - m) > 0.05 && (r.element.currentTime = m);
      }
      return;
    }
    const c = a === "video" ? Bs : Os;
    if (this.countKind(a) >= c && !this.evictOne(a, !1))
      return;
    const d = document.createElement(a);
    d.crossOrigin = "anonymous", d.preload = "auto", d.muted = !0, a === "video" && (d.playsInline = !0), Nn(d, a, void 0, "lookahead");
    const b = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: d,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(b);
    const h = () => {
      if (b.ownerId === null && d.readyState >= 1) {
        const m = zs(d, i);
        Math.abs(d.currentTime - m) > 2e-3 && (d.currentTime = m);
      }
    };
    d.onloadedmetadata = h, d.src = s, d.readyState >= 1 && h();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && Nn(
        a.element,
        a.kind,
        void 0,
        a.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const a of n)
      this.prewarmLookahead(a.pinId, a.url, a.kind, a.seekTimeSec);
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? Ra(a.element) : s.push(a);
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
      Ra(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${ma}="true"]`).forEach((n) => n.remove());
  }
}
const $e = new fo();
function Va(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ha = /^ovs-media:\/\/local\/[a-f0-9]+$/;
function qa(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function Hs(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function Si(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Hs(a));
      }
    );
  } catch (a) {
    s && n?.(Hs(a));
  }
}
function Ka(e, n) {
  return e ? me(e.sourceRange.startTime) + Math.min(Math.max(0, me(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function Ws(e, n, s, a, i, r, c, d, b, h = !1, m) {
  const p = `decoded_${l.useId()}`, f = Va(e) ? e.mediaRef.uri : void 0, v = e?.mediaRef.kind === "image", y = f ? c?.[f] : void 0, [w, P] = l.useState(), M = y ?? (w?.uri === f && w?.projectFilePath === b ? w?.url : void 0), [T, A] = l.useState(), H = l.useRef(null), j = Ka(e, n), k = m?.volume ?? 1, E = m?.onAudioStatus, O = m?.retrySignal ?? 0, W = m?.zeroCopy === !0, I = l.useRef({
    sourceTime: j,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: E,
    onReadyChange: m?.onReadyChange,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return I.current = {
    sourceTime: j,
    playing: s,
    muted: a,
    volume: k,
    onAudioStatus: E,
    onReadyChange: m?.onReadyChange,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  }, l.useEffect(() => ($e.retainConsumer(), () => {
    $e.releaseConsumer();
  }), []), l.useEffect(() => {
    if (!f || y || !d) return;
    let U = !0;
    return d(f).then((_) => {
      U && P({ uri: f, url: _, projectFilePath: b });
    }).catch(() => {
    }), () => {
      U = !1;
    };
  }, [f, y, d, b]), l.useEffect(() => {
    if (!M || !ha.test(M)) {
      I.current.liveHandleRef && (I.current.liveHandleRef.current = null), I.current.onReadyChange?.(!1), I.current.onAudioStatus?.({ status: "idle" });
      return;
    }
    if (v) {
      I.current.onAudioStatus?.({ status: "idle" });
      const q = new Image();
      if (q.crossOrigin = "anonymous", W) {
        const ae = () => {
          q.naturalWidth > 0 && q.naturalHeight > 0 && (I.current.liveHandleRef && (I.current.liveHandleRef.current = {
            clipId: I.current.clipId,
            url: M,
            kind: "image",
            element: q,
            ready: !0
          }), I.current.onReadyChange?.(!0));
        };
        return I.current.liveHandleRef && (I.current.liveHandleRef.current = {
          clipId: I.current.clipId,
          url: M,
          kind: "image",
          element: q,
          ready: !1
        }), q.onload = ae, q.onerror = () => {
          I.current.onReadyChange?.(!1), I.current.onError?.();
        }, q.src = M, q.complete && q.naturalWidth > 0 && ae(), () => {
          q.onload = null, q.onerror = null, q.removeAttribute("src"), I.current.liveHandleRef?.current?.element === q && (I.current.liveHandleRef.current = null);
        };
      }
      const Q = document.createElement("canvas");
      Q.width = i, Q.height = r;
      const ce = Q.getContext("2d", { willReadFrequently: !0 });
      return ce ? (q.onload = () => {
        const ae = q.naturalWidth, qe = q.naturalHeight;
        if (!ae || !qe) return;
        const Z = Math.min(i / ae, r / qe);
        h ? ce.clearRect(0, 0, i, r) : (ce.fillStyle = "#000", ce.fillRect(0, 0, i, r)), ce.drawImage(q, (i - ae * Z) / 2, (r - qe * Z) / 2, ae * Z, qe * Z), I.current.onGetImageDataCall?.(), A({ url: M, frame: ce.getImageData(0, 0, i, r) });
      }, q.onerror = () => I.current.onError?.(), q.src = M, () => {
        q.onload = null, q.onerror = null, q.removeAttribute("src");
      }) : void 0;
    }
    const { entry: U } = $e.acquire(p, M, "video", {
      clipId: I.current.clipId,
      role: h ? "overlay" : "primary"
    }), _ = U.element;
    if (H.current = _, W) {
      let q = !1;
      const Q = () => {
        const ae = _.readyState >= 2 && !_.seeking;
        I.current.liveHandleRef && (I.current.liveHandleRef.current = {
          clipId: I.current.clipId,
          url: M,
          kind: "video",
          element: _,
          ready: ae
        }), ae && !q && (q = !0, I.current.onReadyChange?.(!0));
      }, ce = () => {
        Q(), I.current.playing && _.paused && gt(_, I.current);
      };
      return _.onloadedmetadata = () => {
        gt(_, I.current, !0), Q();
      }, _.onloadeddata = ce, _.oncanplay = ce, _.onseeked = Q, _.onerror = () => {
        q = !1, I.current.onReadyChange?.(!1), I.current.onError?.(), I.current.muted || I.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
      }, gt(_, I.current, !0), Q(), q || I.current.onReadyChange?.(!1), () => {
        H.current = null, I.current.liveHandleRef?.current?.element === _ && (I.current.liveHandleRef.current = null), $e.release(p), I.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const ie = document.createElement("canvas");
    ie.width = i, ie.height = r;
    const L = ie.getContext("2d", { willReadFrequently: !0 });
    if (!L) {
      $e.release(p);
      return;
    }
    const V = (q, Q, ce) => {
      if (!Q || !ce) return;
      const ae = Math.min(i / Q, r / ce);
      h ? L.clearRect(0, 0, i, r) : (L.fillStyle = "#000", L.fillRect(0, 0, i, r)), L.drawImage(q, (i - Q * ae) / 2, (r - ce * ae) / 2, Q * ae, ce * ae), I.current.onGetImageDataCall?.(), A({ url: M, frame: L.getImageData(0, 0, i, r) });
    };
    let $;
    const G = () => {
      !_.seeking && _.readyState >= 2 && V(_, _.videoWidth, _.videoHeight);
    }, S = () => {
      H.current === _ && (G(), $ = _.requestVideoFrameCallback(S));
    }, ee = () => {
      I.current.playing && _.paused && gt(_, I.current);
    };
    return _.onloadedmetadata = () => gt(_, I.current, !0), _.onloadeddata = () => {
      G(), ee();
    }, _.oncanplay = ee, _.onseeked = G, _.onerror = () => {
      I.current.onError?.(), I.current.muted || I.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, _.requestVideoFrameCallback ? $ = _.requestVideoFrameCallback(S) : _.ontimeupdate = G, gt(_, I.current, !0), _.readyState >= 2 && G(), () => {
      H.current = null, $ !== void 0 && _.cancelVideoFrameCallback($), $e.release(p), I.current.onAudioStatus?.({ status: "idle" });
    };
  }, [p, M, v, i, r, h, W]), l.useEffect(() => {
    H.current && (e?.id && Nn(H.current, "video", e.id, h ? "overlay" : "primary"), W && I.current.liveHandleRef?.current?.element === H.current && (I.current.liveHandleRef.current = {
      ...I.current.liveHandleRef.current,
      clipId: e?.id,
      ready: H.current.readyState >= 2
    }), gt(H.current, I.current));
  }, [M, e?.id, j, s, a, k, O, h, W]), W ? void 0 : T?.url === M ? T?.frame : void 0;
}
function bo(e, n, s, a, i, r = !0, c) {
  const d = l.useId(), [b, h] = l.useState({}), m = l.useRef([]), p = l.useRef(/* @__PURE__ */ new Map()), f = l.useRef({ playing: n, onAnyReady: c });
  f.current = { playing: n, onAnyReady: c }, l.useEffect(() => ($e.retainConsumer(), () => {
    $e.releaseConsumer();
  }), []);
  const v = r ? e.map((M) => {
    const T = Va(M.clip) ? M.clip.mediaRef.uri : qa(M.clip, s), A = `${i ?? ""}::${T ?? ""}`, H = T ? s?.[T] ?? b[A] : void 0, j = Ka(M.clip, M.sourceOffset);
    return { clip: M.clip, uri: T, cacheKey: A, url: H, sourceTime: j };
  }) : [], y = v.filter((M) => M.uri && !M.url).map((M) => M.cacheKey).join("|");
  l.useEffect(() => {
    if (!a || !y) return;
    let M = !0;
    for (const T of v) {
      if (!T.uri || T.url) continue;
      const { uri: A, cacheKey: H } = T;
      a(A).then((j) => {
        !M || !j || h((k) => k[H] === j ? k : { ...k, [H]: j });
      }).catch(() => {
      });
    }
    return () => {
      M = !1;
    };
  }, [a, y]);
  const w = v.map((M) => `${M.clip.id}:${M.url ?? ""}:${M.clip.mediaRef.kind}`).join("|"), P = () => {
    const M = [];
    for (const T of v) {
      const A = p.current.get(T.clip.id);
      A && M.push({
        clipId: T.clip.id,
        url: A.url,
        kind: A.kind,
        element: A.element,
        ready: A.ready
      });
    }
    m.current = M;
  };
  return l.useEffect(() => {
    const M = p.current, T = /* @__PURE__ */ new Set();
    for (const A of v) {
      if (!A.url || !ha.test(A.url)) continue;
      T.add(A.clip.id);
      const H = M.get(A.clip.id);
      if (H && H.url === A.url) {
        H.sync(A.sourceTime, f.current.playing);
        continue;
      }
      H && (H.cleanup(), M.delete(A.clip.id));
      const { url: j, clip: k } = A, E = k.mediaRef.kind === "image", O = `overlay_zc_${d}_${k.id}`;
      if (E) {
        const W = new Image();
        W.crossOrigin = "anonymous";
        const I = {
          ownerId: O,
          url: j,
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
          W.naturalWidth > 0 && W.naturalHeight > 0 && (I.ready = !0, P(), f.current.onAnyReady?.());
        }, M.set(k.id, I), W.src = j, W.complete && W.naturalWidth > 0 && (I.ready = !0, f.current.onAnyReady?.());
      } else {
        const { entry: W } = $e.acquire(O, j, "video", {
          clipId: k.id,
          role: "overlay"
        }), I = W.element;
        let U = { sourceTime: A.sourceTime, playing: f.current.playing, muted: !0 };
        const _ = {
          ownerId: O,
          url: j,
          kind: "video",
          element: I,
          ready: I.readyState >= 2,
          sync: (L, V) => {
            U = { sourceTime: L, playing: V, muted: !0 }, gt(I, U);
          },
          cleanup: () => {
            $e.release(O);
          }
        }, ie = () => {
          I.readyState >= 2 && (_.ready = !0, P(), f.current.onAnyReady?.()), U.playing && I.paused && gt(I, U);
        };
        I.onloadedmetadata = () => {
          gt(I, U, !0), ie();
        }, I.onloadeddata = ie, I.oncanplay = ie, I.onseeked = ie, M.set(k.id, _), gt(I, U, !0);
      }
    }
    for (const [A, H] of M.entries())
      T.has(A) || (H.cleanup(), M.delete(A));
    P();
  }, [w, r]), l.useEffect(() => {
    for (const M of v)
      p.current.get(M.clip.id)?.sync(M.sourceTime, n);
    P();
  }, [n, e, w]), l.useEffect(() => () => {
    for (const M of p.current.values())
      M.cleanup();
    p.current.clear(), m.current = [];
  }, []), m;
}
function go(e, n, s, a, i, r, c, d) {
  const b = l.useId(), [h, m] = l.useState({}), [p, f] = l.useState({}), v = l.useRef(/* @__PURE__ */ new Map()), y = l.useRef({ playing: n, width: s, height: a, onGetImageDataCall: d });
  y.current = { playing: n, width: s, height: a, onGetImageDataCall: d }, l.useEffect(() => ($e.retainConsumer(), () => {
    $e.releaseConsumer();
  }), []);
  const w = e.map((T) => {
    const A = Va(T.clip) ? T.clip.mediaRef.uri : qa(T.clip, i), H = `${c ?? ""}::${A ?? ""}`, j = A ? i?.[A] ?? h[H] : void 0, k = Ka(T.clip, T.sourceOffset);
    return { clip: T.clip, uri: A, cacheKey: H, url: j, sourceTime: k };
  }), P = w.filter((T) => T.uri && !T.url).map((T) => T.cacheKey).join("|");
  l.useEffect(() => {
    if (!r || !P) return;
    let T = !0;
    for (const A of w) {
      if (!A.uri || A.url) continue;
      const { uri: H, cacheKey: j } = A;
      r(H).then((k) => {
        !T || !k || m((E) => E[j] === k ? E : { ...E, [j]: k });
      }).catch(() => {
      });
    }
    return () => {
      T = !1;
    };
  }, [r, P]);
  const M = w.map((T) => `${T.clip.id}:${T.url ?? ""}:${T.clip.mediaRef.kind}`).join("|");
  return l.useEffect(() => {
    const T = v.current, A = /* @__PURE__ */ new Set();
    for (const H of w) {
      if (!H.url || !ha.test(H.url)) continue;
      A.add(H.clip.id);
      const j = T.get(H.clip.id);
      if (j && j.url === H.url) {
        j.sync(H.sourceTime, y.current.playing);
        continue;
      }
      j && (j.cleanup(), T.delete(H.clip.id));
      const { url: k, clip: E } = H, O = E.mediaRef.kind === "image", W = document.createElement("canvas");
      W.width = s, W.height = a;
      const I = W.getContext("2d", { willReadFrequently: !0 });
      if (!I) continue;
      const U = (_, ie, L) => {
        if (!ie || !L) return;
        const V = Math.min(s / ie, a / L);
        I.clearRect(0, 0, s, a), I.drawImage(_, (s - ie * V) / 2, (a - L * V) / 2, ie * V, L * V), y.current.onGetImageDataCall?.();
        const $ = I.getImageData(0, 0, s, a);
        f((G) => ({ ...G, [E.id]: $ }));
      };
      if (O) {
        const _ = new Image();
        _.crossOrigin = "anonymous", _.onload = () => U(_, _.naturalWidth, _.naturalHeight), _.src = k, T.set(E.id, {
          url: k,
          sync: () => {
          },
          cleanup: () => {
            _.onload = null, _.removeAttribute("src");
          }
        });
      } else {
        const _ = `overlay_rgba_${b}_${E.id}`, { entry: ie } = $e.acquire(_, k, "video", {
          clipId: E.id,
          role: "overlay"
        }), L = ie.element;
        let V = { sourceTime: H.sourceTime, playing: y.current.playing, muted: !0 }, $;
        const G = () => {
          !L.seeking && L.readyState >= 2 && U(L, L.videoWidth, L.videoHeight);
        }, S = () => {
          T.has(E.id) && (G(), $ = L.requestVideoFrameCallback(S));
        };
        L.onloadedmetadata = () => gt(L, V, !0), L.onloadeddata = G, L.onseeked = G, L.requestVideoFrameCallback ? $ = L.requestVideoFrameCallback(S) : L.ontimeupdate = G, gt(L, V, !0), L.readyState >= 2 && G(), T.set(E.id, {
          url: k,
          sync: (ee, q) => {
            V = { sourceTime: ee, playing: q, muted: !0 }, gt(L, V);
          },
          cleanup: () => {
            $ !== void 0 && L.cancelVideoFrameCallback($), $e.release(_);
          }
        });
      }
    }
    for (const [H, j] of T.entries())
      A.has(H) || (j.cleanup(), T.delete(H), f((k) => {
        if (!(H in k)) return k;
        const E = { ...k };
        return delete E[H], E;
      }));
  }, [M, s, a]), l.useEffect(() => {
    for (const T of w)
      v.current.get(T.clip.id)?.sync(T.sourceTime, n);
  }, [n, e, M]), l.useEffect(() => () => {
    for (const T of v.current.values())
      T.cleanup();
    v.current.clear();
  }, []), p;
}
function vo(e, n, s, a, i) {
  const r = l.useId(), [c, d] = l.useState({}), [b, h] = l.useState({}), m = l.useRef(/* @__PURE__ */ new Map()), p = l.useRef({ clips: [], playing: n });
  l.useEffect(() => ($e.retainConsumer(), () => {
    $e.releaseConsumer();
  }), []);
  const f = e.map((k) => {
    const E = qa(k.clip, s), O = `${i ?? ""}::${E ?? ""}`, W = E ? s?.[E] ?? c[O] : void 0;
    return {
      clipId: k.clip.id,
      uri: E,
      cacheKey: O,
      url: W,
      sourceTimeSec: k.sourceTimeSec,
      elementVolume: k.elementVolume
    };
  });
  p.current = { clips: f, playing: n };
  const v = l.useCallback((k, E) => {
    h((O) => {
      const W = O[k];
      return W?.status === E.status && W?.message === E.message ? O : { ...O, [k]: E };
    });
  }, []), y = f.filter((k) => k.uri && !k.url).map((k) => k.cacheKey).join("|");
  l.useEffect(() => {
    if (!a || !y) return;
    let k = !0;
    for (const E of f) {
      if (!E.uri || E.url) continue;
      const { uri: O, cacheKey: W } = E;
      a(O).then((I) => {
        !k || !I || d((U) => U[W] === I ? U : { ...U, [W]: I });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [a, y]);
  const w = f.map((k) => `${k.clipId}:${k.url ?? ""}`).join("|"), P = f.map((k) => `${k.clipId}:${k.sourceTimeSec.toFixed(3)}:${k.elementVolume.toFixed(4)}`).join("|");
  l.useEffect(() => {
    const k = m.current, E = /* @__PURE__ */ new Set();
    for (const O of p.current.clips) {
      if (!O.url || !ha.test(O.url)) continue;
      E.add(O.clipId);
      let W = k.get(O.clipId);
      if (W && W.url !== O.url && ($e.release(W.ownerId), k.delete(O.clipId), W = void 0), !W) {
        const I = `audio_${r}_${O.clipId}`, { entry: U } = $e.acquire(I, O.url, "audio", {
          clipId: O.clipId
        }), _ = U.element, ie = O.clipId, L = ($) => {
          const G = p.current.clips.find((S) => S.clipId === ie);
          G && _a(
            _,
            G.sourceTimeSec,
            G.elementVolume,
            p.current.playing,
            $,
            (S) => v(ie, S)
          );
        }, V = () => {
          p.current.playing && _.paused && L(!1);
        };
        _.onloadedmetadata = () => L(!0), _.onloadeddata = V, _.oncanplay = V, _.onerror = () => v(ie, { status: "error", message: "音频加载失败，请检查素材文件" }), L(!0), W = { url: O.url, ownerId: I, element: _ }, k.set(O.clipId, W);
      }
    }
    for (const [O, W] of k.entries())
      E.has(O) || ($e.release(W.ownerId), k.delete(O));
    h((O) => {
      let W = !1;
      const I = {};
      for (const U of E)
        O[U] && (I[U] = O[U]);
      for (const U of Object.keys(O))
        E.has(U) || (W = !0);
      return W ? I : O;
    });
  }, [w, r, v]), l.useEffect(() => {
    for (const k of p.current.clips) {
      const E = m.current.get(k.clipId);
      E && _a(
        E.element,
        k.sourceTimeSec,
        k.elementVolume,
        n,
        !1,
        (O) => v(k.clipId, O)
      );
    }
  }, [w, n, P, v]), l.useEffect(() => () => {
    for (const k of m.current.values())
      $e.release(k.ownerId);
    m.current.clear();
  }, []);
  const M = l.useCallback(() => {
    for (const [k, E] of m.current.entries()) {
      const O = p.current.clips.find((W) => W.clipId === k);
      O && _a(
        E.element,
        O.sourceTimeSec,
        O.elementVolume,
        p.current.playing,
        !1,
        (W) => v(k, W)
      );
    }
  }, [v]), T = Object.values(b), A = T.find((k) => k.status === "error");
  if (A) return { ...A, retryAudioPlayback: M };
  const H = T.find((k) => k.status === "blocked");
  return H ? { ...H, retryAudioPlayback: M } : {
    status: n && T.some((k) => k.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: M
  };
}
function _a(e, n, s, a, i = !1, r) {
  const c = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = c <= 0, e.volume = c, a || (e.pause(), r?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, b = Math.min(Math.max(0, n), d);
    Number.isFinite(b) && (!a || i || !e.seeking) && Math.abs(e.currentTime - b) > (a && !i ? 0.35 : 2e-3) && (e.currentTime = b);
  }
  a && e.paused ? Si(e, r, c > 0) : a && !e.paused && r?.({ status: "playing" });
}
function gt(e, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, c = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (e.pause(), a || r?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, b = Math.min(Math.max(0, n), d);
  Number.isFinite(b) && (!s || c || !e.seeking) && Math.abs(e.currentTime - b) > (s && !c ? 0.35 : 2e-3) && (e.currentTime = b), s && e.paused ? Si(e, r, !a) : s && !e.paused && !a && r?.({ status: "playing" });
}
const xo = 16;
function Sc({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: c = !1,
  stepPx: d = xo,
  title: b,
  onResizeStart: h,
  onResize: m,
  onResizeEnd: p,
  onReset: f
}) {
  const [v, y] = l.useState(!1), w = l.useRef(null), P = l.useRef(null), M = l.useRef({
    min: i,
    max: r,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  });
  M.current = {
    min: i,
    max: r,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  };
  const T = l.useCallback(() => {
    const j = w.current;
    if (j) {
      if (w.current = null, P.current = null, j.cleanup(), j.captureElement && typeof j.captureElement.releasePointerCapture == "function")
        try {
          j.captureElement.releasePointerCapture(j.pointerId);
        } catch {
        }
      y(!1), M.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    T();
  }, [T]);
  const A = (j) => {
    if (typeof j.button == "number" && j.button !== 0) return;
    j.preventDefault(), j.stopPropagation(), T();
    const k = j.currentTarget, E = j.pointerId;
    if (P.current = E, typeof k.setPointerCapture == "function")
      try {
        k.setPointerCapture(E);
      } catch {
      }
    const O = n === "vertical" ? j.clientX : j.clientY, W = a, I = (_) => {
      const ie = _;
      if (P.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== P.current)
        return;
      const L = M.current, V = L.orientation === "vertical" ? ie.clientX : ie.clientY;
      if (!Number.isFinite(V)) return;
      const $ = V - O, G = L.reverseDelta ? -$ : $, S = Math.max(
        L.min,
        Math.min(Math.max(L.min, L.max), Math.round(W + G))
      );
      L.onResize(S);
    }, U = (_) => {
      _.type !== "blur" && P.current !== null && typeof _.pointerId == "number" && _.pointerId !== P.current || T();
    };
    typeof window < "u" && (window.addEventListener("pointermove", I), window.addEventListener("pointerup", U), window.addEventListener("pointercancel", U), window.addEventListener("blur", U)), w.current = {
      startPos: O,
      startValue: W,
      pointerId: j.pointerId,
      captureElement: k,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", I), window.removeEventListener("pointerup", U), window.removeEventListener("pointercancel", U), window.removeEventListener("blur", U));
      }
    }, y(!0), h?.();
  }, H = (j) => {
    let k = 0;
    if (n === "vertical" ? j.key === "ArrowRight" ? k = 1 : j.key === "ArrowLeft" && (k = -1) : j.key === "ArrowDown" ? k = 1 : j.key === "ArrowUp" && (k = -1), k === 0) return;
    j.preventDefault();
    const E = (c ? -k : k) * d, O = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + E))
    );
    m(O);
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
      title: b ?? s,
      "data-testid": e,
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: A,
      onKeyDown: H,
      onDoubleClick: (j) => {
        j.preventDefault(), j.stopPropagation(), f();
      }
    }
  );
}
function yo(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function No(e, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Co(e, n) {
  const s = n?.status ?? "not_connected", a = n?.branch ? ` · ${n.branch}` : "", i = n?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${a || (e === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${a} · ${i}` : `GitHub${a || (e === "zh-CN" ? " · 有改动" : " · Dirty")}`,
        dotClass: "dot-warn"
      };
    case "auth_required":
      return {
        label: e === "zh-CN" ? "GitHub · 需登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: e === "zh-CN" ? "GitHub · 同步中" : "GitHub · Syncing",
        dotClass: "dot-active"
      };
    case "error":
      return {
        label: e === "zh-CN" ? "GitHub · 异常" : "GitHub · Error",
        dotClass: "dot-error"
      };
    case "not_connected":
    default:
      return {
        label: "GitHub",
        dotClass: "dot-muted"
      };
  }
}
const Mc = l.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: c = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: b,
  orcaHostProbe: h,
  activeBotCount: m,
  pendingProposalCount: p,
  pendingNeedsMeCount: f = 0,
  githubBinding: v,
  orcaPopoverOpen: y,
  githubPopoverOpen: w,
  systemPopoverOpen: P,
  onRenameProject: M,
  onToggleOrcaPopover: T,
  onToggleGitHubPopover: A,
  onToggleSplitCompare: H,
  onTogglePluginProposals: j,
  onOpenExportModal: k,
  onToggleLocale: E,
  onToggleSystemPopover: O
}) {
  const [W, I] = l.useState(!1), [U, _] = l.useState(n), ie = () => {
    I(!1);
    const S = U.trim();
    S && S !== n ? M(S) : _(n);
  }, L = yo(h, b), V = No(
    s,
    h,
    b,
    m,
    p,
    f
  ), $ = Co(s, v), G = p + f;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          W ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: U,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (S) => _(S.target.value),
              onBlur: ie,
              onKeyDown: (S) => {
                S.key === "Enter" && ie(), S.key === "Escape" && (_(n), I(!1));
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
                _(n), I(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: n })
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${L}`, "aria-hidden": "true" }),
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
              className: `aio-pill-btn ${d ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": d,
              "aria-haspopup": "dialog",
              onClick: j,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${G})` : `Proposals / Needs Me (${G})` })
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
              onClick: H,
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
              onClick: k,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: O,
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
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: T,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${L}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: V })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${w ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": w,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${$.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: $.label })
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
              onClick: k,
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
              onClick: E,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${P ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": P,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: O,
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
function Ic({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i
}) {
  const [r, c] = l.useState(
    () => a ?? Date.now()
  ), [d, b] = l.useState(0), h = a ?? r, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  l.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    c(Date.now());
    const f = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [a, s, e]), l.useEffect(() => {
    if (typeof window > "u" || s) return;
    const f = () => b((y) => y + 1);
    window.addEventListener("resize", f);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [e, s]);
  const p = l.useMemo(
    () => s ? [] : to(e, n?.current, h),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, h, n, d, s]
  );
  return s || p.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
      children: p.map(({ bot: f, point: v }) => /* @__PURE__ */ t.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${f.status}`,
          "data-testid": `bot-cursor-${f.botId}`,
          "data-bot-role": f.role,
          "data-target-anchor": f.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${v.x}px, ${v.y}px, 0)`,
            transition: m ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
            willChange: m ? "auto" : "transform"
          },
          children: [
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
                    fill: f.colorHex,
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
                  background: f.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: f.displayNameZh }),
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: f.actionBubbleZh })
                ]
              }
            )
          ]
        },
        f.botId
      ))
    }
  );
}
const ko = 8, Xn = 0.05, wo = 184;
function Zs(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, i = (b) => {
    n && e.onMove(b);
  }, r = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, r();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, d = () => {
    if (n) {
      n = !1, r();
      try {
        e.onCommit();
      } catch (b) {
        e.onCommitError?.(b);
      } finally {
        a();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function So() {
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
function Mo(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Io(e, n) {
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
        shortLabel: n === "zh-CN" ? r === 1 ? i.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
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
function jo(e) {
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
function To(e, n) {
  const s = Math.max(1, sn(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const r = e.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function Eo(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Us(e) {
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
const $o = (e) => () => {
};
function Xa(e, n, s) {
  const a = l.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return l.useSyncExternalStore(
    n ?? $o,
    a,
    () => e
  );
}
const Ro = l.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: c
}) {
  const d = Xa(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: Qn(d)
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
        value: d.value,
        onChange: (b) => c(Ht(Number(b.target.value), r))
      }
    )
  ] });
}), _o = l.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const c = Xa(n, s, a), d = Math.min(100, Math.max(0, c.value / Math.max(1, i) * 100));
  return l.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(c.value));
  }, [c.value, r]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${d}%` },
      title: Qn(c)
    }
  );
}), Do = l.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = Xa(n, s, a), c = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${c}%` },
      "aria-hidden": "true"
    }
  );
}), jc = l.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: c,
  subscribePlayhead: d,
  getPlayhead: b,
  selectedClipId: h,
  botPresence: m,
  botActions: p,
  choreoEnteringTargets: f,
  canUndo: v = !1,
  canRedo: y = !1,
  lastTimelineError: w = null,
  nowMs: P,
  onSelectClip: M,
  onScrubPlayhead: T,
  onSplitAtPlayhead: A,
  onSplitClipAtFrame: H,
  onMoveClip: j,
  onTrimClip: k,
  onRippleDeleteClip: E,
  onCloseTrackGaps: O,
  onSnapCutsToBeats: W,
  onToggleTrackSolo: I,
  onToggleTrackMute: U,
  onToggleTrackLock: _,
  onAddVideoTrack: ie,
  onAddAudioTrack: L,
  onInsertMediaClip: V,
  onUpsertSubtitleCue: $,
  onUndo: G,
  onRedo: S,
  onBeginTimelineTransaction: ee,
  onEndTimelineTransaction: q,
  trackDensity: Q,
  onChangeTrackDensity: ce,
  isExpanded: ae = !1,
  onToggleExpand: qe
}) {
  const [Z, ge] = l.useState("select"), [Ie, qt] = l.useState(!0), [ve, Wt] = l.useState(1), [rn, on] = l.useState("standard"), Zt = Q ?? rn, cn = l.useCallback(
    (u) => {
      ce ? ce(u) : on(u);
    },
    [ce]
  ), Pt = l.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const N = Math.max(_n, Math.min(Dn, u)), C = Math.round(N / Xn) * Xn, z = Math.max(_n, Math.min(Dn, C));
    return Number(z.toFixed(2));
  }, []), [Tt, Ut] = l.useState(!1), [Ke, tt] = l.useState(null), [He, We] = l.useState(
    null
  ), [nt, Et] = l.useState(null), [Pe, vt] = l.useState(null), [Kt, kn] = l.useState(null), [Pn, ln] = l.useState(
    () => P ?? Date.now()
  ), Le = l.useRef(null), Vt = l.useRef(null), Qt = l.useRef(null), be = l.useCallback(
    () => b ? b() : c,
    [b, c]
  ), dn = l.useRef({ zoom: 1, displayTotalFrames: 1 }), $t = l.useRef(null), xt = l.useRef(null), ot = l.useRef(null);
  ot.current = nt;
  const at = l.useRef(null);
  at.current = Pe;
  const Rt = l.useRef(
    So()
  ), Ze = l.useRef(null), yt = l.useRef(null), ct = P ?? Pn;
  l.useEffect(() => {
    if (P !== void 0 || m.length === 0) return;
    ln(Date.now());
    const u = setInterval(() => {
      ln(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [P, m]), l.useEffect(() => () => {
    Ze.current?.dispose(), Ze.current = null, $t.current && clearTimeout($t.current), xt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(xt.current);
  }, []);
  const st = l.useCallback((u) => {
    kn(u), $t.current && clearTimeout($t.current), $t.current = setTimeout(() => {
      kn(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!w) {
      yt.current = null;
      return;
    }
    w !== yt.current && (yt.current = w, st(w));
  }, [w, st]);
  const ue = i.settings.fps, Me = Fr(i, 15), he = ve < 1 ? Math.max(Me, Math.round(Me / ve)) : Me, ht = l.useMemo(
    () => r.reduce((u, N) => u + N.clips.length, 0),
    [r]
  ) === 0, Nt = l.useMemo(
    () => Io(r, a),
    [r, a]
  ), Xt = l.useMemo(() => Pr(i), [i]), Lt = l.useMemo(
    () => Xt.filter((u) => u.isDownbeat).map((u) => u.frame),
    [Xt]
  ), mn = l.useMemo(
    () => qi(i),
    [i]
  ), hn = l.useMemo(
    () => Lr(he, ue, ve),
    [he, ue, ve]
  );
  dn.current = { zoom: ve, displayTotalFrames: he };
  const Ct = l.useCallback(
    (u, N) => {
      const C = u.getBoundingClientRect(), z = Le.current?.getBoundingClientRect() ?? null, Y = u.scrollLeft, J = u.clientWidth > 0 ? u.clientWidth : C.width, X = z && z.width > 0 ? Math.max(0, z.left - C.left + Y) : wo, B = z && z.width > 0 ? z.width : u.scrollWidth > X ? u.scrollWidth - X : J > X ? Math.max(
        1,
        (N > 1 ? J * N : J) - X
      ) : 0, le = u.scrollWidth > J ? u.scrollWidth - J : N > 1 && J > 0 ? Math.max(0, Math.round(J * N) - J) : 0;
      return {
        scrollRect: C,
        rulerRect: z,
        oldScrollLeft: Y,
        viewportWidth: J,
        gutterWidth: X,
        trackWidth: B,
        maxScrollLeft: le
      };
    },
    []
  ), en = l.useCallback(
    (u) => {
      const N = Vt.current;
      if (!N) return;
      const C = dn.current, z = Ct(N, C.zoom);
      if (z.trackWidth <= 0) return;
      let Y;
      if (typeof u == "number" && Number.isFinite(u))
        Y = u;
      else {
        const le = Math.min(
          100,
          Math.max(0, be().value / Math.max(1, C.displayTotalFrames) * 100)
        ), je = z.scrollRect.left + z.gutterWidth - z.oldScrollLeft + le / 100 * z.trackWidth, _e = z.scrollRect.left + z.gutterWidth, Ye = z.scrollRect.left + z.viewportWidth;
        je >= _e && je <= Ye ? Y = je : Y = _e + Math.max(0, Ye - _e) / 2;
      }
      const J = Y - z.scrollRect.left - z.gutterWidth, B = (z.oldScrollLeft + J) / z.trackWidth * Math.max(1, C.displayTotalFrames);
      Qt.current = {
        anchorFrame: B,
        anchorViewportOffset: J,
        gutterWidth: z.gutterWidth
      };
    },
    [Ct, be]
  ), Ae = l.useCallback(
    (u, N) => {
      Qt.current || en(N), Wt((C) => {
        const z = typeof u == "function" ? u(C) : u;
        return Pt(z);
      });
    },
    [en, Pt]
  );
  l.useLayoutEffect(() => {
    const u = Qt.current;
    if (!u) return;
    Qt.current = null;
    const N = Vt.current;
    if (!N) return;
    const C = Ct(N, ve);
    if (C.trackWidth <= 0) return;
    const Y = u.anchorFrame / Math.max(1, he) * C.trackWidth - u.anchorViewportOffset, J = Math.max(
      0,
      Math.min(C.maxScrollLeft, Math.round(Y))
    );
    N.scrollLeft = J;
  }, [ve, he, Ct]), l.useEffect(() => {
    const u = Vt.current;
    if (!u) return;
    const N = (C) => {
      if (!(C.ctrlKey || C.metaKey)) return;
      C.preventDefault();
      const z = C.deltaY < 0, Y = z ? 1.2 : 1 / 1.2;
      Ae((J) => {
        let X = Pt(J * Y);
        return z && X <= J && J < Dn ? X = Pt(J + Xn) : !z && X >= J && J > _n && (X = Pt(J - Xn)), X;
      }, C.clientX);
    };
    return u.addEventListener("wheel", N, { passive: !1 }), () => {
      u.removeEventListener("wheel", N);
    };
  }, [Pt, Ae]);
  const tn = l.useCallback(
    (u) => {
      const N = u && u > 0 ? u : Le.current?.getBoundingClientRect().width || 960, C = Math.max(1, he / Math.max(1, ue));
      return Math.max(10, N / C);
    },
    [he, ue]
  ), Bt = l.useCallback(
    (u) => {
      const N = [];
      for (const C of r)
        for (const z of C.clips) {
          if (u && z.id === u) continue;
          const Y = z.timelineStart.value, J = Y + sn(z, ue);
          N.push(Y, J);
        }
      return N;
    },
    [r, ue]
  ), it = l.useCallback(
    (u, N) => Ki({
      rawFrame: u,
      snappingEnabled: Ie,
      snapTolerancePx: ko,
      zoomPxPerSec: tn(N?.laneWidthPx),
      fps: ue,
      playheadFrame: N?.excludePlayhead ? -1 : be().value,
      clipEdgeFrames: Bt(N?.excludeClipId),
      downbeatFrames: Lt
    }),
    [
      Ie,
      tn,
      ue,
      be,
      Bt,
      Lt
    ]
  ), pt = l.useCallback(
    (u) => u ? r.find((N) => N.clips.some((C) => C.id === u)) ?? null : null,
    [r]
  ), Ne = l.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const C = Nt.get(u.id)?.shortLabel ?? u.name;
      return st(
        a === "zh-CN" ? `「${C}」轨道已锁定，请先解锁后再编辑` : `Track "${C}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Nt, st, a]
  ), Xe = l.useCallback(() => {
    if (!h) return;
    const u = pt(h);
    Ne(u) || A(h);
  }, [h, pt, Ne, A]), Gt = l.useCallback(() => {
    if (!h || !E) return;
    const u = pt(h);
    Ne(u) || (E(h), st(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    h,
    E,
    pt,
    Ne,
    st,
    a
  ]), Ln = l.useCallback(() => {
    const u = pt(h), N = u && u.kind === "video" ? u : r.find((C) => C.kind === "video") ?? r[0];
    N && (Ne(N) || O(N.id));
  }, [h, pt, r, Ne, O]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const u = (N) => {
      if (Mo(N.target)) return;
      const C = N.key.toLowerCase();
      if ((N.metaKey || N.ctrlKey) && C === "b") {
        N.preventDefault(), Xe();
        return;
      }
      if (!(N.metaKey || N.ctrlKey || N.altKey)) {
        if (N.shiftKey && C === "z") {
          N.preventDefault(), Wt(1);
          return;
        }
        if (C === "a" || C === "v") {
          N.preventDefault(), ge("select"), tt(null);
          return;
        }
        if (C === "b") {
          N.preventDefault(), ge("blade");
          return;
        }
        if (C === "n") {
          N.preventDefault(), qt((z) => !z);
          return;
        }
        (N.key === "Delete" || N.key === "Backspace") && h && E && (N.preventDefault(), Gt());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Xe,
    Gt,
    h,
    E
  ]);
  const _t = l.useCallback(
    (u, N) => {
      const C = Math.max(1, N.width), z = Math.min(1, Math.max(0, (u - N.left) / C)), Y = Math.min(Me, Math.round(z * he)), J = it(Y, {
        excludePlayhead: !0,
        laneWidthPx: C
      });
      We(J.guideFrame), T(Ht(J.frame, ue));
    },
    [Me, he, it, T, ue]
  ), te = (u) => {
    if (u.button !== 0) return;
    const N = Le.current;
    if (!N) return;
    u.preventDefault(), Ze.current?.dispose(), Ze.current = null;
    let C = null;
    const z = () => {
      xt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(xt.current), xt.current = null), C = null;
    }, Y = () => {
      xt.current = null, !(C === null || !Le.current) && (_t(C, Le.current.getBoundingClientRect()), C = null);
    }, J = Zs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ee,
      onEndTransaction: () => {
        Ze.current = null, q?.();
      },
      onMove: (X) => {
        C = X.clientX, typeof requestAnimationFrame == "function" ? xt.current === null && (xt.current = requestAnimationFrame(Y)) : Y();
      },
      onCommit: () => {
        const X = C;
        z(), X !== null && Le.current && _t(X, Le.current.getBoundingClientRect()), We(null);
      },
      onAbort: () => {
        z(), We(null);
      },
      onCommitError: (X) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", X);
      }
    });
    Ze.current = J;
    try {
      const X = N.getBoundingClientRect();
      _t(u.clientX, X);
    } catch (X) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", X), J.dispose();
    }
  }, Ge = (u, N, C, z) => {
    if (u.button !== 0 || Z === "blade" && N === "move" || (u.stopPropagation(), Ne(C))) return;
    Ze.current?.dispose(), Ze.current = null;
    const J = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), X = Math.max(1, J?.width ?? 960), B = z.timelineStart.value, le = Math.max(1, sn(z, ue)), je = B + le, _e = Math.max(0, z.sourceRange.startTime.value), Ye = To(z, ue);
    let Je = 0, Be;
    if (C.kind === "video" || C.kind === "subtitle")
      for (const R of C.clips) {
        if (R.id === z.id) continue;
        const K = R.timelineStart.value, Ce = K + sn(R, ue);
        Ce <= B && Ce > Je && (Je = Ce), K >= je && (Be === void 0 || K < Be) && (Be = K);
      }
    M(z.id);
    const lt = {
      kind: N,
      clipId: z.id,
      sourceTrackId: C.id,
      sourceTrackKind: C.kind,
      startClientX: u.clientX,
      origStartFrame: B,
      origDurationFrames: le,
      origSourceInFrame: _e,
      mediaDurationFrames: Ye,
      minNeighborStartFrame: Je,
      maxNeighborEndFrame: Be,
      laneWidthPx: X,
      currentStartFrame: B,
      currentDurationFrames: le,
      targetTrackId: C.id,
      targetTrackKind: C.kind,
      deltaFrames: 0
    };
    Et(lt), ot.current = lt;
    const Qe = (R) => {
      const K = ot.current;
      if (!K) return;
      const Ce = R.clientX - K.startClientX, Se = Math.round(Ce / K.laneWidthPx * he);
      if (K.kind === "move") {
        const De = Math.max(0, K.origStartFrame + Se), Re = it(De, {
          excludeClipId: K.clipId,
          laneWidthPx: K.laneWidthPx
        });
        We(Re.guideFrame);
        let ye = K.targetTrackId, Oe = K.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ft = document.elementsFromPoint(
            R.clientX,
            R.clientY
          );
          for (const Ot of ft) {
            const wt = Ot.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wt) {
              const St = r.find((Mn) => Mn.id === wt);
              St && (ye = St.id, Oe = St.kind);
              break;
            }
          }
        }
        const ze = {
          ...K,
          currentStartFrame: Re.frame,
          targetTrackId: ye,
          targetTrackKind: Oe,
          deltaFrames: Re.frame - K.origStartFrame
        };
        ot.current = ze, Et(ze);
      } else if (K.kind === "trim-in") {
        const De = K.origStartFrame + Se, Re = it(De, {
          excludeClipId: K.clipId,
          laneWidthPx: K.laneWidthPx
        }), ye = xs({
          edge: "in",
          currentStartFrame: K.origStartFrame,
          currentEndFrame: K.origStartFrame + K.origDurationFrames,
          currentSourceInFrame: K.origSourceInFrame,
          currentSourceOutFrame: K.origSourceInFrame + K.origDurationFrames,
          mediaDurationFrames: K.mediaDurationFrames,
          requestedFrame: Re.frame,
          fps: ue,
          minStartFrame: K.minNeighborStartFrame
        });
        We(Re.snapped ? ye.clampedFrame : null);
        const Oe = {
          ...K,
          currentStartFrame: ye.nextStartFrame,
          currentDurationFrames: ye.nextEndFrame - ye.nextStartFrame,
          deltaFrames: ye.nextStartFrame - K.origStartFrame
        };
        ot.current = Oe, Et(Oe);
      } else {
        const De = K.origStartFrame + K.origDurationFrames, Re = De + Se, ye = it(Re, {
          excludeClipId: K.clipId,
          laneWidthPx: K.laneWidthPx
        }), Oe = xs({
          edge: "out",
          currentStartFrame: K.origStartFrame,
          currentEndFrame: De,
          currentSourceInFrame: K.origSourceInFrame,
          currentSourceOutFrame: K.origSourceInFrame + K.origDurationFrames,
          mediaDurationFrames: K.mediaDurationFrames,
          requestedFrame: ye.frame,
          fps: ue,
          maxEndFrame: K.maxNeighborEndFrame
        });
        We(ye.snapped ? Oe.clampedFrame : null);
        const ze = {
          ...K,
          currentDurationFrames: Oe.nextEndFrame - Oe.nextStartFrame,
          deltaFrames: Oe.nextEndFrame - De
        };
        ot.current = ze, Et(ze);
      }
    }, Te = Zs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ee,
      onEndTransaction: () => {
        Ze.current = null, q?.();
      },
      onMove: Qe,
      onAbort: () => {
        ot.current = null, Et(null), We(null);
      },
      onCommit: () => {
        const R = ot.current;
        if (ot.current = null, Et(null), We(null), !!R)
          if (R.kind === "move") {
            const K = r.find(
              (Ce) => Ce.id === R.targetTrackId
            );
            K && K.kind !== R.sourceTrackKind ? st(
              a === "zh-CN" ? `「${Us(R.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${R.sourceTrackKind} clip onto ${K.kind} track`
            ) : K && K.locked ? Ne(K) : j && (R.currentStartFrame !== R.origStartFrame || R.targetTrackId !== R.sourceTrackId) && j(
              R.clipId,
              R.targetTrackId,
              Ht(R.currentStartFrame, ue)
            );
          } else R.kind === "trim-in" && k ? R.deltaFrames !== 0 && k(
            R.clipId,
            "in",
            Ht(R.deltaFrames, ue)
          ) : R.kind === "trim-out" && k && R.deltaFrames !== 0 && k(
            R.clipId,
            "out",
            Ht(R.deltaFrames, ue)
          );
      },
      onCommitError: (R) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", R), st(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Ze.current = Te;
  }, wn = (u, N) => {
    const C = N.timelineStart.value, z = Math.max(1, sn(N, ue)), Y = C + z, X = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let B;
    if (X && X.width > 0) {
      const _e = Math.min(
        1,
        Math.max(0, (u.clientX - X.left) / X.width)
      );
      B = Math.round(_e * he);
    } else
      B = Math.round(C + z / 2);
    const le = it(B, {
      excludeClipId: N.id,
      laneWidthPx: X?.width
    }), je = vs(ue);
    return z >= je * 2 ? Math.min(Y - je, Math.max(C + je, le.frame)) : Math.min(Y - 1, Math.max(C + 1, le.frame));
  }, Bn = (u, N, C) => {
    if (Z === "blade") {
      if (u.stopPropagation(), Ne(N)) return;
      const z = C.timelineStart.value, Y = Math.max(1, sn(C, ue)), J = z + Y, X = vs(ue), B = Ke && Ke.clipId === C.id ? Ke.frame : wn(u, C);
      if (Y < X * 2 || B - z < X || J - B < X) {
        st(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${X} 帧` : `Cannot split: both resulting segments must be at least ${X} frames`
        ), tt(null);
        return;
      }
      H ? H(C.id, B) : (T(Ht(B, ue)), A(C.id)), tt(null);
      return;
    }
    M(C.id);
  }, pn = (u, N, C) => {
    if (!V) return;
    const z = u.kind === "audio" ? "audio" : "video", Y = N ? r.find((X) => X.id === N) : (() => {
      const X = r.filter((le) => le.kind === z);
      return X.find((le) => !le.locked) ?? X[0];
    })();
    if (!Y) return;
    if (Y.kind !== z) {
      st(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Us(Y.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (Ne(Y)) return;
    V(Y.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: C ?? be().value,
      durationFrames: Math.min(u.durationFrames, Math.round(ue * 4)),
      mode: "insert"
    });
    const J = Nt.get(Y.id);
    st(
      a === "zh-CN" ? `已将素材插入到 ${J?.shortLabel ?? Y.name}` : `Inserted media onto ${J?.shortLabel ?? Y.name}`
    );
  }, Sn = (u, N) => {
    u.preventDefault();
    const C = u.dataTransfer?.getData("application/x-ovs-media");
    if (C)
      try {
        const z = JSON.parse(C), Y = u.currentTarget.getBoundingClientRect(), J = Y.width > 0 ? Math.min(1, Math.max(0, (u.clientX - Y.left) / Y.width)) : 0, X = Math.round(J * he);
        pn(z, N.id, X);
      } catch {
      }
  }, we = l.useCallback(() => {
    const u = at.current;
    if (!u || !$) {
      at.current = null, vt(null);
      return;
    }
    const N = u.text.trim();
    if (!N) {
      at.current = null, vt(null);
      return;
    }
    const C = Math.max(0, Math.round(u.startFrame)), z = Math.max(C + 1, Math.round(u.endFrame));
    at.current = null, vt(null), $(u.trackId, u.clipId, {
      id: u.cueId,
      range: gs(
        Ht(C, ue),
        Ht(z - C, ue)
      ),
      text: N
    });
  }, [$, ue]), Yt = l.useCallback(() => {
    at.current = null, vt(null);
  }, []), fn = (u) => {
    if (Ne(u) || !$) return;
    const N = u.clips[0];
    if (!N) return;
    const C = Math.max(0, be().value), z = Math.max(12, Math.round(ue * 2)), Y = `cue_custom_${Date.now().toString(36).slice(-5)}`, J = {
      id: Y,
      range: gs(
        Ht(C, ue),
        Ht(z, ue)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    $(u.id, N.id, J), Rt.current.open();
    const X = {
      trackId: u.id,
      clipId: N.id,
      cueId: Y,
      text: J.text,
      startFrame: C,
      endFrame: C + z
    };
    at.current = X, vt(X);
  }, rt = m.filter(
    (u) => gi(u, ct)
  ), Fe = p.slice(-3).reverse(), Ue = Fe.length > 0 ? Fe.map((u) => ({
    id: u.id,
    name: Cn[u.role].displayNameZh,
    color: Cn[u.role].colorHex,
    text: u.summaryZh
  })) : rt.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), kt = (u) => rt.find((N) => N.targetAnchor === u) ?? null, fe = (u) => {
    const N = Br(u.id, 36), C = N.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${C} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: N.map((z, Y) => {
          const J = Math.max(2, z * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Y * 4 + 0.5,
              y: (14 - J) / 2,
              width: 2.5,
              height: J,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Y
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${Z === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": Z,
      "data-snapping-enabled": Ie ? "true" : "false",
      "data-track-density": Zt,
      style: {
        "--aio-track-row-height": `${ki[Zt]}px`
      },
      children: [
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ue.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ue.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Kt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Kt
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
                  className: `aio-tool-btn ${Z === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": Z === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ge("select"), tt(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${Z === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": Z === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ge("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Ie ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Ie,
                title: "磁吸对齐开关 (N)",
                onClick: () => qt((u) => !u),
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
                disabled: ht || !h,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Xe,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: ht || !h || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Gt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: ht,
                onClick: Ln,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: ht,
                onClick: W,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !v || !G,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => G?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !y || !S,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => S?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Tt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Tt,
                onClick: () => Ut((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Ro,
              {
                fallbackPlayhead: c,
                subscribePlayhead: d,
                getPlayhead: b,
                totalFrames: Me,
                fps: ue,
                onScrubPlayhead: T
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
                    className: `aio-density-btn ${Zt === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Zt === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => cn(u.id),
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
                  disabled: ve <= _n,
                  onClick: () => Ae((u) => $s(u, "out")),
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
                  min: _n,
                  max: Dn,
                  step: Xn,
                  value: ve,
                  onChange: (u) => Ae(Number(u.target.value))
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
                  disabled: ve >= Dn,
                  onClick: () => Ae((u) => $s(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ve * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Wt(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ae,
                title: ae ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => qe?.(),
                children: ae ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Tt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: mn.map((u) => {
            const N = da(u.label), C = (u.durationFrames / Math.max(1, ue)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (z) => {
                  z.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: N }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    C,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => pn(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        ht && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Vt, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ve > 1 ? `${Math.round(ve * 100)}%` : "100%" },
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
                      disabled: !ie,
                      onClick: () => ie?.(),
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
                      disabled: !L,
                      onClick: () => L?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Le,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Me,
                    "aria-valuenow": c.value,
                    tabIndex: 0,
                    onPointerDown: te,
                    children: [
                      hn.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      He !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, He / Math.max(1, he) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        _o,
                        {
                          fallbackPlayhead: c,
                          subscribePlayhead: d,
                          getPlayhead: b,
                          displayTotalFrames: he,
                          rulerRef: Le
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((u) => {
                const N = Nt.get(u.id), C = N?.anchor ?? `track:${u.id}`, z = N?.shortLabel ?? u.name, Y = kt(C), J = nt !== null && nt.kind === "move" && nt.targetTrackId === u.id && nt.sourceTrackId !== u.id, X = f?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${J ? "aio-track-drop-target" : ""} ${X !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": C,
                    "data-ovs-choreo-entering": X !== void 0 ? "true" : void 0,
                    style: Y || X !== void 0 ? {
                      ...Y ? {
                        boxShadow: `inset 0 0 0 1.5px ${Y.colorHex}`,
                        background: `${Y.colorHex}12`
                      } : {},
                      ...X !== void 0 ? { "--stagger-index": X } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: z }),
                          Y && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${C}`,
                              style: { background: Y.colorHex },
                              children: Y.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && $ && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => fn(u),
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
                              onClick: () => I?.(u.id),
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
                              onClick: () => U(u.id),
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
                              onClick: () => _(u.id),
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
                          onDragOver: (B) => B.preventDefault(),
                          onDrop: (B) => Sn(B, u),
                          onMouseLeave: () => {
                            Ke?.trackId === u.id && tt(null);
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
                            Xt.filter((B) => B.isDownbeat).map((B) => {
                              const le = Math.min(
                                100,
                                B.frame / Math.max(1, he) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${le}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${B.id}`
                              );
                            }),
                            He !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, He / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ke && Ke.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ke.frame / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              Do,
                              {
                                fallbackPlayhead: c,
                                subscribePlayhead: d,
                                getPlayhead: b,
                                displayTotalFrames: he
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (B) => B.subtitleCues.map((le) => {
                                const je = le.range.startTime.value, _e = Math.max(1, le.range.duration.value), Ye = je / Math.max(1, he) * 100, Je = Math.max(
                                  8,
                                  _e / Math.max(1, he) * 100
                                ), Be = Pe !== null && Pe.cueId === le.id, lt = f?.[le.id], Qe = `clip:${le.id}`, Te = kt(Qe);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Be ? "aio-subtitle-editing" : ""} ${lt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${le.id}`,
                                    "data-ovs-target": Qe,
                                    "data-ovs-choreo-entering": lt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ye}%`,
                                      width: `${Je}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...Te ? {
                                        borderColor: Te.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Te.colorHex}`
                                      } : {},
                                      ...lt !== void 0 ? { "--stagger-index": lt } : {}
                                    },
                                    onClick: () => M(B.id),
                                    onDoubleClick: (R) => {
                                      if (R.stopPropagation(), Ne(u)) return;
                                      Rt.current.open();
                                      const K = {
                                        trackId: u.id,
                                        clipId: B.id,
                                        cueId: le.id,
                                        text: le.text,
                                        startFrame: je,
                                        endFrame: je + _e
                                      };
                                      at.current = K, vt(K);
                                    },
                                    children: Be ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (R) => R.stopPropagation(),
                                        onPointerDown: (R) => R.stopPropagation(),
                                        onBlur: (R) => {
                                          const K = R.relatedTarget, Ce = !!(K && R.currentTarget.contains(K));
                                          Rt.current.handleBlur(
                                            Ce,
                                            we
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
                                              value: Pe.text,
                                              onChange: (R) => {
                                                const K = R.target.value;
                                                vt((Ce) => {
                                                  const Se = Ce ? { ...Ce, text: K } : null;
                                                  return at.current = Se, Se;
                                                });
                                              },
                                              onKeyDown: (R) => {
                                                (R.key === "Enter" || R.key === "Escape") && (R.preventDefault(), Rt.current.handleKeyDown(
                                                  R.key,
                                                  we,
                                                  Yt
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
                                              value: Pe.startFrame,
                                              onChange: (R) => {
                                                const K = Number(R.target.value);
                                                vt((Ce) => {
                                                  const Se = Ce ? { ...Ce, startFrame: K } : null;
                                                  return at.current = Se, Se;
                                                });
                                              },
                                              onKeyDown: (R) => {
                                                (R.key === "Enter" || R.key === "Escape") && (R.preventDefault(), Rt.current.handleKeyDown(
                                                  R.key,
                                                  we,
                                                  Yt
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
                                              value: Pe.endFrame,
                                              onChange: (R) => {
                                                const K = Number(R.target.value);
                                                vt((Ce) => {
                                                  const Se = Ce ? { ...Ce, endFrame: K } : null;
                                                  return at.current = Se, Se;
                                                });
                                              },
                                              onKeyDown: (R) => {
                                                (R.key === "Enter" || R.key === "Escape") && (R.preventDefault(), Rt.current.handleKeyDown(
                                                  R.key,
                                                  we,
                                                  Yt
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
                                                Rt.current.handleExplicitSave(
                                                  we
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
                                        children: le.text
                                      }
                                    )
                                  },
                                  le.id
                                );
                              })
                            ) : u.clips.map((B) => {
                              const le = nt?.clipId === B.id, je = le ? nt.currentStartFrame : B.timelineStart.value, _e = le ? nt.currentDurationFrames : Math.max(1, sn(B, ue)), Ye = je / Math.max(1, he) * 100, Je = Math.max(
                                4,
                                _e / Math.max(1, he) * 100
                              ), Be = B.id === h, lt = `clip:${B.id}`, Qe = kt(lt), Te = f?.[B.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Be,
                                  "data-testid": `timeline-clip-${B.id}`,
                                  "data-clip-start-frame": je,
                                  "data-clip-duration-frames": _e,
                                  "data-ovs-target": lt,
                                  "data-ovs-choreo-entering": Te !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${jo(u.kind)} ${Be ? "clip-selected" : ""} ${le ? "clip-dragging" : ""} ${Te !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Ye}%`,
                                    width: `${Je}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Qe ? {
                                      borderColor: Qe.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Qe.colorHex}`
                                    } : {},
                                    ...Te !== void 0 ? { "--stagger-index": Te } : {}
                                  },
                                  onPointerDown: (R) => Ge(R, "move", u, B),
                                  onMouseMove: (R) => {
                                    if (Z !== "blade" || u.locked) return;
                                    const K = wn(R, B);
                                    tt({
                                      trackId: u.id,
                                      clipId: B.id,
                                      frame: K
                                    });
                                  },
                                  onClick: (R) => Bn(R, u, B),
                                  onKeyDown: (R) => {
                                    (R.key === "Enter" || R.key === " ") && (R.preventDefault(), M(B.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${B.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (R) => Ge(R, "trim-in", u, B)
                                      }
                                    ),
                                    B.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${B.id}`,
                                        title: `入场转场 · ${B.transitionIn.presetId} (${B.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          B.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: B.name }),
                                      B.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${B.id}`,
                                          title: `公式与架构动效 · ${B.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      B.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${B.id}`,
                                          title: `3D 动效 · ${B.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!B.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${B.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Qe && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${B.id}`,
                                          style: { background: Qe.colorHex },
                                          children: Qe.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && fe(B),
                                    B.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${B.id}`,
                                        title: `出场转场 · ${B.transitionOut.presetId} (${B.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          B.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    le && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Eo(nt.deltaFrames, ue)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${B.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (R) => Ge(R, "trim-out", u, B)
                                      }
                                    )
                                  ]
                                },
                                B.id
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
}), Ao = [0.5, 1, 1.5];
function Fo({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = e === "zh-CN", r = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(s) && s > 0 ? s : r, [d, b] = l.useState(() => c.toFixed(2)), [h, m] = l.useState(!1);
  return l.useEffect(() => {
    h || b(c.toFixed(2));
  }, [c, h]), /* @__PURE__ */ t.jsxs(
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
                value: d,
                onFocus: () => m(!0),
                onChange: (p) => {
                  const f = p.target.value;
                  b(f);
                  const v = Number.parseFloat(f);
                  Number.isFinite(v) && v > 0 && a(v);
                },
                onBlur: () => {
                  m(!1);
                  const p = Number.parseFloat(d);
                  if (Number.isFinite(p) && p > 0) {
                    const f = Math.min(1e3, Math.max(0.01, p));
                    a(f), b(f.toFixed(2));
                  } else
                    b(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Ao.map((p) => {
            const f = Math.abs(c - p) < 1e-3, v = Math.abs(p - r) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${f ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${p.toFixed(2)}`,
                onClick: () => {
                  m(!1), b(p.toFixed(2)), a(p);
                },
                children: [
                  "$",
                  p.toFixed(2),
                  v ? i ? "（推荐）" : " (Rec)" : ""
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
const Po = {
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
function Lo(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Bo({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: d,
  errorMessage: b,
  actionPending: h = !1,
  onSelectOption: m,
  onFreeformReply: p,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: y
}) {
  const [w, P] = l.useState(""), [M, T] = l.useState({}), [A, H] = l.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), j = l.useRef(!0), k = l.useRef(!1), [E, O] = l.useState(!1);
  l.useEffect(() => (j.current = !0, () => {
    j.current = !1;
  }), []);
  const W = Po[n.triggerKind], I = i ?? Xi, U = [...n.options].sort((S, ee) => S.recommended && !ee.recommended ? -1 : !S.recommended && ee.recommended ? 1 : 0), _ = s ? Math.round(
    s.steps.reduce((S, ee) => {
      const q = M[ee.stepId], Q = q?.enabledByUser ?? ee.enabledByUser, ce = !!q?.downgradeToLocal;
      return !Q || ce || ee.routeTier !== "external_paid_hero" ? S : S + ee.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, ie = (S) => {
    S.preventDefault();
    const ee = w.trim();
    ee && (p(n, ee), P(""));
  }, L = a?.candidates[0] ?? null, V = da(n.pausedNodeId), $ = new Set(c), G = (r ?? []).filter(
    (S) => !$.has(S.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${W.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": W.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? W.badgeZh : W.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${V}` : `Paused: ${V}` })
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
                    (_ ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((S) => {
                const ee = M[S.stepId], q = ee?.enabledByUser ?? S.enabledByUser, Q = !!ee?.downgradeToLocal, ce = Lo(S, Q);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${S.stepId}`,
                    "data-route-tier": Q ? "local_zero_cost" : S.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (ae) => T((qe) => ({
                              ...qe,
                              [S.stepId]: {
                                ...qe[S.stepId],
                                enabledByUser: ae.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: S.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${ce.cls}`, children: ce.label }),
                        S.routeTier === "external_paid_hero" && !Q && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${S.stepId}`,
                            onClick: () => T((ae) => ({
                              ...ae,
                              [S.stepId]: {
                                ...ae[S.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  S.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Fo,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: A,
            onChangeCeilingUsd: H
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
                /* @__PURE__ */ t.jsx("ul", { children: a.failingQcItemsZh.map((S) => /* @__PURE__ */ t.jsx("li", { children: S }, S)) })
              ] }),
              L && a.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    L.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === L.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        L.candidateId,
                        L.patchPayload
                      ),
                      children: d === L.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: L.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: L.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: L.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: L.score.narrativeIntegrityScore
                  }
                ].map((S) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: S.label }),
                    /* @__PURE__ */ t.jsx("span", { children: S.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${S.val}%` }
                    }
                  ) })
                ] }, S.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((S, ee) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${S.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      ee + 1,
                      " ",
                      S.origin === "hybrid_merged" ? "融合最优" : S.authorBotIds.map((q) => da(q)).join(" + "),
                      " · ",
                      S.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      S.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                S.candidateId
              )) }),
              v && /* @__PURE__ */ t.jsx(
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
                        checked: I.mode === "authorized_bot_auto",
                        onChange: (S) => v(S.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      I.mode === "authorized_bot_auto" ? `开启 · >=${I.minOutcomeScore}分且领先+${I.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              G.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: G.slice(-2).map((S, ee) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  ee + 1,
                  " · ",
                  S.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${S.auditId}`,
                    onClick: () => y(S.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, S.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        b && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: b
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: U.map((S) => {
          const ee = n.providerBudgetRequest, Q = !!ee && S.actionType === "approve_plan" ? ee?.pricingUnknown ? `允许并预留 $${A.toFixed(2)} 上限${S.recommended ? "（推荐）" : ""}` : Math.abs(A - (ee?.recommendedCeilingUsd ?? 0)) < 1e-3 ? S.labelZh : `确认生成（上限 $${A.toFixed(2)}）${S.recommended ? "（推荐）" : ""}` : S.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${S.optionId}`,
              "data-action-type": S.actionType,
              disabled: !!(h || E),
              "aria-busy": !!(h || E),
              onClick: () => {
                if (h || k.current) return;
                const ce = n.providerBudgetRequest && S.actionType === "approve_plan" ? {
                  ...S,
                  payload: {
                    ...S.payload,
                    maxBudgetCeilingUsd: A
                  }
                } : S;
                k.current = !0;
                const ae = m(
                  n,
                  ce,
                  M
                );
                ae && typeof ae.then == "function" ? (O(!0), ae.finally(() => {
                  k.current = !1, j.current && O(!1);
                }).catch(() => {
                })) : k.current = !1;
              },
              children: Q
            },
            S.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: ie, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: w,
              onChange: (S) => P(S.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Oo(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Fn(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const s = new Uint8Array(e.length), a = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? s[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (a[i.pop()] = m);
  const r = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    r[m] = e[m] === "`" ? m : r[m + 1], c[m] = !s[m] && e[m] === "*" ? m : c[m + 1], d[m] = !s[m] && e[m] === "]" ? m : d[m + 1];
  const b = [];
  let h = 0;
  for (let m = 0; m < e.length; m++) {
    let p, f;
    if (s[m + 1])
      f = m + 1, p = e[f];
    else if (e[m] === "`" && r[m + 1] > m + 1)
      f = r[m + 1], p = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, f) }, m);
    else if (e[m] === "[") {
      const v = d[m + 1];
      if (v <= m + 1 || e[v + 1] !== "(" || (f = a[v + 1], f <= v + 2)) continue;
      const y = Oo(e.slice(v + 2, f)), w = Fn(e.slice(m + 1, v), n + 1);
      p = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: w }, m) : /* @__PURE__ */ t.jsx(l.Fragment, { children: w }, m);
    } else if (e[m] === "*") {
      const v = e[m + 1] === "*", y = m + (v ? 2 : 1), w = c[y] ?? 0;
      if (w <= y || v && e[w + 1] !== "*") continue;
      const P = Fn(e.slice(y, w), n + 1);
      f = w + (v ? 1 : 0), p = v ? /* @__PURE__ */ t.jsx("strong", { children: P }, m) : /* @__PURE__ */ t.jsx("em", { children: P }, m);
    } else continue;
    b.push(e.slice(h, m), p), h = f + 1, m = f;
  }
  return b.push(e.slice(h)), b;
}
const Mi = /^\s*```/, Ii = /^\s*(#{1,6})\s+(.+)$/, za = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Gn = /^\s*>\s?/, Vs = (e) => Mi.test(e) || Ii.test(e) || za.test(e) || Gn.test(e);
function Ha(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function zo(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = Ha(e), a = Ha(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const qs = (e) => Fn(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Ks(e) {
  return e.map((n, s) => /* @__PURE__ */ t.jsxs(l.Fragment, { children: [
    s > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Fn(n)
  ] }, s));
}
function Ho({ text: e }) {
  const n = e.split(/\r\n?|\n/), s = [];
  let a = 0;
  for (; a < n.length; ) {
    const i = a, r = n[a++];
    if (!r.trim()) continue;
    const c = r.match(Ii), d = r.match(za), b = zo(r, n[a]);
    if (Mi.test(r)) {
      const h = [];
      for (; a < n.length && !/^\s*```\s*$/.test(n[a]); ) h.push(n[a++]);
      a < n.length && a++, s.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: h.join(`
`) }) }, i));
    } else if (c) {
      const h = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ t.jsx(h, { children: Fn(c[2]) }, i));
    } else if (d) {
      const h = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = n[a]?.match(za);
        if (!f || h !== (f[2] !== void 0)) break;
        m.push(f[3]), a++;
      }
      const p = h ? "ol" : "ul";
      s.push(/* @__PURE__ */ t.jsx(p, { start: h ? Number(d[2]) : void 0, children: m.map((f, v) => /* @__PURE__ */ t.jsx("li", { children: Fn(f) }, v)) }, i));
    } else if (Gn.test(r)) {
      const h = [r.replace(Gn, "")];
      for (; a < n.length && Gn.test(n[a]); ) h.push(n[a++].replace(Gn, ""));
      s.push(/* @__PURE__ */ t.jsx("blockquote", { children: Ks(h) }, i));
    } else if (b) {
      a++;
      const h = [];
      for (; a < n.length && n[a].trim() && !Vs(n[a]); )
        h.push(Ha(n[a++]));
      s.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: b.cells.map((m, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: b.align[p] }, children: qs(m) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: h.map((m, p) => /* @__PURE__ */ t.jsx("tr", { children: b.cells.map((f, v) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: b.align[v] }, children: qs(m[v] ?? "") }, v)) }, p)) })
      ] }) }, i));
    } else {
      const h = [r];
      for (; a < n.length && n[a].trim() && !Vs(n[a]); ) h.push(n[a++]);
      s.push(/* @__PURE__ */ t.jsx("p", { children: Ks(h) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Wo({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i
}) {
  const { report: r } = e, [c, d] = l.useState(!1), [b, h] = l.useState(!1), [m, p] = l.useState(
    e.contactSheetPreviewDataUrl
  ), [f, v] = l.useState(!1), [y, w] = l.useState(null), P = m ?? e.contactSheetPreviewDataUrl, M = async () => {
    const j = !c;
    if (d(j), w(null), j && !P && s && (e.videoPath || e.contactSheetPngPath)) {
      v(!0);
      try {
        const k = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        k && k.startsWith("data:image/png;base64,") && p(k);
      } catch (k) {
        w(
          k instanceof Error ? k.message : "接触表预览加载失败。"
        );
      } finally {
        v(!1);
      }
    }
  }, T = r.gradeTier === "S" ? "ovs-tier-s" : r.gradeTier === "A" ? "ovs-tier-a" : r.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", A = r.purityHardGatePassed ? r.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${r.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", H = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${r.totalScore} 分 ${r.gradeTier} 级`,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${T}`,
                "data-testid": "aesthetic-grade-tier",
                children: r.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              r.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: A })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            r.round
          ] })
        ] }),
        r.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: r.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Gi.map((j) => {
          const k = Yi[j], E = r.dimensions[j];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${E.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: k.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  E.earnedPoints,
                  "/",
                  E.maxPoints
                ] })
              ]
            },
            j
          );
        }) }),
        r.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: r.purityViolationReasonsZh.map((j, k) => /* @__PURE__ */ t.jsx("li", { children: j }, k)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void M(),
              children: c ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": b,
              onClick: () => h((j) => !j),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ t.jsx(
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
        c && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              y && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: y }),
              P ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: P,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: H ? `已生成本地 1920x1080 接触表（${H}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          mr,
          {
            open: b,
            report: r,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => h(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Zo({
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
            const d = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
            return /* @__PURE__ */ t.jsx("li", { children: d }, c);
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
function Uo(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Vo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function qo({ messageId: e, steps: n, live: s }) {
  const a = l.useRef(null);
  return l.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ t.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function Ko(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of e)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, c]) => c > 1 ? `${r} ×${c}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const Xo = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Xs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Go = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Yo(e) {
  return Cn[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Jo(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const Tc = l.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: c,
  activeCompareCandidateId: d = null,
  guardrailMessage: b,
  permissionMode: h = "ask_before_generating",
  budgetGuard: m = nr,
  costLedger: p = [],
  vaultRecords: f = [],
  onRefreshProviderBalance: v,
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: w = [],
  conflictSessions: P = [],
  autoApprovePolicy: M,
  conflictAuditLog: T = [],
  rolledBackAuditIds: A = [],
  initialCostLedgerOpen: H = !1,
  roomTitle: j = null,
  roomMode: k = "local_builtin_studio",
  orcaGroupTitle: E,
  orcaConnected: O = !1,
  discoveredBots: W,
  defaultResponderBotId: I = "director-bot",
  roomMessages: U = [],
  harnessManifest: _,
  continueInOrcaNote: ie = null,
  orcaDispatchFeedback: L,
  projectName: V = "未命名工程",
  environments: $ = [],
  activeEnvironmentId: G = "local",
  onSelectEnvironment: S,
  installedEngines: ee = [],
  loadingEngines: q = !1,
  engineModels: Q = [],
  loadingModels: ce = !1,
  selectedAgentId: ae = null,
  selectedModelId: qe = null,
  selectedEffort: Z = null,
  onSelectEngine: ge,
  onSelectModel: Ie,
  onSelectEffort: qt,
  memberSessions: ve = [],
  activeSessionId: Wt = null,
  loadingSessions: rn = !1,
  onOpenSessionsPopover: on,
  onSelectSession: Zt,
  onCreateNewSession: cn,
  onRenameSession: Pt,
  mentionOnlyMode: Tt = !1,
  onToggleMentionOnlyMode: Ut,
  onSteerNowMessage: Ke,
  onResolveRuntimeApproval: tt,
  onRecoverFailedMessage: He,
  onOpenRoleSoulEditor: We,
  queuedFollowUps: nt = [],
  nativeFollowUp: Et = !1,
  canRetryOrcaReply: Pe,
  onRetryOrcaReply: vt,
  canUndoChatActions: Kt,
  onUndoChatActions: kn,
  onAdoptChatActions: Pn,
  onConfirmChatMedia: ln,
  onConfirmAllChatMedia: Le,
  teamLiveStatus: Vt = [],
  initialTeamMenuOpen: Qt = !1,
  initialMoreMenuOpen: be = !1,
  initialMembersPopoverOpen: dn = !1,
  onSetDefaultResponderBotId: $t,
  onOpenManageBotsDrawer: xt,
  onOpenImportOrcaGroupWizard: ot,
  onOpenCreateTeamTemplateWizard: at,
  onRetryOrcaDispatch: Rt,
  onPickAttachments: Ze,
  onDropAttachments: yt,
  onSendRoomMessage: ct,
  onInterruptTurn: st,
  onQueueFollowUp: ue,
  onRunFourBotDemo: Me,
  onSendInstruction: he,
  onAcceptPatch: un,
  onRetryPatch: ht,
  onRejectPatch: Nt,
  onToggleComparePatch: Xt,
  onPromoteTakeProposal: Lt,
  onChangePermissionMode: mn,
  onUpdateBudgetCap: hn,
  onSelectNeedsMeOption: Ct,
  onFreeformNeedsMeReply: en,
  onToggleSplitCompareCandidate: Ae,
  onToggleAutoApprovePolicy: tn,
  onRollbackConflictAudit: Bt,
  shotRoutingPreview: it = null,
  onOpenModelSettings: pt,
  virtualGroupRelayStatus: Ne = null,
  onStopTeamCollaboration: Xe,
  defaultAestheticScopeTag: Gt,
  onLoadContactSheetPreview: Ln,
  onSubmitTasteCorrection: _t,
  onDirectExportFromAesthetic: te,
  hostAdapter: Ge,
  onProviderNeedsMeCard: wn,
  onApproveUniversalProviderBudget: Bn,
  onRejectUniversalProviderBudget: pn,
  onUpsertNeedsMeCard: Sn,
  onDismissNeedsMeCard: we,
  disableProviderNeedsMeSubscription: Yt = !1,
  pendingNeedsMeDecisionIds: fn,
  onResumeApprovedProviderTurn: rt
}) {
  const [Fe, Ue] = l.useState(""), [kt, fe] = l.useState(Qt), [u, N] = l.useState(be), [C, z] = l.useState(
    dn
  ), [Y, J] = l.useState(H), [X, B] = l.useState(!1), [le, je] = l.useState(!1), [_e, Ye] = l.useState(!1), [Je, Be] = l.useState(!1), [lt, Qe] = l.useState({}), [Te, R] = l.useState([]), [K, Ce] = l.useState(null), [Se, De] = l.useState(!1), [Re, ye] = l.useState(!1), [Oe, ze] = l.useState(!1), [ft, Ot] = l.useState(null), [Dt, wt] = l.useState(), [St, Mn] = l.useState(-1), [Jt, ea] = l.useState([]), bn = l.useRef(), [pa, fa] = l.useState({}), [g, D] = l.useState([]), [re, ne] = l.useState(null), [de, Ve] = l.useState({}), xe = l.useRef(/* @__PURE__ */ new Set()), [dt, Ee] = l.useState(() => /* @__PURE__ */ new Set()), Mt = l.useRef(Sn);
  Mt.current = Sn;
  const At = Yt ? void 0 : Ge?.onProviderNeedsMeCard ?? wn;
  l.useEffect(() => {
    if (!At) return;
    const o = At((x) => {
      if (Mt.current) {
        Mt.current(x);
        return;
      }
      D((F) => {
        const se = F.findIndex((pe) => pe.decisionId === x.decisionId);
        return se >= 0 ? F.map((pe, ke) => ke === se ? x : pe) : [...F, x];
      });
    });
    return () => {
      o?.();
    };
  }, [At]);
  const It = l.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const x of w)
      o.set(x.decisionId, x);
    for (const x of g)
      o.has(x.decisionId) || o.set(x.decisionId, x);
    return Array.from(o.values());
  }, [w, g]), ba = async (o, x, F) => {
    if (xe.current.has(o.decisionId))
      return;
    if (ne(null), Ct) {
      xe.current.add(o.decisionId), Ee(new Set(xe.current));
      try {
        await Ct(o, x, F);
      } finally {
        xe.current.delete(o.decisionId), Ee(new Set(xe.current));
      }
      return;
    }
    if (!o.providerBudgetRequest) return;
    const se = o.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const pe = Ge?.rejectUniversalProviderBudget ?? pn;
      xe.current.add(o.decisionId), Ee(new Set(xe.current));
      try {
        pe && await Promise.resolve(pe({ decisionId: o.decisionId })).catch(
          () => {
          }
        );
      } finally {
        xe.current.delete(o.decisionId), Ee(new Set(xe.current)), D(
          (ke) => ke.filter((ut) => ut.decisionId !== o.decisionId)
        ), we?.(o.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const pe = Ge?.approveUniversalProviderBudget ?? Bn;
      if (!pe) {
        ne(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ke = x.payload?.maxBudgetCeilingUsd, ut = typeof ke == "number" && Number.isFinite(ke) && ke > 0 ? ke : se.recommendedCeilingUsd;
      xe.current.add(o.decisionId), Ee(new Set(xe.current));
      try {
        const bt = await pe({
          projectId: se.projectId,
          providerId: se.providerId,
          modelId: se.modelId,
          inputSha256: se.inputSha256,
          maxBudgetCeilingUsd: ut,
          decisionId: o.decisionId
        });
        if (!bt.ok) {
          ne(bt.messageZh);
          return;
        }
        D((oa) => oa.filter((Kn) => Kn.decisionId !== o.decisionId)), we?.(o.decisionId), rt?.({
          card: o,
          approvalToken: bt.approvalToken,
          maxBudgetCeilingUsd: bt.maxBudgetCeilingUsd
        }), ct?.({
          content: `已批准 ${se.modelId} 单次预算上限 $${bt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${bt.approvalToken} 继续执行。`
        });
      } catch (bt) {
        ne(
          bt instanceof Error ? bt.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        xe.current.delete(o.decisionId), Ee(new Set(xe.current));
      }
    }
  }, ta = l.useRef(null), Ja = l.useRef(null), Qa = l.useRef(null), ga = l.useRef(null), na = l.useRef(!0), es = l.useRef(0), ts = U.some((o) => o.turnTrace?.state === "working"), [Ri, ns] = l.useState(Date.now), zt = l.useRef(null), as = l.useRef(null), ss = Ji(p);
  l.useEffect(() => {
    const o = ga.current;
    o && na.current && o.scrollTo({ top: o.scrollHeight, behavior: "smooth" });
  }, [U]), l.useEffect(() => {
    const o = ga.current;
    if (!o || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      na.current && (o.scrollTop = o.scrollHeight);
    });
    return x.observe(o), () => x.disconnect();
  }, []), l.useEffect(() => {
    if (!ts) return;
    ns(Date.now());
    const o = setInterval(() => ns(Date.now()), 1e3);
    return () => clearInterval(o);
  }, [ts]);
  const va = W?.filter((o) => o.origin === "orca_real_bot") ?? [], In = k === "orca_linked_group" ? va.filter(ys) : [], jn = In.length > 0 ? In : Qi(I), is = Dt?.query ?? "", rs = In.filter(({ displayName: o }) => o.toLowerCase().includes(is)), os = /* @__PURE__ */ new Set([...Jt, ...[...U].reverse().flatMap((o) => o.senderType === "bot" ? [o.senderId] : o.mentions)]), cs = [
    ...er.some((o) => o.includes(is)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(os).flatMap((o) => rs.filter(({ botId: x }) => x === o))
  ], ls = rs.filter(({ botId: o }) => !os.has(o)), Tn = [...cs, ...ls], On = !!(Dt && Tn.length);
  l.useEffect(() => {
    if (bn.current === void 0 || !zt.current) return;
    const o = bn.current;
    bn.current = void 0, zt.current.focus(), zt.current.setSelectionRange(o, o);
  }, [Fe]);
  const zn = In.filter((o) => !o.paused).length, En = In.length > 0 ? "orca_linked_group" : "local_builtin_studio", ds = En === "local_builtin_studio" && va.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    va.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ot, children: "导入已有团队" })
  ] }), Hn = jn.find((o) => o.botId === I) ?? jn[0] ?? null, Wn = _ ?? tr({
    roomMode: En,
    orcaConnected: O,
    linkedBotCount: zn
  }), $n = [...U].reverse().find(
    (o) => o.turnTrace && (o.turnTrace.state === "working" || o.turnTrace.state === "thinking" || o.turnTrace.state === "queued")
  ), gn = () => {
    fe(!1), N(!1), z(!1);
  }, et = () => {
    wt(void 0), ye(!1), ze(!1), J(!1), B(!1), je(!1), Ye(!1), Be(!1);
  }, us = kt || u || C || On || Re || Oe || Y || X || le || _e || Je;
  l.useEffect(() => {
    if (!us) return;
    const o = (F) => {
      F.key === "Escape" && (gn(), et());
    }, x = (F) => {
      const se = F.target;
      if (se instanceof Node) {
        if (!ta.current?.contains(se)) {
          gn(), et();
          return;
        }
        Ja.current?.contains(se) || gn(), Qa.current?.contains(se) || et();
      }
    };
    return document.addEventListener("keydown", o), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", o), document.removeEventListener("mousedown", x);
    };
  }, [us]);
  const _i = (o) => {
    o && (o.style.height = "auto", o.style.height = `${Math.min(120, Math.max(40, o.scrollHeight))}px`);
  }, xa = (o, x) => {
    const F = o.slice(0, x), se = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(F), pe = se?.[1]?.toLowerCase();
    if (pe === void 0 || pe.includes(" ") && !In.some(({ displayName: bt }) => bt.toLowerCase().startsWith(pe))) {
      wt(void 0);
      return;
    }
    const ke = x - (se?.[1]?.length ?? 0) - 1, ut = o[ke - 1];
    if (ut && /[._%+@-]/.test(ut)) {
      wt(void 0);
      return;
    }
    Dt?.start === ke && Dt.end === x && Dt.query === pe || (wt({ start: ke, end: x, query: pe }), Mn(-1), ze(!1), J(!1));
  }, Di = (o, x) => {
    Ue(o), o.startsWith("/") ? (ye(!0), wt(void 0), ze(!1), J(!1)) : (ye(!1), xa(o, x));
  }, ya = async (o) => {
    Ce(null);
    try {
      const x = await o();
      R((F) => [...new Map(
        [...F, ...x].map((se) => [se.filePath, se])
      ).values()].slice(0, 16));
    } catch (x) {
      Ce(x instanceof Error ? x.message : String(x));
    }
  }, ms = (o) => ya(
    async () => o.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: sr(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Ai = (o) => {
    o.preventDefault(), De(!1);
    const x = Array.from(o.dataTransfer.files);
    x.length && (yt ? ya(() => yt(x)) : ms(x));
  }, aa = (o = "idle") => {
    const x = Fe.trim();
    if (!(!x && Te.length === 0)) {
      if (o === "steer_now" && Ke) {
        Ke({
          content: x,
          ...Te.length > 0 ? { attachments: Te } : {},
          ...ft ? { selectedSkillId: ft } : {}
        }), Ue(""), R([]), Ot(null), et(), zt.current && (zt.current.style.height = "auto");
        return;
      }
      if (o === "queue" && !Et && ue) {
        ue(x), Ue(""), Ot(null), zt.current && (zt.current.style.height = "auto");
        return;
      }
      ct ? ct({
        content: x,
        ...Te.length > 0 ? { attachments: Te } : {},
        ...ft ? { selectedSkillId: ft } : {}
      }) : he(x), Ue(""), R([]), Ot(null), et(), zt.current && (zt.current.style.height = "auto");
    }
  }, Fi = (o) => {
    o.preventDefault(), aa($n ? "queue" : "idle");
  }, Pi = (o) => {
    if (!o.nativeEvent.isComposing) {
      if (On) {
        if (o.key === "Escape") {
          o.preventDefault(), wt(void 0);
          return;
        }
        if (o.key === "ArrowDown" || o.key === "ArrowUp") {
          o.preventDefault();
          const x = Tn.length, F = St < 0 ? o.key === "ArrowDown" ? 0 : x - 1 : (St + (o.key === "ArrowDown" ? 1 : -1) + x) % x;
          Mn(F), document.getElementById(`mention-option-${Tn[F]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (o.key === "Enter" && !o.shiftKey || o.key === "Tab") {
          o.preventDefault();
          const x = Tn[Math.max(St, 0)];
          x && hs(x);
          return;
        }
      }
      o.key === "Enter" && !o.shiftKey && !o.nativeEvent.isComposing && (o.preventDefault(), aa($n ? "queue" : "idle"));
    }
  }, hs = (o) => {
    if (!Dt) return;
    const x = `@${o.displayName} `, F = Fe.slice(Dt.end).replace(/^ +/, "");
    bn.current = Dt.start + x.length, Ue(Fe.slice(0, Dt.start) + x + F), o.botId !== "everyone" && ea((se) => [o.botId, ...se.filter((pe) => pe !== o.botId)]), wt(void 0);
  }, Li = (o) => {
    fa((x) => ({
      ...x,
      [o]: !x[o]
    }));
  }, nn = Hn ? Hn.displayName : "分镜导演", Na = ee.find((o) => o.agentId === ae) ?? ee.find((o) => o.isDefault) ?? ee[0] ?? null, vn = Q.find((o) => o.modelId === qe) ?? Q.find((o) => o.isDefault) ?? Q[0] ?? null, Bi = $.find((o) => o.id === G) ?? $[0] ?? { label: "本机" }, sa = ve.find((o) => o.sessionId === Wt) ?? null, ia = O && ee.length > 0, ps = ia ? [
    Na?.displayName ?? Na?.agentId,
    vn?.label ?? vn?.modelId,
    vn && vn.effortsKnown !== !1 && vn.efforts.length > 0 ? Z ?? vn.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", fs = new Map(Vt.map((o) => [o.botId, o])), Oi = Vt.filter(({ state: o }) => o === "working").length, Zn = Wn.mcpServers[0], Ca = j?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Un = En === "orca_linked_group" ? `${zn} 位真实 Bot 已连接 · ${Oi} 位工作中 · 默认负责人：${nn}` : `本地协作模式 · 默认负责人：${nn}（连接 Orca 后可切换真实团队）`, zi = new Set(A), Vn = [...T].reverse().find((o) => !zi.has(o.auditId)), Hi = i.length > 0 || r.length > 0, bs = U.length > 0 || It.length > 0 || !!(it && it.length > 0) || !!(Vn && Bt), ra = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, qn = ra ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${ss.toFixed(2)}/$${Jo(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: ta,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": En,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Ja,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${zn > 0 && O ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": zn > 0 && O ? "green" : "muted",
                    title: E ? `${E} · ${Un}` : Un,
                    "aria-label": E ? `${E} · ${Un}` : Un
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": E ? !0 : void 0, title: E ?? Ca, children: E ? `Orca Group · ${E}` : Ca }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": C,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${nn}）`,
                    onClick: () => {
                      const o = !C;
                      gn(), z(o);
                    },
                    children: [
                      En === "local_builtin_studio" ? "内置预览 · " : "",
                      jn.length,
                      " 人"
                    ]
                  }
                ),
                It.length > 0 && /* @__PURE__ */ t.jsxs(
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
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${kt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": kt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !kt;
                      gn(), fe(o);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${u ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": u,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !u;
                      gn(), N(o);
                    },
                    children: "···"
                  }
                )
              ] }),
              C && /* @__PURE__ */ t.jsxs(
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
                        nn,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: En === "orca_linked_group" ? `${zn} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    jn.map((o) => {
                      const x = o.botId === Hn?.botId, F = O && o.origin === "orca_real_bot" && ys(o) && !o.paused, se = fs.get(o.botId), pe = se?.state === "waiting" ? "dot-warn" : se?.state === "offline" ? "dot-muted" : F ? "dot-ok" : o.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${o.botId}`,
                          "data-origin": o.origin,
                          "data-link-state": o.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": F ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${pe}`,
                                  "data-testid": `member-dot-${o.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: o.displayName }),
                              o.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                o.isRemoteHost ? `远端${o.hostLabel ? ` · ${o.hostLabel}` : ""}` : "本机",
                                " · ",
                                o.paused ? "暂停" : se ? Xs[se.state] : F ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${o.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${o.displayName}）`,
                                "aria-label": `设 ${o.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  $t?.(o.botId), z(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        o.botId
                      );
                    })
                  ]
                }
              ),
              kt && /* @__PURE__ */ t.jsxs(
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
                          fe(!1), ot?.();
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
                          fe(!1), at?.();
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
                          fe(!1), xt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    We && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          fe(!1), We(Hn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Zn && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Zn.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Zn.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              u && /* @__PURE__ */ t.jsxs(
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
                          N(!1), Me("brand-15s-flagship");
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
                          N(!1), Me("tech-unboxing-15s");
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
                          N(!1), Me("mood-color-demo");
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
                          N(!1), et(), J((o) => !o);
                        },
                        children: [
                          "费用账本（",
                          qn,
                          "）"
                        ]
                      }
                    ),
                    pt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          N(!1), pt();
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
        Vt.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: jn.map(({ botId: o, displayName: x }) => {
          const F = fs.get(o);
          return F && /* @__PURE__ */ t.jsxs("div", { "data-state": F.state, "data-active-chat-id": F.activeChatId, title: F.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Xs[F.state]
            ] }),
            F.activeSummary && /* @__PURE__ */ t.jsx("small", { children: F.activeSummary })
          ] }, o);
        }) }),
        ds,
        Ne && !Ne.cancelled && (Ne.activeRelays.length > 0 || Ne.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, Ne.hopCount)}/${Ne.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, Ne.hopCount)}/${Ne.maxHops})`,
                Ne.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${Ne.queuedTargets.length} 项` : ` · ${Ne.queuedTargets.length} queued`)
              ] }),
              Xe && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Xe,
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
            ref: ga,
            onScroll: ({ currentTarget: o }) => {
              o.scrollHeight - o.scrollTop - o.clientHeight <= 64 ? na.current = !0 : o.scrollTop < es.current && (na.current = !1), es.current = o.scrollTop;
            },
            onClick: gn,
            children: [
              E && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${E}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${E}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              ie && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: ie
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
              b && !It.some(
                (o) => !!o.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: b
                }
              ),
              !bs && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                ds,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Xo.map((o) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ct ? ct({ content: o }) : he(o);
                    },
                    children: o
                  },
                  o
                )) })
              ] }),
              U.map((o) => {
                const x = o.turnTrace, F = x?.actionExecution, se = L?.[o.messageId], pe = !!pa[o.messageId], ke = x?.state === "working", ut = x?.activitySteps?.length ? x.activitySteps : x ? Uo(x) : [], bt = [...ut].reverse().find((oe) => oe.kind === "tool" && oe.state === "running"), oa = [...ut].reverse().find((oe) => oe.kind === "assistant_note"), Kn = ke && x.agentStatusDetail === "waiting_approval", ka = Vo(x?.startedAtMs, ke ? Math.max(Ri, x.startedAtMs ?? 0) : x?.completedAtMs), Wi = Kn ? "等待确认中" : bt ? `正在执行：${bt.label}` : "思考中", Zi = !ke || o.content !== oa?.label && o.content !== oa?.detail && !(x.orcaChatId && ut.length && o.content.startsWith("已发送给「"));
                return /* @__PURE__ */ t.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${o.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${o.messageId}`,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: o.senderName }),
                        x && /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${x.state}`,
                            "data-testid": `turn-state-pill-${o.messageId}`,
                            children: Go[x.state]
                          }
                        )
                      ] }),
                      ke && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${o.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Wi,
                        ut.length > 0 && ` · ${ut.length} 步`,
                        ka !== void 0 && ` · ${ka}s`
                      ] }),
                      ut.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ke && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${o.messageId}`,
                            "aria-expanded": pe,
                            onClick: () => Li(o.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: pe ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: Ko(ut, ka) })
                            ]
                          }
                        ),
                        (ke || pe) && /* @__PURE__ */ t.jsx(qo, { messageId: o.messageId, steps: ut, live: ke })
                      ] }),
                      Zi && (o.senderType === "bot" && (x?.state === "done" || !x) ? hr(o.content).map((oe, mt) => {
                        if (oe.kind === "treatment") {
                          const an = (Rn) => {
                            ct ? ct({ content: Rn }) : he(Rn);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Zo,
                            {
                              data: oe.data,
                              onStartShoot: (Rn) => an(`按视觉方案「${Rn.title}」立即按此开拍执行`),
                              onSwitchLook: (Rn) => an(`保留「${Rn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${o.messageId}_t_${mt}`
                          );
                        }
                        return oe.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Wo,
                          {
                            data: oe.data,
                            defaultScopeTag: Gt,
                            onLoadContactSheetPreview: Ln,
                            onSubmitTasteCorrection: _t,
                            onDirectExport: te
                          },
                          `${o.messageId}_r_${mt}`
                        ) : /* @__PURE__ */ t.jsx(Ho, { text: oe.text }, `${o.messageId}_m_${mt}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: o.content })),
                      F && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: F.summaryZh }),
                        F.status === "applied" && Kt?.(F.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => kn?.(o.messageId), children: "撤销" }),
                        F.pendingActions?.some((oe) => oe.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Pn?.(o.messageId), children: "采纳到时间轴" }),
                        F.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          F.skippedCount,
                          " 项：",
                          F.warnings?.at(-1)
                        ] }),
                        F.pendingMediaAuthorizations && F.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!de[o.messageId],
                                onChange: (oe) => {
                                  const mt = oe.currentTarget.checked;
                                  Ve((an) => ({ ...an, [o.messageId]: mt }));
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
                              disabled: !Le,
                              onClick: () => Le?.(o.messageId, !!de[o.messageId]),
                              children: `全部上轨（共 ${F.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        F.pendingMediaAuthorizations?.map((oe) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (mt) => {
                              mt.preventDefault(), ln?.(o.messageId, oe.requestId, new FormData(mt.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ln, children: "确认授权并导入时间轴" })
                            ]
                          },
                          oe.requestId
                        )),
                        F.pendingActions?.map((oe, mt) => oe.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          oe.prompt
                        ] }, mt))
                      ] }),
                      o.senderType === "system" && o.content === ar && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: ot,
                          children: "导入已有团队"
                        }
                      ),
                      (o.orcaChatId ?? x?.orcaChatId) && (Kn || x?.state === "blocked" && Pe?.(o.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Kn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${o.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: lt[o.messageId] ?? "",
                                onChange: (oe) => {
                                  const mt = oe.target.value;
                                  Qe((an) => ({ ...an, [o.messageId]: mt }));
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
                                  const oe = o.orcaChatId ?? x?.orcaChatId ?? "", mt = (lt[o.messageId] ?? "").trim() || "同意继续";
                                  tt && oe ? tt({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? G,
                                    sessionId: oe,
                                    replyText: mt
                                  }) : ct && ct({ content: mt }), Qe((an) => ({ ...an, [o.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Pe?.(o.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => vt?.(o.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      se && /* @__PURE__ */ t.jsxs("div", { role: "error" in se ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in se ? `未能投递至执行引擎：${se.error}` : `已投递 · 回执：${se.messageId}`,
                        "error" in se && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                He ? He(o, { kind: "retry", labelZh: "一键重试投递" }) : Rt?.(o);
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
                                He ? He(o, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Rt?.(o);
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
                                He ? He(o, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (et(), Ye(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      o.attachments && o.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: o.attachments.map((oe) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        oe.displayName
                      ] }, oe.attachmentId)) }),
                      x?.thinkingSummary && !ke && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${o.messageId}`,
                          children: [
                            "💭 ",
                            x.thinkingSummary
                          ]
                        }
                      ),
                      x?.artifactLinks && x.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${o.messageId}`,
                          children: x.artifactLinks.map((oe) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            oe.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            oe.labelZh
                          ] }, oe.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${o.messageId}`,
                          onClick: () => st?.(o.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  o.messageId
                );
              }),
              it && it.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        it.reduce((o, x) => o + x.estimatedCostUsd, 0).toFixed(2),
                        it.some((o) => o.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: it.map((o, x) => {
                      const F = o.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": o.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              o.shotSemanticClass === "title_typography" ? "标题字卡" : o.shotSemanticClass === "infographic_motion" ? "数据动效" : o.shotSemanticClass === "brand_endcard" ? "品牌落版" : o.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: F ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: F ? "本地动效 / AE · $0.00" : `${o.selectedModelIds.map((se) => da(se)).join(" + ")} · $${o.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        o.shotId
                      );
                    }) })
                  ]
                }
              ),
              It.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: It.map((o) => {
                const x = o.conflictId ? P.find(
                  (se) => se.conflictId === o.conflictId
                ) ?? null : null, F = (o.planId && y?.planId === o.planId, y);
                return /* @__PURE__ */ t.jsx(
                  Bo,
                  {
                    locale: n,
                    card: o,
                    activePlan: F,
                    conflictSession: x,
                    autoApprovePolicy: M,
                    conflictAuditLog: T,
                    rolledBackAuditIds: A,
                    activeCompareCandidateId: d,
                    errorMessage: o.providerBudgetRequest ? re ?? b : null,
                    actionPending: !!(fn?.has(o.decisionId) || dt.has(o.decisionId)),
                    onSelectOption: (se, pe, ke) => ba(se, pe, ke),
                    onFreeformReply: (se, pe) => en?.(se, pe),
                    onToggleSplitComparePatch: Ae,
                    onToggleAutoApprovePolicy: tn,
                    onRollbackConflictAudit: Bt
                  },
                  o.decisionId
                );
              }) }),
              Vn && Bt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Vn.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Vn.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Bt(Vn.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              bs && Hi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((o) => {
                    const x = Yo(o.authorBotId), F = c === o.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${o.patchId}`,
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
                          /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: o.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${o.patchId}`,
                                onClick: () => un(o.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${F ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${o.patchId}`,
                                onClick: () => Xt(o.patchId),
                                children: F ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${o.patchId}`,
                                onClick: () => ht(o.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${o.patchId}`,
                                onClick: () => Nt(o.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      o.patchId
                    );
                  }),
                  r.slice(0, 3).map((o) => /* @__PURE__ */ t.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${o.takeId}`,
                      style: {
                        borderLeftColor: Cn["director-bot"].colorHex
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
                              children: Cn["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: o.label }),
                        /* @__PURE__ */ t.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${o.takeId}`,
                            onClick: () => Lt(o.clipId, o.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    o.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            ref: Qa,
            className: `ovs-composer-dock${Se ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Fi,
            onDragOver: (o) => {
              o.dataTransfer.types.includes("Files") && (o.preventDefault(), De(!0));
            },
            onDragLeave: (o) => {
              (!(o.relatedTarget instanceof Node) || !o.currentTarget.contains(o.relatedTarget)) && De(!1);
            },
            onDrop: Ai,
            children: [
              /* @__PURE__ */ t.jsx(
                pr,
                {
                  open: Y,
                  locale: n,
                  permissionMode: h,
                  budgetGuard: m,
                  projectSpentUsd: ss,
                  costLedger: p,
                  vaultRecords: f,
                  onRefreshProviderBalance: v,
                  onChangePermissionMode: mn,
                  onUpdateBudgetCap: hn,
                  onOpenModelSettings: pt
                }
              ),
              /* @__PURE__ */ t.jsx(
                fr,
                {
                  open: X,
                  locale: n,
                  onPickAttachment: () => {
                    et(), Ze ? ya(Ze) : as.current?.click();
                  },
                  onTriggerMention: () => {
                    const o = zt.current;
                    if (et(), !o) return;
                    o.focus();
                    const { selectionStart: x, selectionEnd: F } = o, se = Fe.slice(0, x), pe = se + (se && !/[\s\p{P}]$/u.test(se) ? " @" : "@"), ke = pe + Fe.slice(F);
                    bn.current = pe.length, Ue(ke), xa(ke, pe.length);
                  },
                  onTriggerSlash: () => {
                    et(), ye(!0);
                  },
                  onTriggerSkills: () => {
                    et(), ze(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                br,
                {
                  open: le,
                  locale: n,
                  members: jn,
                  defaultResponderBotId: Hn?.botId ?? null,
                  mentionOnly: Tt,
                  onSelectResponder: (o) => {
                    Ut?.(!1), $t?.(o), je(!1);
                  },
                  onSelectMentionOnly: () => {
                    Ut?.(!0), je(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                gr,
                {
                  open: _e,
                  locale: n,
                  orcaConnected: O,
                  loadingEngines: q,
                  loadingModels: ce,
                  engines: ee,
                  models: Q,
                  selectedAgentId: Na?.agentId ?? null,
                  selectedModelId: vn?.modelId ?? null,
                  selectedEffort: Z,
                  hasActiveSession: !!(Wt || U.some((o) => o.orcaChatId || o.turnTrace?.orcaChatId)),
                  onSelectEngine: (o) => ge?.(o),
                  onSelectModel: (o, x) => {
                    Ie?.(o, x), Ye(!1);
                  },
                  onSelectEffort: (o) => {
                    qt?.(o), Ye(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                vr,
                {
                  open: Je,
                  locale: n,
                  memberName: nn,
                  environments: $,
                  activeEnvironmentId: G,
                  sessions: ve,
                  activeSessionId: Wt,
                  loading: rn,
                  onClose: () => Be(!1),
                  onSelectEnvironment: S,
                  onSelectSession: (o) => {
                    Zt?.(o), Be(!1);
                  },
                  onCreateNewSession: () => {
                    cn?.(), Be(!1);
                  },
                  onRenameSession: (o, x) => Pt?.(o, x)
                }
              ),
              !Ze && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: as,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (o) => {
                    ms(Array.from(o.currentTarget.files ?? [])), o.currentTarget.value = "";
                  }
                }
              ),
              K && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                K
              ] }),
              On && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", cs], ["BOTS", ls]].map(([o, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": o, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: o }),
                    x.map((F, se) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${F.botId}`,
                        "data-testid": `mention-option-${F.botId}`,
                        "aria-selected": Tn[Math.max(St, 0)]?.botId === F.botId,
                        onMouseDown: (pe) => pe.preventDefault(),
                        onClick: () => hs(F),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${se % 3}`, children: F.botId === "everyone" ? "👥" : F.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: F.displayName }),
                          F.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      F.botId
                    ))
                  ] }, o))
                }
              ),
              Re && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Wn.slashCommands.map((o) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${o.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${o.command.slice(1)}`,
                      disabled: !o.available,
                      onClick: () => {
                        Ue(`${o.command} `), ye(!1);
                      },
                      children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ t.jsx("strong", { children: o.command }),
                          /* @__PURE__ */ t.jsx("span", { children: o.labelZh })
                        ] }),
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-menu-item-desc", children: o.available ? o.descriptionZh : o.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    o.command
                  ))
                }
              ),
              Oe && (() => {
                const o = Wn.installedSkills.filter(
                  (F) => F.category !== "director" && !Ns(F.skillId)
                ), x = Wn.installedSkills.filter(
                  (F) => F.category === "director" || Ns(F.skillId)
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      o.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            o.map((F) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${F.skillId}`,
                                onClick: () => {
                                  Ue(F.triggerPromptZh), Ot(null), ze(!1);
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
                                  Ue(F.triggerPromptZh), Ot(F.skillId), ze(!1);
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
                ft && (() => {
                  const o = Wn.installedSkills.find(
                    (x) => x.skillId === ft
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
                              o?.labelZh ?? ft
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Ot(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                Te.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Te.map((o) => /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${o.attachmentId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("span", { children: [
                            o.kind === "image" ? "🖼️" : o.kind === "video" ? "🎞️" : o.kind === "audio" ? "🎵" : "📄",
                            " ",
                            o.displayName
                          ] }),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${o.displayName}`,
                              onClick: () => R(
                                (x) => x.filter(
                                  (F) => F.attachmentId !== o.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      o.attachmentId
                    ))
                  }
                ),
                nt.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      nt.length,
                      "）：",
                      nt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: zt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${nn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Fe,
                    "aria-autocomplete": "list",
                    "aria-controls": On ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": On && St >= 0 ? `mention-option-${Tn[St]?.botId}` : void 0,
                    onChange: (o) => {
                      Di(o.target.value, o.target.selectionStart), _i(o.target);
                    },
                    onSelect: (o) => {
                      const x = o.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? xa(x.value, x.selectionStart) : wt(void 0);
                    },
                    onKeyDown: Pi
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
                            className: `ovs-composer-icon-btn ${X ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": X,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const o = !X;
                              et(), B(o);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${le ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": le,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const o = !le;
                              et(), je(o);
                            },
                            children: n === "zh-CN" ? `回复：${Tt ? "仅 @" : nn} ▾` : `Replies: ${Tt ? "Mentions" : nn} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${ra ? "ovs-composer-budget-local" : ""} ${Y ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": h,
                            "data-local-only": ra ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${qn}` : `Guardrail & budget: ${qn}`,
                            "aria-expanded": Y,
                            title: ra ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${qn}）`,
                            onClick: () => {
                              const o = !Y;
                              et(), J(o);
                            },
                            children: [
                              "🛡 ",
                              qn
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${_e ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ia,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": _e,
                            title: ps,
                            onClick: () => {
                              if (!ia) return;
                              const o = !_e;
                              et(), Ye(o);
                            },
                            children: [
                              ps,
                              ia ? " ▾" : ""
                            ]
                          }
                        ),
                        $n ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!$n.turnTrace?.workerLinks?.length || !$n.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => st?.($n.messageId),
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
                              onClick: () => aa("queue"),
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
                              onClick: () => aa("steer_now"),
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
                        "aria-expanded": Je,
                        onClick: () => {
                          const o = !Je;
                          et(), o && on?.(), Be(o);
                        },
                        children: [
                          "🖥 ",
                          Bi.label,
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
                        "aria-expanded": Je,
                        onClick: () => {
                          const o = !Je;
                          et(), o && on?.(), Be(o);
                        },
                        children: [
                          "👥 ",
                          E || V || Ca,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: sa ? sa.title : Un,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Zn?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: sa ? sa.title : Zn?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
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
  );
}), Ga = 0.25, Ya = 4, Da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Gs = [0.5, 1, 1.5, 2, 3], Qo = 960, ec = 540, ji = 480, Ti = 270, Ys = ji, Js = Ti, Ei = 4;
function tc(e) {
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
function nc(e, n) {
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
            if (!tc(a)) return !1;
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
function ac(e, n, s = Ei) {
  const a = [], i = n + Math.max(0, s);
  for (const r of e)
    if (!(r.kind !== "video" && r.kind !== "audio" || !Ft(r)))
      for (const c of r.clips) {
        if (!c.enabled || c.mediaRef.kind === "missing" || c.mediaRef.kind === "image" || c.metadata?.storyboard === !0)
          continue;
        const d = me(c.timelineStart);
        d > n && d <= i && a.push({
          pinId: `${r.id}:${c.id}`,
          uri: c.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, me(c.sourceRange.startTime)),
          timelineStartSec: d
        });
      }
  return a.sort((r, c) => r.timelineStartSec - c.timelineStartSec), a;
}
function sc(e, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, c = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !c) return !1;
  const d = Math.min(s / r, a / c), b = r * d, h = c * d, m = (s - b) / 2, p = (a - h) / 2;
  return i ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, m, p, b, h), !0;
}
function ic({
  subscribePlayhead: e,
  getPlayhead: n,
  fallbackPlayhead: s
}) {
  const a = l.useCallback((r) => () => {
  }, []), i = l.useSyncExternalStore(
    e ?? a,
    n ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Qn(e && n ? i : s) });
}
function Qs(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Ga, Math.min(Ya, e));
  return Math.round(n * 100) / 100;
}
function ei(e, n) {
  if (n === "in")
    return Da.find((a) => a > e + 1e-4) ?? Ya;
  for (let s = Da.length - 1; s >= 0; s -= 1) {
    const a = Da[s];
    if (a < e - 1e-4)
      return a;
  }
  return Ga;
}
function rc(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function oc(e, n) {
  const s = la(e.rate), a = la(n);
  return s.num === a.num && s.den === a.den ? e.value : ui(e, n, "nearest").value;
}
function ti(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, oc(n, a));
  return or(e, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function cc(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function ni(e, n) {
  const s = Math.max(0, me(n)), a = e.tracks.filter(
    (d) => d.kind === "video" && Ft(d)
  ), i = a.some((d) => d.solo), r = a.filter((d) => !i || d.solo), c = [];
  for (const d of r) {
    const b = d.clips.find((h) => {
      if (!h.enabled || cc(h)) return !1;
      const m = s - me(h.timelineStart);
      return m >= 0 && m < me(h.sourceRange.duration);
    });
    b && c.push({
      track: d,
      clip: b,
      sourceOffset: s - me(b.timelineStart)
    });
  }
  return c;
}
function lc(e, n, s) {
  const a = s.filter((r) => !!(r && r.width === e && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const r of a) {
    const c = r.data;
    for (let d = 0; d < i.length; d += 4) {
      const b = c[d + 3] ?? 0;
      if (b === 0) continue;
      if (b === 255) {
        i[d] = c[d], i[d + 1] = c[d + 1], i[d + 2] = c[d + 2], i[d + 3] = 255;
        continue;
      }
      const h = b / 255, m = (i[d + 3] ?? 0) / 255, p = h + m * (1 - h);
      p <= 0 || (i[d] = Math.round((c[d] * h + i[d] * m * (1 - h)) / p), i[d + 1] = Math.round((c[d + 1] * h + i[d + 1] * m * (1 - h)) / p), i[d + 2] = Math.round((c[d + 2] * h + i[d + 2] * m * (1 - h)) / p), i[d + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function $i(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function ai(e, n) {
  const s = Math.max(0, me(n)), a = e.filter(
    (d) => d.kind === "audio" && Ft(d)
  ), i = a.some((d) => d.solo), r = a.filter((d) => !d.muted && (!i || d.solo)), c = [];
  for (const d of r) {
    const b = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, h = $i(b), m = Math.max(0, Math.min(1, h));
    for (const p of d.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const f = me(p.timelineStart), v = me(p.sourceRange.duration), y = s - f;
      if (y < 0 || y >= v) continue;
      const w = me(p.sourceRange.startTime) + Math.min(Math.max(0, v - 1e-3), Math.max(0, y));
      c.push({
        track: d,
        clip: p,
        sourceTimeSec: w,
        gain: h,
        elementVolume: m
      });
    }
  }
  return c;
}
function si(e, n, s) {
  const a = Math.max(0, me(s));
  let i = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !Ft(v))) {
      for (const y of v.clips) {
        if (!y.enabled) continue;
        const w = me(y.timelineStart), P = w + Math.max(0.04, me(y.sourceRange.duration));
        if (a >= w - 1e-4 && a <= P + 1e-4) {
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
  if (i || (i = n), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const r = me(i.timelineStart), c = Math.max(0.04, me(i.sourceRange.duration)), d = r + c;
  if (a < r - 1e-4 || a > d + 1e-4)
    return null;
  const b = e.tracks.find(
    (v) => v.clips.some((y) => y.id === i.id)
  ), h = b ? [...b.clips].sort(
    (v, y) => me(v.timelineStart) - me(y.timelineStart)
  ) : [], m = h.findIndex((v) => v.id === i.id), p = m > 0 ? h[m - 1] ?? null : null, f = m >= 0 && m < h.length - 1 ? h[m + 1] ?? null : null;
  if (i.transitionIn) {
    const v = i.transitionIn, y = Math.max(0.04, Math.min(v.durationSec, c * 0.5)), w = a - r;
    if (w >= -1e-4 && w <= y + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, w / y)), M = Cs(v.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: v,
        progress: P,
        displayNameZh: M.displayNameZh,
        displayNameEn: M.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: P,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: p?.id,
          toSeed: i.id,
          fadeFromBlack: p === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const v = i.transitionOut, y = Math.max(0.04, Math.min(v.durationSec, c * 0.5)), w = d - y;
    if (a >= w - 1e-4 && a <= d + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, (a - w) / y)), M = Cs(v.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: v,
        progress: P,
        displayNameZh: M.displayNameZh,
        displayNameEn: M.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: P,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: i.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function ii(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Tr.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Er(a.data), r = $r.safeParse({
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
function ri(e, n, s, a) {
  const i = Math.max(0, me(s));
  let r = null, c = null;
  for (const h of e.tracks)
    if (!(h.kind !== "video" || !Ft(h))) {
      for (const m of h.clips) {
        if (!m.enabled) continue;
        const p = me(m.timelineStart), f = Math.max(0.04, me(m.sourceRange.duration)), v = p + f;
        if (i >= p - 1e-4 && i <= v + 1e-4) {
          const y = ii(m);
          if (y) {
            r = m, c = y;
            break;
          }
        }
      }
      if (r && c)
        break;
    }
  if (r && c) {
    const h = me(r.timelineStart), m = Math.max(0, i - h), p = Math.min(c.params.durationSec, m);
    return {
      ...c,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (a)
    return null;
  const d = ii(n);
  if (!n || !d)
    return null;
  const b = Math.min(
    d.params.durationSec,
    Math.max(0.35, d.params.durationSec * 0.35)
  );
  return {
    ...d,
    clipId: n.id,
    mode: "audition",
    localTimeSec: b
  };
}
function oi(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = cr.safeParse(s.templateId);
  if (!a.success) return null;
  const i = Rr(a.data), r = lr.safeParse({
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
function ci(e, n, s, a) {
  const i = Math.max(0, me(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ft(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const b = me(d.timelineStart), h = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= b - 1e-4 && i <= b + h + 1e-4) {
          const m = ks(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - b)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const r = ks(n.mathExplainer.templateId);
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
function li(e, n, s, a) {
  const i = Math.max(0, me(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ft(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const b = me(d.timelineStart), h = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= b - 1e-4 && i <= b + h + 1e-4) {
          const m = Ms(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - b))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const r = Ms(n.motion3D.presetId);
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
function di(e, n, s, a) {
  const i = Math.max(0, me(s));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ft(c)))
      for (const d of c.clips) {
        if (!d.enabled) continue;
        const b = me(d.timelineStart), h = Math.max(0.04, me(d.sourceRange.duration));
        if (i >= b - 1e-4 && i <= b + h + 1e-4) {
          const m = oi(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - b))
            };
        }
      }
  if (a) return null;
  const r = oi(n);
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
const Ec = l.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: c,
  playbackUrls: d,
  resolveMediaPlaybackUrl: b,
  projectFilePath: h,
  luts: m,
  playhead: p,
  subscribePlayhead: f,
  getPlayhead: v,
  isPlaying: y,
  canUndo: w,
  canRedo: P,
  cursorsHidden: M,
  splitCompareOpen: T,
  splitPositionPct: A,
  comparePatch: H,
  isExpanded: j = !1,
  onToggleExpand: k,
  onImportMedia: E,
  onOpenProject: O,
  onGenerateFirstShot: W,
  onTogglePlay: I,
  onUndo: U,
  onRedo: _,
  onToggleCursorsHidden: ie,
  onToggleSplitCompare: L,
  onChangeSplitPosition: V
}) {
  const $ = i?.enabled && !a.tracks.some((g) => !Ft(g) && g.clips.some((D) => D.id === i.id)) ? i : null, [G, S] = l.useState("16:9"), [ee, q] = l.useState(!1), [Q, ce] = l.useState("fit"), [ae, qe] = l.useState(1), [Z, ge] = l.useState({
    x: 0,
    y: 0
  }), [Ie, qt] = l.useState(!1), [ve, Wt] = l.useState({ width: 0, height: 0 }), rn = l.useRef(null), on = l.useRef(null), Zt = l.useRef(null), cn = l.useRef(null), Pt = l.useRef(null), Tt = l.useRef(null), Ut = l.useRef(null), Ke = l.useRef(null), tt = l.useRef(null), He = l.useRef(null), We = l.useRef(null), [nt, Et] = l.useState(!1), [Pe, vt] = l.useState(!1), [Kt, kn] = l.useState({ status: "idle" }), [Pn, ln] = l.useState(0), Le = l.useRef({
    key: "",
    time: p
  }), Vt = l.useCallback((g) => () => {
  }, []), Qt = l.useCallback(() => {
    const g = v ? v() : p;
    if (!y) {
      const Ee = `paused:${g.value}:${g.rate}`;
      return Le.current.key !== Ee && (Le.current = { key: Ee, time: g }), Le.current.time;
    }
    const D = Math.max(0, me(g)), re = ni(a, g).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), ne = ai(a.tracks, g).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), de = ti(a.tracks, g, a.settings.fps).map((Ee) => Ee.id).join(","), Ve = si(a, $, g), xe = !!(ri(a, $, g, !0) || li(a, $, g, !0) || ci(a, $, g, !0) || di(a, $, g, !0)), dt = Ve || xe ? `dyn:${g.value}:${g.rate}` : `play:${re}|${ne}|${de}|${Math.floor(D)}`;
    return Le.current.key !== dt && (Le.current = { key: dt, time: g }), Le.current.time;
  }, [v, p, y, a, $]), be = l.useSyncExternalStore(
    f ?? Vt,
    Qt,
    () => p
  ), dn = l.useRef(be);
  dn.current = v ? v() : p;
  const $t = l.useRef(null), [xt, ot] = l.useState(!1), [at, Rt] = l.useState(null), Ze = l.useRef(!1), yt = l.useRef(null), ct = l.useRef(void 0), [st, ue] = l.useState(0), Me = l.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  l.useEffect(() => {
    const g = rn.current;
    if (!g) return;
    (() => {
      const ne = g.getBoundingClientRect();
      if (ne.width > 0 && ne.height > 0) {
        const de = Math.floor(ne.width), Ve = Math.floor(ne.height);
        Wt(
          (xe) => xe.width === de && xe.height === Ve ? xe : { width: de, height: Ve }
        );
      }
    })();
    let re = null;
    return typeof ResizeObserver < "u" && (re = new ResizeObserver((ne) => {
      const de = ne[0];
      if (!de) return;
      const Ve = Math.floor(de.contentRect.width), xe = Math.floor(de.contentRect.height);
      Ve > 0 && xe > 0 && Wt(
        (dt) => dt.width === Ve && dt.height === xe ? dt : { width: Ve, height: xe }
      );
    }), re.observe(g)), () => {
      re?.disconnect();
    };
  }, []);
  const he = l.useMemo(() => {
    if (ve.width <= 0 || ve.height <= 0) return null;
    const g = rc(G), D = Math.max(1, ve.width - 4), re = Math.max(1, ve.height - 4), ne = Math.max(1, Math.floor(Math.min(D, re * g))), de = Math.max(1, Math.floor(ne / g));
    return { width: ne, height: de };
  }, [ve.width, ve.height, G]), un = Q === "fit" ? 1 : ae, ht = Q === "custom" && ae > 1, Nt = l.useMemo(() => {
    if (!ht) return { maxX: 0, maxY: 0 };
    const g = he?.width ?? Ys, D = he?.height ?? Js, re = ve.width > 0 ? ve.width : g, ne = ve.height > 0 ? ve.height : D;
    return {
      maxX: Math.max(0, Math.round((g * ae - re) / 2)),
      maxY: Math.max(0, Math.round((D * ae - ne) / 2))
    };
  }, [ht, he, ve.width, ve.height, ae]), Xt = l.useCallback(
    (g, D) => ({
      x: Math.max(-Nt.maxX, Math.min(Nt.maxX, Math.round(g))),
      y: Math.max(-Nt.maxY, Math.min(Nt.maxY, Math.round(D)))
    }),
    [Nt.maxX, Nt.maxY]
  ), Lt = l.useMemo(
    () => ht ? Xt(Z.x, Z.y) : { x: 0, y: 0 },
    [ht, Xt, Z.x, Z.y]
  ), mn = l.useCallback(() => {
    ce("fit"), qe(1), ge({ x: 0, y: 0 });
  }, []), hn = l.useCallback((g) => {
    const D = Qs(g);
    ce("custom"), qe(D), D <= 1 && ge({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const g = rn.current;
    if (!g) return;
    const D = (re) => {
      if (!(re.ctrlKey || re.metaKey)) return;
      re.preventDefault();
      const ne = re.deltaY < 0 ? 1.2 : 1 / 1.2;
      ce("custom"), qe((de) => {
        const Ve = Qs(de * ne);
        return Ve <= 1 && ge({ x: 0, y: 0 }), Ve;
      });
    };
    return g.addEventListener("wheel", D, { passive: !1 }), () => {
      g.removeEventListener("wheel", D);
    };
  }, []), l.useEffect(() => () => {
    tt.current?.(), tt.current = null;
  }, []);
  const Ct = l.useMemo(() => ua(m), [m]), en = l.useMemo(
    () => ti(
      a.tracks,
      be,
      a.settings.fps
    ),
    [a.tracks, be, a.settings.fps]
  ), Ae = l.useMemo(
    () => si(a, $, be),
    [a, $, be]
  ), tn = Math.max(2, en.reduce((g, D) => g + D.text.split(/\r?\n/).length, 0)), Bt = me(be), it = (g) => g ? a.tracks.filter(Ft).flatMap((D) => D.clips).find((D) => D.id === g && D.enabled) : void 0, pt = l.useMemo(
    () => ni(a, be),
    [a, be]
  ), Ne = pt[0]?.clip, Xe = l.useMemo(
    () => r && !y ? [] : pt.slice(1),
    [r, y, pt]
  ), Gt = l.useMemo(
    () => r && !y ? [] : ai(a.tracks, be),
    [r, y, a.tracks, be]
  ), Ln = l.useMemo(
    () => Pe ? Gt.map((g) => ({ ...g, elementVolume: 0 })) : Gt,
    [Gt, Pe]
  ), _t = vo(
    Ln,
    y,
    d,
    b,
    h
  ), te = r && !y ? $ : Ne, Ge = l.useMemo(
    () => te ? a.tracks.find((g) => g.clips.some((D) => D.id === te.id)) : void 0,
    [a.tracks, te]
  ), wn = l.useMemo(
    () => a.tracks.some((g) => g.kind === "audio" && Ft(g) && g.solo),
    [a.tracks]
  ), Bn = Ge ? typeof Ge.volumeDb == "number" ? Ge.volumeDb : typeof Ge.metadata?.volumeDb == "number" ? Ge.metadata.volumeDb : void 0 : void 0, pn = Math.max(0, Math.min(1, $i(Bn))), Sn = Pe || !Ge || Ge.muted || !Ft(Ge) || wn && !Ge.solo || pn <= 0, we = !!te, Yt = !!(te && !ir(te) && Xe.length === 0), fn = Ae?.blendOptions, rt = te && (te.id === fn?.fromSeed || te.id === fn?.toSeed) ? fn : void 0, Fe = rt ? it(te?.id === rt.fromSeed ? rt.toSeed : rt.fromSeed) : void 0, Ue = l.useMemo(
    () => a.nodeGraphs.find((g) => g.id === te?.nodeGraphId) ?? c,
    [a.nodeGraphs, te?.nodeGraphId, c]
  ), kt = te?.metadata?.storyboard === !0, fe = !!(!T && !rt && nc(Ue, Ct) && (!te || !kt && te.mediaRef.kind !== "missing")), u = !T, N = fe ? Qo : ji, C = fe ? ec : Ti;
  ct.current !== te?.id && (ct.current && te?.id && te.mediaRef.kind !== "missing" && !kt ? yt.current = {
    clipId: te.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : yt.current = null, ct.current = te?.id), (!te || te.mediaRef.kind === "missing" || at === te.id) && (Ze.current = !1);
  const z = l.useCallback((g) => {
    ot(g);
  }, []), Y = l.useCallback(() => {
    te?.id && Rt(te.id);
  }, [te?.id]), J = l.useCallback(() => {
    Me.current.getImageDataCallCount += 1;
  }, []), X = Ws(
    te,
    te ? Bt - me(te.timelineStart) : 0,
    y,
    Sn,
    N,
    C,
    d,
    b,
    h,
    Yt,
    {
      volume: pn,
      onAudioStatus: kn,
      retrySignal: Pn,
      zeroCopy: fe,
      liveHandleRef: $t,
      onReadyChange: z,
      onError: Y,
      onGetImageDataCall: J
    }
  ), B = _t.status === "error" ? _t : Kt.status === "error" ? Kt : _t.status === "blocked" ? _t : Kt.status === "blocked" ? Kt : { status: "idle" }, le = l.useCallback(() => {
    _t.retryAudioPlayback(), ln((g) => g + 1);
  }, [_t.retryAudioPlayback]), je = l.useCallback(() => {
    ue((g) => g + 1);
  }, []), _e = bo(
    u ? Xe : [],
    y,
    d,
    b,
    h,
    u,
    je
  ), Ye = go(
    u ? [] : Xe,
    y,
    N,
    C,
    d,
    b,
    h,
    J
  ), Je = Ae?.transition.durationSec ?? 0, Be = Fe ? me(Fe.sourceRange.duration) : 0, lt = (Fe?.id === rt?.fromSeed ? Be - Je : 0) + Je * (rt?.progress ?? 0), Qe = Ws(
    Fe?.id !== te?.id ? Fe : null,
    lt,
    !1,
    !0,
    N,
    C,
    d,
    b,
    h,
    !1,
    {
      onGetImageDataCall: J
    }
  ), Te = l.useMemo(() => ({
    ...te && !fe ? { [te.id]: X ?? Fa(te, N, C) } : {},
    ...Fe && !fe ? { [Fe.id]: Qe ?? Fa(Fe, N, C) } : {}
  }), [te, X, Fe, Qe, fe, N, C]), R = fe ? !!(te && at !== te.id && (xt || Ze.current)) : !!(hi(te?.id, Te, rt) || kt), K = fe ? R ? "true" : void 0 : X ? "true" : void 0;
  l.useEffect(() => {
    const g = fe && !!$t.current?.ready;
    y && we && !R && !g && te?.mediaRef.kind !== "missing" && (Me.current.notReadyFlashCount += 1);
  }, [y, we, R, fe, te?.mediaRef.kind]), l.useEffect(() => {
    const g = /* @__PURE__ */ new Set();
    if (d)
      for (const D of a.tracks)
        for (const re of D.clips) {
          const ne = d[re.mediaRef.uri];
          ne && g.add(ne);
        }
    $e.pruneUnusedUrls(g);
  }, [a.tracks, d]);
  const Ce = l.useCallback(
    (g) => {
      if (!d) return;
      const D = ac(a.tracks, g, Ei), re = [];
      for (const ne of D) {
        const de = d[ne.uri];
        !de || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(de) || re.push({
          pinId: ne.pinId,
          url: de,
          kind: ne.kind,
          seekTimeSec: ne.sourceStartSec
        });
      }
      $e.syncLookaheadPins(re);
    },
    [a.tracks, d]
  );
  l.useEffect(() => {
    Ce(Bt);
  }, [Ce, Bt]);
  const Se = l.useMemo(
    () => ri(
      a,
      $,
      be,
      y
    ),
    [a, $, be, y]
  ), De = l.useMemo(
    () => li(a, $, be, y),
    [a, $, be, y]
  ), Re = l.useMemo(
    () => ci(
      a,
      $,
      be,
      y
    ),
    [a, $, be, y]
  ), ye = l.useMemo(
    () => di(
      a,
      $,
      be,
      y
    ),
    [a, $, be, y]
  ), Oe = l.useMemo(() => {
    if (!T || !c)
      return null;
    const g = H ?? {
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
      const D = rr(a, {
        ...g,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: D.nodeGraphs.find((ne) => ne.id === c.id) ?? D.nodeGraphs[0] ?? c,
        luts: ua(D.luts),
        label: g.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: c,
        luts: Ct,
        label: g.summaryZh ?? "Bot 新方案"
      };
    }
  }, [T, c, H, a, Ct]);
  l.useEffect(() => {
    if (fe) {
      Et(!1), Ut.current?.dispose(), Ke.current?.dispose(), Ut.current = null, Ke.current = null;
      return;
    }
    let g = !1;
    Et(!1);
    const D = js(), re = js();
    return Ut.current = D, Ke.current = re, Promise.all([
      D.initialize(Zt.current),
      re.initialize(Tt.current)
    ]).then(() => {
      g || Et(!0);
    }), () => {
      g = !0, D.dispose(), re.dispose(), Ut.current = null, Ke.current = null;
    };
  }, [fe]);
  const ze = l.useCallback(() => {
    if (typeof window > "u") return;
    const g = $e.getStats(), D = {
      zeroCopyDrawCount: Me.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: Me.current.rgbaFallbackDrawCount,
      getImageDataCallCount: Me.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: Me.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: Me.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...Me.current.cutTransitionLatenciesMs],
      poolHits: g.hits,
      poolMisses: g.misses,
      videoPoolSize: g.videoPoolSize,
      audioPoolSize: g.audioPoolSize,
      canvasWidth: N,
      canvasHeight: C,
      zeroCopyActive: fe
    };
    window.__OVS_PREVIEW_PERF__ = D;
  }, [N, C, fe]), ft = l.useCallback(() => {
    if (fe && te) {
      const g = Zt.current, D = $t.current;
      if (g && D && D.ready && (D.kind === "image" || D.element.readyState >= 2 && !D.element.seeking)) {
        const ne = g.getContext("2d");
        if (ne && sc(ne, D.element, N, C, Yt) && (Ze.current = !0, Me.current.zeroCopyDrawCount += 1, yt.current && yt.current.clipId === te.id)) {
          const de = typeof performance < "u" ? performance.now() : Date.now();
          Me.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, de - yt.current.startMs).toFixed(2))
          ), yt.current = null;
        }
      }
    }
    if (u) {
      const g = cn.current;
      if (g) {
        const D = g.getContext("2d");
        if (D) {
          D.clearRect(0, 0, N, C);
          const re = _e.current;
          if (re.length > 0) {
            let ne = !1;
            for (const de of re) {
              if (!(de.ready && (de.kind === "image" || de.element.readyState >= 2))) continue;
              const xe = de.kind === "video" ? de.element.videoWidth : de.element.naturalWidth, dt = de.kind === "video" ? de.element.videoHeight : de.element.naturalHeight;
              if (!xe || !dt) continue;
              const Ee = Math.min(N / xe, C / dt), Mt = xe * Ee, At = dt * Ee;
              D.drawImage(
                de.element,
                (N - Mt) / 2,
                (C - At) / 2,
                Mt,
                At
              ), ne = !0;
            }
            ne && (Me.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    ze();
  }, [
    fe,
    u,
    te,
    N,
    C,
    Yt,
    ze
  ]);
  l.useEffect(() => {
    if (!fe && !u) {
      ze();
      return;
    }
    ft();
  }, [
    fe,
    u,
    xt,
    st,
    Xe,
    te?.id,
    be,
    ft,
    ze
  ]), l.useEffect(() => {
    if (!y || !fe && !u) return;
    let g = !1, D = 0, re = 0;
    const ne = (de) => {
      g || (ft(), de - re >= 250 && (re = de, Ce(me(dn.current))), D = requestAnimationFrame(ne));
    };
    return D = requestAnimationFrame(ne), () => {
      g = !0, cancelAnimationFrame(D);
    };
  }, [y, fe, u, ft, Ce]), l.useEffect(() => {
    fe || !nt || !Ue || !R || !Is(Ue)?.ok || (Ts({
      graph: Ue,
      luts: Ct,
      activeClip: te ?? null,
      width: N,
      height: C,
      renderer: Ut.current ?? void 0,
      transitionBlend: rt,
      decodedFrames: Te
    }), Me.current.rgbaFallbackDrawCount += 1, T && Oe && Tt.current && (Ke.current?.attachFallbackCanvas(Tt.current), Is(Oe.graph)?.ok && Ts({
      graph: Oe.graph,
      luts: Oe.luts,
      activeClip: te ?? null,
      width: N,
      height: C,
      renderer: Ke.current ?? void 0,
      transitionBlend: rt,
      decodedFrames: Te
    })), ze());
  }, [
    fe,
    nt,
    R,
    Ue,
    Ct,
    te,
    Te,
    be,
    N,
    C,
    T,
    Oe,
    rt,
    ze
  ]), l.useEffect(() => {
    if (u) return;
    const g = cn.current;
    if (!g) return;
    const D = g.getContext("2d");
    if (!D) return;
    if (Xe.length === 0) {
      D.clearRect(0, 0, N, C);
      return;
    }
    const re = Xe.map((Ve) => Ye[Ve.clip.id]), ne = lc(N, C, re);
    if (D.clearRect(0, 0, N, C), !ne) return;
    const de = typeof D.createImageData == "function" ? D.createImageData(N, C) : new ImageData(N, C);
    de.data.set(ne.data), D.putImageData(de, 0, 0);
  }, [u, Xe, Ye, N, C]), l.useEffect(() => {
    const g = Pt.current;
    if (!g) return;
    const D = g.getContext("2d");
    if (!D) return;
    if (Re) {
      const ne = Sr({
        scene: Re.scene,
        timeSec: Re.localTimeSec,
        width: N,
        height: C
      });
      ca(D, ne);
      return;
    }
    if (De) {
      const ne = Mr({
        scene: De.scene,
        timeSec: De.localTimeSec,
        width: N,
        height: C
      });
      ca(D, ne);
      return;
    }
    if (ye) {
      const ne = Ir({
        templateId: ye.templateId,
        timeSec: ye.localTimeSec,
        params: ye.params,
        width: N,
        height: C
      });
      ca(D, ne);
      return;
    }
    if (!Se) {
      D.clearRect(0, 0, N, C);
      return;
    }
    const re = jr({
      templateId: Se.templateId,
      timeSec: Se.localTimeSec,
      params: Se.params,
      width: N,
      height: C
    });
    ca(D, re);
  }, [Re, De, ye, Se, N, C]);
  const Ot = (g) => {
    const D = on.current;
    if (!D) return;
    const re = D.getBoundingClientRect();
    if (re.width <= 0) return;
    const ne = Math.round(
      Math.max(0, Math.min(100, (g - re.left) / re.width * 100))
    );
    V(ne);
  }, Dt = (g) => {
    if (g.stopPropagation(), g.preventDefault(), We.current = g.pointerId, q(!0), typeof g.currentTarget.setPointerCapture == "function")
      try {
        g.currentTarget.setPointerCapture(g.pointerId);
      } catch {
      }
    Ot(g.clientX);
  }, wt = (g) => {
    ee && (We.current !== null && typeof g.pointerId == "number" && g.pointerId !== We.current || (g.stopPropagation(), Ot(g.clientX)));
  }, St = (g) => {
    if (ee && !(We.current !== null && typeof g.pointerId == "number" && g.pointerId !== We.current) && (g.stopPropagation(), We.current = null, q(!1), typeof g.currentTarget.releasePointerCapture == "function"))
      try {
        g.currentTarget.releasePointerCapture(g.pointerId);
      } catch {
      }
  }, Mn = (g) => {
    if (!ht || typeof g.button == "number" && g.button !== 0 || g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]'))
      return;
    g.preventDefault(), tt.current?.(), tt.current = null;
    const D = g.currentTarget, re = g.pointerId;
    if (He.current = re, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(re);
      } catch {
      }
    const ne = g.clientX, de = g.clientY, Ve = Lt.x, xe = Lt.y, dt = (At) => {
      const It = At;
      if (He.current !== null && typeof It.pointerId == "number" && It.pointerId !== He.current || !Number.isFinite(It.clientX) || !Number.isFinite(It.clientY))
        return;
      const ba = It.clientX - ne, ta = It.clientY - de;
      ge(Xt(Ve + ba, xe + ta));
    }, Ee = () => {
      if (He.current = null, typeof window < "u" && (window.removeEventListener("pointermove", dt), window.removeEventListener("pointerup", Mt), window.removeEventListener("pointercancel", Mt), window.removeEventListener("blur", Mt)), typeof D.releasePointerCapture == "function")
        try {
          D.releasePointerCapture(re);
        } catch {
        }
    }, Mt = (At) => {
      At.type !== "blur" && He.current !== null && typeof At.pointerId == "number" && At.pointerId !== He.current || (tt.current = null, Ee(), qt(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", dt), window.addEventListener("pointerup", Mt), window.addEventListener("pointercancel", Mt), window.addEventListener("blur", Mt)), tt.current = Ee, qt(!0);
  }, Jt = Math.max(0, Math.min(100, A)), ea = pi(a).length, bn = Q === "custom" && Gs.some((g) => Math.abs(g - ae) < 1e-4), pa = Q === "fit" ? "fit" : String(ae), fa = {
    ...he ? {
      width: `${he.width}px`,
      height: `${he.height}px`
    } : {},
    ...Q === "custom" ? {
      transform: `translate3d(${Lt.x}px, ${Lt.y}px, 0) scale(${un})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: $?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: Q === "custom" && ae <= Ga,
                  onClick: () => hn(ei(un, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: pa,
                  onChange: (g) => {
                    const D = g.target.value;
                    D === "fit" ? mn() : hn(Number(D));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Q === "custom" && !bn && /* @__PURE__ */ t.jsxs("option", { value: String(ae), children: [
                      Math.round(ae * 100),
                      "%"
                    ] }),
                    Gs.map((g) => /* @__PURE__ */ t.jsxs("option", { value: String(g), children: [
                      Math.round(g * 100),
                      "%"
                    ] }, g))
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
                  disabled: Q === "custom" && ae >= Ya,
                  onClick: () => hn(ei(un, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${Q === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: mn,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${T ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": T,
                onClick: L,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !M,
                onClick: ie,
                children: M ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": j,
                title: j ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => k?.(),
                children: j ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ea && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => E?.(),
            children: [
              "含未绑定占位分镜 (",
              ea,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: rn,
              className: `aio-viewport-stage-box ${ht ? "aio-viewport-pannable" : ""} ${Ie ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: on,
                  className: `aio-viewport-frame aio-aspect-${G.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": Q,
                  "data-preview-zoom-scale": un.toFixed(2),
                  "data-preview-pan-x": String(Lt.x),
                  "data-preview-pan-y": String(Lt.y),
                  style: fa,
                  onDragOver: (g) => {
                    !we && E && g.dataTransfer.types.includes("Files") && g.preventDefault();
                  },
                  onDrop: (g) => {
                    !we && E && g.dataTransfer.files.length && (g.preventDefault(), E(Array.from(g.dataTransfer.files)));
                  },
                  onPointerDown: Mn,
                  onDoubleClick: (g) => {
                    g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]') || mn();
                  },
                  children: [
                    !we && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !E,
                            onClick: () => E?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: W, children: "AI 生成首镜" }),
                        O && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: O, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    we && !R && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: te?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Zt,
                        width: N,
                        height: C,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": te?.metadata?.storyboard === !0 ? te.name : void 0,
                        "data-decoded-media": K,
                        "data-active-transition-preset": Ae?.transition.presetId ?? "",
                        hidden: !R,
                        "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      fe ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: cn,
                        width: N,
                        height: C,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Xe.length,
                        "data-overlay-clip-ids": Xe.map((g) => g.clip.id).join(","),
                        hidden: !we || Xe.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Pt,
                        width: N,
                        height: C,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Se?.templateId ?? "",
                        "data-motion-window-mode": Se?.mode ?? "",
                        hidden: !we,
                        "aria-hidden": "true"
                      }
                    ),
                    we && Ae && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: n === "zh-CN" ? `转场 · ${Ae.displayNameZh} ${Math.round(Ae.progress * 100)}%` : `Transition · ${Ae.displayNameEn} ${Math.round(Ae.progress * 100)}%`
                      }
                    ),
                    we && !Ae && Re && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: n === "zh-CN" ? `公式动效 · ${Re.titleZh}` : `Math Motion · ${Re.titleEn}`
                      }
                    ),
                    we && !Ae && !Re && De && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: n === "zh-CN" ? `3D · ${De.titleZh}` : `3D · ${De.titleEn}`
                      }
                    ),
                    we && !Ae && !Re && !De && ye && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: n === "zh-CN" ? `编程动效 · ${ye.titleZh}` : `Motion Canvas · ${ye.titleEn}`
                      }
                    ),
                    we && !Ae && !Re && !De && !ye && Se && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: n === "zh-CN" ? `动效 · ${Se.nameZh}` : `Motion · ${Se.nameEn}`
                      }
                    ),
                    we && en.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: tn > 2 ? {
                          WebkitLineClamp: tn,
                          fontSize: `${10.5 / tn}cqh`
                        } : void 0, children: en.map((g, D) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: g.style && /^#[0-9a-f]{6}$/i.test(g.style.color) ? g.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${g.id}`,
                            children: [
                              D > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              g.text
                            ]
                          },
                          g.id
                        )) })
                      }
                    ),
                    we && T && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Jt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: Tt,
                                  width: Ys,
                                  height: Js,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !R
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
                              "aria-valuenow": Jt,
                              tabIndex: 0,
                              style: { left: `${Jt}%` },
                              onMouseDown: (g) => g.stopPropagation(),
                              onDoubleClick: (g) => g.stopPropagation(),
                              onPointerDown: Dt,
                              onPointerMove: wt,
                              onPointerUp: St,
                              onPointerCancel: St,
                              onKeyDown: (g) => {
                                g.key === "ArrowLeft" ? (g.preventDefault(), V(Math.max(0, Jt - 5))) : g.key === "ArrowRight" && (g.preventDefault(), V(Math.min(100, Jt + 5)));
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
            }
          ),
          we && T && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Jt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (g) => V(Number(g.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Jt,
              "%）"
            ] })
          ] })
        ] }),
        !Pe && (B.status === "blocked" || B.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: B.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: B.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: B.message ?? (B.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: le,
                  children: B.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !w,
                title: "撤销 (Cmd+Z)",
                onClick: U,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !P,
                title: "重做 (Cmd+Shift+Z)",
                onClick: _,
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
                onClick: I,
                children: y ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Pe ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Pe,
                "aria-label": Pe ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: Pe ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => vt((g) => !g),
                children: Pe ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              ic,
              {
                subscribePlayhead: f,
                getPlayhead: v,
                fallbackPlayhead: be
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((g) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${G === g ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${g}`,
              onClick: () => S(g),
              children: g
            },
            g
          )) })
        ] })
      ]
    }
  );
}), dc = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function $c({ project: e, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: c, audition: d, openSettings: b, focusPrompt: h }) {
  const [m, p] = l.useState(!1), [f, v] = l.useState([]), [y, w] = l.useState(""), P = l.useRef(null);
  l.useEffect(() => {
    h && P.current?.focus();
  }, [h]);
  const [M, T] = l.useState(5), [A, H] = l.useState("480p"), [j, k] = l.useState("16:9"), [E, O] = l.useState(!1), [W, I] = l.useState({}), [U, _] = l.useState(), [ie, L] = l.useState(!1), [V, $] = l.useState(), G = e.modelPoolConfig ?? dr, S = l.useMemo(() => ur(G.customFalEndpoints).filter((Z) => Z.modality === "video" && G.enabledModelIds.includes(Z.modelId)), [G]), ee = n?.id ?? "new-shot", q = l.useMemo(() => {
    const Z = f.filter((Ie) => S.some((qt) => qt.modelId === Ie)), ge = (Ie) => W[Ie]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ee,
      prompt: y.trim(),
      endpointIds: (Z.length ? Z : S.slice(0, 1).map((Ie) => Ie.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: M,
      resolution: A,
      aspectRatio: j,
      audio: E,
      startImageUrl: W.startImageUrl?.trim() || void 0,
      endImageUrl: W.endImageUrl?.trim() || void 0,
      videoUrl: W.videoUrl?.trim() || void 0,
      referenceImageUrls: ge("referenceImageUrls"),
      referenceVideoUrls: ge("referenceVideoUrls"),
      referenceAudioUrls: ge("referenceAudioUrls")
    };
  }, [y, S, f, m, ee, e.id, M, A, j, E, W]);
  l.useEffect(() => {
    if (!s || !a || !i || !q.prompt || !q.endpointIds.length || !q.durationSec || q.durationSec < 2 || q.durationSec > 45) return;
    let Z = !0;
    const ge = setTimeout(() => {
      i(q).then((Ie) => {
        Z && _({ request: q, quote: Ie });
      }).catch(() => {
        Z && _({ request: q, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      Z = !1, clearTimeout(ge);
    };
  }, [s, a, i, q, e.costLedger, e.budgetGuard]);
  const Q = U?.request === q ? U.quote : void 0, ce = Q?.ok ? Q.reservedCostUsd : Q?.estimatedCostUsd, ae = e.tracks.filter((Z) => Z.kind === "take-candidates").flatMap((Z) => Z.clips.flatMap((ge) => ge.takes.filter((Ie) => Ie.mediaRef.metadata?.gatewayProviderId === "fal").map((Ie) => ({ carrier: ge, take: Ie })))), qe = async () => {
    if (!(ie || !Q?.ok)) {
      L(!0), $(void 0);
      try {
        $(await r({ ...q, confirmedMaxCostUsd: Q.reservedCostUsd }));
      } catch {
        $({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        L(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: P, value: y, maxLength: 4e3, disabled: ie, onChange: (Z) => w(Z.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: ie, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (Z) => p(Z.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...q.endpointIds] : q.endpointIds[0] ?? "",
            onChange: (Z) => v(Array.from(Z.target.selectedOptions, (ge) => ge.value).slice(0, 3)),
            children: [
              !S.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              S.map((Z) => /* @__PURE__ */ t.jsx("option", { value: Z.modelId, children: Z.displayName }, Z.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: M, onChange: (Z) => T(Number(Z.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: A, onChange: (Z) => H(ws.parse(Z.target.value)), children: ws.options.map((Z) => /* @__PURE__ */ t.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: j, onChange: (Z) => k(Ss.parse(Z.target.value)), children: Ss.options.map((Z) => /* @__PURE__ */ t.jsx("option", { children: Z }, Z)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: E, onChange: (Z) => O(Z.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        dc.map(([Z, ge]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          ge,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: W[Z] ?? "",
              placeholder: Z.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (Ie) => I({ ...W, [Z]: Ie.target.value })
            }
          )
        ] }, Z))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        ce !== void 0 && `预占 $${ce.toFixed(2)} · `,
        Q?.ok ? "预算充足" : Q?.messageZh ?? "填写生成参数后显示预算与费用。",
        Q?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void qe(), disabled: !Q?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: b, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (ie || V) && /* @__PURE__ */ t.jsx("p", { role: "status", children: ie ? "正在生成并下载候选镜头…" : V?.messageZh }),
    V?.lanes?.filter((Z) => !Z.ok).map((Z) => /* @__PURE__ */ t.jsxs("small", { children: [
      Z.endpointId,
      "：",
      Z.errorMessage ?? "生成失败"
    ] }, Z.endpointId)),
    ae.map(({ carrier: Z, take: ge }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: ge.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(Z.id, ge.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(ge.id), children: "采用到主轨 V1" })
    ] }, ge.id))
  ] });
}
export {
  Mc as A,
  kc as B,
  $c as F,
  Ic as M,
  Bo as N,
  Ec as P,
  vc as S,
  Zo as V,
  xc as a,
  Ia as b,
  _r as c,
  Cc as d,
  Es as e,
  yc as f,
  ua as g,
  wc as h,
  gi as i,
  Tc as j,
  Sc as k,
  jc as l,
  Nc as m,
  Fr as n,
  Wo as o,
  bc as p,
  si as q,
  Ts as r,
  ii as s,
  gc as u
};
