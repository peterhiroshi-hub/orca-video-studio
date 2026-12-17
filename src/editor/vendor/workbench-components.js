/* Bundled offline from IcestoneTech/video-studio-core@b01aabd6aa7560f72a03190ffa77d1a19cc3850c (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { a1 as ka, J as ce, a2 as Za, E as Qa, u as As, z as Ps, i as St, K as os, B as _a, a3 as ea, a4 as Os, a5 as Ls, h as In, a6 as Da, a7 as jn, a8 as Tn, a9 as Bs, aa as zs, ab as En, ac as Hs, BROADCAST_MENTION_ALIASES as Ws, ad as Zs, ae as Us, af as Vs, ag as Ks, I as Kt, N as $n, ah as qs, ai as Xs, aj as Js, getMathExplainerTemplate as _n, e as Gs, d as Ys, ak as Qs, al as ei, H as Dn, k as Fn } from "./core-schema.js";
import { C as ti, a as ai, b as ni, c as si, M as ii } from "./workbench-modals.js";
import { c as ri, a as oi, e as ls, N as li, r as Ua, C as ci, b as Va, W as di, p as ui, d as mi, g as hi, f as pi, h as fi, i as $a, j as bi, k as gi, l as vi, m as Rn, n as xi } from "./ovs-engines.js";
const yi = ri();
function Fa(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...yi])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function An(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: ls(e) };
  } catch (n) {
    return n instanceof li ? {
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
function Pn() {
  return new di();
}
function Lr(e) {
  return ui(e);
}
function cs(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function en(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = oi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const l = o.createImageData(n, a);
  l.data.set(s.data), o.putImageData(l, 0, 0);
  const h = n * 0.075, v = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, v, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${ka(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= v) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= v) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > v; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), ($) => $.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > v; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), v), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function On(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = cs(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : en(e.activeClip, n, a);
  if (o) {
    const v = { graph: e.graph, sourceFrame: o, luts: Fa(e.luts) };
    return e.renderer?.renderFrame(v) ?? Ua(v, e.capability);
  }
  if (!i)
    return {
      frame: Va(n, a, [10, 14, 24, 255]),
      plan: ls(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? ci,
      renderTimeMs: 0
    };
  const { source: l } = i, h = Fa(e.luts);
  if (s) {
    const v = i.from && !s.fadeFromBlack ? i.from : Va(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : Va(n, a, [10, 14, 24, 255]), u = e.graph.nodes.find((m) => m.kind === "output"), p = u ? e.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
    if (u && p) {
      const m = {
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
            label: `Transition (${s.presetId})`,
            position: { x: u.position.x - 120, y: u.position.y },
            enabled: !0,
            params: {
              presetId: s.presetId,
              progress: Math.max(0, Math.min(1, s.progress)),
              easing: s.easing ?? "easeInOut",
              smoothness: s.smoothness ?? 0.25,
              strength: s.strength ?? 0.4,
              squaresX: s.squaresX ?? 16,
              squaresY: s.squaresY ?? 10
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
        graph: m,
        sourceFrame: v,
        secondarySources: { secondary: f },
        luts: h
      }) : Ua(
        {
          graph: m,
          sourceFrame: v,
          secondarySources: { secondary: f },
          luts: h
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: l,
    luts: h
  }) : Ua(
    {
      graph: e.graph,
      sourceFrame: l,
      luts: h
    },
    e.capability
  );
}
function ds(e) {
  return Qa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Br(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const v = Qa(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(v.map(async (u) => {
      if (u.mediaRef.kind === "missing") f.add(u.id);
      else try {
        await n(u.mediaRef.uri);
      } catch {
        f.add(u.id);
      }
    })).then(() => {
      h && s({ project: e, ids: f });
    }), () => {
      h = !1;
    };
  }, [e, n]);
  const { video: i, all: o } = Qa(e.tracks), l = n && a?.project === e ? o.filter((h) => a.ids.has(h.id)) : ds(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const zr = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let on = null;
function ln(e, n = {}) {
  const a = n.videoCodec ?? "h264_videotoolbox", s = n.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: s,
    videoCodec: a,
    audioCodec: n.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? e.settings.width,
    height: n.height ?? e.settings.height,
    fps: n.fps ?? e.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${e.id}-rev${e.revision}.${s}`
  };
}
function Ni(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, l = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = e.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Ln(e, "otio", a);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${s}.otio`,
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
            clips: h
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
        { label: "Clips", value: String(h) },
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = Ln(e, "fcpxml", a);
    return {
      format: n,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${s}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: p,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: l,
            excludedTakeCandidateTracks: o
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
        { label: "Committed Clips", value: String(l) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const v = ln(e, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: v.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: f,
        localRender: v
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
      { label: "Codec", value: v.videoCodec },
      { label: "Container", value: v.container },
      { label: "Alpha", value: f }
    ]
  };
}
function Ka(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : on;
  if (!s)
    return Ni(e, n, a);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const p = s.serializeProjectToOtio(e, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), m = s.validateOtioDocument(p.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: m.valid,
      validationIssues: m.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(m.summary.trackCount) },
        { label: "Clips", value: String(m.summary.clipCount) },
        { label: "Gaps", value: String(m.summary.gapCount) },
        { label: "Markers", value: String(m.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = s.exportProjectToFcpxml(e, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), m = s.validateFcpxmlDocument(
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
      validationValid: m.valid,
      validationIssues: m.issues.map((b) => `${b.path}: ${b.message}`),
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
  const o = s.createDefaultLocalRenderSpec(
    e,
    a.localRender
  ), l = a.outputDir ?? ".work/renders";
  let h = a.overlayAssets;
  if (!h && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(e, o, { outputDir: l });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (h = p);
  }
  const v = h !== void 0 && Object.keys(h).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: l,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...v ? { commercialMotionOverlayMap: h } : {},
    ...a.overlayFpsMap && Object.keys(a.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: a.overlayFpsMap } : {}
  }), u = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${f.outputPath}`,
    `# Codec: ${f.videoCodec} (${f.pixelFormat}, alpha=${f.alphaMode}) + ${f.audioCodec}`,
    `# Duration: ${f.durationSeconds.toFixed(2)}s @ ${f.fps} fps (${f.width}x${f.height})`,
    "",
    f.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(f.args, null, 2)
  ];
  return {
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: u.join(`
`),
    validationValid: f.args.length > 0 && f.executable === "ffmpeg",
    validationIssues: [],
    warnings: f.warnings,
    metrics: [
      { label: "Codec", value: f.videoCodec },
      { label: "Pixel Format", value: f.pixelFormat },
      { label: "Alpha", value: f.alphaMode },
      { label: "argv Tokens", value: String(f.args.length) }
    ]
  };
}
async function Hr(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Ka(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : on, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : ln(e, a.localRender), o = a.outputDir ?? ".work/renders", h = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Ka(e, n, {
      ...a,
      overlayAssets: h
    });
  }
  return Ka(e, n, a);
}
function Ln(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Za.parse({
      id: s,
      projectId: e.id,
      projectRevision: e.revision,
      format: "otio",
      otio: {
        schemaVersion: a.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
        includeMarkers: a.otio?.includeMarkers ?? !0,
        prettyPrint: a.otio?.prettyPrint ?? !0
      },
      createdAt: i
    });
  if (n === "fcpxml")
    return Za.parse({
      id: s,
      projectId: e.id,
      projectRevision: e.revision,
      format: "fcpxml",
      fcpxml: {
        version: a.fcpxml?.version ?? "1.10",
        targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const o = a.provider !== void 0 ? a.provider : on, l = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : ln(e, a.localRender);
  return Za.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const oa = 0.25, la = 8, qa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function ki(e, n) {
  const a = _a(e), s = _a(n);
  return a.num === s.num && a.den === s.den;
}
function tn(e, n) {
  return ki(e.rate, n) ? { value: e.value, rate: n } : os(e, n, "nearest");
}
function Wr(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Vt(e, n) {
  return tn(e.sourceRange.duration, n).value;
}
function wi(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const l of o.clips) {
      const h = l.timelineStart.value + Vt(l, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function Bn(e, n) {
  if (n === "in")
    return qa.find((s) => s > e + 1e-6) ?? la;
  for (let a = qa.length - 1; a >= 0; a--) {
    const s = qa[a];
    if (s < e - 1e-6)
      return s;
  }
  return oa;
}
function Ci(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = tn(i.time, n);
          o.value >= 0 && a.push({
            id: i.beat.id,
            frame: o.value,
            time: o,
            isDownbeat: i.beat.isDownbeat,
            strength: i.beat.strength,
            barIndex: i.beat.barIndex,
            beatIndex: i.beat.beatIndex,
            trackId: s.id,
            clipId: null
          });
        }
      for (const i of s.clips) {
        if (!i.enabled) continue;
        const o = tn(i.sourceRange.duration, n);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || As(l.time, o) > 0) continue;
          const h = Ps(i.timelineStart, l.time, n);
          h.value >= 0 && a.push({
            id: l.id,
            frame: h.value,
            time: h,
            isDownbeat: l.isDownbeat,
            strength: l.strength,
            barIndex: l.barIndex,
            beatIndex: l.beatIndex,
            trackId: s.id,
            clipId: i.id
          });
        }
      }
    }
  return a.sort((s, i) => s.frame !== i.frame ? s.frame - i.frame : s.isDownbeat !== i.isDownbeat ? s.isDownbeat ? -1 : 1 : s.strength !== i.strength ? i.strength - s.strength : s.id.localeCompare(i.id)), a;
}
function Mi(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), l = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * l)), v = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = v ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: ka(St(m, n)),
      isMajor: !0
    }), p = m);
    for (let b = 1; b < f; b += 1) {
      const N = v ? m + h / v * b : m + Math.round(h * b / f);
      N <= p || N >= m + h || N > s || (u.push({
        frame: N,
        pct: Math.min(100, N / i * 100),
        label: "",
        isMajor: !1
      }), p = N);
    }
  }
  return u;
}
function Si(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const l = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), v = 0.2 + (0.45 * l + 0.3 * h);
    s.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return s;
}
const Ii = 220, zn = 750, Hn = 864e5, Wn = 9e4, Zn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ca = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Xa = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function cn(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function ji(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function us(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function ms(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Ti(e, n) {
  if (ms(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Zn[cn(e) % Zn.length];
}
function Un(e) {
  return ms(e) ? ea[e].colorHex : ca[cn(e) % ca.length];
}
const Ei = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, $i = {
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
}, _i = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]);
function Di(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a) return null;
  const s = n ? Ei.exec(n) : null, i = s ? s[1] : null, o = $i[a];
  if (o)
    return i ?? o;
  if (!_i.has(a))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function an(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Fi(e, n, a) {
  const s = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, i = (e ?? "").replace(/\s+/g, " ").trim();
  if (i && /[\u4e00-\u9fff]/.test(i)) {
    const o = i.split(/[。；;\n]/)[0]?.trim() || i;
    return an(o, 16);
  }
  if (a && s[a]) return s[a];
  if (i && s[i]) return s[i];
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
function Ri(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, l) => us(o.botId, l.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const l = cn(o.botId) % ca.length;
    let h = o.colorHex;
    for (let v = 0; v < ca.length; v++) {
      const f = ca[(l + v) % ca.length];
      if (!a.has(f)) {
        h = f;
        break;
      }
    }
    a.add(h), s.set(o.botId, h);
  }
  return e.map((o) => {
    const l = s.get(o.botId) ?? o.colorHex;
    return l === o.colorHex ? o : { ...o, colorHex: l };
  });
}
function Ai(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Pi(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Ai(a.botId)}`
  });
}
function ya(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  e.forEach((s, i) => {
    const o = n.get(s.targetAnchor) ?? [];
    o.push(i), n.set(s.targetAnchor, o);
  });
  const a = e.map((s) => s);
  for (const s of n.values()) {
    if (s.length < 2) continue;
    s.sort(
      (o, l) => us(e[o].botId, e[l].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const l = e[s[o]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let h = o + 1; h < s.length; h++) {
        const v = e[s[h]].relativeOffset;
        if (!v || Math.abs(l.x - v.x) < 0.16 && Math.abs(l.y - v.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, l) => {
      const h = Xa[l % Xa.length], v = Math.floor(l / Xa.length), f = Math.min(0.92, Math.max(0.08, h.x + v * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Pi(Ri(a));
}
const Oi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function nn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Li(e, n, a, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return nn(360 + n * 110 + o * 80, 555 + l * 24, a, s);
  const h = Oi[e] ?? { x: 480 + n * 90, y: 260 };
  return nn(h.x + (o - 0.5) * 90, h.y + (l - 0.5) * 40, a, s);
}
function Bi(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), l = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const h = e.getBoundingClientRect(), v = l.getBoundingClientRect();
      if (v.width > 0 && v.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = v.left - h.left + v.width * f, m = v.top - h.top + v.height * u;
        return nn(p, m, s, i);
      }
    }
  }
  return Li(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function hs(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function zi(e, n, a) {
  const s = ya(
    e.filter((f) => hs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, h = Math.max(24, l - 88), v = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Bi(n, u, f, o, l);
    for (let b = 0; b < 6 && v.some(
      ($) => Math.abs($.point.x - p) < 156 && Math.abs($.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: { x: p, y: m } });
  }
  return v;
}
function Zr(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return ya(a);
  if (a.length === 0) return ya(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return ya(Array.from(i.values()));
}
function Hi(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Ur(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), l = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const m of p.clips)
      l.set(m.id, m);
  const h = Hi(n.tracks);
  for (const p of n.tracks) {
    const m = o.get(p.id), b = h.get(p.id) ?? "V1", N = `track:${b}`;
    m || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: N,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of p.clips) {
      const $ = l.get(y.id);
      if (p.kind === "subtitle") {
        const L = new Map(
          ($?.subtitleCues ?? []).map((I) => [I.id, I])
        );
        for (const I of y.subtitleCues) {
          const Z = L.get(I.id);
          (!$ || !Z || I.text !== Z.text || JSON.stringify(I.range) !== JSON.stringify(Z.range)) && (s[I.id] = i++, a.push({
            targetId: I.id,
            targetAnchor: `clip:${I.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!$) {
        s[y.id] = i++;
        const L = an(y.name, 10);
        p.kind === "audio" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${L}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${L}`
        }) : a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${L}`
        });
        continue;
      }
      const A = JSON.stringify(y.transitionIn) !== JSON.stringify($.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify($.transitionOut), J = JSON.stringify(y.motion3D) !== JSON.stringify($.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify($.metadata?.commercialMotion), G = JSON.stringify(y.timelineStart) !== JSON.stringify($.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify($.sourceRange);
      (A || J || G) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: A || J ? "edit-export-bot" : "director-bot",
        actionBubbleZh: A ? "添加转场动效" : J ? "应用动效参数" : `调整 ${an(y.name, 10)}`
      }));
    }
  }
  const v = /* @__PURE__ */ new Map();
  for (const p of e.nodeGraphs)
    for (const m of p.nodes)
      (m.kind === "color_grade" || m.kind === "lut_3d") && v.set(`${p.id}:${m.id}`, m.params);
  let f = !1, u = "更新调色";
  for (const p of n.nodeGraphs)
    for (const m of p.nodes) {
      if (m.kind !== "color_grade" && m.kind !== "lut_3d") continue;
      const b = v.get(`${p.id}:${m.id}`);
      if (JSON.stringify(b) !== JSON.stringify(m.params) && (f = !0, m.kind === "color_grade")) {
        const N = Number(m.params.temperature ?? 0), y = Number(b?.temperature ?? 0);
        N > y ? u = "应用暖色调" : N < y ? u = "应用冷色调" : u = "调整调色参数";
      }
    }
  return f && (s["zone:pro_inspector"] = i++, a.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: u
  })), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && a.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), a.length === 0 ? null : { steps: a, enteringTargets: s };
}
function Vn(e, n, a, s) {
  const i = s?.find((l) => l.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : ea[n].displayNameZh;
}
class Vr {
  constructor(n, a) {
    this.onChange = n, this.reducedMotionOverride = a;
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
  syncLiveState(n, a = !0) {
    this.disposed || (this.teamLiveStatus = n.teamLiveStatus, this.roomMessages = n.roomMessages, n.discoveredBots && (this.discoveredBots = n.discoveredBots), this.recompute(Date.now(), a));
  }
  startChoreography(n, a, s = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.clearChoreoTimer(), this.isReducedMotion()) {
      this.activeChoreo = null, this.recompute(Date.now(), s);
      return;
    }
    const i = Date.now();
    this.activeChoreo = {
      steps: n.steps,
      enteringTargets: n.enteringTargets,
      actor: a,
      stepIndex: 0,
      phase: n.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, s);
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
    const a = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(a, !0);
  }
  reset(n = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [];
    const a = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, n && a && this.onChange();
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
    const a = n.phase === "stepping" ? Ii : zn;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const s = this.activeChoreo, i = Date.now();
      if (s.phase === "stepping") {
        if (s.stepIndex + 1 < s.steps.length) {
          s.stepIndex += 1, this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        s.phase = "dwelling", this.scheduleNextChoreoTick(), this.recompute(i, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(i, !0);
    }, a);
  }
  buildWorkingCursors(n) {
    const a = /* @__PURE__ */ new Map();
    for (const l of this.roomMessages)
      l.senderType === "bot" && a.set(l.senderId, l);
    const s = /* @__PURE__ */ new Map();
    for (const l of this.teamLiveStatus)
      s.set(l.botId, l);
    const i = new Map(
      this.discoveredBots.map((l) => [l.botId, l])
    ), o = [];
    for (const [l, h] of a.entries()) {
      const v = s.get(l);
      if (v && v.state !== "working") continue;
      const f = h.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((D) => D.kind === "tool" && D.state === "running"), b = [...p].reverse().find((D) => D.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, $ = Di(N, y);
      if (!$) continue;
      const A = ji(h);
      if (A === void 0) continue;
      const J = Math.min(A, n);
      if (!v && n - J > Wn) continue;
      const G = i.get(l), L = G ? `${G.role ?? ""} ${G.displayName}` : void 0, I = Ti(l, L), Z = v?.state === "working";
      o.push({
        botId: l,
        role: I,
        displayNameZh: Vn(
          l,
          I,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Un(l),
        status: "working",
        targetAnchor: $,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Fi(y, I, N),
        updatedAtIso: Z ? new Date(n).toISOString() : new Date(J).toISOString(),
        ttlMs: Z ? Hn : Wn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", l = a.actor?.botId, h = a.actor?.bots ?? this.discoveredBots, v = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const m = a.steps[p];
      f.set(m.role, m);
    }
    const u = [];
    for (const [p, m] of f.entries()) {
      const b = !!l && l !== "bot" && (p === v || f.size === 1), N = b ? l : p, y = Vn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: Un(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? zn : Hn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const l = ya(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, v = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = l, this.cachedEnteringTargets = h, a && v && this.onChange();
  }
}
const ps = "ovs.workbench.layout.v1", fs = 356, Yt = 304, Wi = 580, bs = 312, Qt = 240, Zi = 540, gs = 260, Ja = 168, Ui = 52, Na = 8, vs = 42, Vi = 360, Ki = 260, qi = 300, xs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ut(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function ys(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Xi(e, n, a) {
  const s = (n ? Na : 0) + (a ? Na : 0), l = (n ? Yt : 0) + (a ? Qt : vs) + s, h = Math.min(
    Vi,
    Math.max(Ki, e - l)
  );
  return e < 480 ? Math.min(h, Math.max(180, Math.floor(e * 0.45))) : h;
}
function Ga(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, l = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, v = (l ? Na : 0) + (h ? Na : 0), f = Xi(
    i,
    l,
    h
  ), u = Math.max(
    180,
    Math.min(Wi, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(Zi, Math.floor(i * 0.4))
  );
  let m, b, N, y, $, A;
  if (l && h) {
    const ae = Math.max(
      0,
      Math.floor(i - v - f)
    ), ie = Math.min(Yt, u), C = Math.min(Qt, p);
    m = ut(a.leftHubWidth, ie, u), b = ut(
      a.rightDrawerWidth,
      C,
      p
    );
    let T = m + b - ae;
    if (T > 0) {
      const U = Math.max(0, b - C), H = Math.min(T, U);
      b -= H, T -= H;
    }
    if (T > 0) {
      const U = Math.max(0, m - ie), H = Math.min(T, U);
      m -= H, T -= H;
    }
    if (T > 0) {
      const U = Math.min(T, Math.max(0, b - 160));
      b -= U, T -= U;
    }
    if (T > 0) {
      const U = Math.min(T, Math.max(0, m - 180));
      m -= U, T -= U;
    }
    if (T > 0) {
      const U = Math.min(T, b);
      b -= U, T -= U, m = Math.max(0, m - T);
    }
    const Q = Math.max(
      0,
      Math.floor(i - b - v - f)
    ), z = Math.max(
      0,
      Math.floor(i - m - v - f)
    );
    y = Math.max(m, Math.min(u, Q)), N = Math.min(Yt, y), A = Math.max(b, Math.min(p, z)), $ = Math.min(Qt, A);
  } else if (l) {
    const ae = Math.max(
      0,
      Math.floor(
        i - vs - v - f
      )
    );
    y = Math.max(
      Math.min(Yt, ae),
      Math.min(u, ae)
    ), N = Math.min(Yt, y), m = ut(a.leftHubWidth, N, y), A = p, $ = Math.min(Qt, A), b = ut(a.rightDrawerWidth, $, A);
  } else if (h) {
    const ae = Math.max(
      0,
      Math.floor(i - v - f)
    );
    A = Math.max(
      Math.min(Qt, ae),
      Math.min(p, ae)
    ), $ = Math.min(Qt, A), b = ut(a.rightDrawerWidth, $, A), y = u, N = Math.min(Yt, y), m = ut(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Yt, y), m = ut(a.leftHubWidth, N, y), A = p, $ = Math.min(Qt, A), b = ut(a.rightDrawerWidth, $, A);
  const J = Ui + Na, G = Math.max(
    0,
    Math.floor(o - J - Ja)
  ), L = Math.min(
    qi,
    G
  ), I = Math.max(
    Ja,
    Math.floor(o - J - L)
  ), Z = Math.min(Ja, I), D = ut(
    a.timelineHeight,
    Z,
    I
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: D,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: $,
      rightMax: A,
      timelineMin: Z,
      timelineMax: I
    }
  };
}
function Ji() {
  const e = {
    leftHubWidth: fs,
    rightDrawerWidth: bs,
    timelineHeight: gs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(ps);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, h = ys(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: l,
      trackDensity: h
    };
  } catch {
    return e;
  }
}
function Gi(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ps,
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
function Kn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Kr(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => Ji()
  ), [l, h] = d.useState(() => Kn()), [v, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const H = () => {
      const K = e.current?.getBoundingClientRect(), he = Kn(), ee = K && Number.isFinite(K.width) && K.width > 0 ? Math.round(K.width) : he.width, be = K && Number.isFinite(K.height) && K.height > 0 ? Math.round(K.height) : he.height;
      h(
        (de) => de.width === ee && de.height === be ? de : { width: ee, height: be }
      );
    };
    H(), window.addEventListener("resize", H);
    let F = null;
    return typeof ResizeObserver < "u" && e.current && (F = new ResizeObserver((q) => {
      const K = q[0];
      if (!K) return;
      const { width: he, height: ee } = K.contentRect;
      if (he > 0 && ee > 0) {
        const be = Math.round(he), de = Math.round(ee);
        h(
          (je) => je.width === be && je.height === de ? je : { width: be, height: de }
        );
      }
    }), F.observe(e.current)), () => {
      window.removeEventListener("resize", H), F?.disconnect();
    };
  }, [e]);
  const m = d.useMemo(
    () => Ga(
      l.width,
      l.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: a, rightDrawerOpen: s }
    ),
    [
      l.width,
      l.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      a,
      s
    ]
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: $ } = m, A = i.trackDensity, J = xs[A], G = d.useCallback(
    (H) => {
      o((F) => {
        const q = H(F);
        return Gi(q), q;
      });
    },
    []
  ), L = d.useCallback(
    (H) => {
      Number.isFinite(H) && G((F) => {
        const q = Ga(
          l.width,
          l.height,
          {
            leftHubWidth: F.leftHubWidth,
            rightDrawerWidth: F.rightDrawerWidth,
            timelineHeight: F.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), K = ut(
          H,
          q.bounds.leftMin,
          q.bounds.leftMax
        ), he = a && s && F.rightDrawerWidth > q.rightDrawerWidth ? q.rightDrawerWidth : F.rightDrawerWidth;
        return F.leftHubWidth === K && F.rightDrawerWidth === he ? F : { ...F, leftHubWidth: K, rightDrawerWidth: he };
      });
    },
    [l.width, l.height, a, s, G]
  ), I = d.useCallback(() => {
    L(fs);
  }, [L]), Z = d.useCallback(
    (H) => {
      Number.isFinite(H) && G((F) => {
        const q = Ga(
          l.width,
          l.height,
          {
            leftHubWidth: F.leftHubWidth,
            rightDrawerWidth: F.rightDrawerWidth,
            timelineHeight: F.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), K = ut(
          H,
          q.bounds.rightMin,
          q.bounds.rightMax
        ), he = a && s && F.leftHubWidth > q.leftHubWidth ? q.leftHubWidth : F.leftHubWidth;
        return F.rightDrawerWidth === K && F.leftHubWidth === he ? F : { ...F, leftHubWidth: he, rightDrawerWidth: K };
      });
    },
    [l.width, l.height, a, s, G]
  ), D = d.useCallback(() => {
    Z(bs);
  }, [Z]), ae = d.useCallback(
    (H) => {
      if (!Number.isFinite(H)) return;
      const F = ut(
        H,
        b.timelineMin,
        b.timelineMax
      );
      G(
        (q) => q.timelineHeight === F ? q : { ...q, timelineHeight: F }
      );
    },
    [b.timelineMin, b.timelineMax, G]
  ), ie = d.useCallback(() => {
    const H = ut(
      gs,
      b.timelineMin,
      b.timelineMax
    );
    G((F) => ({ ...F, timelineHeight: H }));
  }, [b.timelineMin, b.timelineMax, G]), C = d.useCallback(
    (H) => {
      ys(H) && G(
        (F) => F.trackDensity === H ? F : { ...F, trackDensity: H }
      );
    },
    [G]
  ), T = d.useCallback(() => {
    f((H) => H === "preview" ? "none" : "preview");
  }, []), Q = d.useCallback(() => {
    f((H) => H === "timeline" ? "none" : "timeline");
  }, []), z = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${$}px`,
      "--aio-track-row-height": `${J}px`
    }),
    [N, y, $, J]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: $,
    trackDensity: A,
    trackRowHeight: J,
    bounds: b,
    expandedZone: v,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: L,
    resetLeftHubWidth: I,
    setRightDrawerWidth: Z,
    resetRightDrawerWidth: D,
    setTimelineHeight: ae,
    resetTimelineHeight: ie,
    setTrackDensity: C,
    toggleExpandPreview: T,
    toggleExpandTimeline: Q,
    restoreExpandedZone: z,
    setIsResizing: p
  };
}
const Yi = 16;
function qr({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: l = !1,
  stepPx: h = Yi,
  title: v,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), $ = d.useRef(null), A = d.useRef({
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  });
  A.current = {
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  };
  const J = d.useCallback(() => {
    const I = y.current;
    if (I) {
      if (y.current = null, $.current = null, I.cleanup(), I.captureElement && typeof I.captureElement.releasePointerCapture == "function")
        try {
          I.captureElement.releasePointerCapture(I.pointerId);
        } catch {
        }
      N(!1), A.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    J();
  }, [J]);
  const G = (I) => {
    if (typeof I.button == "number" && I.button !== 0) return;
    I.preventDefault(), I.stopPropagation(), J();
    const Z = I.currentTarget, D = I.pointerId;
    if ($.current = D, typeof Z.setPointerCapture == "function")
      try {
        Z.setPointerCapture(D);
      } catch {
      }
    const ae = n === "vertical" ? I.clientX : I.clientY, ie = s, C = (Q) => {
      const z = Q;
      if ($.current !== null && typeof z.pointerId == "number" && z.pointerId !== $.current)
        return;
      const U = A.current, H = U.orientation === "vertical" ? z.clientX : z.clientY;
      if (!Number.isFinite(H)) return;
      const F = H - ae, q = U.reverseDelta ? -F : F, K = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(ie + q))
      );
      U.onResize(K);
    }, T = (Q) => {
      Q.type !== "blur" && $.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== $.current || J();
    };
    typeof window < "u" && (window.addEventListener("pointermove", C), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), y.current = {
      startPos: ae,
      startValue: ie,
      pointerId: I.pointerId,
      captureElement: Z,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, N(!0), f?.();
  }, L = (I) => {
    let Z = 0;
    if (n === "vertical" ? I.key === "ArrowRight" ? Z = 1 : I.key === "ArrowLeft" && (Z = -1) : I.key === "ArrowDown" ? Z = 1 : I.key === "ArrowUp" && (Z = -1), Z === 0) return;
    I.preventDefault();
    const D = (l ? -Z : Z) * h, ae = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + D))
    );
    u(ae);
  };
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": a,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, o),
      "aria-valuenow": Math.round(s),
      tabIndex: 0,
      title: v ?? a,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: G,
      onKeyDown: L,
      onDoubleClick: (I) => {
        I.preventDefault(), I.stopPropagation(), m();
      }
    }
  );
}
function Qi(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function er(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = a?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : l === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function tr(e, n) {
  const a = n?.status ?? "not_connected", s = n?.branch ? ` · ${n.branch}` : "", i = n?.pendingChangeSummary?.length ?? 0;
  switch (a) {
    case "bound_clean":
      return {
        label: `GitHub${s || (e === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${s} · ${i}` : `GitHub${s || (e === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Xr({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: h,
  orcaHostProbe: v,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: p = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: N,
  systemPopoverOpen: y,
  onRenameProject: $,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: J,
  onToggleSplitCompare: G,
  onTogglePluginProposals: L,
  onOpenExportModal: I,
  onToggleLocale: Z,
  onToggleSystemPopover: D
}) {
  const [ae, ie] = d.useState(!1), [C, T] = d.useState(e), Q = () => {
    ie(!1);
    const q = C.trim();
    q && q !== e ? $(q) : T(e);
  }, z = Qi(v, h), U = er(
    n,
    v,
    h,
    f,
    u,
    p
  ), H = tr(n, m), F = u + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ae ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: C,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (q) => T(q.target.value),
              onBlur: Q,
              onKeyDown: (q) => {
                q.key === "Enter" && Q(), q.key === "Escape" && (T(e), ie(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: n === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                T(e), ie(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: e })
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsxs("span", { children: [
                  s ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${l ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": l,
              "aria-haspopup": "dialog",
              onClick: L,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${F})` : `Proposals / Needs Me (${F})` })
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
              onClick: G,
              children: n === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: I,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: D,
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
              className: `aio-pill-btn ${b ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": b,
              "aria-haspopup": "dialog",
              onClick: A,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: U })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              onClick: J,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${H.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: H.label })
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
              onClick: I,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": n === "zh-CN" ? "切换语言" : "Switch language",
              onClick: Z,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: D,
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
}
function Jr({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, l] = d.useState(
    () => s ?? Date.now()
  ), [h, v] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    l(Date.now());
    const m = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [s, a, e]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const m = () => v((N) => N + 1);
    window.addEventListener("resize", m);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [e, a]);
  const p = d.useMemo(
    () => a ? [] : zi(e, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, f, n, h, a]
  );
  return a || p.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
      children: p.map(({ bot: m, point: b }) => /* @__PURE__ */ t.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${m.status}`,
          "data-testid": `bot-cursor-${m.botId}`,
          "data-bot-role": m.role,
          "data-target-anchor": m.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${b.x}px, ${b.y}px, 0)`,
            transition: u ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
            willChange: u ? "auto" : "transform"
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
                    fill: m.colorHex,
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
                  background: m.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: m.displayNameZh }),
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: m.actionBubbleZh })
                ]
              }
            )
          ]
        },
        m.botId
      ))
    }
  );
}
const ar = 8, va = 0.05, nr = 184;
function qn(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (v) => {
    n && e.onMove(v);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", h), e.windowTarget.removeEventListener("pointercancel", l), e.windowTarget.removeEventListener("blur", l), e.windowTarget.removeEventListener("lostpointercapture", l), e.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (n) {
      n = !1, o();
      try {
        e.onAbort();
      } finally {
        s();
      }
    }
  }, h = () => {
    if (n) {
      n = !1, o();
      try {
        e.onCommit();
      } catch (v) {
        e.onCommitError?.(v);
      } finally {
        s();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", h), e.windowTarget.addEventListener("pointercancel", l), e.windowTarget.addEventListener("blur", l), e.windowTarget.addEventListener("lostpointercapture", l), e.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => n,
    dispose: () => {
      l();
    }
  };
}
function sr() {
  let e = !1;
  return {
    open: () => {
      e = !1;
    },
    handleKeyDown: (n, a, s) => n === "Enter" ? e ? !1 : (e = !0, a(), !0) : n === "Escape" ? e ? !1 : (e = !0, s(), !0) : !1,
    handleExplicitSave: (n) => e ? !1 : (e = !0, n(), !0),
    handleBlur: (n, a) => e || n ? !1 : (e = !0, a(), !0)
  };
}
function ir(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function rr(e, n) {
  const a = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, s = /* @__PURE__ */ new Map();
  for (const i of e) {
    a[i.kind] += 1;
    const o = a[i.kind];
    if (i.kind === "video") {
      const l = `V${o}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? o === 1 ? "V1 主画面" : `${l} 叠加画面` : `${l} Video`
      });
    } else if (i.kind === "take-candidates") {
      const l = `T${o}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 候选镜头` : `${l} Takes`
      });
    } else if (i.kind === "audio") {
      const l = `A${o}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((h) => h.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
      });
    } else {
      const l = `S${o}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 字幕` : `${l} Captions`
      });
    }
  }
  return s;
}
function or(e) {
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
function lr(e, n) {
  const a = Math.max(1, Vt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const l = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function cr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Xn(e) {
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
function Gr({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: l,
  botPresence: h,
  botActions: v,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: y,
  onSplitAtPlayhead: $,
  onSplitClipAtFrame: A,
  onMoveClip: J,
  onTrimClip: G,
  onRippleDeleteClip: L,
  onCloseTrackGaps: I,
  onSnapCutsToBeats: Z,
  onToggleTrackSolo: D,
  onToggleTrackMute: ae,
  onToggleTrackLock: ie,
  onAddVideoTrack: C,
  onAddAudioTrack: T,
  onInsertMediaClip: Q,
  onUpsertSubtitleCue: z,
  onUndo: U,
  onRedo: H,
  onBeginTimelineTransaction: F,
  onEndTimelineTransaction: q,
  trackDensity: K,
  onChangeTrackDensity: he,
  isExpanded: ee = !1,
  onToggleExpand: be
}) {
  const [de, je] = d.useState("select"), [gt, R] = d.useState(!0), [V, pe] = d.useState(1), [Ft, qt] = d.useState("standard"), Rt = K ?? Ft, ta = d.useCallback(
    (c) => {
      he ? he(c) : qt(c);
    },
    [he]
  ), it = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const w = Math.max(oa, Math.min(la, c)), k = Math.round(w / va) * va, M = Math.max(oa, Math.min(la, k));
    return Number(M.toFixed(2));
  }, []), [vt, At] = d.useState(!1), [Te, Ae] = d.useState(null), [we, Xe] = d.useState(
    null
  ), [Oe, Le] = d.useState(null), [Je, Ce] = d.useState(null), [xt, Wt] = d.useState(null), [It, Pt] = d.useState(
    () => b ?? Date.now()
  ), Pe = d.useRef(null), yt = d.useRef(null), jt = d.useRef(null), Ee = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), mt = d.useRef(null), rt = d.useRef(null), Be = d.useRef(null);
  Be.current = Oe;
  const ze = d.useRef(null);
  ze.current = Je;
  const re = d.useRef(
    sr()
  ), le = d.useRef(null), Tt = d.useRef(null), Ne = b ?? It;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Pt(Date.now());
    const c = setInterval(() => {
      Pt(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, h]), d.useEffect(() => () => {
    le.current?.dispose(), le.current = null, mt.current && clearTimeout(mt.current), rt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(rt.current);
  }, []);
  const fe = d.useCallback((c) => {
    Wt(c), mt.current && clearTimeout(mt.current), mt.current = setTimeout(() => {
      Wt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      Tt.current = null;
      return;
    }
    m !== Tt.current && (Tt.current = m, fe(m));
  }, [m, fe]);
  const Y = s.settings.fps, Ge = wi(s, 15), ue = V < 1 ? Math.max(Ge, Math.round(Ge / V)) : Ge, Et = d.useMemo(
    () => i.reduce((c, w) => c + w.clips.length, 0),
    [i]
  ) === 0, Nt = d.useMemo(
    () => rr(i, a),
    [i, a]
  ), kt = d.useMemo(() => Ci(s), [s]), He = d.useMemo(
    () => kt.filter((c) => c.isDownbeat).map((c) => c.frame),
    [kt]
  ), ot = d.useMemo(
    () => Os(s),
    [s]
  ), Ye = d.useMemo(
    () => Mi(ue, Y, V),
    [ue, Y, V]
  ), We = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  Ee.current = { zoom: V, displayTotalFrames: ue, playheadPct: We };
  const ht = d.useCallback(
    (c, w) => {
      const k = c.getBoundingClientRect(), M = Pe.current?.getBoundingClientRect() ?? null, O = c.scrollLeft, W = c.clientWidth > 0 ? c.clientWidth : k.width, B = M && M.width > 0 ? Math.max(0, M.left - k.left + O) : nr, j = M && M.width > 0 ? M.width : c.scrollWidth > B ? c.scrollWidth - B : W > B ? Math.max(
        1,
        (w > 1 ? W * w : W) - B
      ) : 0, ne = c.scrollWidth > W ? c.scrollWidth - W : w > 1 && W > 0 ? Math.max(0, Math.round(W * w) - W) : 0;
      return {
        scrollRect: k,
        rulerRect: M,
        oldScrollLeft: O,
        viewportWidth: W,
        gutterWidth: B,
        trackWidth: j,
        maxScrollLeft: ne
      };
    },
    []
  ), Xt = d.useCallback(
    (c) => {
      const w = yt.current;
      if (!w) return;
      const k = Ee.current, M = ht(w, k.zoom);
      if (M.trackWidth <= 0) return;
      let O;
      if (typeof c == "number" && Number.isFinite(c))
        O = c;
      else {
        const ne = M.scrollRect.left + M.gutterWidth - M.oldScrollLeft + k.playheadPct / 100 * M.trackWidth, ve = M.scrollRect.left + M.gutterWidth, Ue = M.scrollRect.left + M.viewportWidth;
        ne >= ve && ne <= Ue ? O = ne : O = ve + Math.max(0, Ue - ve) / 2;
      }
      const W = O - M.scrollRect.left - M.gutterWidth, j = (M.oldScrollLeft + W) / M.trackWidth * Math.max(1, k.displayTotalFrames);
      jt.current = {
        anchorFrame: j,
        anchorViewportOffset: W,
        gutterWidth: M.gutterWidth
      };
    },
    [ht]
  ), Ot = d.useCallback(
    (c, w) => {
      jt.current || Xt(w), pe((k) => {
        const M = typeof c == "function" ? c(k) : c;
        return it(M);
      });
    },
    [Xt, it]
  );
  d.useLayoutEffect(() => {
    const c = jt.current;
    if (!c) return;
    jt.current = null;
    const w = yt.current;
    if (!w) return;
    const k = ht(w, V);
    if (k.trackWidth <= 0) return;
    const O = c.anchorFrame / Math.max(1, ue) * k.trackWidth - c.anchorViewportOffset, W = Math.max(
      0,
      Math.min(k.maxScrollLeft, Math.round(O))
    );
    w.scrollLeft = W;
  }, [V, ue, ht]), d.useEffect(() => {
    const c = yt.current;
    if (!c) return;
    const w = (k) => {
      if (!(k.ctrlKey || k.metaKey)) return;
      k.preventDefault();
      const M = k.deltaY < 0, O = M ? 1.2 : 1 / 1.2;
      Ot((W) => {
        let B = it(W * O);
        return M && B <= W && W < la ? B = it(W + va) : !M && B >= W && W > oa && (B = it(W - va)), B;
      }, k.clientX);
    };
    return c.addEventListener("wheel", w, { passive: !1 }), () => {
      c.removeEventListener("wheel", w);
    };
  }, [it, Ot]);
  const Lt = d.useCallback(
    (c) => {
      const w = c && c > 0 ? c : Pe.current?.getBoundingClientRect().width || 960, k = Math.max(1, ue / Math.max(1, Y));
      return Math.max(10, w / k);
    },
    [ue, Y]
  ), lt = d.useCallback(
    (c) => {
      const w = [];
      for (const k of i)
        for (const M of k.clips) {
          if (c && M.id === c) continue;
          const O = M.timelineStart.value, W = O + Vt(M, Y);
          w.push(O, W);
        }
      return w;
    },
    [i, Y]
  ), pt = d.useCallback(
    (c, w) => Ls({
      rawFrame: c,
      snappingEnabled: gt,
      snapTolerancePx: ar,
      zoomPxPerSec: Lt(w?.laneWidthPx),
      fps: Y,
      playheadFrame: w?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: lt(w?.excludeClipId),
      downbeatFrames: He
    }),
    [
      gt,
      Lt,
      Y,
      o.value,
      lt,
      He
    ]
  ), me = d.useCallback(
    (c) => c ? i.find((w) => w.clips.some((k) => k.id === c)) ?? null : null,
    [i]
  ), Me = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const k = Nt.get(c.id)?.shortLabel ?? c.name;
      return fe(
        a === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Nt, fe, a]
  ), ct = d.useCallback(() => {
    if (!l) return;
    const c = me(l);
    Me(c) || $(l);
  }, [l, me, Me, $]), Qe = d.useCallback(() => {
    if (!l || !L) return;
    const c = me(l);
    Me(c) || (L(l), fe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    L,
    me,
    Me,
    fe,
    a
  ]), Bt = d.useCallback(() => {
    const c = me(l), w = c && c.kind === "video" ? c : i.find((k) => k.kind === "video") ?? i[0];
    w && (Me(w) || I(w.id));
  }, [l, me, i, Me, I]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (w) => {
      if (ir(w.target)) return;
      const k = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && k === "b") {
        w.preventDefault(), ct();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && k === "z") {
          w.preventDefault(), pe(1);
          return;
        }
        if (k === "a" || k === "v") {
          w.preventDefault(), je("select"), Ae(null);
          return;
        }
        if (k === "b") {
          w.preventDefault(), je("blade");
          return;
        }
        if (k === "n") {
          w.preventDefault(), R((M) => !M);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && l && L && (w.preventDefault(), Qe());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    ct,
    Qe,
    l,
    L
  ]);
  const g = d.useCallback(
    (c, w) => {
      const k = Math.max(1, w.width), M = Math.min(1, Math.max(0, (c - w.left) / k)), O = Math.min(Ge, Math.round(M * ue)), W = pt(O, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      Xe(W.guideFrame), y(St(W.frame, Y));
    },
    [Ge, ue, pt, y, Y]
  ), _ = (c) => {
    if (c.button !== 0) return;
    const w = Pe.current;
    if (!w) return;
    c.preventDefault(), le.current?.dispose(), le.current = null;
    let k = null;
    const M = () => {
      rt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(rt.current), rt.current = null), k = null;
    }, O = () => {
      rt.current = null, !(k === null || !Pe.current) && (g(k, Pe.current.getBoundingClientRect()), k = null);
    }, W = qn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: F,
      onEndTransaction: () => {
        le.current = null, q?.();
      },
      onMove: (B) => {
        k = B.clientX, typeof requestAnimationFrame == "function" ? rt.current === null && (rt.current = requestAnimationFrame(O)) : O();
      },
      onCommit: () => {
        const B = k;
        M(), B !== null && Pe.current && g(B, Pe.current.getBoundingClientRect()), Xe(null);
      },
      onAbort: () => {
        M(), Xe(null);
      },
      onCommitError: (B) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", B);
      }
    });
    le.current = W;
    try {
      const B = w.getBoundingClientRect();
      g(c.clientX, B);
    } catch (B) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", B), W.dispose();
    }
  }, X = (c, w, k, M) => {
    if (c.button !== 0 || de === "blade" && w === "move" || (c.stopPropagation(), Me(k))) return;
    le.current?.dispose(), le.current = null;
    const W = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), B = Math.max(1, W?.width ?? 960), j = M.timelineStart.value, ne = Math.max(1, Vt(M, Y)), ve = j + ne, Ue = Math.max(0, M.sourceRange.startTime.value), wt = lr(M, Y);
    let _e = 0, ke;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const S of k.clips) {
        if (S.id === M.id) continue;
        const E = S.timelineStart.value, ye = E + Vt(S, Y);
        ye <= j && ye > _e && (_e = ye), E >= ve && (ke === void 0 || E < ke) && (ke = E);
      }
    N(M.id);
    const De = {
      kind: w,
      clipId: M.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: c.clientX,
      origStartFrame: j,
      origDurationFrames: ne,
      origSourceInFrame: Ue,
      mediaDurationFrames: wt,
      minNeighborStartFrame: _e,
      maxNeighborEndFrame: ke,
      laneWidthPx: B,
      currentStartFrame: j,
      currentDurationFrames: ne,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    Le(De), Be.current = De;
    const tt = (S) => {
      const E = Be.current;
      if (!E) return;
      const ye = S.clientX - E.startClientX, at = Math.round(ye / E.laneWidthPx * ue);
      if (E.kind === "move") {
        const _t = Math.max(0, E.origStartFrame + at), Ct = pt(_t, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        });
        Xe(Ct.guideFrame);
        let nt = E.targetTrackId, st = E.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ca = document.elementsFromPoint(
            S.clientX,
            S.clientY
          );
          for (const Ma of Ca) {
            const ua = Ma.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ua) {
              const Ve = i.find((Sa) => Sa.id === ua);
              Ve && (nt = Ve.id, st = Ve.kind);
              break;
            }
          }
        }
        const Dt = {
          ...E,
          currentStartFrame: Ct.frame,
          targetTrackId: nt,
          targetTrackKind: st,
          deltaFrames: Ct.frame - E.origStartFrame
        };
        Be.current = Dt, Le(Dt);
      } else if (E.kind === "trim-in") {
        const _t = E.origStartFrame + at, Ct = pt(_t, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        }), nt = Tn({
          edge: "in",
          currentStartFrame: E.origStartFrame,
          currentEndFrame: E.origStartFrame + E.origDurationFrames,
          currentSourceInFrame: E.origSourceInFrame,
          currentSourceOutFrame: E.origSourceInFrame + E.origDurationFrames,
          mediaDurationFrames: E.mediaDurationFrames,
          requestedFrame: Ct.frame,
          fps: Y,
          minStartFrame: E.minNeighborStartFrame
        });
        Xe(Ct.snapped ? nt.clampedFrame : null);
        const st = {
          ...E,
          currentStartFrame: nt.nextStartFrame,
          currentDurationFrames: nt.nextEndFrame - nt.nextStartFrame,
          deltaFrames: nt.nextStartFrame - E.origStartFrame
        };
        Be.current = st, Le(st);
      } else {
        const _t = E.origStartFrame + E.origDurationFrames, Ct = _t + at, nt = pt(Ct, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        }), st = Tn({
          edge: "out",
          currentStartFrame: E.origStartFrame,
          currentEndFrame: _t,
          currentSourceInFrame: E.origSourceInFrame,
          currentSourceOutFrame: E.origSourceInFrame + E.origDurationFrames,
          mediaDurationFrames: E.mediaDurationFrames,
          requestedFrame: nt.frame,
          fps: Y,
          maxEndFrame: E.maxNeighborEndFrame
        });
        Xe(nt.snapped ? st.clampedFrame : null);
        const Dt = {
          ...E,
          currentDurationFrames: st.nextEndFrame - st.nextStartFrame,
          deltaFrames: st.nextEndFrame - _t
        };
        Be.current = Dt, Le(Dt);
      }
    }, bt = qn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: F,
      onEndTransaction: () => {
        le.current = null, q?.();
      },
      onMove: tt,
      onAbort: () => {
        Be.current = null, Le(null), Xe(null);
      },
      onCommit: () => {
        const S = Be.current;
        if (Be.current = null, Le(null), Xe(null), !!S)
          if (S.kind === "move") {
            const E = i.find(
              (ye) => ye.id === S.targetTrackId
            );
            E && E.kind !== S.sourceTrackKind ? fe(
              a === "zh-CN" ? `「${Xn(S.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${S.sourceTrackKind} clip onto ${E.kind} track`
            ) : E && E.locked ? Me(E) : J && (S.currentStartFrame !== S.origStartFrame || S.targetTrackId !== S.sourceTrackId) && J(
              S.clipId,
              S.targetTrackId,
              St(S.currentStartFrame, Y)
            );
          } else S.kind === "trim-in" && G ? S.deltaFrames !== 0 && G(
            S.clipId,
            "in",
            St(S.deltaFrames, Y)
          ) : S.kind === "trim-out" && G && S.deltaFrames !== 0 && G(
            S.clipId,
            "out",
            St(S.deltaFrames, Y)
          );
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", S), fe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = bt;
  }, oe = (c, w) => {
    const k = w.timelineStart.value, M = Math.max(1, Vt(w, Y)), O = k + M, B = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let j;
    if (B && B.width > 0) {
      const Ue = Math.min(
        1,
        Math.max(0, (c.clientX - B.left) / B.width)
      );
      j = Math.round(Ue * ue);
    } else
      j = Math.round(k + M / 2);
    const ne = pt(j, {
      excludeClipId: w.id,
      laneWidthPx: B?.width
    }), ve = jn(Y);
    return M >= ve * 2 ? Math.min(O - ve, Math.max(k + ve, ne.frame)) : Math.min(O - 1, Math.max(k + 1, ne.frame));
  }, Se = (c, w, k) => {
    if (de === "blade") {
      if (c.stopPropagation(), Me(w)) return;
      const M = k.timelineStart.value, O = Math.max(1, Vt(k, Y)), W = M + O, B = jn(Y), j = Te && Te.clipId === k.id ? Te.frame : oe(c, k);
      if (O < B * 2 || j - M < B || W - j < B) {
        fe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${B} 帧` : `Cannot split: both resulting segments must be at least ${B} frames`
        ), Ae(null);
        return;
      }
      A ? A(k.id, j) : (y(St(j, Y)), $(k.id)), Ae(null);
      return;
    }
    N(k.id);
  }, xe = (c, w, k) => {
    if (!Q) return;
    const M = c.kind === "audio" ? "audio" : "video", O = w ? i.find((B) => B.id === w) : (() => {
      const B = i.filter((ne) => ne.kind === M);
      return B.find((ne) => !ne.locked) ?? B[0];
    })();
    if (!O) return;
    if (O.kind !== M) {
      fe(
        a === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Xn(O.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Me(O)) return;
    Q(O.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(Y * 4)),
      mode: "insert"
    });
    const W = Nt.get(O.id);
    fe(
      a === "zh-CN" ? `已将素材插入到 ${W?.shortLabel ?? O.name}` : `Inserted media onto ${W?.shortLabel ?? O.name}`
    );
  }, $e = (c, w) => {
    c.preventDefault();
    const k = c.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const M = JSON.parse(k), O = c.currentTarget.getBoundingClientRect(), W = O.width > 0 ? Math.min(1, Math.max(0, (c.clientX - O.left) / O.width)) : 0, B = Math.round(W * ue);
        xe(M, w.id, B);
      } catch {
      }
  }, Ie = d.useCallback(() => {
    const c = ze.current;
    if (!c || !z) {
      ze.current = null, Ce(null);
      return;
    }
    const w = c.text.trim();
    if (!w) {
      ze.current = null, Ce(null);
      return;
    }
    const k = Math.max(0, Math.round(c.startFrame)), M = Math.max(k + 1, Math.round(c.endFrame));
    ze.current = null, Ce(null), z(c.trackId, c.clipId, {
      id: c.cueId,
      range: In(
        St(k, Y),
        St(M - k, Y)
      ),
      text: w
    });
  }, [z, Y]), zt = d.useCallback(() => {
    ze.current = null, Ce(null);
  }, []), et = (c) => {
    if (Me(c) || !z) return;
    const w = c.clips[0];
    if (!w) return;
    const k = Math.max(0, o.value), M = Math.max(12, Math.round(Y * 2)), O = `cue_custom_${Date.now().toString(36).slice(-5)}`, W = {
      id: O,
      range: In(
        St(k, Y),
        St(M, Y)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    z(c.id, w.id, W), re.current.open();
    const B = {
      trackId: c.id,
      clipId: w.id,
      cueId: O,
      text: W.text,
      startFrame: k,
      endFrame: k + M
    };
    ze.current = B, Ce(B);
  }, dt = h.filter(
    (c) => hs(c, Ne)
  ), Ze = v.slice(-3).reverse(), $t = Ze.length > 0 ? Ze.map((c) => ({
    id: c.id,
    name: ea[c.role].displayNameZh,
    color: ea[c.role].colorHex,
    text: c.summaryZh
  })) : dt.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), ft = (c) => dt.find((w) => w.targetAnchor === c) ?? null, Zt = (c) => {
    const w = Si(c.id, 36), k = w.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((M, O) => {
          const W = Math.max(2, M * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: O * 4 + 0.5,
              y: (14 - W) / 2,
              width: 2.5,
              height: W,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            O
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${de === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": de,
      "data-snapping-enabled": gt ? "true" : "false",
      "data-track-density": Rt,
      style: {
        "--aio-track-row-height": `${xs[Rt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: $t.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : $t.map((c) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: c.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: c.name }),
                /* @__PURE__ */ t.jsx("span", { children: c.text })
              ] }, c.id)) }),
              xt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: xt
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            e && /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn",
                "data-testid": "timeline-import-media-btn",
                onClick: e,
                disabled: n,
                children: n ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ t.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${de === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": de === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    je("select"), Ae(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${de === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": de === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => je("blade"),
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
                onClick: () => R((c) => !c),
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
                disabled: Et || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: ct,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Et || !l || !L,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Qe,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Et,
                onClick: Bt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Et,
                onClick: Z,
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
                disabled: !u || !U,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => U?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !p || !H,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => H?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${vt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": vt,
                onClick: () => At((c) => !c),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: ka(o)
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
                max: Ge,
                step: 1,
                value: o.value,
                onChange: (c) => y(St(Number(c.target.value), Y))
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
                ].map((c) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Rt === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": Rt === c.id,
                    title: `${a === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => ta(c.id),
                    children: a === "zh-CN" ? c.zh : c.en
                  },
                  c.id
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
                  disabled: V <= oa,
                  onClick: () => Ot((c) => Bn(c, "out")),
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
                  min: oa,
                  max: la,
                  step: va,
                  value: V,
                  onChange: (c) => Ot(Number(c.target.value))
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
                  disabled: V >= la,
                  onClick: () => Ot((c) => Bn(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(V * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => pe(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ee,
                title: ee ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => be?.(),
                children: ee ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        vt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ot.map((c) => {
            const w = Da(c.label), k = (c.durationFrames / Math.max(1, Y)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (M) => {
                  M.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: w }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    k,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => xe(c),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        Et && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: yt, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: V > 1 ? `${Math.round(V * 100)}%` : "100%" },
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
                      disabled: !C,
                      onClick: () => C?.(),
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
                      disabled: !T,
                      onClick: () => T?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Pe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ge,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: _,
                    children: [
                      Ye.map((c) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      we !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, we / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${We}%` },
                          title: ka(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const w = Nt.get(c.id), k = w?.anchor ?? `track:${c.id}`, M = w?.shortLabel ?? c.name, O = ft(k), W = Oe !== null && Oe.kind === "move" && Oe.targetTrackId === c.id && Oe.sourceTrackId !== c.id, B = f?.[c.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${W ? "aio-track-drop-target" : ""} ${B !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": k,
                    "data-ovs-choreo-entering": B !== void 0 ? "true" : void 0,
                    style: O || B !== void 0 ? {
                      ...O ? {
                        boxShadow: `inset 0 0 0 1.5px ${O.colorHex}`,
                        background: `${O.colorHex}12`
                      } : {},
                      ...B !== void 0 ? { "--stagger-index": B } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: M }),
                          O && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: O.colorHex },
                              children: O.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && z && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => et(c),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${c.id}`,
                              "aria-pressed": c.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => D?.(c.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${c.id}`,
                              "aria-pressed": c.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => ae(c.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${c.id}`,
                              "aria-pressed": c.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => ie(c.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${c.id}`,
                          onDragOver: (j) => j.preventDefault(),
                          onDrop: (j) => $e(j, c),
                          onMouseLeave: () => {
                            Te?.trackId === c.id && Ae(null);
                          },
                          children: [
                            c.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${c.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            kt.filter((j) => j.isDownbeat).map((j) => {
                              const ne = Math.min(
                                100,
                                j.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${j.id}`
                              );
                            }),
                            we !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, we / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === c.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Te.frame / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${We}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (j) => j.subtitleCues.map((ne) => {
                                const ve = ne.range.startTime.value, Ue = Math.max(1, ne.range.duration.value), wt = ve / Math.max(1, ue) * 100, _e = Math.max(
                                  8,
                                  Ue / Math.max(1, ue) * 100
                                ), ke = Je !== null && Je.cueId === ne.id, De = f?.[ne.id], tt = `clip:${ne.id}`, bt = ft(tt);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${ke ? "aio-subtitle-editing" : ""} ${De !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${ne.id}`,
                                    "data-ovs-target": tt,
                                    "data-ovs-choreo-entering": De !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${wt}%`,
                                      width: `${_e}%`,
                                      opacity: c.muted ? 0.45 : 1,
                                      ...bt ? {
                                        borderColor: bt.colorHex,
                                        boxShadow: `0 0 0 1.5px ${bt.colorHex}`
                                      } : {},
                                      ...De !== void 0 ? { "--stagger-index": De } : {}
                                    },
                                    onClick: () => N(j.id),
                                    onDoubleClick: (S) => {
                                      if (S.stopPropagation(), Me(c)) return;
                                      re.current.open();
                                      const E = {
                                        trackId: c.id,
                                        clipId: j.id,
                                        cueId: ne.id,
                                        text: ne.text,
                                        startFrame: ve,
                                        endFrame: ve + Ue
                                      };
                                      ze.current = E, Ce(E);
                                    },
                                    children: ke ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (S) => S.stopPropagation(),
                                        onPointerDown: (S) => S.stopPropagation(),
                                        onBlur: (S) => {
                                          const E = S.relatedTarget, ye = !!(E && S.currentTarget.contains(E));
                                          re.current.handleBlur(
                                            ye,
                                            Ie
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
                                              value: Je.text,
                                              onChange: (S) => {
                                                const E = S.target.value;
                                                Ce((ye) => {
                                                  const at = ye ? { ...ye, text: E } : null;
                                                  return ze.current = at, at;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  Ie,
                                                  zt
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
                                              value: Je.startFrame,
                                              onChange: (S) => {
                                                const E = Number(S.target.value);
                                                Ce((ye) => {
                                                  const at = ye ? { ...ye, startFrame: E } : null;
                                                  return ze.current = at, at;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  Ie,
                                                  zt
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
                                              value: Je.endFrame,
                                              onChange: (S) => {
                                                const E = Number(S.target.value);
                                                Ce((ye) => {
                                                  const at = ye ? { ...ye, endFrame: E } : null;
                                                  return ze.current = at, at;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  Ie,
                                                  zt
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
                                                re.current.handleExplicitSave(
                                                  Ie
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
                                        children: ne.text
                                      }
                                    )
                                  },
                                  ne.id
                                );
                              })
                            ) : c.clips.map((j) => {
                              const ne = Oe?.clipId === j.id, ve = ne ? Oe.currentStartFrame : j.timelineStart.value, Ue = ne ? Oe.currentDurationFrames : Math.max(1, Vt(j, Y)), wt = ve / Math.max(1, ue) * 100, _e = Math.max(
                                4,
                                Ue / Math.max(1, ue) * 100
                              ), ke = j.id === l, De = `clip:${j.id}`, tt = ft(De), bt = f?.[j.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": ke,
                                  "data-testid": `timeline-clip-${j.id}`,
                                  "data-clip-start-frame": ve,
                                  "data-clip-duration-frames": Ue,
                                  "data-ovs-target": De,
                                  "data-ovs-choreo-entering": bt !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${or(c.kind)} ${ke ? "clip-selected" : ""} ${ne ? "clip-dragging" : ""} ${bt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${wt}%`,
                                    width: `${_e}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...tt ? {
                                      borderColor: tt.colorHex,
                                      boxShadow: `0 0 0 1.5px ${tt.colorHex}`
                                    } : {},
                                    ...bt !== void 0 ? { "--stagger-index": bt } : {}
                                  },
                                  onPointerDown: (S) => X(S, "move", c, j),
                                  onMouseMove: (S) => {
                                    if (de !== "blade" || c.locked) return;
                                    const E = oe(S, j);
                                    Ae({
                                      trackId: c.id,
                                      clipId: j.id,
                                      frame: E
                                    });
                                  },
                                  onClick: (S) => Se(S, c, j),
                                  onKeyDown: (S) => {
                                    (S.key === "Enter" || S.key === " ") && (S.preventDefault(), N(j.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${j.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (S) => X(S, "trim-in", c, j)
                                      }
                                    ),
                                    j.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${j.id}`,
                                        title: `入场转场 · ${j.transitionIn.presetId} (${j.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          j.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: j.name }),
                                      j.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${j.id}`,
                                          title: `公式与架构动效 · ${j.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      j.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${j.id}`,
                                          title: `3D 动效 · ${j.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!j.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${j.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      tt && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${j.id}`,
                                          style: { background: tt.colorHex },
                                          children: tt.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && Zt(j),
                                    j.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${j.id}`,
                                        title: `出场转场 · ${j.transitionOut.presetId} (${j.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          j.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ne && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: cr(Oe.deltaFrames, Y)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${j.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (S) => X(S, "trim-out", c, j)
                                      }
                                    )
                                  ]
                                },
                                j.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  c.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const dr = {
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
function ur(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function mr({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: h,
  onSelectOption: v,
  onFreeformReply: f,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: m
}) {
  const [b, N] = d.useState(""), [y, $] = d.useState({}), A = dr[n.triggerKind], J = i ?? Bs, G = [...n.options].sort((C, T) => C.recommended && !T.recommended ? -1 : !C.recommended && T.recommended ? 1 : 0), L = a ? Math.round(
    a.steps.reduce((C, T) => {
      const Q = y[T.stepId], z = Q?.enabledByUser ?? T.enabledByUser, U = !!Q?.downgradeToLocal;
      return !z || U || T.routeTier !== "external_paid_hero" ? C : C + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, I = (C) => {
    C.preventDefault();
    const T = b.trim();
    T && (f(n, T), N(""));
  }, Z = s?.candidates[0] ?? null, D = Da(n.pausedNodeId), ae = new Set(l), ie = (o ?? []).filter(
    (C) => !ae.has(C.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${A.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": A.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? A.badgeZh : A.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${D}` : `Paused: ${D}` })
        ] }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        n.triggerKind === "pre_generation_cost_approval" && a && /* @__PURE__ */ t.jsxs(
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
                    (L ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((C) => {
                const T = y[C.stepId], Q = T?.enabledByUser ?? C.enabledByUser, z = !!T?.downgradeToLocal, U = ur(C, z);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": z ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Q,
                            onChange: (H) => $((F) => ({
                              ...F,
                              [C.stepId]: {
                                ...F[C.stepId],
                                enabledByUser: H.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: C.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        C.routeTier === "external_paid_hero" && !z && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${C.stepId}`,
                            onClick: () => $((H) => ({
                              ...H,
                              [C.stepId]: {
                                ...H[C.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  C.stepId
                );
              }) })
            ]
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
        n.triggerKind === "multi_bot_conflict_decision" && s && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              s.cascadingConflict && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                s.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              s.status === "all_fail_qc" && s.failingQcItemsZh && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ t.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((C) => /* @__PURE__ */ t.jsx("li", { children: C }, C)) })
              ] }),
              Z && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    Z.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === Z.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        Z.candidateId,
                        Z.patchPayload
                      ),
                      children: h === Z.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: Z.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: Z.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: Z.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: Z.score.narrativeIntegrityScore
                  }
                ].map((C) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: C.label }),
                    /* @__PURE__ */ t.jsx("span", { children: C.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${C.val}%` }
                    }
                  ) })
                ] }, C.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((C, T) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${C.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
                      " ",
                      C.origin === "hybrid_merged" ? "融合最优" : C.authorBotIds.map((Q) => Da(Q)).join(" + "),
                      " · ",
                      C.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      C.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                C.candidateId
              )) }),
              p && /* @__PURE__ */ t.jsx(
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
                        onChange: (C) => p(C.target.checked)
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
              ie.length > 0 && m && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: ie.slice(-2).map((C, T) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  T + 1,
                  " · ",
                  C.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${C.auditId}`,
                    onClick: () => m(C.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, C.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: G.map((C) => /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${C.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${C.optionId}`,
            "data-action-type": C.actionType,
            onClick: () => v(n, C, y),
            children: C.labelZh
          },
          C.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: I, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: b,
              onChange: (C) => N(C.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function hr(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function da(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let u = 0; u < e.length; u++)
    e[u] === "\\" && /[\\`*_[\]()]/.test(e[u + 1] ?? "") ? a[++u] = 1 : e[u] === "(" ? i.push(u) : e[u] === ")" && i.length && (s[i.pop()] = u);
  const o = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), h = new Int32Array(e.length + 1);
  for (let u = e.length - 1; u >= 0; u--)
    o[u] = e[u] === "`" ? u : o[u + 1], l[u] = !a[u] && e[u] === "*" ? u : l[u + 1], h[u] = !a[u] && e[u] === "]" ? u : h[u + 1];
  const v = [];
  let f = 0;
  for (let u = 0; u < e.length; u++) {
    let p, m;
    if (a[u + 1])
      m = u + 1, p = e[m];
    else if (e[u] === "`" && o[u + 1] > u + 1)
      m = o[u + 1], p = /* @__PURE__ */ t.jsx("code", { children: e.slice(u + 1, m) }, u);
    else if (e[u] === "[") {
      const b = h[u + 1];
      if (b <= u + 1 || e[b + 1] !== "(" || (m = s[b + 1], m <= b + 2)) continue;
      const N = hr(e.slice(b + 2, m)), y = da(e.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ t.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ t.jsx(d.Fragment, { children: y }, u);
    } else if (e[u] === "*") {
      const b = e[u + 1] === "*", N = u + (b ? 2 : 1), y = l[N] ?? 0;
      if (y <= N || b && e[y + 1] !== "*") continue;
      const $ = da(e.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: $ }, u) : /* @__PURE__ */ t.jsx("em", { children: $ }, u);
    } else continue;
    v.push(e.slice(f, u), p), f = m + 1, u = m;
  }
  return v.push(e.slice(f)), v;
}
const Ns = /^\s*```/, ks = /^\s*(#{1,6})\s+(.+)$/, sn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, xa = /^\s*>\s?/, Jn = (e) => Ns.test(e) || ks.test(e) || sn.test(e) || xa.test(e);
function rn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function pr(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = rn(e), s = rn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const Gn = (e) => da(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Yn(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    da(n)
  ] }, a));
}
function fr({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const l = o.match(ks), h = o.match(sn), v = pr(o, n[s]);
    if (Ns.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (l) {
      const f = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: da(l[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(sn);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ t.jsx("li", { children: da(m) }, b)) }, i));
    } else if (xa.test(o)) {
      const f = [o.replace(xa, "")];
      for (; s < n.length && xa.test(n[s]); ) f.push(n[s++].replace(xa, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: Yn(f) }, i));
    } else if (v) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !Jn(n[s]); )
        f.push(rn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((u, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[p] }, children: Gn(u) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((m, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[b] }, children: Gn(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !Jn(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: Yn(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function br(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function gr(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function vr({ messageId: e, steps: n, live: a }) {
  const s = d.useRef(null);
  return d.useEffect(() => {
    a && s.current && (s.current.scrollTop = s.current.scrollHeight);
  }, [a, n]), /* @__PURE__ */ t.jsx("ul", { ref: s, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((i) => /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ t.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ t.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function xr(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, l]) => l > 1 ? `${o} ×${l}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const yr = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Qn = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Nr = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function kr(e) {
  return ea[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function wr(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function Yr({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: h,
  permissionMode: v = "ask_before_generating",
  budgetGuard: f = Us,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: J = null,
  roomMode: G = "local_builtin_studio",
  orcaGroupTitle: L,
  orcaConnected: I = !1,
  discoveredBots: Z,
  defaultResponderBotId: D = "director-bot",
  roomMessages: ae = [],
  harnessManifest: ie,
  continueInOrcaNote: C = null,
  orcaDispatchFeedback: T,
  projectName: Q = "未命名工程",
  environments: z = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: H,
  installedEngines: F = [],
  loadingEngines: q = !1,
  engineModels: K = [],
  loadingModels: he = !1,
  selectedAgentId: ee = null,
  selectedModelId: be = null,
  selectedEffort: de = null,
  onSelectEngine: je,
  onSelectModel: gt,
  onSelectEffort: R,
  memberSessions: V = [],
  activeSessionId: pe = null,
  loadingSessions: Ft = !1,
  onOpenSessionsPopover: qt,
  onSelectSession: Rt,
  onCreateNewSession: ta,
  onRenameSession: it,
  mentionOnlyMode: vt = !1,
  onToggleMentionOnlyMode: At,
  onSteerNowMessage: Te,
  onResolveRuntimeApproval: Ae,
  onRecoverFailedMessage: we,
  onOpenRoleSoulEditor: Xe,
  queuedFollowUps: Oe = [],
  nativeFollowUp: Le = !1,
  canRetryOrcaReply: Je,
  onRetryOrcaReply: Ce,
  canUndoChatActions: xt,
  onUndoChatActions: Wt,
  onAdoptChatActions: It,
  onConfirmChatMedia: Pt,
  teamLiveStatus: Pe = [],
  initialTeamMenuOpen: yt = !1,
  initialMoreMenuOpen: jt = !1,
  initialMembersPopoverOpen: Ee = !1,
  onSetDefaultResponderBotId: mt,
  onOpenManageBotsDrawer: rt,
  onOpenImportOrcaGroupWizard: Be,
  onOpenCreateTeamTemplateWizard: ze,
  onRetryOrcaDispatch: re,
  onPickAttachments: le,
  onDropAttachments: Tt,
  onSendRoomMessage: Ne,
  onInterruptTurn: fe,
  onQueueFollowUp: Y,
  onRunFourBotDemo: Ge,
  onSendInstruction: ue,
  onAcceptPatch: wa,
  onRetryPatch: Et,
  onRejectPatch: Nt,
  onToggleComparePatch: kt,
  onPromoteTakeProposal: He,
  onChangePermissionMode: ot,
  onUpdateBudgetCap: Ye,
  onSelectNeedsMeOption: We,
  onFreeformNeedsMeReply: ht,
  onToggleSplitCompareCandidate: Xt,
  onToggleAutoApprovePolicy: Ot,
  onRollbackConflictAudit: Lt,
  shotRoutingPreview: lt = null,
  onOpenModelSettings: pt,
  virtualGroupRelayStatus: me = null,
  onStopTeamCollaboration: Me
}) {
  const [ct, Qe] = d.useState(""), [Bt, g] = d.useState(yt), [_, X] = d.useState(jt), [oe, Se] = d.useState(
    Ee
  ), [xe, $e] = d.useState(A), [Ie, zt] = d.useState(!1), [et, dt] = d.useState(!1), [Ze, $t] = d.useState(!1), [ft, Zt] = d.useState(!1), [c, w] = d.useState({}), [k, M] = d.useState([]), [O, W] = d.useState(null), [B, j] = d.useState(!1), [ne, ve] = d.useState(!1), [Ue, wt] = d.useState(!1), [_e, ke] = d.useState(), [De, tt] = d.useState(-1), [bt, S] = d.useState([]), E = d.useRef(), [ye, at] = d.useState({}), _t = d.useRef(null), Ct = d.useRef(null), nt = d.useRef(null), st = d.useRef(null), Dt = d.useRef(!0), Ca = d.useRef(0), Ma = ae.some((r) => r.turnTrace?.state === "working"), [mn, ua] = d.useState(Date.now), Ve = d.useRef(null), Sa = d.useRef(null), hn = zs(u);
  d.useEffect(() => {
    const r = st.current;
    r && Dt.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ae]), d.useEffect(() => {
    const r = st.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Dt.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!Ma) return;
    ua(Date.now());
    const r = setInterval(() => ua(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Ma]);
  const Ra = Z?.filter((r) => r.origin === "orca_real_bot") ?? [], aa = G === "orca_linked_group" ? Ra.filter(En) : [], na = aa.length > 0 ? aa : Hs(D), pn = _e?.query ?? "", fn = aa.filter(({ displayName: r }) => r.toLowerCase().includes(pn)), bn = /* @__PURE__ */ new Set([...bt, ...[...ae].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), gn = [
    ...Ws.some((r) => r.includes(pn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(bn).flatMap((r) => fn.filter(({ botId: x }) => x === r))
  ], vn = fn.filter(({ botId: r }) => !bn.has(r)), sa = [...gn, ...vn], ma = !!(_e && sa.length);
  d.useEffect(() => {
    if (E.current === void 0 || !Ve.current) return;
    const r = E.current;
    E.current = void 0, Ve.current.focus(), Ve.current.setSelectionRange(r, r);
  }, [ct]);
  const ha = aa.filter((r) => !r.paused).length, ia = aa.length > 0 ? "orca_linked_group" : "local_builtin_studio", xn = ia === "local_builtin_studio" && Ra.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ra.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Be, children: "导入已有团队" })
  ] }), pa = na.find((r) => r.botId === D) ?? na[0] ?? null, Aa = ie ?? Zs({
    roomMode: ia,
    orcaConnected: I,
    linkedBotCount: ha
  }), ra = [...ae].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Jt = () => {
    g(!1), X(!1), Se(!1);
  }, Fe = () => {
    ke(void 0), ve(!1), wt(!1), $e(!1), zt(!1), dt(!1), $t(!1), Zt(!1);
  }, yn = Bt || _ || oe || ma || ne || Ue || xe || Ie || et || Ze || ft;
  d.useEffect(() => {
    if (!yn) return;
    const r = (P) => {
      P.key === "Escape" && (Jt(), Fe());
    }, x = (P) => {
      const te = P.target;
      if (te instanceof Node) {
        if (!_t.current?.contains(te)) {
          Jt(), Fe();
          return;
        }
        Ct.current?.contains(te) || Jt(), nt.current?.contains(te) || Fe();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [yn]);
  const ws = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, Pa = (r, x) => {
    const P = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(P), ge = te?.[1]?.toLowerCase();
    if (ge === void 0 || ge.includes(" ") && !aa.some(({ displayName: Ea }) => Ea.toLowerCase().startsWith(ge))) {
      ke(void 0);
      return;
    }
    const Re = x - (te?.[1]?.length ?? 0) - 1, Mt = r[Re - 1];
    if (Mt && /[._%+@-]/.test(Mt)) {
      ke(void 0);
      return;
    }
    _e?.start === Re && _e.end === x && _e.query === ge || (ke({ start: Re, end: x, query: ge }), tt(-1), wt(!1), $e(!1));
  }, Cs = (r, x) => {
    Qe(r), r.startsWith("/") ? (ve(!0), ke(void 0), wt(!1), $e(!1)) : (ve(!1), Pa(r, x));
  }, Oa = async (r) => {
    W(null);
    try {
      const x = await r();
      M((P) => [...new Map(
        [...P, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      W(x instanceof Error ? x.message : String(x));
    }
  }, Nn = (r) => Oa(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Ks(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Ms = (r) => {
    r.preventDefault(), j(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Tt ? Oa(() => Tt(x)) : Nn(x));
  }, Ia = (r = "idle") => {
    const x = ct.trim();
    if (!(!x && k.length === 0)) {
      if (r === "steer_now" && Te) {
        Te({
          content: x,
          ...k.length > 0 ? { attachments: k } : {}
        }), Qe(""), M([]), Fe(), Ve.current && (Ve.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !Le && Y) {
        Y(x), Qe(""), Ve.current && (Ve.current.style.height = "auto");
        return;
      }
      Ne ? Ne({
        content: x,
        ...k.length > 0 ? { attachments: k } : {}
      }) : ue(x), Qe(""), M([]), Fe(), Ve.current && (Ve.current.style.height = "auto");
    }
  }, Ss = (r) => {
    r.preventDefault(), Ia(ra ? "queue" : "idle");
  }, Is = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (ma) {
        if (r.key === "Escape") {
          r.preventDefault(), ke(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = sa.length, P = De < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (De + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          tt(P), document.getElementById(`mention-option-${sa[P]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = sa[Math.max(De, 0)];
          x && kn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Ia(ra ? "queue" : "idle"));
    }
  }, kn = (r) => {
    if (!_e) return;
    const x = `@${r.displayName} `, P = ct.slice(_e.end).replace(/^ +/, "");
    E.current = _e.start + x.length, Qe(ct.slice(0, _e.start) + x + P), r.botId !== "everyone" && S((te) => [r.botId, ...te.filter((ge) => ge !== r.botId)]), ke(void 0);
  }, js = (r) => {
    at((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Ut = pa ? pa.displayName : "分镜导演", La = F.find((r) => r.agentId === ee) ?? F.find((r) => r.isDefault) ?? F[0] ?? null, Gt = K.find((r) => r.modelId === be) ?? K.find((r) => r.isDefault) ?? K[0] ?? null, Ts = z.find((r) => r.id === U) ?? z[0] ?? { label: "本机" }, ja = V.find((r) => r.sessionId === pe) ?? null, Ta = I && F.length > 0, wn = Ta ? [
    La?.displayName ?? La?.agentId,
    Gt?.label ?? Gt?.modelId,
    Gt && Gt.effortsKnown !== !1 && Gt.efforts.length > 0 ? de ?? Gt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Cn = new Map(Pe.map((r) => [r.botId, r])), Es = Pe.filter(({ state: r }) => r === "working").length, fa = Aa.mcpServers[0], Ba = J?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ba = ia === "orca_linked_group" ? `${ha} 位真实 Bot 已连接 · ${Es} 位工作中 · 默认负责人：${Ut}` : `本地协作模式 · 默认负责人：${Ut}（连接 Orca 后可切换真实团队）`, $s = new Set($), ga = [...y].reverse().find((r) => !$s.has(r.auditId)), _s = s.length > 0 || i.length > 0, Mn = ae.length > 0 || m.length > 0 || !!(lt && lt.length > 0) || !!(ga && Lt), Ds = `$${hn.toFixed(2)}/$${wr(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: _t,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ia,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Ct,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ha > 0 && I ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ha > 0 && I ? "green" : "muted",
                    title: L ? `${L} · ${ba}` : ba,
                    "aria-label": L ? `${L} · ${ba}` : ba
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": L ? !0 : void 0, title: L ?? Ba, children: L ? `Orca Group · ${L}` : Ba }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": oe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ut}）`,
                    onClick: () => {
                      const r = !oe;
                      Jt(), Se(r);
                    },
                    children: [
                      ia === "local_builtin_studio" ? "内置预览 · " : "",
                      na.length,
                      " 人"
                    ]
                  }
                ),
                m.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      m.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Bt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Bt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Bt;
                      Jt(), g(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${_ ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": _,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !_;
                      Jt(), X(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              oe && /* @__PURE__ */ t.jsxs(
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
                        Ut,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ia === "orca_linked_group" ? `${ha} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    na.map((r) => {
                      const x = r.botId === pa?.botId, P = I && r.origin === "orca_real_bot" && En(r) && !r.paused, te = Cn.get(r.botId), ge = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : P ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": P ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ge}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : te ? Qn[te.state] : P ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${r.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${r.displayName}）`,
                                "aria-label": `设 ${r.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  mt?.(r.botId), Se(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        r.botId
                      );
                    })
                  ]
                }
              ),
              Bt && /* @__PURE__ */ t.jsxs(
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
                          g(!1), Be?.();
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
                          g(!1), ze?.();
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
                          g(!1), rt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Xe && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          g(!1), Xe(pa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    fa && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${fa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: fa.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              _ && /* @__PURE__ */ t.jsxs(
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
                        disabled: n,
                        onClick: () => {
                          X(!1), Ge("brand-15s-flagship");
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
                        disabled: n,
                        onClick: () => {
                          X(!1), Ge("tech-unboxing-15s");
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
                        disabled: n,
                        onClick: () => {
                          X(!1), Ge("mood-color-demo");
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
                          X(!1), Fe(), $e((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          Ds,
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
                          X(!1), pt();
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
        Pe.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: na.map(({ botId: r, displayName: x }) => {
          const P = Cn.get(r);
          return P && /* @__PURE__ */ t.jsxs("div", { "data-state": P.state, "data-active-chat-id": P.activeChatId, title: P.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Qn[P.state]
            ] }),
            P.activeSummary && /* @__PURE__ */ t.jsx("small", { children: P.activeSummary })
          ] }, r);
        }) }),
        xn,
        me && !me.cancelled && (me.activeRelays.length > 0 || me.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, me.hopCount)}/${me.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, me.hopCount)}/${me.maxHops})`,
                me.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${me.queuedTargets.length} 项` : ` · ${me.queuedTargets.length} queued`)
              ] }),
              Me && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Me,
                  children: "一键停止团队协作"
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
            ref: st,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Dt.current = !0 : r.scrollTop < Ca.current && (Dt.current = !1), Ca.current = r.scrollTop;
            },
            onClick: Jt,
            children: [
              L && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${L}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${L}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              C && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: C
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
              h && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: h
                }
              ),
              !Mn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                xn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: yr.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ne ? Ne({ content: r }) : ue(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              ae.map((r) => {
                const x = r.turnTrace, P = x?.actionExecution, te = T?.[r.messageId], ge = !!ye[r.messageId], Re = x?.state === "working", Mt = x?.activitySteps?.length ? x.activitySteps : x ? br(x) : [], Ea = [...Mt].reverse().find((se) => se.kind === "tool" && se.state === "running"), Sn = [...Mt].reverse().find((se) => se.kind === "assistant_note"), za = Re && x.agentStatusDetail === "waiting_approval", Ha = gr(x?.startedAtMs, Re ? Math.max(mn, x.startedAtMs ?? 0) : x?.completedAtMs), Fs = za ? "等待确认中" : Ea ? `正在执行：${Ea.label}` : "思考中", Rs = !Re || r.content !== Sn?.label && r.content !== Sn?.detail && !(x.orcaChatId && Mt.length && r.content.startsWith("已发送给「"));
                return /* @__PURE__ */ t.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${r.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${r.messageId}`,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: r.senderName }),
                        x && /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${x.state}`,
                            "data-testid": `turn-state-pill-${r.messageId}`,
                            children: Nr[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Fs,
                        Mt.length > 0 && ` · ${Mt.length} 步`,
                        Ha !== void 0 && ` · ${Ha}s`
                      ] }),
                      Mt.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ge,
                            onClick: () => js(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ge ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: xr(Mt, Ha) })
                            ]
                          }
                        ),
                        (Re || ge) && /* @__PURE__ */ t.jsx(vr, { messageId: r.messageId, steps: Mt, live: Re })
                      ] }),
                      Rs && (x?.state === "done" && r.senderType === "bot" ? /* @__PURE__ */ t.jsx(fr, { text: r.content }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      P && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: P.summaryZh }),
                        P.status === "applied" && xt?.(P.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Wt?.(r.messageId), children: "撤销" }),
                        P.pendingActions?.some((se) => se.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => It?.(r.messageId), children: "采纳到时间轴" }),
                        P.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          P.skippedCount,
                          " 项：",
                          P.warnings?.at(-1)
                        ] }),
                        P.pendingMediaAuthorizations?.map((se) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (Ht) => {
                              Ht.preventDefault(), Pt?.(r.messageId, se.requestId, new FormData(Ht.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: se.title ?? se.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: se.filePath, children: se.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[se.mediaKind],
                                " · ",
                                se.sizeBytes.toLocaleString(),
                                " B · ",
                                se.targetTrack ?? (se.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                se.startFrame !== void 0 ? `${se.startFrame} 帧` : se.startSec !== void 0 ? `${se.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Pt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          se.requestId
                        )),
                        P.pendingActions?.map((se, Ht) => se.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          se.prompt
                        ] }, Ht))
                      ] }),
                      r.senderType === "system" && r.content === Vs && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Be,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (za || x?.state === "blocked" && Je?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        za && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: c[r.messageId] ?? "",
                                onChange: (se) => {
                                  const Ht = se.target.value;
                                  w((Wa) => ({ ...Wa, [r.messageId]: Ht }));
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
                                  const se = r.orcaChatId ?? x?.orcaChatId ?? "", Ht = (c[r.messageId] ?? "").trim() || "同意继续";
                                  Ae && se ? Ae({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: se,
                                    replyText: Ht
                                  }) : Ne && Ne({ content: Ht }), w((Wa) => ({ ...Wa, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Je?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Ce?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      te && /* @__PURE__ */ t.jsxs("div", { role: "error" in te ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in te ? `未能投递至执行引擎：${te.error}` : `已投递 · 回执：${te.messageId}`,
                        "error" in te && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                we ? we(r, { kind: "retry", labelZh: "一键重试投递" }) : re?.(r);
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
                                we ? we(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : re?.(r);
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
                                we ? we(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Fe(), $t(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((se) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        se.displayName
                      ] }, se.attachmentId)) }),
                      x?.thinkingSummary && !Re && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${r.messageId}`,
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
                          "data-testid": `turn-artifacts-${r.messageId}`,
                          children: x.artifactLinks.map((se) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            se.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            se.labelZh
                          ] }, se.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => fe?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              lt && lt.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        lt.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        lt.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: lt.map((r, x) => {
                      const P = r.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": r.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              r.shotSemanticClass === "title_typography" ? "标题字卡" : r.shotSemanticClass === "infographic_motion" ? "数据动效" : r.shotSemanticClass === "brand_endcard" ? "品牌落版" : r.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: P ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: P ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((te) => Da(te)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        r.shotId
                      );
                    }) })
                  ]
                }
              ),
              m.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: m.map((r) => {
                const x = r.conflictId ? b.find(
                  (te) => te.conflictId === r.conflictId
                ) ?? null : null, P = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ t.jsx(
                  mr,
                  {
                    locale: e,
                    card: r,
                    activePlan: P,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: l,
                    onSelectOption: (te, ge, Re) => We?.(te, ge, Re),
                    onFreeformReply: (te, ge) => ht?.(te, ge),
                    onToggleSplitComparePatch: Xt,
                    onToggleAutoApprovePolicy: Ot,
                    onRollbackConflictAudit: Lt
                  },
                  r.decisionId
                );
              }) }),
              ga && Lt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ga.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ga.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Lt(ga.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Mn && _s && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = kr(r.authorBotId), P = o === r.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${r.patchId}`,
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
                          /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: r.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${r.patchId}`,
                                onClick: () => wa(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${P ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => kt(r.patchId),
                                children: P ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => Et(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => Nt(r.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      r.patchId
                    );
                  }),
                  i.slice(0, 3).map((r) => /* @__PURE__ */ t.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${r.takeId}`,
                      style: {
                        borderLeftColor: ea["director-bot"].colorHex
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
                              children: ea["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: r.label }),
                        /* @__PURE__ */ t.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${r.takeId}`,
                            onClick: () => He(r.clipId, r.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    r.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            ref: nt,
            className: `ovs-composer-dock${B ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Ss,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), j(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && j(!1);
            },
            onDrop: Ms,
            children: [
              /* @__PURE__ */ t.jsx(
                ti,
                {
                  open: xe,
                  locale: e,
                  permissionMode: v,
                  budgetGuard: f,
                  projectSpentUsd: hn,
                  costLedger: u,
                  onChangePermissionMode: ot,
                  onUpdateBudgetCap: Ye,
                  onOpenModelSettings: pt
                }
              ),
              /* @__PURE__ */ t.jsx(
                ai,
                {
                  open: Ie,
                  locale: e,
                  onPickAttachment: () => {
                    Fe(), le ? Oa(le) : Sa.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = Ve.current;
                    if (Fe(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: P } = r, te = ct.slice(0, x), ge = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), Re = ge + ct.slice(P);
                    E.current = ge.length, Qe(Re), Pa(Re, ge.length);
                  },
                  onTriggerSlash: () => {
                    Fe(), ve(!0);
                  },
                  onTriggerSkills: () => {
                    Fe(), wt(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ni,
                {
                  open: et,
                  locale: e,
                  members: na,
                  defaultResponderBotId: pa?.botId ?? null,
                  mentionOnly: vt,
                  onSelectResponder: (r) => {
                    At?.(!1), mt?.(r), dt(!1);
                  },
                  onSelectMentionOnly: () => {
                    At?.(!0), dt(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                si,
                {
                  open: Ze,
                  locale: e,
                  orcaConnected: I,
                  loadingEngines: q,
                  loadingModels: he,
                  engines: F,
                  models: K,
                  selectedAgentId: La?.agentId ?? null,
                  selectedModelId: Gt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(pe || ae.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => je?.(r),
                  onSelectModel: (r, x) => {
                    gt?.(r, x), $t(!1);
                  },
                  onSelectEffort: (r) => {
                    R?.(r), $t(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ii,
                {
                  open: ft,
                  locale: e,
                  memberName: Ut,
                  environments: z,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: pe,
                  loading: Ft,
                  onClose: () => Zt(!1),
                  onSelectEnvironment: H,
                  onSelectSession: (r) => {
                    Rt?.(r), Zt(!1);
                  },
                  onCreateNewSession: () => {
                    ta?.(), Zt(!1);
                  },
                  onRenameSession: (r, x) => it?.(r, x)
                }
              ),
              !le && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Sa,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Nn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              O && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                O
              ] }),
              ma && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", gn], ["BOTS", vn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((P, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${P.botId}`,
                        "data-testid": `mention-option-${P.botId}`,
                        "aria-selected": sa[Math.max(De, 0)]?.botId === P.botId,
                        onMouseDown: (ge) => ge.preventDefault(),
                        onClick: () => kn(P),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: P.botId === "everyone" ? "👥" : P.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: P.displayName }),
                          P.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      P.botId
                    ))
                  ] }, r))
                }
              ),
              ne && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Aa.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        Qe(`${r.command} `), ve(!1);
                      },
                      children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ t.jsx("strong", { children: r.command }),
                          /* @__PURE__ */ t.jsx("span", { children: r.labelZh })
                        ] }),
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-menu-item-desc", children: r.available ? r.descriptionZh : r.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    r.command
                  ))
                }
              ),
              Ue && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: Aa.installedSkills.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${r.skillId}`,
                      onClick: () => {
                        Qe(r.triggerPromptZh), wt(!1);
                      },
                      children: [
                        /* @__PURE__ */ t.jsx("strong", { children: r.labelZh }),
                        /* @__PURE__ */ t.jsx("span", { children: r.descriptionZh })
                      ]
                    },
                    r.skillId
                  ))
                }
              ),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                k.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: k.map((r) => /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${r.attachmentId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("span", { children: [
                            r.kind === "image" ? "🖼️" : r.kind === "video" ? "🎞️" : r.kind === "audio" ? "🎵" : "📄",
                            " ",
                            r.displayName
                          ] }),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${r.displayName}`,
                              onClick: () => M(
                                (x) => x.filter(
                                  (P) => P.attachmentId !== r.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      r.attachmentId
                    ))
                  }
                ),
                Oe.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Oe.length,
                      "）：",
                      Oe[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Ve,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ut}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ct,
                    "aria-autocomplete": "list",
                    "aria-controls": ma ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ma && De >= 0 ? `mention-option-${sa[De]?.botId}` : void 0,
                    onChange: (r) => {
                      Cs(r.target.value, r.target.selectionStart), ws(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Pa(x.value, x.selectionStart) : ke(void 0);
                    },
                    onKeyDown: Is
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
                            className: `ovs-composer-icon-btn ${Ie ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Ie,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !Ie;
                              Fe(), zt(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${et ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": et,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !et;
                              Fe(), dt(r);
                            },
                            children: e === "zh-CN" ? `回复：${vt ? "仅 @" : Ut} ▾` : `Replies: ${vt ? "Mentions" : Ut} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${xe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": xe,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !xe;
                              Fe(), $e(r);
                            },
                            children: "🛡"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ze ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ta,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ze,
                            title: wn,
                            onClick: () => {
                              if (!Ta) return;
                              const r = !Ze;
                              Fe(), $t(r);
                            },
                            children: [
                              wn,
                              Ta ? " ▾" : ""
                            ]
                          }
                        ),
                        ra ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!ra.turnTrace?.workerLinks?.length || !ra.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => fe?.(ra.messageId),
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
                              onClick: () => Ia("queue"),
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
                              onClick: () => Ia("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn ovs-composer-circle-btn",
                            "data-testid": "bot-chat-send-btn",
                            "aria-label": e === "zh-CN" ? "发送" : "Send",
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
                        "aria-expanded": ft,
                        onClick: () => {
                          const r = !ft;
                          Fe(), r && qt?.(), Zt(r);
                        },
                        children: [
                          "🖥 ",
                          Ts.label,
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
                        "aria-expanded": ft,
                        onClick: () => {
                          const r = !ft;
                          Fe(), r && qt?.(), Zt(r);
                        },
                        children: [
                          "👥 ",
                          L || Q || Ba,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ja ? ja.title : ba,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${fa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ja ? ja.title : fa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
}
function Cr(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function es(e, n, a, s, i, o, l, h, v) {
  const f = Cr(e) ? e.mediaRef.uri : void 0, u = e?.mediaRef.kind === "image", p = f ? l?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === v ? m?.url : void 0), [y, $] = d.useState(), A = d.useRef(null), J = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, G = d.useRef({ sourceTime: J, playing: a, muted: s });
  return G.current = { sourceTime: J, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let L = !0;
    return h(f).then((I) => {
      L && b({ uri: f, url: I, projectFilePath: v });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [f, p, h, v]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const L = document.createElement("canvas");
    L.width = i, L.height = o;
    const I = L.getContext("2d", { willReadFrequently: !0 });
    if (!I) return;
    const Z = (T, Q, z) => {
      if (!Q || !z) return;
      const U = Math.min(i / Q, o / z);
      I.fillStyle = "#000", I.fillRect(0, 0, i, o), I.drawImage(T, (i - Q * U) / 2, (o - z * U) / 2, Q * U, z * U), $({ url: N, frame: I.getImageData(0, 0, i, o) });
    };
    if (u) {
      const T = new Image();
      return T.crossOrigin = "anonymous", T.onload = () => Z(T, T.naturalWidth, T.naturalHeight), T.src = N, () => {
        T.onload = null, T.removeAttribute("src");
      };
    }
    const D = document.createElement("video");
    A.current = D, D.playsInline = !0, D.crossOrigin = "anonymous", D.preload = "auto";
    let ae;
    const ie = () => {
      !D.seeking && D.readyState >= 2 && Z(D, D.videoWidth, D.videoHeight);
    }, C = () => {
      A.current === D && (ie(), ae = D.requestVideoFrameCallback(C));
    };
    return D.onloadedmetadata = () => ts(D, G.current, !0), D.onloadeddata = ie, D.onseeked = ie, D.requestVideoFrameCallback ? ae = D.requestVideoFrameCallback(C) : D.ontimeupdate = ie, D.src = N, () => {
      A.current = null, ae !== void 0 && D.cancelVideoFrameCallback(ae), D.pause(), D.onloadedmetadata = D.onloadeddata = D.onseeked = D.ontimeupdate = null, D.removeAttribute("src"), D.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    A.current && ts(A.current, G.current);
  }, [N, e?.id, J, a, s]), y?.url === N ? y?.frame : void 0;
}
function ts(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const dn = 0.25, un = 4, Ya = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], as = [0.5, 1, 1.5, 2, 3], Ke = 480, qe = 270;
function ns(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(dn, Math.min(un, e));
  return Math.round(n * 100) / 100;
}
function ss(e, n) {
  if (n === "in")
    return Ya.find((s) => s > e + 1e-4) ?? un;
  for (let a = Ya.length - 1; a >= 0; a -= 1) {
    const s = Ya[a];
    if (s < e - 1e-4)
      return s;
  }
  return dn;
}
function Mr(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Sr(e, n) {
  const a = _a(e.rate), s = _a(n);
  return a.num === s.num && a.den === s.den ? e.value : os(e, n, "nearest").value;
}
function Ir(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Sr(n, s));
  return Js(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function jr(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Kt(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const y = ce(N.timelineStart), $ = y + Math.max(0.04, ce(N.sourceRange.duration));
        if (s >= y - 1e-4 && s <= $ + 1e-4) {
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
  const o = ce(i.timelineStart), l = Math.max(0.04, ce(i.sourceRange.duration)), h = o + l;
  if (s < o - 1e-4 || s > h + 1e-4)
    return null;
  const v = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), f = v ? [...v.clips].sort(
    (b, N) => ce(b.timelineStart) - ce(N.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), p = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= N + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, y / N)), A = $n(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: $,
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
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = h - N;
    if (s >= y - 1e-4 && s <= h + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, (s - y) / N)), A = $n(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: $,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: m?.id,
          fadeToBlack: m === null
        }
      };
    }
  }
  return null;
}
function is(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = mi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = hi(s.data), o = pi.safeParse({
    ...i.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: s.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function Tr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, l = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Kt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = ce(u.timelineStart), m = Math.max(0.04, ce(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = is(u);
          if (N) {
            o = u, l = N;
            break;
          }
        }
      }
      if (o && l)
        break;
    }
  if (o && l) {
    const f = ce(o.timelineStart), u = Math.max(0, i - f), p = Math.min(l.params.durationSec, u);
    return {
      ...l,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (s)
    return null;
  const h = is(n);
  if (!n || !h)
    return null;
  const v = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: n.id,
    mode: "audition",
    localTimeSec: v
  };
}
function rs(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Gs.safeParse(a.templateId);
  if (!s.success) return null;
  const i = xi(s.data), o = Ys.safeParse({
    ...i.defaultParams,
    ...typeof a.params == "object" && a.params !== null ? a.params : {}
  });
  return {
    templateId: s.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function Er(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Kt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = _n(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
              Math.max(0, i - v)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = _n(n.mathExplainer.templateId);
  return {
    clipId: n.id,
    scene: n.mathExplainer,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.mathExplainer.durationSec,
      Math.max(0.45, n.mathExplainer.durationSec * 0.45)
    )
  };
}
function $r(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Kt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = Rn(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, i - v))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = Rn(n.motion3D.presetId);
  return {
    clipId: n.id,
    scene: n.motion3D,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.motion3D.durationSec,
      Math.max(0.4, n.motion3D.durationSec * 0.4)
    )
  };
}
function _r(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Kt(l)))
      for (const h of l.clips) {
        if (!h.enabled) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = rs(h);
          if (u)
            return {
              clipId: h.id,
              ...u,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - v))
            };
        }
      }
  if (s) return null;
  const o = rs(n);
  return !n || !o ? null : {
    clipId: n.id,
    ...o,
    mode: "audition",
    localTimeSec: Math.min(
      o.params.durationSec,
      Math.max(0.45, o.params.durationSec * 0.45)
    )
  };
}
function Qr({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: h,
  projectFilePath: v,
  luts: f,
  playhead: u,
  isPlaying: p,
  canUndo: m,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: y,
  splitPositionPct: $,
  comparePatch: A,
  isExpanded: J = !1,
  onToggleExpand: G,
  onImportMedia: L,
  onOpenProject: I,
  onGenerateFirstShot: Z,
  onTogglePlay: D,
  onUndo: ae,
  onRedo: ie,
  onToggleCursorsHidden: C,
  onToggleSplitCompare: T,
  onChangeSplitPosition: Q
}) {
  const z = s?.enabled && !a.tracks.some((g) => !Kt(g) && g.clips.some((_) => _.id === s.id)) ? s : null, [U, H] = d.useState("16:9"), [F, q] = d.useState(!1), [K, he] = d.useState("fit"), [ee, be] = d.useState(1), [de, je] = d.useState({
    x: 0,
    y: 0
  }), [gt, R] = d.useState(!1), [V, pe] = d.useState({ width: 0, height: 0 }), Ft = d.useRef(null), qt = d.useRef(null), Rt = d.useRef(null), ta = d.useRef(null), it = d.useRef(null), vt = d.useRef(null), At = d.useRef(null), Te = d.useRef(null), Ae = d.useRef(null), we = d.useRef(null), [Xe, Oe] = d.useState(!1);
  d.useEffect(() => {
    const g = Ft.current;
    if (!g) return;
    (() => {
      const oe = g.getBoundingClientRect();
      if (oe.width > 0 && oe.height > 0) {
        const Se = Math.floor(oe.width), xe = Math.floor(oe.height);
        pe(
          ($e) => $e.width === Se && $e.height === xe ? $e : { width: Se, height: xe }
        );
      }
    })();
    let X = null;
    return typeof ResizeObserver < "u" && (X = new ResizeObserver((oe) => {
      const Se = oe[0];
      if (!Se) return;
      const xe = Math.floor(Se.contentRect.width), $e = Math.floor(Se.contentRect.height);
      xe > 0 && $e > 0 && pe(
        (Ie) => Ie.width === xe && Ie.height === $e ? Ie : { width: xe, height: $e }
      );
    }), X.observe(g)), () => {
      X?.disconnect();
    };
  }, []);
  const Le = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const g = Mr(U), _ = Math.max(1, V.width - 4), X = Math.max(1, V.height - 4), oe = Math.max(1, Math.floor(Math.min(_, X * g))), Se = Math.max(1, Math.floor(oe / g));
    return { width: oe, height: Se };
  }, [V.width, V.height, U]), Je = K === "fit" ? 1 : ee, Ce = K === "custom" && ee > 1, xt = d.useMemo(() => {
    if (!Ce) return { maxX: 0, maxY: 0 };
    const g = Le?.width ?? Ke, _ = Le?.height ?? qe, X = V.width > 0 ? V.width : g, oe = V.height > 0 ? V.height : _;
    return {
      maxX: Math.max(0, Math.round((g * ee - X) / 2)),
      maxY: Math.max(0, Math.round((_ * ee - oe) / 2))
    };
  }, [Ce, Le, V.width, V.height, ee]), Wt = d.useCallback(
    (g, _) => ({
      x: Math.max(-xt.maxX, Math.min(xt.maxX, Math.round(g))),
      y: Math.max(-xt.maxY, Math.min(xt.maxY, Math.round(_)))
    }),
    [xt.maxX, xt.maxY]
  ), It = d.useMemo(
    () => Ce ? Wt(de.x, de.y) : { x: 0, y: 0 },
    [Ce, Wt, de.x, de.y]
  ), Pt = d.useCallback(() => {
    he("fit"), be(1), je({ x: 0, y: 0 });
  }, []), Pe = d.useCallback((g) => {
    const _ = ns(g);
    he("custom"), be(_), _ <= 1 && je({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const g = Ft.current;
    if (!g) return;
    const _ = (X) => {
      if (!(X.ctrlKey || X.metaKey)) return;
      X.preventDefault();
      const oe = X.deltaY < 0 ? 1.2 : 1 / 1.2;
      he("custom"), be((Se) => {
        const xe = ns(Se * oe);
        return xe <= 1 && je({ x: 0, y: 0 }), xe;
      });
    };
    return g.addEventListener("wheel", _, { passive: !1 }), () => {
      g.removeEventListener("wheel", _);
    };
  }, []), d.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const yt = d.useMemo(() => Fa(f), [f]), jt = d.useMemo(
    () => Ir(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), Ee = d.useMemo(
    () => jr(a, z, u),
    [a, z, u]
  ), mt = Math.max(2, jt.reduce((g, _) => g + _.text.split(/\r?\n/).length, 0)), rt = ce(u), Be = (g) => g ? a.tracks.filter(Kt).flatMap((_) => _.clips).find((_) => _.id === g && _.enabled) : void 0, ze = a.tracks.filter((g) => g.kind === "video" && Kt(g)).reverse().flatMap((g) => g.clips).find((g) => {
    const _ = rt - ce(g.timelineStart);
    return qs(g) && _ >= 0 && _ < ce(g.sourceRange.duration);
  }), re = i && !p ? z : ze, le = !!re, Tt = Ee?.blendOptions, Ne = re && (re.id === Tt?.fromSeed || re.id === Tt?.toSeed) ? Tt : void 0, fe = Ne ? Be(re?.id === Ne.fromSeed ? Ne.toSeed : Ne.fromSeed) : void 0, Y = es(
    re,
    re ? rt - ce(re.timelineStart) : 0,
    p,
    !1,
    Ke,
    qe,
    l,
    h,
    v
  ), Ge = Ee?.transition.durationSec ?? 0, ue = fe ? ce(fe.sourceRange.duration) : 0, wa = (fe?.id === Ne?.fromSeed ? ue - Ge : 0) + Ge * (Ne?.progress ?? 0), Et = es(
    fe?.id !== re?.id ? fe : null,
    wa,
    !1,
    !0,
    Ke,
    qe,
    l,
    h,
    v
  ), Nt = d.useMemo(() => ({
    ...re ? { [re.id]: Y ?? en(re, Ke, qe) } : {},
    ...fe ? { [fe.id]: Et ?? en(fe, Ke, qe) } : {}
  }), [re, Y, fe, Et]), kt = !!(cs(re?.id, Nt, Ne) || re?.metadata?.storyboard === !0), He = d.useMemo(
    () => Tr(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), ot = d.useMemo(
    () => $r(a, z, u, p),
    [a, z, u, p]
  ), Ye = d.useMemo(
    () => Er(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), We = d.useMemo(
    () => _r(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), ht = d.useMemo(() => {
    if (!y || !o)
      return null;
    const g = A ?? {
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
      const _ = Xs(a, {
        ...g,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: _.nodeGraphs.find((oe) => oe.id === o.id) ?? _.nodeGraphs[0] ?? o,
        luts: Fa(_.luts),
        label: g.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: yt,
        label: g.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, A, a, yt]);
  d.useEffect(() => {
    let g = !1;
    const _ = Pn(), X = Pn();
    return vt.current = _, At.current = X, Promise.all([
      _.initialize(Rt.current),
      X.initialize(it.current)
    ]).then(() => {
      g || Oe(!0);
    }), () => {
      g = !0, _.dispose(), X.dispose(), vt.current = null, At.current = null;
    };
  }, []), d.useEffect(() => {
    const g = a.nodeGraphs.find((X) => X.id === re?.nodeGraphId) ?? o;
    !Xe || !g || !kt || !An(g)?.ok || (On({
      graph: g,
      luts: yt,
      activeClip: re ?? null,
      width: Ke,
      height: qe,
      renderer: vt.current ?? void 0,
      transitionBlend: Ne,
      decodedFrames: Nt
    }), y && ht && it.current && (At.current?.attachFallbackCanvas(it.current), An(ht.graph)?.ok && On({
      graph: ht.graph,
      luts: ht.luts,
      activeClip: re ?? null,
      width: Ke,
      height: qe,
      renderer: At.current ?? void 0,
      transitionBlend: Ne,
      decodedFrames: Nt
    })));
  }, [
    Xe,
    kt,
    o,
    yt,
    re,
    a.nodeGraphs,
    Nt,
    u,
    y,
    ht,
    Ne
  ]), d.useEffect(() => {
    const g = ta.current;
    if (!g) return;
    const _ = g.getContext("2d");
    if (!_) return;
    if (Ye) {
      const oe = fi({
        scene: Ye.scene,
        timeSec: Ye.localTimeSec,
        width: Ke,
        height: qe
      });
      $a(_, oe);
      return;
    }
    if (ot) {
      const oe = bi({
        scene: ot.scene,
        timeSec: ot.localTimeSec,
        width: Ke,
        height: qe
      });
      $a(_, oe);
      return;
    }
    if (We) {
      const oe = gi({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: Ke,
        height: qe
      });
      $a(_, oe);
      return;
    }
    if (!He) {
      _.clearRect(0, 0, Ke, qe);
      return;
    }
    const X = vi({
      templateId: He.templateId,
      timeSec: He.localTimeSec,
      params: He.params,
      width: Ke,
      height: qe
    });
    $a(_, X);
  }, [Ye, ot, We, He]);
  const Xt = (g) => {
    const _ = qt.current;
    if (!_) return;
    const X = _.getBoundingClientRect();
    if (X.width <= 0) return;
    const oe = Math.round(
      Math.max(0, Math.min(100, (g - X.left) / X.width * 100))
    );
    Q(oe);
  }, Ot = (g) => {
    if (g.stopPropagation(), g.preventDefault(), we.current = g.pointerId, q(!0), typeof g.currentTarget.setPointerCapture == "function")
      try {
        g.currentTarget.setPointerCapture(g.pointerId);
      } catch {
      }
    Xt(g.clientX);
  }, Lt = (g) => {
    F && (we.current !== null && typeof g.pointerId == "number" && g.pointerId !== we.current || (g.stopPropagation(), Xt(g.clientX)));
  }, lt = (g) => {
    if (F && !(we.current !== null && typeof g.pointerId == "number" && g.pointerId !== we.current) && (g.stopPropagation(), we.current = null, q(!1), typeof g.currentTarget.releasePointerCapture == "function"))
      try {
        g.currentTarget.releasePointerCapture(g.pointerId);
      } catch {
      }
  }, pt = (g) => {
    if (!Ce || typeof g.button == "number" && g.button !== 0 || g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]'))
      return;
    g.preventDefault(), Te.current?.(), Te.current = null;
    const _ = g.currentTarget, X = g.pointerId;
    if (Ae.current = X, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(X);
      } catch {
      }
    const oe = g.clientX, Se = g.clientY, xe = It.x, $e = It.y, Ie = (dt) => {
      const Ze = dt;
      if (Ae.current !== null && typeof Ze.pointerId == "number" && Ze.pointerId !== Ae.current || !Number.isFinite(Ze.clientX) || !Number.isFinite(Ze.clientY))
        return;
      const $t = Ze.clientX - oe, ft = Ze.clientY - Se;
      je(Wt(xe + $t, $e + ft));
    }, zt = () => {
      if (Ae.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ie), window.removeEventListener("pointerup", et), window.removeEventListener("pointercancel", et), window.removeEventListener("blur", et)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(X);
        } catch {
        }
    }, et = (dt) => {
      dt.type !== "blur" && Ae.current !== null && typeof dt.pointerId == "number" && dt.pointerId !== Ae.current || (Te.current = null, zt(), R(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ie), window.addEventListener("pointerup", et), window.addEventListener("pointercancel", et), window.addEventListener("blur", et)), Te.current = zt, R(!0);
  }, me = Math.max(0, Math.min(100, $)), Me = ds(a).length, ct = K === "custom" && as.some((g) => Math.abs(g - ee) < 1e-4), Qe = K === "fit" ? "fit" : String(ee), Bt = {
    ...Le ? {
      width: `${Le.width}px`,
      height: `${Le.height}px`
    } : {},
    ...K === "custom" ? {
      transform: `translate3d(${It.x}px, ${It.y}px, 0) scale(${Je})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: z?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": e === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": e === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: e === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: K === "custom" && ee <= dn,
                  onClick: () => Pe(ss(Je, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Qe,
                  onChange: (g) => {
                    const _ = g.target.value;
                    _ === "fit" ? Pt() : Pe(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    K === "custom" && !ct && /* @__PURE__ */ t.jsxs("option", { value: String(ee), children: [
                      Math.round(ee * 100),
                      "%"
                    ] }),
                    as.map((g) => /* @__PURE__ */ t.jsxs("option", { value: String(g), children: [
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
                  "aria-label": e === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: e === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: K === "custom" && ee >= un,
                  onClick: () => Pe(ss(Je, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${K === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Pt,
                  children: e === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${y ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": y,
                onClick: T,
                children: e === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !N,
                onClick: C,
                children: N ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": J,
                title: J ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => G?.(),
                children: J ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Me && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => L?.(),
            children: [
              "含未绑定占位分镜 (",
              Me,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: Ft,
              className: `aio-viewport-stage-box ${Ce ? "aio-viewport-pannable" : ""} ${gt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: qt,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": K,
                  "data-preview-zoom-scale": Je.toFixed(2),
                  "data-preview-pan-x": String(It.x),
                  "data-preview-pan-y": String(It.y),
                  style: Bt,
                  onDragOver: (g) => {
                    !le && L && g.dataTransfer.types.includes("Files") && g.preventDefault();
                  },
                  onDrop: (g) => {
                    !le && L && g.dataTransfer.files.length && (g.preventDefault(), L(Array.from(g.dataTransfer.files)));
                  },
                  onPointerDown: pt,
                  onDoubleClick: (g) => {
                    g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]') || Pt();
                  },
                  children: [
                    !le && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !L,
                            onClick: () => L?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: Z, children: "AI 生成首镜" }),
                        I && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: I, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    le && !kt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: re?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Rt,
                        width: Ke,
                        height: qe,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": re?.metadata?.storyboard === !0 ? re.name : void 0,
                        "data-decoded-media": Y ? "true" : void 0,
                        "data-active-transition-preset": Ee?.transition.presetId ?? "",
                        hidden: !kt,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: ta,
                        width: Ke,
                        height: qe,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": He?.templateId ?? "",
                        "data-motion-window-mode": He?.mode ?? "",
                        hidden: !le,
                        "aria-hidden": "true"
                      }
                    ),
                    le && Ee && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Ee.displayNameZh} ${Math.round(Ee.progress * 100)}%` : `Transition · ${Ee.displayNameEn} ${Math.round(Ee.progress * 100)}%`
                      }
                    ),
                    le && !Ee && Ye && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Ye.titleZh}` : `Math Motion · ${Ye.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && ot && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${ot.titleZh}` : `3D · ${ot.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && !ot && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && !ot && !We && He && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${He.nameZh}` : `Motion · ${He.nameEn}`
                      }
                    ),
                    le && jt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: mt > 2 ? {
                          WebkitLineClamp: mt,
                          fontSize: `${10.5 / mt}cqh`
                        } : void 0, children: jt.map((g, _) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: g.style && /^#[0-9a-f]{6}$/i.test(g.style.color) ? g.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${g.id}`,
                            children: [
                              _ > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              g.text
                            ]
                          },
                          g.id
                        )) })
                      }
                    ),
                    le && y && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${me}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: it,
                                  width: Ke,
                                  height: qe,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !kt
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: e === "zh-CN" ? "修改前" : "Before" }),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: e === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-divider",
                              "data-testid": "split-compare-divider",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": e === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-valuenow": me,
                              tabIndex: 0,
                              style: { left: `${me}%` },
                              onMouseDown: (g) => g.stopPropagation(),
                              onDoubleClick: (g) => g.stopPropagation(),
                              onPointerDown: Ot,
                              onPointerMove: Lt,
                              onPointerUp: lt,
                              onPointerCancel: lt,
                              onKeyDown: (g) => {
                                g.key === "ArrowLeft" ? (g.preventDefault(), Q(Math.max(0, me - 5))) : g.key === "ArrowRight" && (g.preventDefault(), Q(Math.min(100, me + 5)));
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
          le && y && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: me,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (g) => Q(Number(g.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              me,
              "%）"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !m,
                title: "撤销 (Cmd+Z)",
                onClick: ae,
                children: e === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !b,
                title: "重做 (Cmd+Shift+Z)",
                onClick: ie,
                children: e === "zh-CN" ? "重做" : "Redo"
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
                onClick: D,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ka(u) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((g) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${U === g ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${g}`,
              onClick: () => H(g),
              children: g
            },
            g
          )) })
        ] })
      ]
    }
  );
}
const Dr = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function eo({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: l, audition: h, openSettings: v, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), $ = d.useRef(null);
  d.useEffect(() => {
    f && $.current?.focus();
  }, [f]);
  const [A, J] = d.useState(5), [G, L] = d.useState("480p"), [I, Z] = d.useState("16:9"), [D, ae] = d.useState(!1), [ie, C] = d.useState({}), [T, Q] = d.useState(), [z, U] = d.useState(!1), [H, F] = d.useState(), q = e.modelPoolConfig ?? Qs, K = d.useMemo(() => ei(q.customFalEndpoints).filter((R) => R.modality === "video" && q.enabledModelIds.includes(R.modelId)), [q]), he = n?.id ?? "new-shot", ee = d.useMemo(() => {
    const R = m.filter((pe) => K.some((Ft) => Ft.modelId === pe)), V = (pe) => ie[pe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: he,
      prompt: N.trim(),
      endpointIds: (R.length ? R : K.slice(0, 1).map((pe) => pe.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: A,
      resolution: G,
      aspectRatio: I,
      audio: D,
      startImageUrl: ie.startImageUrl?.trim() || void 0,
      endImageUrl: ie.endImageUrl?.trim() || void 0,
      videoUrl: ie.videoUrl?.trim() || void 0,
      referenceImageUrls: V("referenceImageUrls"),
      referenceVideoUrls: V("referenceVideoUrls"),
      referenceAudioUrls: V("referenceAudioUrls")
    };
  }, [N, K, m, u, he, e.id, A, G, I, D, ie]);
  d.useEffect(() => {
    if (!a || !s || !i || !ee.prompt || !ee.endpointIds.length || !ee.durationSec || ee.durationSec < 2 || ee.durationSec > 45) return;
    let R = !0;
    const V = setTimeout(() => {
      i(ee).then((pe) => {
        R && Q({ request: ee, quote: pe });
      }).catch(() => {
        R && Q({ request: ee, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      R = !1, clearTimeout(V);
    };
  }, [a, s, i, ee, e.costLedger, e.budgetGuard]);
  const be = T?.request === ee ? T.quote : void 0, de = be?.ok ? be.reservedCostUsd : be?.estimatedCostUsd, je = e.tracks.filter((R) => R.kind === "take-candidates").flatMap((R) => R.clips.flatMap((V) => V.takes.filter((pe) => pe.mediaRef.metadata?.gatewayProviderId === "fal").map((pe) => ({ carrier: V, take: pe })))), gt = async () => {
    if (!(z || !be?.ok)) {
      U(!0), F(void 0);
      try {
        F(await o({ ...ee, confirmedMaxCostUsd: be.reservedCostUsd }));
      } catch {
        F({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        U(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: $, value: N, maxLength: 4e3, disabled: z, onChange: (R) => y(R.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: z, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: u, onChange: (R) => p(R.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...ee.endpointIds] : ee.endpointIds[0] ?? "",
            onChange: (R) => b(Array.from(R.target.selectedOptions, (V) => V.value).slice(0, 3)),
            children: [
              !K.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              K.map((R) => /* @__PURE__ */ t.jsx("option", { value: R.modelId, children: R.displayName }, R.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: A, onChange: (R) => J(Number(R.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (R) => L(Dn.parse(R.target.value)), children: Dn.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: I, onChange: (R) => Z(Fn.parse(R.target.value)), children: Fn.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: D, onChange: (R) => ae(R.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Dr.map(([R, V]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: ie[R] ?? "",
              placeholder: R.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (pe) => C({ ...ie, [R]: pe.target.value })
            }
          )
        ] }, R))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        be?.ok ? "预算充足" : be?.messageZh ?? "填写生成参数后显示预算与费用。",
        be?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void gt(), disabled: !be?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (z || H) && /* @__PURE__ */ t.jsx("p", { role: "status", children: z ? "正在生成并下载候选镜头…" : H?.messageZh }),
    H?.lanes?.filter((R) => !R.ok).map((R) => /* @__PURE__ */ t.jsxs("small", { children: [
      R.endpointId,
      "：",
      R.errorMessage ?? "生成失败"
    ] }, R.endpointId)),
    je.map(({ carrier: R, take: V }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: V.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => h(R.id, V.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => l(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  Xr as A,
  Vr as B,
  eo as F,
  Jr as M,
  mr as N,
  Qr as P,
  zr as S,
  Hr as a,
  Ka as b,
  yi as c,
  Ur as d,
  Ln as e,
  Wr as f,
  Fa as g,
  Kr as h,
  wi as i,
  hs as j,
  Yr as k,
  qr as l,
  Zr as m,
  Gr as n,
  jr as o,
  Lr as p,
  is as q,
  On as r,
  Br as u
};
