/* Bundled offline from IcestoneTech/video-studio-core@60be825403cb2dbb44aafaf380bba91adc8bda16 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { a1 as wa, J as ce, a2 as Za, E as Qa, u as Fs, z as Rs, i as It, K as is, B as _a, a3 as Qt, a4 as As, a5 as Ps, h as Mn, a6 as Da, a7 as Sn, a8 as In, a9 as Os, aa as Ls, ab as jn, ac as Bs, BROADCAST_MENTION_ALIASES as zs, ad as Hs, ae as Ws, af as Zs, ag as Us, I as Vt, N as Tn, ah as Vs, ai as Ks, aj as Xs, getMathExplainerTemplate as En, e as qs, d as Gs, ak as Js, al as Ys, H as $n, k as _n } from "./core-schema.js";
import { C as Qs, a as ei, b as ti, c as ai, M as ni } from "./workbench-modals.js";
import { c as si, a as ii, e as rs, N as ri, r as Ua, C as oi, b as Va, W as li, p as ci, d as di, g as ui, f as mi, h as hi, i as $a, j as pi, k as fi, l as bi, m as Dn, n as gi } from "./ovs-engines.js";
const vi = si();
function Fa(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...vi])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function Fn(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: rs(e) };
  } catch (n) {
    return n instanceof ri ? {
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
function Rn() {
  return new li();
}
function Pr(e) {
  return ci(e);
}
function os(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function en(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = ii(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const h = n * 0.075, v = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, v, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${wa(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= v) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= v) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > v; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (E) => E.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > v; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), v), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function An(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = os(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : en(e.activeClip, n, a);
  if (o) {
    const v = { graph: e.graph, sourceFrame: o, luts: Fa(e.luts) };
    return e.renderer?.renderFrame(v) ?? Ua(v, e.capability);
  }
  if (!i)
    return {
      frame: Va(n, a, [10, 14, 24, 255]),
      plan: rs(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? oi,
      renderTimeMs: 0
    };
  const { source: c } = i, h = Fa(e.luts);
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
    sourceFrame: c,
    luts: h
  }) : Ua(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: h
    },
    e.capability
  );
}
function ls(e) {
  return Qa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Or(e, n) {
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
  const { video: i, all: o } = Qa(e.tracks), c = n && a?.project === e ? o.filter((h) => a.ids.has(h.id)) : ls(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Lr = [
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
function xi(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = e.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Pn(e, "otio", a);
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
    const p = Pn(e, "fcpxml", a);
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
            committedClips: c,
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
        { label: "Committed Clips", value: String(c) },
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
    return xi(e, n, a);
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
  ), c = a.outputDir ?? ".work/renders";
  let h = a.overlayAssets;
  if (!h && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(e, o, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (h = p);
  }
  const v = h !== void 0 && Object.keys(h).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: c,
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
async function Br(e, n, a = {}) {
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
function Pn(e, n, a = {}) {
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
  const o = a.provider !== void 0 ? a.provider : on, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : ln(e, a.localRender);
  return Za.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const oa = 0.25, la = 8, Xa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function yi(e, n) {
  const a = _a(e), s = _a(n);
  return a.num === s.num && a.den === s.den;
}
function tn(e, n) {
  return yi(e.rate, n) ? { value: e.value, rate: n } : is(e, n, "nearest");
}
function zr(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Ut(e, n) {
  return tn(e.sourceRange.duration, n).value;
}
function Ni(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const h = c.timelineStart.value + Ut(c, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function On(e, n) {
  if (n === "in")
    return Xa.find((s) => s > e + 1e-6) ?? la;
  for (let a = Xa.length - 1; a >= 0; a--) {
    const s = Xa[a];
    if (s < e - 1e-6)
      return s;
  }
  return oa;
}
function ki(e) {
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
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Fs(c.time, o) > 0) continue;
          const h = Rs(i.timelineStart, c.time, n);
          h.value >= 0 && a.push({
            id: c.id,
            frame: h.value,
            time: h,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: s.id,
            clipId: i.id
          });
        }
      }
    }
  return a.sort((s, i) => s.frame !== i.frame ? s.frame - i.frame : s.isDownbeat !== i.isDownbeat ? s.isDownbeat ? -1 : 1 : s.strength !== i.strength ? i.strength - s.strength : s.id.localeCompare(i.id)), a;
}
function wi(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * c)), v = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = v ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: wa(It(m, n)),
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
function Ci(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), v = 0.2 + (0.45 * c + 0.3 * h);
    s.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return s;
}
const Mi = 220, Ln = 750, Bn = 864e5, zn = 9e4, Hn = [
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
], qa = [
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
function Si(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function cs(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function ds(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Ii(e, n) {
  if (ds(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Hn[cn(e) % Hn.length];
}
function Wn(e) {
  return ds(e) ? Qt[e].colorHex : ca[cn(e) % ca.length];
}
const ji = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Ti = {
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
}, Ei = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]);
function $i(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a) return null;
  const s = n ? ji.exec(n) : null, i = s ? s[1] : null, o = Ti[a];
  if (o)
    return i ?? o;
  if (!Ei.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function an(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function _i(e, n, a) {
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
function Di(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => cs(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = cn(o.botId) % ca.length;
    let h = o.colorHex;
    for (let v = 0; v < ca.length; v++) {
      const f = ca[(c + v) % ca.length];
      if (!a.has(f)) {
        h = f;
        break;
      }
    }
    a.add(h), s.set(o.botId, h);
  }
  return e.map((o) => {
    const c = s.get(o.botId) ?? o.colorHex;
    return c === o.colorHex ? o : { ...o, colorHex: c };
  });
}
function Fi(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Ri(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Fi(a.botId)}`
  });
}
function Na(e) {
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
      (o, c) => cs(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let h = o + 1; h < s.length; h++) {
        const v = e[s[h]].relativeOffset;
        if (!v || Math.abs(c.x - v.x) < 0.16 && Math.abs(c.y - v.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const h = qa[c % qa.length], v = Math.floor(c / qa.length), f = Math.min(0.92, Math.max(0.08, h.x + v * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ri(Di(a));
}
const Ai = {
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
function Pi(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return nn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const h = Ai[e] ?? { x: 480 + n * 90, y: 260 };
  return nn(h.x + (o - 0.5) * 90, h.y + (c - 0.5) * 40, a, s);
}
function Oi(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const h = e.getBoundingClientRect(), v = c.getBoundingClientRect();
      if (v.width > 0 && v.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = v.left - h.left + v.width * f, m = v.top - h.top + v.height * u;
        return nn(p, m, s, i);
      }
    }
  }
  return Pi(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function us(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Li(e, n, a) {
  const s = Na(
    e.filter((f) => us(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, h = Math.max(24, c - 88), v = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Oi(n, u, f, o, c);
    for (let b = 0; b < 6 && v.some(
      (E) => Math.abs(E.point.x - p) < 156 && Math.abs(E.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: { x: p, y: m } });
  }
  return v;
}
function Hr(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Na(a);
  if (a.length === 0) return Na(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Na(Array.from(i.values()));
}
function Bi(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Wr(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const m of p.clips)
      c.set(m.id, m);
  const h = Bi(n.tracks);
  for (const p of n.tracks) {
    const m = o.get(p.id), b = h.get(p.id) ?? "V1", N = `track:${b}`;
    m || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: N,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of p.clips) {
      const E = c.get(y.id);
      if (p.kind === "subtitle") {
        const L = new Map(
          (E?.subtitleCues ?? []).map((j) => [j.id, j])
        );
        for (const j of y.subtitleCues) {
          const Z = L.get(j.id);
          (!E || !Z || j.text !== Z.text || JSON.stringify(j.range) !== JSON.stringify(Z.range)) && (s[j.id] = i++, a.push({
            targetId: j.id,
            targetAnchor: `clip:${j.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!E) {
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
      const A = JSON.stringify(y.transitionIn) !== JSON.stringify(E.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify(E.transitionOut), q = JSON.stringify(y.motion3D) !== JSON.stringify(E.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify(E.metadata?.commercialMotion), G = JSON.stringify(y.timelineStart) !== JSON.stringify(E.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify(E.sourceRange);
      (A || q || G) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: A || q ? "edit-export-bot" : "director-bot",
        actionBubbleZh: A ? "添加转场动效" : q ? "应用动效参数" : `调整 ${an(y.name, 10)}`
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
function Zn(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : Qt[n].displayNameZh;
}
class Zr {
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
    const a = n.phase === "stepping" ? Mi : Ln;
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
    for (const c of this.roomMessages)
      c.senderType === "bot" && a.set(c.senderId, c);
    const s = /* @__PURE__ */ new Map();
    for (const c of this.teamLiveStatus)
      s.set(c.botId, c);
    const i = new Map(
      this.discoveredBots.map((c) => [c.botId, c])
    ), o = [];
    for (const [c, h] of a.entries()) {
      const v = s.get(c);
      if (v && v.state !== "working") continue;
      const f = h.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((D) => D.kind === "tool" && D.state === "running"), b = [...p].reverse().find((D) => D.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, E = $i(N, y);
      if (!E) continue;
      const A = Si(h);
      if (A === void 0) continue;
      const q = Math.min(A, n);
      if (!v && n - q > zn) continue;
      const G = i.get(c), L = G ? `${G.role ?? ""} ${G.displayName}` : void 0, j = Ii(c, L), Z = v?.state === "working";
      o.push({
        botId: c,
        role: j,
        displayNameZh: Zn(
          c,
          j,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Wn(c),
        status: "working",
        targetAnchor: E,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: _i(y, j, N),
        updatedAtIso: Z ? new Date(n).toISOString() : new Date(q).toISOString(),
        ttlMs: Z ? Bn : zn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, h = a.actor?.bots ?? this.discoveredBots, v = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const m = a.steps[p];
      f.set(m.role, m);
    }
    const u = [];
    for (const [p, m] of f.entries()) {
      const b = !!c && c !== "bot" && (p === v || f.size === 1), N = b ? c : p, y = Zn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: Wn(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? Ln : Bn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = Na(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, v = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = c, this.cachedEnteringTargets = h, a && v && this.onChange();
  }
}
const ms = "ovs.workbench.layout.v1", hs = 356, Jt = 304, zi = 580, ps = 312, Yt = 240, Hi = 540, fs = 260, Ga = 168, Wi = 52, ka = 8, bs = 42, Zi = 360, Ui = 260, Vi = 300, gs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ct(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function vs(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Ki(e, n, a) {
  const s = (n ? ka : 0) + (a ? ka : 0), c = (n ? Jt : 0) + (a ? Yt : bs) + s, h = Math.min(
    Zi,
    Math.max(Ui, e - c)
  );
  return e < 480 ? Math.min(h, Math.max(180, Math.floor(e * 0.45))) : h;
}
function Ja(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, v = (c ? ka : 0) + (h ? ka : 0), f = Ki(
    i,
    c,
    h
  ), u = Math.max(
    180,
    Math.min(zi, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(Hi, Math.floor(i * 0.4))
  );
  let m, b, N, y, E, A;
  if (c && h) {
    const ae = Math.max(
      0,
      Math.floor(i - v - f)
    ), re = Math.min(Jt, u), C = Math.min(Yt, p);
    m = ct(a.leftHubWidth, re, u), b = ct(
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
      const U = Math.max(0, m - re), H = Math.min(T, U);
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
    const Y = Math.max(
      0,
      Math.floor(i - b - v - f)
    ), z = Math.max(
      0,
      Math.floor(i - m - v - f)
    );
    y = Math.max(m, Math.min(u, Y)), N = Math.min(Jt, y), A = Math.max(b, Math.min(p, z)), E = Math.min(Yt, A);
  } else if (c) {
    const ae = Math.max(
      0,
      Math.floor(
        i - bs - v - f
      )
    );
    y = Math.max(
      Math.min(Jt, ae),
      Math.min(u, ae)
    ), N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y), A = p, E = Math.min(Yt, A), b = ct(a.rightDrawerWidth, E, A);
  } else if (h) {
    const ae = Math.max(
      0,
      Math.floor(i - v - f)
    );
    A = Math.max(
      Math.min(Yt, ae),
      Math.min(p, ae)
    ), E = Math.min(Yt, A), b = ct(a.rightDrawerWidth, E, A), y = u, N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y), A = p, E = Math.min(Yt, A), b = ct(a.rightDrawerWidth, E, A);
  const q = Wi + ka, G = Math.max(
    0,
    Math.floor(o - q - Ga)
  ), L = Math.min(
    Vi,
    G
  ), j = Math.max(
    Ga,
    Math.floor(o - q - L)
  ), Z = Math.min(Ga, j), D = ct(
    a.timelineHeight,
    Z,
    j
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: D,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: E,
      rightMax: A,
      timelineMin: Z,
      timelineMax: j
    }
  };
}
function Xi() {
  const e = {
    leftHubWidth: hs,
    rightDrawerWidth: ps,
    timelineHeight: fs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(ms);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, h = vs(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: h
    };
  } catch {
    return e;
  }
}
function qi(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ms,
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
function Un() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Ur(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => Xi()
  ), [c, h] = d.useState(() => Un()), [v, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const H = () => {
      const K = e.current?.getBoundingClientRect(), me = Un(), Q = K && Number.isFinite(K.width) && K.width > 0 ? Math.round(K.width) : me.width, be = K && Number.isFinite(K.height) && K.height > 0 ? Math.round(K.height) : me.height;
      h(
        (de) => de.width === Q && de.height === be ? de : { width: Q, height: be }
      );
    };
    H(), window.addEventListener("resize", H);
    let F = null;
    return typeof ResizeObserver < "u" && e.current && (F = new ResizeObserver((X) => {
      const K = X[0];
      if (!K) return;
      const { width: me, height: Q } = K.contentRect;
      if (me > 0 && Q > 0) {
        const be = Math.round(me), de = Math.round(Q);
        h(
          (je) => je.width === be && je.height === de ? je : { width: be, height: de }
        );
      }
    }), F.observe(e.current)), () => {
      window.removeEventListener("resize", H), F?.disconnect();
    };
  }, [e]);
  const m = d.useMemo(
    () => Ja(
      c.width,
      c.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: a, rightDrawerOpen: s }
    ),
    [
      c.width,
      c.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      a,
      s
    ]
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: E } = m, A = i.trackDensity, q = gs[A], G = d.useCallback(
    (H) => {
      o((F) => {
        const X = H(F);
        return qi(X), X;
      });
    },
    []
  ), L = d.useCallback(
    (H) => {
      Number.isFinite(H) && G((F) => {
        const X = Ja(
          c.width,
          c.height,
          {
            leftHubWidth: F.leftHubWidth,
            rightDrawerWidth: F.rightDrawerWidth,
            timelineHeight: F.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), K = ct(
          H,
          X.bounds.leftMin,
          X.bounds.leftMax
        ), me = a && s && F.rightDrawerWidth > X.rightDrawerWidth ? X.rightDrawerWidth : F.rightDrawerWidth;
        return F.leftHubWidth === K && F.rightDrawerWidth === me ? F : { ...F, leftHubWidth: K, rightDrawerWidth: me };
      });
    },
    [c.width, c.height, a, s, G]
  ), j = d.useCallback(() => {
    L(hs);
  }, [L]), Z = d.useCallback(
    (H) => {
      Number.isFinite(H) && G((F) => {
        const X = Ja(
          c.width,
          c.height,
          {
            leftHubWidth: F.leftHubWidth,
            rightDrawerWidth: F.rightDrawerWidth,
            timelineHeight: F.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), K = ct(
          H,
          X.bounds.rightMin,
          X.bounds.rightMax
        ), me = a && s && F.leftHubWidth > X.leftHubWidth ? X.leftHubWidth : F.leftHubWidth;
        return F.rightDrawerWidth === K && F.leftHubWidth === me ? F : { ...F, leftHubWidth: me, rightDrawerWidth: K };
      });
    },
    [c.width, c.height, a, s, G]
  ), D = d.useCallback(() => {
    Z(ps);
  }, [Z]), ae = d.useCallback(
    (H) => {
      if (!Number.isFinite(H)) return;
      const F = ct(
        H,
        b.timelineMin,
        b.timelineMax
      );
      G(
        (X) => X.timelineHeight === F ? X : { ...X, timelineHeight: F }
      );
    },
    [b.timelineMin, b.timelineMax, G]
  ), re = d.useCallback(() => {
    const H = ct(
      fs,
      b.timelineMin,
      b.timelineMax
    );
    G((F) => ({ ...F, timelineHeight: H }));
  }, [b.timelineMin, b.timelineMax, G]), C = d.useCallback(
    (H) => {
      vs(H) && G(
        (F) => F.trackDensity === H ? F : { ...F, trackDensity: H }
      );
    },
    [G]
  ), T = d.useCallback(() => {
    f((H) => H === "preview" ? "none" : "preview");
  }, []), Y = d.useCallback(() => {
    f((H) => H === "timeline" ? "none" : "timeline");
  }, []), z = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${E}px`,
      "--aio-track-row-height": `${q}px`
    }),
    [N, y, E, q]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: E,
    trackDensity: A,
    trackRowHeight: q,
    bounds: b,
    expandedZone: v,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: L,
    resetLeftHubWidth: j,
    setRightDrawerWidth: Z,
    resetRightDrawerWidth: D,
    setTimelineHeight: ae,
    resetTimelineHeight: re,
    setTrackDensity: C,
    toggleExpandPreview: T,
    toggleExpandTimeline: Y,
    restoreExpandedZone: z,
    setIsResizing: p
  };
}
const Gi = 16;
function Vr({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: h = Gi,
  title: v,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), E = d.useRef(null), A = d.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  });
  A.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  };
  const q = d.useCallback(() => {
    const j = y.current;
    if (j) {
      if (y.current = null, E.current = null, j.cleanup(), j.captureElement && typeof j.captureElement.releasePointerCapture == "function")
        try {
          j.captureElement.releasePointerCapture(j.pointerId);
        } catch {
        }
      N(!1), A.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    q();
  }, [q]);
  const G = (j) => {
    if (typeof j.button == "number" && j.button !== 0) return;
    j.preventDefault(), j.stopPropagation(), q();
    const Z = j.currentTarget, D = j.pointerId;
    if (E.current = D, typeof Z.setPointerCapture == "function")
      try {
        Z.setPointerCapture(D);
      } catch {
      }
    const ae = n === "vertical" ? j.clientX : j.clientY, re = s, C = (Y) => {
      const z = Y;
      if (E.current !== null && typeof z.pointerId == "number" && z.pointerId !== E.current)
        return;
      const U = A.current, H = U.orientation === "vertical" ? z.clientX : z.clientY;
      if (!Number.isFinite(H)) return;
      const F = H - ae, X = U.reverseDelta ? -F : F, K = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + X))
      );
      U.onResize(K);
    }, T = (Y) => {
      Y.type !== "blur" && E.current !== null && typeof Y.pointerId == "number" && Y.pointerId !== E.current || q();
    };
    typeof window < "u" && (window.addEventListener("pointermove", C), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), y.current = {
      startPos: ae,
      startValue: re,
      pointerId: j.pointerId,
      captureElement: Z,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", C), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, N(!0), f?.();
  }, L = (j) => {
    let Z = 0;
    if (n === "vertical" ? j.key === "ArrowRight" ? Z = 1 : j.key === "ArrowLeft" && (Z = -1) : j.key === "ArrowDown" ? Z = 1 : j.key === "ArrowUp" && (Z = -1), Z === 0) return;
    j.preventDefault();
    const D = (c ? -Z : Z) * h, ae = Math.max(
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
      onDoubleClick: (j) => {
        j.preventDefault(), j.stopPropagation(), m();
      }
    }
  );
}
function Ji(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Yi(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Qi(e, n) {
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
function Kr({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: v,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: p = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: N,
  systemPopoverOpen: y,
  onRenameProject: E,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: q,
  onToggleSplitCompare: G,
  onTogglePluginProposals: L,
  onOpenExportModal: j,
  onToggleLocale: Z,
  onToggleSystemPopover: D
}) {
  const [ae, re] = d.useState(!1), [C, T] = d.useState(e), Y = () => {
    re(!1);
    const X = C.trim();
    X && X !== e ? E(X) : T(e);
  }, z = Ji(v, h), U = Yi(
    n,
    v,
    h,
    f,
    u,
    p
  ), H = Qi(n, m), F = u + p;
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
              onChange: (X) => T(X.target.value),
              onBlur: Y,
              onKeyDown: (X) => {
                X.key === "Enter" && Y(), X.key === "Escape" && (T(e), re(!1));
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
                T(e), re(!0);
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
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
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
              onClick: j,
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
              onClick: q,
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
              onClick: j,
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
function Xr({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = d.useState(
    () => s ?? Date.now()
  ), [h, v] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const m = setInterval(() => {
      c(Date.now());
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
    () => a ? [] : Li(e, n?.current, f),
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
const er = 8, xa = 0.05, tr = 184;
function Vn(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (v) => {
    n && e.onMove(v);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", h), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", h), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function ar() {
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
function nr(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function sr(e, n) {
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
      const c = `V${o}`;
      s.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? o === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (i.kind === "take-candidates") {
      const c = `T${o}`;
      s.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (i.kind === "audio") {
      const c = `A${o}`;
      s.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((h) => h.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${o}`;
      s.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: n === "zh-CN" ? `${c} 字幕` : `${c} Captions`
      });
    }
  }
  return s;
}
function ir(e) {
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
function rr(e, n) {
  const a = Math.max(1, Ut(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function or(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Kn(e) {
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
function qr({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: h,
  botActions: v,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: y,
  onSplitAtPlayhead: E,
  onSplitClipAtFrame: A,
  onMoveClip: q,
  onTrimClip: G,
  onRippleDeleteClip: L,
  onCloseTrackGaps: j,
  onSnapCutsToBeats: Z,
  onToggleTrackSolo: D,
  onToggleTrackMute: ae,
  onToggleTrackLock: re,
  onAddVideoTrack: C,
  onAddAudioTrack: T,
  onInsertMediaClip: Y,
  onUpsertSubtitleCue: z,
  onUndo: U,
  onRedo: H,
  onBeginTimelineTransaction: F,
  onEndTimelineTransaction: X,
  trackDensity: K,
  onChangeTrackDensity: me,
  isExpanded: Q = !1,
  onToggleExpand: be
}) {
  const [de, je] = d.useState("select"), [gt, R] = d.useState(!0), [V, he] = d.useState(1), [Dt, Kt] = d.useState("standard"), Ft = K ?? Dt, ea = d.useCallback(
    (l) => {
      me ? me(l) : Kt(l);
    },
    [me]
  ), at = d.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const w = Math.max(oa, Math.min(la, l)), k = Math.round(w / xa) * xa, S = Math.max(oa, Math.min(la, k));
    return Number(S.toFixed(2));
  }, []), [vt, Rt] = d.useState(!1), [Te, De] = d.useState(null), [Me, Ke] = d.useState(
    null
  ), [Oe, Le] = d.useState(null), [Xe, Se] = d.useState(null), [xt, zt] = d.useState(null), [jt, At] = d.useState(
    () => b ?? Date.now()
  ), Fe = d.useRef(null), yt = d.useRef(null), Tt = d.useRef(null), Ee = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), dt = d.useRef(null), nt = d.useRef(null), Be = d.useRef(null);
  Be.current = Oe;
  const ze = d.useRef(null);
  ze.current = Xe;
  const oe = d.useRef(
    ar()
  ), le = d.useRef(null), Et = d.useRef(null), Ce = b ?? jt;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    At(Date.now());
    const l = setInterval(() => {
      At(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, h]), d.useEffect(() => () => {
    le.current?.dispose(), le.current = null, dt.current && clearTimeout(dt.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
  }, []);
  const pe = d.useCallback((l) => {
    zt(l), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      zt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      Et.current = null;
      return;
    }
    m !== Et.current && (Et.current = m, pe(m));
  }, [m, pe]);
  const J = s.settings.fps, qe = Ni(s, 15), ue = V < 1 ? Math.max(qe, Math.round(qe / V)) : qe, $t = d.useMemo(
    () => i.reduce((l, w) => l + w.clips.length, 0),
    [i]
  ) === 0, Nt = d.useMemo(
    () => sr(i, a),
    [i, a]
  ), kt = d.useMemo(() => ki(s), [s]), He = d.useMemo(
    () => kt.filter((l) => l.isDownbeat).map((l) => l.frame),
    [kt]
  ), st = d.useMemo(
    () => As(s),
    [s]
  ), Ge = d.useMemo(
    () => wi(ue, J, V),
    [ue, J, V]
  ), We = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  Ee.current = { zoom: V, displayTotalFrames: ue, playheadPct: We };
  const ut = d.useCallback(
    (l, w) => {
      const k = l.getBoundingClientRect(), S = Fe.current?.getBoundingClientRect() ?? null, B = l.scrollLeft, W = l.clientWidth > 0 ? l.clientWidth : k.width, O = S && S.width > 0 ? Math.max(0, S.left - k.left + B) : tr, I = S && S.width > 0 ? S.width : l.scrollWidth > O ? l.scrollWidth - O : W > O ? Math.max(
        1,
        (w > 1 ? W * w : W) - O
      ) : 0, ne = l.scrollWidth > W ? l.scrollWidth - W : w > 1 && W > 0 ? Math.max(0, Math.round(W * w) - W) : 0;
      return {
        scrollRect: k,
        rulerRect: S,
        oldScrollLeft: B,
        viewportWidth: W,
        gutterWidth: O,
        trackWidth: I,
        maxScrollLeft: ne
      };
    },
    []
  ), Xt = d.useCallback(
    (l) => {
      const w = yt.current;
      if (!w) return;
      const k = Ee.current, S = ut(w, k.zoom);
      if (S.trackWidth <= 0) return;
      let B;
      if (typeof l == "number" && Number.isFinite(l))
        B = l;
      else {
        const ne = S.scrollRect.left + S.gutterWidth - S.oldScrollLeft + k.playheadPct / 100 * S.trackWidth, xe = S.scrollRect.left + S.gutterWidth, ye = S.scrollRect.left + S.viewportWidth;
        ne >= xe && ne <= ye ? B = ne : B = xe + Math.max(0, ye - xe) / 2;
      }
      const W = B - S.scrollRect.left - S.gutterWidth, I = (S.oldScrollLeft + W) / S.trackWidth * Math.max(1, k.displayTotalFrames);
      Tt.current = {
        anchorFrame: I,
        anchorViewportOffset: W,
        gutterWidth: S.gutterWidth
      };
    },
    [ut]
  ), Pt = d.useCallback(
    (l, w) => {
      Tt.current || Xt(w), he((k) => {
        const S = typeof l == "function" ? l(k) : l;
        return at(S);
      });
    },
    [Xt, at]
  );
  d.useLayoutEffect(() => {
    const l = Tt.current;
    if (!l) return;
    Tt.current = null;
    const w = yt.current;
    if (!w) return;
    const k = ut(w, V);
    if (k.trackWidth <= 0) return;
    const B = l.anchorFrame / Math.max(1, ue) * k.trackWidth - l.anchorViewportOffset, W = Math.max(
      0,
      Math.min(k.maxScrollLeft, Math.round(B))
    );
    w.scrollLeft = W;
  }, [V, ue, ut]), d.useEffect(() => {
    const l = yt.current;
    if (!l) return;
    const w = (k) => {
      if (!(k.ctrlKey || k.metaKey)) return;
      k.preventDefault();
      const S = k.deltaY < 0, B = S ? 1.2 : 1 / 1.2;
      Pt((W) => {
        let O = at(W * B);
        return S && O <= W && W < la ? O = at(W + xa) : !S && O >= W && W > oa && (O = at(W - xa)), O;
      }, k.clientX);
    };
    return l.addEventListener("wheel", w, { passive: !1 }), () => {
      l.removeEventListener("wheel", w);
    };
  }, [at, Pt]);
  const Ot = d.useCallback(
    (l) => {
      const w = l && l > 0 ? l : Fe.current?.getBoundingClientRect().width || 960, k = Math.max(1, ue / Math.max(1, J));
      return Math.max(10, w / k);
    },
    [ue, J]
  ), it = d.useCallback(
    (l) => {
      const w = [];
      for (const k of i)
        for (const S of k.clips) {
          if (l && S.id === l) continue;
          const B = S.timelineStart.value, W = B + Ut(S, J);
          w.push(B, W);
        }
      return w;
    },
    [i, J]
  ), mt = d.useCallback(
    (l, w) => Ps({
      rawFrame: l,
      snappingEnabled: gt,
      snapTolerancePx: er,
      zoomPxPerSec: Ot(w?.laneWidthPx),
      fps: J,
      playheadFrame: w?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(w?.excludeClipId),
      downbeatFrames: He
    }),
    [
      gt,
      Ot,
      J,
      o.value,
      it,
      He
    ]
  ), ve = d.useCallback(
    (l) => l ? i.find((w) => w.clips.some((k) => k.id === l)) ?? null : null,
    [i]
  ), fe = d.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const k = Nt.get(l.id)?.shortLabel ?? l.name;
      return pe(
        a === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Nt, pe, a]
  ), wt = d.useCallback(() => {
    if (!c) return;
    const l = ve(c);
    fe(l) || E(c);
  }, [c, ve, fe, E]), ht = d.useCallback(() => {
    if (!c || !L) return;
    const l = ve(c);
    fe(l) || (L(c), pe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    L,
    ve,
    fe,
    pe,
    a
  ]), Lt = d.useCallback(() => {
    const l = ve(c), w = l && l.kind === "video" ? l : i.find((k) => k.kind === "video") ?? i[0];
    w && (fe(w) || j(w.id));
  }, [c, ve, i, fe, j]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const l = (w) => {
      if (nr(w.target)) return;
      const k = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && k === "b") {
        w.preventDefault(), wt();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && k === "z") {
          w.preventDefault(), he(1);
          return;
        }
        if (k === "a" || k === "v") {
          w.preventDefault(), je("select"), De(null);
          return;
        }
        if (k === "b") {
          w.preventDefault(), je("blade");
          return;
        }
        if (k === "n") {
          w.preventDefault(), R((S) => !S);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && c && L && (w.preventDefault(), ht());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    wt,
    ht,
    c,
    L
  ]);
  const g = d.useCallback(
    (l, w) => {
      const k = Math.max(1, w.width), S = Math.min(1, Math.max(0, (l - w.left) / k)), B = Math.min(qe, Math.round(S * ue)), W = mt(B, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      Ke(W.guideFrame), y(It(W.frame, J));
    },
    [qe, ue, mt, y, J]
  ), _ = (l) => {
    if (l.button !== 0) return;
    const w = Fe.current;
    if (!w) return;
    l.preventDefault(), le.current?.dispose(), le.current = null;
    let k = null;
    const S = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), k = null;
    }, B = () => {
      nt.current = null, !(k === null || !Fe.current) && (g(k, Fe.current.getBoundingClientRect()), k = null);
    }, W = Vn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: F,
      onEndTransaction: () => {
        le.current = null, X?.();
      },
      onMove: (O) => {
        k = O.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(B)) : B();
      },
      onCommit: () => {
        const O = k;
        S(), O !== null && Fe.current && g(O, Fe.current.getBoundingClientRect()), Ke(null);
      },
      onAbort: () => {
        S(), Ke(null);
      },
      onCommitError: (O) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", O);
      }
    });
    le.current = W;
    try {
      const O = w.getBoundingClientRect();
      g(l.clientX, O);
    } catch (O) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", O), W.dispose();
    }
  }, ee = (l, w, k, S) => {
    if (l.button !== 0 || de === "blade" && w === "move" || (l.stopPropagation(), fe(k))) return;
    le.current?.dispose(), le.current = null;
    const W = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), O = Math.max(1, W?.width ?? 960), I = S.timelineStart.value, ne = Math.max(1, Ut(S, J)), xe = I + ne, ye = Math.max(0, S.sourceRange.startTime.value), et = rr(S, J);
    let tt = 0, rt;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const M of k.clips) {
        if (M.id === S.id) continue;
        const $ = M.timelineStart.value, Ne = $ + Ut(M, J);
        Ne <= I && Ne > tt && (tt = Ne), $ >= xe && (rt === void 0 || $ < rt) && (rt = $);
      }
    N(S.id);
    const pt = {
      kind: w,
      clipId: S.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: l.clientX,
      origStartFrame: I,
      origDurationFrames: ne,
      origSourceInFrame: ye,
      mediaDurationFrames: et,
      minNeighborStartFrame: tt,
      maxNeighborEndFrame: rt,
      laneWidthPx: O,
      currentStartFrame: I,
      currentDurationFrames: ne,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    Le(pt), Be.current = pt;
    const ot = (M) => {
      const $ = Be.current;
      if (!$) return;
      const Ne = M.clientX - $.startClientX, Ze = Math.round(Ne / $.laneWidthPx * ue);
      if ($.kind === "move") {
        const _t = Math.max(0, $.origStartFrame + Ze), ft = mt(_t, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        });
        Ke(ft.guideFrame);
        let Pe = $.targetTrackId, lt = $.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ra = document.elementsFromPoint(
            M.clientX,
            M.clientY
          );
          for (const Sa of Ra) {
            const ua = Sa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ua) {
              const ta = i.find((ma) => ma.id === ua);
              ta && (Pe = ta.id, lt = ta.kind);
              break;
            }
          }
        }
        const Wt = {
          ...$,
          currentStartFrame: ft.frame,
          targetTrackId: Pe,
          targetTrackKind: lt,
          deltaFrames: ft.frame - $.origStartFrame
        };
        Be.current = Wt, Le(Wt);
      } else if ($.kind === "trim-in") {
        const _t = $.origStartFrame + Ze, ft = mt(_t, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), Pe = In({
          edge: "in",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: $.origStartFrame + $.origDurationFrames,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: ft.frame,
          fps: J,
          minStartFrame: $.minNeighborStartFrame
        });
        Ke(ft.snapped ? Pe.clampedFrame : null);
        const lt = {
          ...$,
          currentStartFrame: Pe.nextStartFrame,
          currentDurationFrames: Pe.nextEndFrame - Pe.nextStartFrame,
          deltaFrames: Pe.nextStartFrame - $.origStartFrame
        };
        Be.current = lt, Le(lt);
      } else {
        const _t = $.origStartFrame + $.origDurationFrames, ft = _t + Ze, Pe = mt(ft, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), lt = In({
          edge: "out",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: _t,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: Pe.frame,
          fps: J,
          maxEndFrame: $.maxNeighborEndFrame
        });
        Ke(Pe.snapped ? lt.clampedFrame : null);
        const Wt = {
          ...$,
          currentDurationFrames: lt.nextEndFrame - lt.nextStartFrame,
          deltaFrames: lt.nextEndFrame - _t
        };
        Be.current = Wt, Le(Wt);
      }
    }, Ae = Vn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: F,
      onEndTransaction: () => {
        le.current = null, X?.();
      },
      onMove: ot,
      onAbort: () => {
        Be.current = null, Le(null), Ke(null);
      },
      onCommit: () => {
        const M = Be.current;
        if (Be.current = null, Le(null), Ke(null), !!M)
          if (M.kind === "move") {
            const $ = i.find(
              (Ne) => Ne.id === M.targetTrackId
            );
            $ && $.kind !== M.sourceTrackKind ? pe(
              a === "zh-CN" ? `「${Kn(M.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${M.sourceTrackKind} clip onto ${$.kind} track`
            ) : $ && $.locked ? fe($) : q && (M.currentStartFrame !== M.origStartFrame || M.targetTrackId !== M.sourceTrackId) && q(
              M.clipId,
              M.targetTrackId,
              It(M.currentStartFrame, J)
            );
          } else M.kind === "trim-in" && G ? M.deltaFrames !== 0 && G(
            M.clipId,
            "in",
            It(M.deltaFrames, J)
          ) : M.kind === "trim-out" && G && M.deltaFrames !== 0 && G(
            M.clipId,
            "out",
            It(M.deltaFrames, J)
          );
      },
      onCommitError: (M) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", M), pe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = Ae;
  }, ie = (l, w) => {
    const k = w.timelineStart.value, S = Math.max(1, Ut(w, J)), B = k + S, O = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let I;
    if (O && O.width > 0) {
      const ye = Math.min(
        1,
        Math.max(0, (l.clientX - O.left) / O.width)
      );
      I = Math.round(ye * ue);
    } else
      I = Math.round(k + S / 2);
    const ne = mt(I, {
      excludeClipId: w.id,
      laneWidthPx: O?.width
    }), xe = Sn(J);
    return S >= xe * 2 ? Math.min(B - xe, Math.max(k + xe, ne.frame)) : Math.min(B - 1, Math.max(k + 1, ne.frame));
  }, ke = (l, w, k) => {
    if (de === "blade") {
      if (l.stopPropagation(), fe(w)) return;
      const S = k.timelineStart.value, B = Math.max(1, Ut(k, J)), W = S + B, O = Sn(J), I = Te && Te.clipId === k.id ? Te.frame : ie(l, k);
      if (B < O * 2 || I - S < O || W - I < O) {
        pe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${O} 帧` : `Cannot split: both resulting segments must be at least ${O} frames`
        ), De(null);
        return;
      }
      A ? A(k.id, I) : (y(It(I, J)), E(k.id)), De(null);
      return;
    }
    N(k.id);
  }, we = (l, w, k) => {
    if (!Y) return;
    const S = l.kind === "audio" ? "audio" : "video", B = w ? i.find((O) => O.id === w) : (() => {
      const O = i.filter((ne) => ne.kind === S);
      return O.find((ne) => !ne.locked) ?? O[0];
    })();
    if (!B) return;
    if (B.kind !== S) {
      pe(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Kn(B.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (fe(B)) return;
    Y(B.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(J * 4)),
      mode: "insert"
    });
    const W = Nt.get(B.id);
    pe(
      a === "zh-CN" ? `已将素材插入到 ${W?.shortLabel ?? B.name}` : `Inserted media onto ${W?.shortLabel ?? B.name}`
    );
  }, Je = (l, w) => {
    l.preventDefault();
    const k = l.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const S = JSON.parse(k), B = l.currentTarget.getBoundingClientRect(), W = B.width > 0 ? Math.min(1, Math.max(0, (l.clientX - B.left) / B.width)) : 0, O = Math.round(W * ue);
        we(S, w.id, O);
      } catch {
      }
  }, Ie = d.useCallback(() => {
    const l = ze.current;
    if (!l || !z) {
      ze.current = null, Se(null);
      return;
    }
    const w = l.text.trim();
    if (!w) {
      ze.current = null, Se(null);
      return;
    }
    const k = Math.max(0, Math.round(l.startFrame)), S = Math.max(k + 1, Math.round(l.endFrame));
    ze.current = null, Se(null), z(l.trackId, l.clipId, {
      id: l.cueId,
      range: Mn(
        It(k, J),
        It(S - k, J)
      ),
      text: w
    });
  }, [z, J]), Ct = d.useCallback(() => {
    ze.current = null, Se(null);
  }, []), Ye = (l) => {
    if (fe(l) || !z) return;
    const w = l.clips[0];
    if (!w) return;
    const k = Math.max(0, o.value), S = Math.max(12, Math.round(J * 2)), B = `cue_custom_${Date.now().toString(36).slice(-5)}`, W = {
      id: B,
      range: Mn(
        It(k, J),
        It(S, J)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    z(l.id, w.id, W), oe.current.open();
    const O = {
      trackId: l.id,
      clipId: w.id,
      cueId: B,
      text: W.text,
      startFrame: k,
      endFrame: k + S
    };
    ze.current = O, Se(O);
  }, Qe = h.filter(
    (l) => us(l, Ce)
  ), Re = v.slice(-3).reverse(), Mt = Re.length > 0 ? Re.map((l) => ({
    id: l.id,
    name: Qt[l.role].displayNameZh,
    color: Qt[l.role].colorHex,
    text: l.summaryZh
  })) : Qe.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), Ht = (l) => Qe.find((w) => w.targetAnchor === l) ?? null, Ma = (l) => {
    const w = Ci(l.id, 36), k = w.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((S, B) => {
          const W = Math.max(2, S * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: B * 4 + 0.5,
              y: (14 - W) / 2,
              width: 2.5,
              height: W,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            B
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
      "data-track-density": Ft,
      style: {
        "--aio-track-row-height": `${gs[Ft]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Mt.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Mt.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: l.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: l.name }),
                /* @__PURE__ */ t.jsx("span", { children: l.text })
              ] }, l.id)) }),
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
                    je("select"), De(null);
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
                onClick: () => R((l) => !l),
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
                disabled: $t || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: wt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: $t || !c || !L,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: ht,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: $t,
                onClick: Lt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: $t,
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
                onClick: () => Rt((l) => !l),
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
                children: wa(o)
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
                max: qe,
                step: 1,
                value: o.value,
                onChange: (l) => y(It(Number(l.target.value), J))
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
                ].map((l) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Ft === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": Ft === l.id,
                    title: `${a === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => ea(l.id),
                    children: a === "zh-CN" ? l.zh : l.en
                  },
                  l.id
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
                  onClick: () => Pt((l) => On(l, "out")),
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
                  step: xa,
                  value: V,
                  onChange: (l) => Pt(Number(l.target.value))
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
                  onClick: () => Pt((l) => On(l, "in")),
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
                  onClick: () => he(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Q ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Q,
                title: Q ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => be?.(),
                children: Q ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        vt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: st.map((l) => {
            const w = Da(l.label), k = (l.durationFrames / Math.max(1, J)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (S) => {
                  S.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(l)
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
                      "data-testid": `media-bin-insert-${l.mediaAssetId}`,
                      onClick: () => we(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        $t && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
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
                    ref: Fe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": qe,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: _,
                    children: [
                      Ge.map((l) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      Me !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Me / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${We}%` },
                          title: wa(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const w = Nt.get(l.id), k = w?.anchor ?? `track:${l.id}`, S = w?.shortLabel ?? l.name, B = Ht(k), W = Oe !== null && Oe.kind === "move" && Oe.targetTrackId === l.id && Oe.sourceTrackId !== l.id, O = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${W ? "aio-track-drop-target" : ""} ${O !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": k,
                    "data-ovs-choreo-entering": O !== void 0 ? "true" : void 0,
                    style: B || O !== void 0 ? {
                      ...B ? {
                        boxShadow: `inset 0 0 0 1.5px ${B.colorHex}`,
                        background: `${B.colorHex}12`
                      } : {},
                      ...O !== void 0 ? { "--stagger-index": O } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: S }),
                          B && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: B.colorHex },
                              children: B.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && z && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Ye(l),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${l.id}`,
                              "aria-pressed": l.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => D?.(l.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${l.id}`,
                              "aria-pressed": l.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => ae(l.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${l.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${l.id}`,
                              "aria-pressed": l.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => re(l.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${l.id}`,
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => Je(I, l),
                          onMouseLeave: () => {
                            Te?.trackId === l.id && De(null);
                          },
                          children: [
                            l.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${l.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            kt.filter((I) => I.isDownbeat).map((I) => {
                              const ne = Math.min(
                                100,
                                I.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${I.id}`
                              );
                            }),
                            Me !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Me / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === l.id && /* @__PURE__ */ t.jsx(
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
                            l.kind === "subtitle" ? l.clips.flatMap(
                              (I) => I.subtitleCues.map((ne) => {
                                const xe = ne.range.startTime.value, ye = Math.max(1, ne.range.duration.value), et = xe / Math.max(1, ue) * 100, tt = Math.max(
                                  8,
                                  ye / Math.max(1, ue) * 100
                                ), rt = Xe !== null && Xe.cueId === ne.id, pt = f?.[ne.id], ot = `clip:${ne.id}`, Ae = Ht(ot);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${rt ? "aio-subtitle-editing" : ""} ${pt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${ne.id}`,
                                    "data-ovs-target": ot,
                                    "data-ovs-choreo-entering": pt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${et}%`,
                                      width: `${tt}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ...Ae ? {
                                        borderColor: Ae.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Ae.colorHex}`
                                      } : {},
                                      ...pt !== void 0 ? { "--stagger-index": pt } : {}
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (M) => {
                                      if (M.stopPropagation(), fe(l)) return;
                                      oe.current.open();
                                      const $ = {
                                        trackId: l.id,
                                        clipId: I.id,
                                        cueId: ne.id,
                                        text: ne.text,
                                        startFrame: xe,
                                        endFrame: xe + ye
                                      };
                                      ze.current = $, Se($);
                                    },
                                    children: rt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (M) => M.stopPropagation(),
                                        onPointerDown: (M) => M.stopPropagation(),
                                        onBlur: (M) => {
                                          const $ = M.relatedTarget, Ne = !!($ && M.currentTarget.contains($));
                                          oe.current.handleBlur(
                                            Ne,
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
                                              value: Xe.text,
                                              onChange: (M) => {
                                                const $ = M.target.value;
                                                Se((Ne) => {
                                                  const Ze = Ne ? { ...Ne, text: $ } : null;
                                                  return ze.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Ie,
                                                  Ct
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
                                              value: Xe.startFrame,
                                              onChange: (M) => {
                                                const $ = Number(M.target.value);
                                                Se((Ne) => {
                                                  const Ze = Ne ? { ...Ne, startFrame: $ } : null;
                                                  return ze.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Ie,
                                                  Ct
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
                                              value: Xe.endFrame,
                                              onChange: (M) => {
                                                const $ = Number(M.target.value);
                                                Se((Ne) => {
                                                  const Ze = Ne ? { ...Ne, endFrame: $ } : null;
                                                  return ze.current = Ze, Ze;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Ie,
                                                  Ct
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
                                                oe.current.handleExplicitSave(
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
                            ) : l.clips.map((I) => {
                              const ne = Oe?.clipId === I.id, xe = ne ? Oe.currentStartFrame : I.timelineStart.value, ye = ne ? Oe.currentDurationFrames : Math.max(1, Ut(I, J)), et = xe / Math.max(1, ue) * 100, tt = Math.max(
                                4,
                                ye / Math.max(1, ue) * 100
                              ), rt = I.id === c, pt = `clip:${I.id}`, ot = Ht(pt), Ae = f?.[I.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": rt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": xe,
                                  "data-clip-duration-frames": ye,
                                  "data-ovs-target": pt,
                                  "data-ovs-choreo-entering": Ae !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${ir(l.kind)} ${rt ? "clip-selected" : ""} ${ne ? "clip-dragging" : ""} ${Ae !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${et}%`,
                                    width: `${tt}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...ot ? {
                                      borderColor: ot.colorHex,
                                      boxShadow: `0 0 0 1.5px ${ot.colorHex}`
                                    } : {},
                                    ...Ae !== void 0 ? { "--stagger-index": Ae } : {}
                                  },
                                  onPointerDown: (M) => ee(M, "move", l, I),
                                  onMouseMove: (M) => {
                                    if (de !== "blade" || l.locked) return;
                                    const $ = ie(M, I);
                                    De({
                                      trackId: l.id,
                                      clipId: I.id,
                                      frame: $
                                    });
                                  },
                                  onClick: (M) => ke(M, l, I),
                                  onKeyDown: (M) => {
                                    (M.key === "Enter" || M.key === " ") && (M.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (M) => ee(M, "trim-in", l, I)
                                      }
                                    ),
                                    I.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${I.id}`,
                                        title: `入场转场 · ${I.transitionIn.presetId} (${I.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          I.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: I.name }),
                                      I.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${I.id}`,
                                          title: `公式与架构动效 · ${I.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      I.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${I.id}`,
                                          title: `3D 动效 · ${I.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!I.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${I.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      ot && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: ot.colorHex },
                                          children: ot.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && Ma(I),
                                    I.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${I.id}`,
                                        title: `出场转场 · ${I.transitionOut.presetId} (${I.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          I.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ne && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: or(Oe.deltaFrames, J)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (M) => ee(M, "trim-out", l, I)
                                      }
                                    )
                                  ]
                                },
                                I.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  l.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const lr = {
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
function cr(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function dr({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: h,
  onSelectOption: v,
  onFreeformReply: f,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: m
}) {
  const [b, N] = d.useState(""), [y, E] = d.useState({}), A = lr[n.triggerKind], q = i ?? Os, G = [...n.options].sort((C, T) => C.recommended && !T.recommended ? -1 : !C.recommended && T.recommended ? 1 : 0), L = a ? Math.round(
    a.steps.reduce((C, T) => {
      const Y = y[T.stepId], z = Y?.enabledByUser ?? T.enabledByUser, U = !!Y?.downgradeToLocal;
      return !z || U || T.routeTier !== "external_paid_hero" ? C : C + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, j = (C) => {
    C.preventDefault();
    const T = b.trim();
    T && (f(n, T), N(""));
  }, Z = s?.candidates[0] ?? null, D = Da(n.pausedNodeId), ae = new Set(c), re = (o ?? []).filter(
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
                const T = y[C.stepId], Y = T?.enabledByUser ?? C.enabledByUser, z = !!T?.downgradeToLocal, U = cr(C, z);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": z ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (H) => E((F) => ({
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
                            onClick: () => E((H) => ({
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
                      C.origin === "hybrid_merged" ? "融合最优" : C.authorBotIds.map((Y) => Da(Y)).join(" + "),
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
                        checked: q.mode === "authorized_bot_auto",
                        onChange: (C) => p(C.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      q.mode === "authorized_bot_auto" ? `开启 · >=${q.minOutcomeScore}分且领先+${q.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              re.length > 0 && m && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((C, T) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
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
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: j, children: [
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
function ur(e) {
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
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), h = new Int32Array(e.length + 1);
  for (let u = e.length - 1; u >= 0; u--)
    o[u] = e[u] === "`" ? u : o[u + 1], c[u] = !a[u] && e[u] === "*" ? u : c[u + 1], h[u] = !a[u] && e[u] === "]" ? u : h[u + 1];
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
      const N = ur(e.slice(b + 2, m)), y = da(e.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ t.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ t.jsx(d.Fragment, { children: y }, u);
    } else if (e[u] === "*") {
      const b = e[u + 1] === "*", N = u + (b ? 2 : 1), y = c[N] ?? 0;
      if (y <= N || b && e[y + 1] !== "*") continue;
      const E = da(e.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: E }, u) : /* @__PURE__ */ t.jsx("em", { children: E }, u);
    } else continue;
    v.push(e.slice(f, u), p), f = m + 1, u = m;
  }
  return v.push(e.slice(f)), v;
}
const xs = /^\s*```/, ys = /^\s*(#{1,6})\s+(.+)$/, sn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ya = /^\s*>\s?/, Xn = (e) => xs.test(e) || ys.test(e) || sn.test(e) || ya.test(e);
function rn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function mr(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = rn(e), s = rn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const qn = (e) => da(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Gn(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    da(n)
  ] }, a));
}
function hr({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(ys), h = o.match(sn), v = mr(o, n[s]);
    if (xs.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: da(c[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(sn);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ t.jsx("li", { children: da(m) }, b)) }, i));
    } else if (ya.test(o)) {
      const f = [o.replace(ya, "")];
      for (; s < n.length && ya.test(n[s]); ) f.push(n[s++].replace(ya, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: Gn(f) }, i));
    } else if (v) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !Xn(n[s]); )
        f.push(rn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((u, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[p] }, children: qn(u) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((m, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[b] }, children: qn(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !Xn(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: Gn(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function pr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function fr(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function br({ messageId: e, steps: n, live: a }) {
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
function gr(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const vr = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Jn = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, xr = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function yr(e) {
  return Qt[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Nr(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function Gr({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: v = "ask_before_generating",
  budgetGuard: f = Ws,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: E = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: q = null,
  roomMode: G = "local_builtin_studio",
  orcaGroupTitle: L,
  orcaConnected: j = !1,
  discoveredBots: Z,
  defaultResponderBotId: D = "director-bot",
  roomMessages: ae = [],
  harnessManifest: re,
  continueInOrcaNote: C = null,
  orcaDispatchFeedback: T,
  projectName: Y = "未命名工程",
  environments: z = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: H,
  installedEngines: F = [],
  loadingEngines: X = !1,
  engineModels: K = [],
  loadingModels: me = !1,
  selectedAgentId: Q = null,
  selectedModelId: be = null,
  selectedEffort: de = null,
  onSelectEngine: je,
  onSelectModel: gt,
  onSelectEffort: R,
  memberSessions: V = [],
  activeSessionId: he = null,
  loadingSessions: Dt = !1,
  onOpenSessionsPopover: Kt,
  onSelectSession: Ft,
  onCreateNewSession: ea,
  onRenameSession: at,
  mentionOnlyMode: vt = !1,
  onToggleMentionOnlyMode: Rt,
  onSteerNowMessage: Te,
  onResolveRuntimeApproval: De,
  onRecoverFailedMessage: Me,
  onOpenRoleSoulEditor: Ke,
  queuedFollowUps: Oe = [],
  nativeFollowUp: Le = !1,
  canRetryOrcaReply: Xe,
  onRetryOrcaReply: Se,
  canUndoChatActions: xt,
  onUndoChatActions: zt,
  onAdoptChatActions: jt,
  onConfirmChatMedia: At,
  teamLiveStatus: Fe = [],
  initialTeamMenuOpen: yt = !1,
  initialMoreMenuOpen: Tt = !1,
  initialMembersPopoverOpen: Ee = !1,
  onSetDefaultResponderBotId: dt,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: Be,
  onOpenCreateTeamTemplateWizard: ze,
  onRetryOrcaDispatch: oe,
  onPickAttachments: le,
  onDropAttachments: Et,
  onSendRoomMessage: Ce,
  onInterruptTurn: pe,
  onQueueFollowUp: J,
  onRunFourBotDemo: qe,
  onSendInstruction: ue,
  onAcceptPatch: Ca,
  onRetryPatch: $t,
  onRejectPatch: Nt,
  onToggleComparePatch: kt,
  onPromoteTakeProposal: He,
  onChangePermissionMode: st,
  onUpdateBudgetCap: Ge,
  onSelectNeedsMeOption: We,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: Xt,
  onToggleAutoApprovePolicy: Pt,
  onRollbackConflictAudit: Ot,
  shotRoutingPreview: it = null,
  onOpenModelSettings: mt
}) {
  const [ve, fe] = d.useState(""), [wt, ht] = d.useState(yt), [Lt, g] = d.useState(Tt), [_, ee] = d.useState(
    Ee
  ), [ie, ke] = d.useState(A), [we, Je] = d.useState(!1), [Ie, Ct] = d.useState(!1), [Ye, Qe] = d.useState(!1), [Re, Mt] = d.useState(!1), [Ht, Ma] = d.useState({}), [l, w] = d.useState([]), [k, S] = d.useState(null), [B, W] = d.useState(!1), [O, I] = d.useState(!1), [ne, xe] = d.useState(!1), [ye, et] = d.useState(), [tt, rt] = d.useState(-1), [pt, ot] = d.useState([]), Ae = d.useRef(), [M, $] = d.useState({}), Ne = d.useRef(null), Ze = d.useRef(null), _t = d.useRef(null), ft = d.useRef(null), Pe = d.useRef(!0), lt = d.useRef(0), Wt = ae.some((r) => r.turnTrace?.state === "working"), [Ra, Sa] = d.useState(Date.now), bt = d.useRef(null), ua = d.useRef(null), ta = Ls(u);
  d.useEffect(() => {
    const r = ft.current;
    r && Pe.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ae]), d.useEffect(() => {
    const r = ft.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Pe.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!Wt) return;
    Sa(Date.now());
    const r = setInterval(() => Sa(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Wt]);
  const ma = Z?.filter((r) => r.origin === "orca_real_bot") ?? [], aa = G === "orca_linked_group" ? ma.filter(jn) : [], na = aa.length > 0 ? aa : Bs(D), mn = ye?.query ?? "", hn = aa.filter(({ displayName: r }) => r.toLowerCase().includes(mn)), pn = /* @__PURE__ */ new Set([...pt, ...[...ae].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), fn = [
    ...zs.some((r) => r.includes(mn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(pn).flatMap((r) => hn.filter(({ botId: x }) => x === r))
  ], bn = hn.filter(({ botId: r }) => !pn.has(r)), sa = [...fn, ...bn], ha = !!(ye && sa.length);
  d.useEffect(() => {
    if (Ae.current === void 0 || !bt.current) return;
    const r = Ae.current;
    Ae.current = void 0, bt.current.focus(), bt.current.setSelectionRange(r, r);
  }, [ve]);
  const pa = aa.filter((r) => !r.paused).length, ia = aa.length > 0 ? "orca_linked_group" : "local_builtin_studio", gn = ia === "local_builtin_studio" && ma.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    ma.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Be, children: "导入已有团队" })
  ] }), fa = na.find((r) => r.botId === D) ?? na[0] ?? null, Aa = re ?? Hs({
    roomMode: ia,
    orcaConnected: j,
    linkedBotCount: pa
  }), ra = [...ae].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), qt = () => {
    ht(!1), g(!1), ee(!1);
  }, $e = () => {
    et(void 0), I(!1), xe(!1), ke(!1), Je(!1), Ct(!1), Qe(!1), Mt(!1);
  }, vn = wt || Lt || _ || ha || O || ne || ie || we || Ie || Ye || Re;
  d.useEffect(() => {
    if (!vn) return;
    const r = (P) => {
      P.key === "Escape" && (qt(), $e());
    }, x = (P) => {
      const te = P.target;
      if (te instanceof Node) {
        if (!Ne.current?.contains(te)) {
          qt(), $e();
          return;
        }
        Ze.current?.contains(te) || qt(), _t.current?.contains(te) || $e();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [vn]);
  const Ns = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, Pa = (r, x) => {
    const P = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(P), ge = te?.[1]?.toLowerCase();
    if (ge === void 0 || ge.includes(" ") && !aa.some(({ displayName: Ea }) => Ea.toLowerCase().startsWith(ge))) {
      et(void 0);
      return;
    }
    const _e = x - (te?.[1]?.length ?? 0) - 1, St = r[_e - 1];
    if (St && /[._%+@-]/.test(St)) {
      et(void 0);
      return;
    }
    ye?.start === _e && ye.end === x && ye.query === ge || (et({ start: _e, end: x, query: ge }), rt(-1), xe(!1), ke(!1));
  }, ks = (r, x) => {
    fe(r), r.startsWith("/") ? (I(!0), et(void 0), xe(!1), ke(!1)) : (I(!1), Pa(r, x));
  }, Oa = async (r) => {
    S(null);
    try {
      const x = await r();
      w((P) => [...new Map(
        [...P, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      S(x instanceof Error ? x.message : String(x));
    }
  }, xn = (r) => Oa(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Us(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), ws = (r) => {
    r.preventDefault(), W(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Et ? Oa(() => Et(x)) : xn(x));
  }, Ia = (r = "idle") => {
    const x = ve.trim();
    if (!(!x && l.length === 0)) {
      if (r === "steer_now" && Te) {
        Te({
          content: x,
          ...l.length > 0 ? { attachments: l } : {}
        }), fe(""), w([]), $e(), bt.current && (bt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !Le && J) {
        J(x), fe(""), bt.current && (bt.current.style.height = "auto");
        return;
      }
      Ce ? Ce({
        content: x,
        ...l.length > 0 ? { attachments: l } : {}
      }) : ue(x), fe(""), w([]), $e(), bt.current && (bt.current.style.height = "auto");
    }
  }, Cs = (r) => {
    r.preventDefault(), Ia(ra ? "queue" : "idle");
  }, Ms = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (ha) {
        if (r.key === "Escape") {
          r.preventDefault(), et(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = sa.length, P = tt < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (tt + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          rt(P), document.getElementById(`mention-option-${sa[P]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = sa[Math.max(tt, 0)];
          x && yn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Ia(ra ? "queue" : "idle"));
    }
  }, yn = (r) => {
    if (!ye) return;
    const x = `@${r.displayName} `, P = ve.slice(ye.end).replace(/^ +/, "");
    Ae.current = ye.start + x.length, fe(ve.slice(0, ye.start) + x + P), r.botId !== "everyone" && ot((te) => [r.botId, ...te.filter((ge) => ge !== r.botId)]), et(void 0);
  }, Ss = (r) => {
    $((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Zt = fa ? fa.displayName : "分镜导演", La = F.find((r) => r.agentId === Q) ?? F.find((r) => r.isDefault) ?? F[0] ?? null, Gt = K.find((r) => r.modelId === be) ?? K.find((r) => r.isDefault) ?? K[0] ?? null, Is = z.find((r) => r.id === U) ?? z[0] ?? { label: "本机" }, ja = V.find((r) => r.sessionId === he) ?? null, Ta = j && F.length > 0, Nn = Ta ? [
    La?.displayName ?? La?.agentId,
    Gt?.label ?? Gt?.modelId,
    Gt && Gt.effortsKnown !== !1 && Gt.efforts.length > 0 ? de ?? Gt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", kn = new Map(Fe.map((r) => [r.botId, r])), js = Fe.filter(({ state: r }) => r === "working").length, ba = Aa.mcpServers[0], Ba = q?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ga = ia === "orca_linked_group" ? `${pa} 位真实 Bot 已连接 · ${js} 位工作中 · 默认负责人：${Zt}` : `本地协作模式 · 默认负责人：${Zt}（连接 Orca 后可切换真实团队）`, Ts = new Set(E), va = [...y].reverse().find((r) => !Ts.has(r.auditId)), Es = s.length > 0 || i.length > 0, wn = ae.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(va && Ot), $s = `$${ta.toFixed(2)}/$${Nr(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: Ne,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ia,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Ze,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${pa > 0 && j ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": pa > 0 && j ? "green" : "muted",
                    title: L ? `${L} · ${ga}` : ga,
                    "aria-label": L ? `${L} · ${ga}` : ga
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": L ? !0 : void 0, title: L ?? Ba, children: L ? `Orca Group · ${L}` : Ba }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": _,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Zt}）`,
                    onClick: () => {
                      const r = !_;
                      qt(), ee(r);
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
                    className: `ovs-header-icon-btn ${wt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": wt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !wt;
                      qt(), ht(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Lt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Lt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Lt;
                      qt(), g(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              _ && /* @__PURE__ */ t.jsxs(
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
                        Zt,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ia === "orca_linked_group" ? `${pa} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    na.map((r) => {
                      const x = r.botId === fa?.botId, P = j && r.origin === "orca_real_bot" && jn(r) && !r.paused, te = kn.get(r.botId), ge = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : P ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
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
                                r.paused ? "暂停" : te ? Jn[te.state] : P ? "在线" : "待命"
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
                                  dt?.(r.botId), ee(!1);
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
              wt && /* @__PURE__ */ t.jsxs(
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
                          ht(!1), Be?.();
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
                          ht(!1), ze?.();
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
                          ht(!1), nt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Ke && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          ht(!1), Ke(fa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ba && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ba.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: ba.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Lt && /* @__PURE__ */ t.jsxs(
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
                          g(!1), qe("brand-15s-flagship");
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
                          g(!1), qe("tech-unboxing-15s");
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
                          g(!1), qe("mood-color-demo");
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
                          g(!1), $e(), ke((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          $s,
                          "）"
                        ]
                      }
                    ),
                    mt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          g(!1), mt();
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
        Fe.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: na.map(({ botId: r, displayName: x }) => {
          const P = kn.get(r);
          return P && /* @__PURE__ */ t.jsxs("div", { "data-state": P.state, "data-active-chat-id": P.activeChatId, title: P.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Jn[P.state]
            ] }),
            P.activeSummary && /* @__PURE__ */ t.jsx("small", { children: P.activeSummary })
          ] }, r);
        }) }),
        gn,
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: ft,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Pe.current = !0 : r.scrollTop < lt.current && (Pe.current = !1), lt.current = r.scrollTop;
            },
            onClick: qt,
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
              !wn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                gn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: vr.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ce ? Ce({ content: r }) : ue(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              ae.map((r) => {
                const x = r.turnTrace, P = x?.actionExecution, te = T?.[r.messageId], ge = !!M[r.messageId], _e = x?.state === "working", St = x?.activitySteps?.length ? x.activitySteps : x ? pr(x) : [], Ea = [...St].reverse().find((se) => se.kind === "tool" && se.state === "running"), Cn = [...St].reverse().find((se) => se.kind === "assistant_note"), za = _e && x.agentStatusDetail === "waiting_approval", Ha = fr(x?.startedAtMs, _e ? Math.max(Ra, x.startedAtMs ?? 0) : x?.completedAtMs), _s = za ? "等待确认中" : Ea ? `正在执行：${Ea.label}` : "思考中", Ds = !_e || r.content !== Cn?.label && r.content !== Cn?.detail && !(x.orcaChatId && St.length && r.content.startsWith("已发送给「"));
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
                            children: xr[x.state]
                          }
                        )
                      ] }),
                      _e && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        _s,
                        St.length > 0 && ` · ${St.length} 步`,
                        Ha !== void 0 && ` · ${Ha}s`
                      ] }),
                      St.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !_e && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ge,
                            onClick: () => Ss(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ge ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: gr(St, Ha) })
                            ]
                          }
                        ),
                        (_e || ge) && /* @__PURE__ */ t.jsx(br, { messageId: r.messageId, steps: St, live: _e })
                      ] }),
                      Ds && (x?.state === "done" && r.senderType === "bot" ? /* @__PURE__ */ t.jsx(hr, { text: r.content }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      P && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: P.summaryZh }),
                        P.status === "applied" && xt?.(P.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => zt?.(r.messageId), children: "撤销" }),
                        P.pendingActions?.some((se) => se.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => jt?.(r.messageId), children: "采纳到时间轴" }),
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
                            onSubmit: (Bt) => {
                              Bt.preventDefault(), At?.(r.messageId, se.requestId, new FormData(Bt.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !At, children: "确认授权并导入时间轴" })
                            ]
                          },
                          se.requestId
                        )),
                        P.pendingActions?.map((se, Bt) => se.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          se.prompt
                        ] }, Bt))
                      ] }),
                      r.senderType === "system" && r.content === Zs && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Be,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (za || x?.state === "blocked" && Xe?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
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
                                value: Ht[r.messageId] ?? "",
                                onChange: (se) => {
                                  const Bt = se.target.value;
                                  Ma((Wa) => ({ ...Wa, [r.messageId]: Bt }));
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
                                  const se = r.orcaChatId ?? x?.orcaChatId ?? "", Bt = (Ht[r.messageId] ?? "").trim() || "同意继续";
                                  De && se ? De({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: se,
                                    replyText: Bt
                                  }) : Ce && Ce({ content: Bt }), Ma((Wa) => ({ ...Wa, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Xe?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Se?.(r.messageId),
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
                                Me ? Me(r, { kind: "retry", labelZh: "一键重试投递" }) : oe?.(r);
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
                                Me ? Me(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : oe?.(r);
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
                                Me ? Me(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : ($e(), Qe(!0));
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
                      x?.thinkingSummary && !_e && /* @__PURE__ */ t.jsxs(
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
                          onClick: () => pe?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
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
                        it.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        it.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: it.map((r, x) => {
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
                  dr,
                  {
                    locale: e,
                    card: r,
                    activePlan: P,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: E,
                    activeCompareCandidateId: c,
                    onSelectOption: (te, ge, _e) => We?.(te, ge, _e),
                    onFreeformReply: (te, ge) => ut?.(te, ge),
                    onToggleSplitComparePatch: Xt,
                    onToggleAutoApprovePolicy: Pt,
                    onRollbackConflictAudit: Ot
                  },
                  r.decisionId
                );
              }) }),
              va && Ot && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      va.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      va.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Ot(va.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              wn && Es && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = yr(r.authorBotId), P = o === r.patchId;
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
                                onClick: () => Ca(r.patchId),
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
                                onClick: () => $t(r.patchId),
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
                        borderLeftColor: Qt["director-bot"].colorHex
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
                              children: Qt["director-bot"].displayNameZh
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
            ref: _t,
            className: `ovs-composer-dock${B ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Cs,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), W(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && W(!1);
            },
            onDrop: ws,
            children: [
              /* @__PURE__ */ t.jsx(
                Qs,
                {
                  open: ie,
                  locale: e,
                  permissionMode: v,
                  budgetGuard: f,
                  projectSpentUsd: ta,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Ge,
                  onOpenModelSettings: mt
                }
              ),
              /* @__PURE__ */ t.jsx(
                ei,
                {
                  open: we,
                  locale: e,
                  onPickAttachment: () => {
                    $e(), le ? Oa(le) : ua.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = bt.current;
                    if ($e(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: P } = r, te = ve.slice(0, x), ge = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), _e = ge + ve.slice(P);
                    Ae.current = ge.length, fe(_e), Pa(_e, ge.length);
                  },
                  onTriggerSlash: () => {
                    $e(), I(!0);
                  },
                  onTriggerSkills: () => {
                    $e(), xe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ti,
                {
                  open: Ie,
                  locale: e,
                  members: na,
                  defaultResponderBotId: fa?.botId ?? null,
                  mentionOnly: vt,
                  onSelectResponder: (r) => {
                    Rt?.(!1), dt?.(r), Ct(!1);
                  },
                  onSelectMentionOnly: () => {
                    Rt?.(!0), Ct(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ai,
                {
                  open: Ye,
                  locale: e,
                  orcaConnected: j,
                  loadingEngines: X,
                  loadingModels: me,
                  engines: F,
                  models: K,
                  selectedAgentId: La?.agentId ?? null,
                  selectedModelId: Gt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(he || ae.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => je?.(r),
                  onSelectModel: (r, x) => {
                    gt?.(r, x), Qe(!1);
                  },
                  onSelectEffort: (r) => {
                    R?.(r), Qe(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ni,
                {
                  open: Re,
                  locale: e,
                  memberName: Zt,
                  environments: z,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: he,
                  loading: Dt,
                  onClose: () => Mt(!1),
                  onSelectEnvironment: H,
                  onSelectSession: (r) => {
                    Ft?.(r), Mt(!1);
                  },
                  onCreateNewSession: () => {
                    ea?.(), Mt(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !le && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: ua,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    xn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              k && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                k
              ] }),
              ha && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", fn], ["BOTS", bn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((P, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${P.botId}`,
                        "data-testid": `mention-option-${P.botId}`,
                        "aria-selected": sa[Math.max(tt, 0)]?.botId === P.botId,
                        onMouseDown: (ge) => ge.preventDefault(),
                        onClick: () => yn(P),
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
              O && /* @__PURE__ */ t.jsx(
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
                        fe(`${r.command} `), I(!1);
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
              ne && /* @__PURE__ */ t.jsx(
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
                        fe(r.triggerPromptZh), xe(!1);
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
                l.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: l.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => w(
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
                    ref: bt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Zt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ve,
                    "aria-autocomplete": "list",
                    "aria-controls": ha ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ha && tt >= 0 ? `mention-option-${sa[tt]?.botId}` : void 0,
                    onChange: (r) => {
                      ks(r.target.value, r.target.selectionStart), Ns(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Pa(x.value, x.selectionStart) : et(void 0);
                    },
                    onKeyDown: Ms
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
                            className: `ovs-composer-icon-btn ${we ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": we,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !we;
                              $e(), Je(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ie ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ie,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !Ie;
                              $e(), Ct(r);
                            },
                            children: e === "zh-CN" ? `回复：${vt ? "仅 @" : Zt} ▾` : `Replies: ${vt ? "Mentions" : Zt} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${ie ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": ie,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !ie;
                              $e(), ke(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ye ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ta,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ye,
                            title: Nn,
                            onClick: () => {
                              if (!Ta) return;
                              const r = !Ye;
                              $e(), Qe(r);
                            },
                            children: [
                              Nn,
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
                              onClick: () => pe?.(ra.messageId),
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
                        "aria-expanded": Re,
                        onClick: () => {
                          const r = !Re;
                          $e(), r && Kt?.(), Mt(r);
                        },
                        children: [
                          "🖥 ",
                          Is.label,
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
                        "aria-expanded": Re,
                        onClick: () => {
                          const r = !Re;
                          $e(), r && Kt?.(), Mt(r);
                        },
                        children: [
                          "👥 ",
                          L || Y || Ba,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ja ? ja.title : ga,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ba?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ja ? ja.title : ba?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function kr(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function Yn(e, n, a, s, i, o, c, h, v) {
  const f = kr(e) ? e.mediaRef.uri : void 0, u = e?.mediaRef.kind === "image", p = f ? c?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === v ? m?.url : void 0), [y, E] = d.useState(), A = d.useRef(null), q = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, G = d.useRef({ sourceTime: q, playing: a, muted: s });
  return G.current = { sourceTime: q, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let L = !0;
    return h(f).then((j) => {
      L && b({ uri: f, url: j, projectFilePath: v });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [f, p, h, v]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const L = document.createElement("canvas");
    L.width = i, L.height = o;
    const j = L.getContext("2d", { willReadFrequently: !0 });
    if (!j) return;
    const Z = (T, Y, z) => {
      if (!Y || !z) return;
      const U = Math.min(i / Y, o / z);
      j.fillStyle = "#000", j.fillRect(0, 0, i, o), j.drawImage(T, (i - Y * U) / 2, (o - z * U) / 2, Y * U, z * U), E({ url: N, frame: j.getImageData(0, 0, i, o) });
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
    const re = () => {
      !D.seeking && D.readyState >= 2 && Z(D, D.videoWidth, D.videoHeight);
    }, C = () => {
      A.current === D && (re(), ae = D.requestVideoFrameCallback(C));
    };
    return D.onloadedmetadata = () => Qn(D, G.current, !0), D.onloadeddata = re, D.onseeked = re, D.requestVideoFrameCallback ? ae = D.requestVideoFrameCallback(C) : D.ontimeupdate = re, D.src = N, () => {
      A.current = null, ae !== void 0 && D.cancelVideoFrameCallback(ae), D.pause(), D.onloadedmetadata = D.onloadeddata = D.onseeked = D.ontimeupdate = null, D.removeAttribute("src"), D.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    A.current && Qn(A.current, G.current);
  }, [N, e?.id, q, a, s]), y?.url === N ? y?.frame : void 0;
}
function Qn(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const dn = 0.25, un = 4, Ya = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], es = [0.5, 1, 1.5, 2, 3], Ue = 480, Ve = 270;
function ts(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(dn, Math.min(un, e));
  return Math.round(n * 100) / 100;
}
function as(e, n) {
  if (n === "in")
    return Ya.find((s) => s > e + 1e-4) ?? un;
  for (let a = Ya.length - 1; a >= 0; a -= 1) {
    const s = Ya[a];
    if (s < e - 1e-4)
      return s;
  }
  return dn;
}
function wr(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Cr(e, n) {
  const a = _a(e.rate), s = _a(n);
  return a.num === s.num && a.den === s.den ? e.value : is(e, n, "nearest").value;
}
function Mr(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Cr(n, s));
  return Xs(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Sr(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Vt(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const y = ce(N.timelineStart), E = y + Math.max(0.04, ce(N.sourceRange.duration));
        if (s >= y - 1e-4 && s <= E + 1e-4) {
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
  const o = ce(i.timelineStart), c = Math.max(0.04, ce(i.sourceRange.duration)), h = o + c;
  if (s < o - 1e-4 || s > h + 1e-4)
    return null;
  const v = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), f = v ? [...v.clips].sort(
    (b, N) => ce(b.timelineStart) - ce(N.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), p = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= N + 1e-4) {
      const E = Math.max(0.02, Math.min(0.98, y / N)), A = Tn(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: E,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: E,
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
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), y = h - N;
    if (s >= y - 1e-4 && s <= h + 1e-4) {
      const E = Math.max(0.02, Math.min(0.98, (s - y) / N)), A = Tn(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: E,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: E,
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
function ns(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = di.safeParse(a.templateId);
  if (!s.success) return null;
  const i = ui(s.data), o = mi.safeParse({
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
function Ir(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Vt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = ce(u.timelineStart), m = Math.max(0.04, ce(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = ns(u);
          if (N) {
            o = u, c = N;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const f = ce(o.timelineStart), u = Math.max(0, i - f), p = Math.min(c.params.durationSec, u);
    return {
      ...c,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (s)
    return null;
  const h = ns(n);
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
function ss(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = qs.safeParse(a.templateId);
  if (!s.success) return null;
  const i = gi(s.data), o = Gs.safeParse({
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
function jr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Vt(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = En(h.mathExplainer.templateId);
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
  const o = En(n.mathExplainer.templateId);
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
function Tr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Vt(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = Dn(h.motion3D.presetId);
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
  const o = Dn(n.motion3D.presetId);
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
function Er(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Vt(c)))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = ss(h);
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
  const o = ss(n);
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
function Jr({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: h,
  projectFilePath: v,
  luts: f,
  playhead: u,
  isPlaying: p,
  canUndo: m,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: y,
  splitPositionPct: E,
  comparePatch: A,
  isExpanded: q = !1,
  onToggleExpand: G,
  onImportMedia: L,
  onOpenProject: j,
  onGenerateFirstShot: Z,
  onTogglePlay: D,
  onUndo: ae,
  onRedo: re,
  onToggleCursorsHidden: C,
  onToggleSplitCompare: T,
  onChangeSplitPosition: Y
}) {
  const z = s?.enabled && !a.tracks.some((g) => !Vt(g) && g.clips.some((_) => _.id === s.id)) ? s : null, [U, H] = d.useState("16:9"), [F, X] = d.useState(!1), [K, me] = d.useState("fit"), [Q, be] = d.useState(1), [de, je] = d.useState({
    x: 0,
    y: 0
  }), [gt, R] = d.useState(!1), [V, he] = d.useState({ width: 0, height: 0 }), Dt = d.useRef(null), Kt = d.useRef(null), Ft = d.useRef(null), ea = d.useRef(null), at = d.useRef(null), vt = d.useRef(null), Rt = d.useRef(null), Te = d.useRef(null), De = d.useRef(null), Me = d.useRef(null), [Ke, Oe] = d.useState(!1);
  d.useEffect(() => {
    const g = Dt.current;
    if (!g) return;
    (() => {
      const ie = g.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const ke = Math.floor(ie.width), we = Math.floor(ie.height);
        he(
          (Je) => Je.width === ke && Je.height === we ? Je : { width: ke, height: we }
        );
      }
    })();
    let ee = null;
    return typeof ResizeObserver < "u" && (ee = new ResizeObserver((ie) => {
      const ke = ie[0];
      if (!ke) return;
      const we = Math.floor(ke.contentRect.width), Je = Math.floor(ke.contentRect.height);
      we > 0 && Je > 0 && he(
        (Ie) => Ie.width === we && Ie.height === Je ? Ie : { width: we, height: Je }
      );
    }), ee.observe(g)), () => {
      ee?.disconnect();
    };
  }, []);
  const Le = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const g = wr(U), _ = Math.max(1, V.width - 4), ee = Math.max(1, V.height - 4), ie = Math.max(1, Math.floor(Math.min(_, ee * g))), ke = Math.max(1, Math.floor(ie / g));
    return { width: ie, height: ke };
  }, [V.width, V.height, U]), Xe = K === "fit" ? 1 : Q, Se = K === "custom" && Q > 1, xt = d.useMemo(() => {
    if (!Se) return { maxX: 0, maxY: 0 };
    const g = Le?.width ?? Ue, _ = Le?.height ?? Ve, ee = V.width > 0 ? V.width : g, ie = V.height > 0 ? V.height : _;
    return {
      maxX: Math.max(0, Math.round((g * Q - ee) / 2)),
      maxY: Math.max(0, Math.round((_ * Q - ie) / 2))
    };
  }, [Se, Le, V.width, V.height, Q]), zt = d.useCallback(
    (g, _) => ({
      x: Math.max(-xt.maxX, Math.min(xt.maxX, Math.round(g))),
      y: Math.max(-xt.maxY, Math.min(xt.maxY, Math.round(_)))
    }),
    [xt.maxX, xt.maxY]
  ), jt = d.useMemo(
    () => Se ? zt(de.x, de.y) : { x: 0, y: 0 },
    [Se, zt, de.x, de.y]
  ), At = d.useCallback(() => {
    me("fit"), be(1), je({ x: 0, y: 0 });
  }, []), Fe = d.useCallback((g) => {
    const _ = ts(g);
    me("custom"), be(_), _ <= 1 && je({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const g = Dt.current;
    if (!g) return;
    const _ = (ee) => {
      if (!(ee.ctrlKey || ee.metaKey)) return;
      ee.preventDefault();
      const ie = ee.deltaY < 0 ? 1.2 : 1 / 1.2;
      me("custom"), be((ke) => {
        const we = ts(ke * ie);
        return we <= 1 && je({ x: 0, y: 0 }), we;
      });
    };
    return g.addEventListener("wheel", _, { passive: !1 }), () => {
      g.removeEventListener("wheel", _);
    };
  }, []), d.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const yt = d.useMemo(() => Fa(f), [f]), Tt = d.useMemo(
    () => Mr(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), Ee = d.useMemo(
    () => Sr(a, z, u),
    [a, z, u]
  ), dt = Math.max(2, Tt.reduce((g, _) => g + _.text.split(/\r?\n/).length, 0)), nt = ce(u), Be = (g) => g ? a.tracks.filter(Vt).flatMap((_) => _.clips).find((_) => _.id === g && _.enabled) : void 0, ze = a.tracks.filter((g) => g.kind === "video" && Vt(g)).reverse().flatMap((g) => g.clips).find((g) => {
    const _ = nt - ce(g.timelineStart);
    return Vs(g) && _ >= 0 && _ < ce(g.sourceRange.duration);
  }), oe = i && !p ? z : ze, le = !!oe, Et = Ee?.blendOptions, Ce = oe && (oe.id === Et?.fromSeed || oe.id === Et?.toSeed) ? Et : void 0, pe = Ce ? Be(oe?.id === Ce.fromSeed ? Ce.toSeed : Ce.fromSeed) : void 0, J = Yn(
    oe,
    oe ? nt - ce(oe.timelineStart) : 0,
    p,
    !1,
    Ue,
    Ve,
    c,
    h,
    v
  ), qe = Ee?.transition.durationSec ?? 0, ue = pe ? ce(pe.sourceRange.duration) : 0, Ca = (pe?.id === Ce?.fromSeed ? ue - qe : 0) + qe * (Ce?.progress ?? 0), $t = Yn(
    pe?.id !== oe?.id ? pe : null,
    Ca,
    !1,
    !0,
    Ue,
    Ve,
    c,
    h,
    v
  ), Nt = d.useMemo(() => ({
    ...oe ? { [oe.id]: J ?? en(oe, Ue, Ve) } : {},
    ...pe ? { [pe.id]: $t ?? en(pe, Ue, Ve) } : {}
  }), [oe, J, pe, $t]), kt = !!(os(oe?.id, Nt, Ce) || oe?.metadata?.storyboard === !0), He = d.useMemo(
    () => Ir(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), st = d.useMemo(
    () => Tr(a, z, u, p),
    [a, z, u, p]
  ), Ge = d.useMemo(
    () => jr(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), We = d.useMemo(
    () => Er(
      a,
      z,
      u,
      p
    ),
    [a, z, u, p]
  ), ut = d.useMemo(() => {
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
      const _ = Ks(a, {
        ...g,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: _.nodeGraphs.find((ie) => ie.id === o.id) ?? _.nodeGraphs[0] ?? o,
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
    const _ = Rn(), ee = Rn();
    return vt.current = _, Rt.current = ee, Promise.all([
      _.initialize(Ft.current),
      ee.initialize(at.current)
    ]).then(() => {
      g || Oe(!0);
    }), () => {
      g = !0, _.dispose(), ee.dispose(), vt.current = null, Rt.current = null;
    };
  }, []), d.useEffect(() => {
    const g = a.nodeGraphs.find((ee) => ee.id === oe?.nodeGraphId) ?? o;
    !Ke || !g || !kt || !Fn(g)?.ok || (An({
      graph: g,
      luts: yt,
      activeClip: oe ?? null,
      width: Ue,
      height: Ve,
      renderer: vt.current ?? void 0,
      transitionBlend: Ce,
      decodedFrames: Nt
    }), y && ut && at.current && (Rt.current?.attachFallbackCanvas(at.current), Fn(ut.graph)?.ok && An({
      graph: ut.graph,
      luts: ut.luts,
      activeClip: oe ?? null,
      width: Ue,
      height: Ve,
      renderer: Rt.current ?? void 0,
      transitionBlend: Ce,
      decodedFrames: Nt
    })));
  }, [
    Ke,
    kt,
    o,
    yt,
    oe,
    a.nodeGraphs,
    Nt,
    u,
    y,
    ut,
    Ce
  ]), d.useEffect(() => {
    const g = ea.current;
    if (!g) return;
    const _ = g.getContext("2d");
    if (!_) return;
    if (Ge) {
      const ie = hi({
        scene: Ge.scene,
        timeSec: Ge.localTimeSec,
        width: Ue,
        height: Ve
      });
      $a(_, ie);
      return;
    }
    if (st) {
      const ie = pi({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: Ue,
        height: Ve
      });
      $a(_, ie);
      return;
    }
    if (We) {
      const ie = fi({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: Ue,
        height: Ve
      });
      $a(_, ie);
      return;
    }
    if (!He) {
      _.clearRect(0, 0, Ue, Ve);
      return;
    }
    const ee = bi({
      templateId: He.templateId,
      timeSec: He.localTimeSec,
      params: He.params,
      width: Ue,
      height: Ve
    });
    $a(_, ee);
  }, [Ge, st, We, He]);
  const Xt = (g) => {
    const _ = Kt.current;
    if (!_) return;
    const ee = _.getBoundingClientRect();
    if (ee.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (g - ee.left) / ee.width * 100))
    );
    Y(ie);
  }, Pt = (g) => {
    if (g.stopPropagation(), g.preventDefault(), Me.current = g.pointerId, X(!0), typeof g.currentTarget.setPointerCapture == "function")
      try {
        g.currentTarget.setPointerCapture(g.pointerId);
      } catch {
      }
    Xt(g.clientX);
  }, Ot = (g) => {
    F && (Me.current !== null && typeof g.pointerId == "number" && g.pointerId !== Me.current || (g.stopPropagation(), Xt(g.clientX)));
  }, it = (g) => {
    if (F && !(Me.current !== null && typeof g.pointerId == "number" && g.pointerId !== Me.current) && (g.stopPropagation(), Me.current = null, X(!1), typeof g.currentTarget.releasePointerCapture == "function"))
      try {
        g.currentTarget.releasePointerCapture(g.pointerId);
      } catch {
      }
  }, mt = (g) => {
    if (!Se || typeof g.button == "number" && g.button !== 0 || g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]'))
      return;
    g.preventDefault(), Te.current?.(), Te.current = null;
    const _ = g.currentTarget, ee = g.pointerId;
    if (De.current = ee, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(ee);
      } catch {
      }
    const ie = g.clientX, ke = g.clientY, we = jt.x, Je = jt.y, Ie = (Qe) => {
      const Re = Qe;
      if (De.current !== null && typeof Re.pointerId == "number" && Re.pointerId !== De.current || !Number.isFinite(Re.clientX) || !Number.isFinite(Re.clientY))
        return;
      const Mt = Re.clientX - ie, Ht = Re.clientY - ke;
      je(zt(we + Mt, Je + Ht));
    }, Ct = () => {
      if (De.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ie), window.removeEventListener("pointerup", Ye), window.removeEventListener("pointercancel", Ye), window.removeEventListener("blur", Ye)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(ee);
        } catch {
        }
    }, Ye = (Qe) => {
      Qe.type !== "blur" && De.current !== null && typeof Qe.pointerId == "number" && Qe.pointerId !== De.current || (Te.current = null, Ct(), R(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ie), window.addEventListener("pointerup", Ye), window.addEventListener("pointercancel", Ye), window.addEventListener("blur", Ye)), Te.current = Ct, R(!0);
  }, ve = Math.max(0, Math.min(100, E)), fe = ls(a).length, wt = K === "custom" && es.some((g) => Math.abs(g - Q) < 1e-4), ht = K === "fit" ? "fit" : String(Q), Lt = {
    ...Le ? {
      width: `${Le.width}px`,
      height: `${Le.height}px`
    } : {},
    ...K === "custom" ? {
      transform: `translate3d(${jt.x}px, ${jt.y}px, 0) scale(${Xe})`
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
                  disabled: K === "custom" && Q <= dn,
                  onClick: () => Fe(as(Xe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: ht,
                  onChange: (g) => {
                    const _ = g.target.value;
                    _ === "fit" ? At() : Fe(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    K === "custom" && !wt && /* @__PURE__ */ t.jsxs("option", { value: String(Q), children: [
                      Math.round(Q * 100),
                      "%"
                    ] }),
                    es.map((g) => /* @__PURE__ */ t.jsxs("option", { value: String(g), children: [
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
                  disabled: K === "custom" && Q >= un,
                  onClick: () => Fe(as(Xe, "in")),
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
                  onClick: At,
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
                className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": q,
                title: q ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => G?.(),
                children: q ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!fe && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => L?.(),
            children: [
              "含未绑定占位分镜 (",
              fe,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: Dt,
              className: `aio-viewport-stage-box ${Se ? "aio-viewport-pannable" : ""} ${gt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Kt,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": K,
                  "data-preview-zoom-scale": Xe.toFixed(2),
                  "data-preview-pan-x": String(jt.x),
                  "data-preview-pan-y": String(jt.y),
                  style: Lt,
                  onDragOver: (g) => {
                    !le && L && g.dataTransfer.types.includes("Files") && g.preventDefault();
                  },
                  onDrop: (g) => {
                    !le && L && g.dataTransfer.files.length && (g.preventDefault(), L(Array.from(g.dataTransfer.files)));
                  },
                  onPointerDown: mt,
                  onDoubleClick: (g) => {
                    g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]') || At();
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
                        j && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: j, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    le && !kt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: oe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Ft,
                        width: Ue,
                        height: Ve,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": oe?.metadata?.storyboard === !0 ? oe.name : void 0,
                        "data-decoded-media": J ? "true" : void 0,
                        "data-active-transition-preset": Ee?.transition.presetId ?? "",
                        hidden: !kt,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: ea,
                        width: Ue,
                        height: Ve,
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
                    le && !Ee && Ge && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Ge.titleZh}` : `Math Motion · ${Ge.titleEn}`
                      }
                    ),
                    le && !Ee && !Ge && st && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    le && !Ee && !Ge && !st && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    le && !Ee && !Ge && !st && !We && He && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${He.nameZh}` : `Motion · ${He.nameEn}`
                      }
                    ),
                    le && Tt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: dt > 2 ? {
                          WebkitLineClamp: dt,
                          fontSize: `${10.5 / dt}cqh`
                        } : void 0, children: Tt.map((g, _) => /* @__PURE__ */ t.jsxs(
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
                              style: { clipPath: `inset(0 0 0 ${ve}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: Ue,
                                  height: Ve,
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
                              "aria-valuenow": ve,
                              tabIndex: 0,
                              style: { left: `${ve}%` },
                              onMouseDown: (g) => g.stopPropagation(),
                              onDoubleClick: (g) => g.stopPropagation(),
                              onPointerDown: Pt,
                              onPointerMove: Ot,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (g) => {
                                g.key === "ArrowLeft" ? (g.preventDefault(), Y(Math.max(0, ve - 5))) : g.key === "ArrowRight" && (g.preventDefault(), Y(Math.min(100, ve + 5)));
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
                value: ve,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (g) => Y(Number(g.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              ve,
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
                onClick: re,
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
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: wa(u) })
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
const $r = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Yr({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: h, openSettings: v, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), E = d.useRef(null);
  d.useEffect(() => {
    f && E.current?.focus();
  }, [f]);
  const [A, q] = d.useState(5), [G, L] = d.useState("480p"), [j, Z] = d.useState("16:9"), [D, ae] = d.useState(!1), [re, C] = d.useState({}), [T, Y] = d.useState(), [z, U] = d.useState(!1), [H, F] = d.useState(), X = e.modelPoolConfig ?? Js, K = d.useMemo(() => Ys(X.customFalEndpoints).filter((R) => R.modality === "video" && X.enabledModelIds.includes(R.modelId)), [X]), me = n?.id ?? "new-shot", Q = d.useMemo(() => {
    const R = m.filter((he) => K.some((Dt) => Dt.modelId === he)), V = (he) => re[he]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: me,
      prompt: N.trim(),
      endpointIds: (R.length ? R : K.slice(0, 1).map((he) => he.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: A,
      resolution: G,
      aspectRatio: j,
      audio: D,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: V("referenceImageUrls"),
      referenceVideoUrls: V("referenceVideoUrls"),
      referenceAudioUrls: V("referenceAudioUrls")
    };
  }, [N, K, m, u, me, e.id, A, G, j, D, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !Q.prompt || !Q.endpointIds.length || !Q.durationSec || Q.durationSec < 2 || Q.durationSec > 45) return;
    let R = !0;
    const V = setTimeout(() => {
      i(Q).then((he) => {
        R && Y({ request: Q, quote: he });
      }).catch(() => {
        R && Y({ request: Q, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      R = !1, clearTimeout(V);
    };
  }, [a, s, i, Q, e.costLedger, e.budgetGuard]);
  const be = T?.request === Q ? T.quote : void 0, de = be?.ok ? be.reservedCostUsd : be?.estimatedCostUsd, je = e.tracks.filter((R) => R.kind === "take-candidates").flatMap((R) => R.clips.flatMap((V) => V.takes.filter((he) => he.mediaRef.metadata?.gatewayProviderId === "fal").map((he) => ({ carrier: V, take: he })))), gt = async () => {
    if (!(z || !be?.ok)) {
      U(!0), F(void 0);
      try {
        F(await o({ ...Q, confirmedMaxCostUsd: be.reservedCostUsd }));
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
      /* @__PURE__ */ t.jsx("textarea", { ref: E, value: N, maxLength: 4e3, disabled: z, onChange: (R) => y(R.target.value) })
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
            value: u ? [...Q.endpointIds] : Q.endpointIds[0] ?? "",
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
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: A, onChange: (R) => q(Number(R.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: G, onChange: (R) => L($n.parse(R.target.value)), children: $n.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: j, onChange: (R) => Z(_n.parse(R.target.value)), children: _n.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: D, onChange: (R) => ae(R.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        $r.map(([R, V]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[R] ?? "",
              placeholder: R.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (he) => C({ ...re, [R]: he.target.value })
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
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  Kr as A,
  Zr as B,
  Yr as F,
  Xr as M,
  dr as N,
  Jr as P,
  Lr as S,
  Br as a,
  Ka as b,
  vi as c,
  Wr as d,
  Pn as e,
  zr as f,
  Fa as g,
  Ur as h,
  Ni as i,
  us as j,
  Gr as k,
  Vr as l,
  Hr as m,
  qr as n,
  Sr as o,
  Pr as p,
  ns as q,
  An as r,
  Or as u
};
