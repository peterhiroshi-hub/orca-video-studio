/* Bundled offline from IcestoneTech/video-studio-core@41dc5d71b664f654051b3a1ebc61eda62a3aa514 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { a1 as ja, J as ce, a2 as Ka, E as an, u as Ls, z as Bs, i as Mt, K as ds, B as Fa, a3 as ea, a4 as zs, a5 as Hs, h as _n, a6 as Aa, a7 as En, a8 as $n, a9 as Ws, aa as Zs, ab as Us, ac as Vs, ad as Dn, ae as Ks, BROADCAST_MENTION_ALIASES as Xs, af as qs, ag as Gs, ah as Js, ai as Ys, I as Zt, N as Rn, aj as Qs, ak as ei, al as ti, getMathExplainerTemplate as Fn, e as ai, d as ni, am as si, an as ii, H as An, k as Pn } from "./core-schema.js";
import { A as ri, s as oi, C as li, a as ci, b as di, c as ui, M as mi } from "./workbench-modals.js";
import { c as hi, a as pi, e as us, N as fi, r as Xa, C as bi, b as qa, W as gi, p as vi, d as xi, g as yi, f as Ni, h as wi, i as Ra, j as ki, k as Ci, l as Mi, m as On, n as Si } from "./ovs-engines.js";
const ji = hi();
function Pa(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...ji])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function Ln(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: us(e) };
  } catch (n) {
    return n instanceof fi ? {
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
function Bn() {
  return new gi();
}
function qr(e) {
  return vi(e);
}
function ms(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function nn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = pi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const l = o.createImageData(n, a);
  l.data.set(s.data), o.putImageData(l, 0, 0);
  const h = n * 0.075, v = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, v, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${ja(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= v) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= v) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > v; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (T) => T.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > v; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), v), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function zn(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = ms(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : nn(e.activeClip, n, a);
  if (o) {
    const v = { graph: e.graph, sourceFrame: o, luts: Pa(e.luts) };
    return e.renderer?.renderFrame(v) ?? Xa(v, e.capability);
  }
  if (!i)
    return {
      frame: qa(n, a, [10, 14, 24, 255]),
      plan: us(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? bi,
      renderTimeMs: 0
    };
  const { source: l } = i, h = Pa(e.luts);
  if (s) {
    const v = i.from && !s.fadeFromBlack ? i.from : qa(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : qa(n, a, [10, 14, 24, 255]), u = e.graph.nodes.find((m) => m.kind === "output"), p = u ? e.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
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
      }) : Xa(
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
  }) : Xa(
    {
      graph: e.graph,
      sourceFrame: l,
      luts: h
    },
    e.capability
  );
}
function hs(e) {
  return an(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Gr(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const v = an(e.tracks).all, f = /* @__PURE__ */ new Set();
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
  const { video: i, all: o } = an(e.tracks), l = n && a?.project === e ? o.filter((h) => a.ids.has(h.id)) : hs(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Jr = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let dn = null;
function un(e, n = {}) {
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
function Ii(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, l = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = e.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Hn(e, "otio", a);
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
    const p = Hn(e, "fcpxml", a);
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
  const v = un(e, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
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
function Ga(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : dn;
  if (!s)
    return Ii(e, n, a);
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
async function Yr(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Ga(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : dn, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : un(e, a.localRender), o = a.outputDir ?? ".work/renders", h = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Ga(e, n, {
      ...a,
      overlayAssets: h
    });
  }
  return Ga(e, n, a);
}
function Hn(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ka.parse({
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
    return Ka.parse({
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
  const o = a.provider !== void 0 ? a.provider : dn, l = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : un(e, a.localRender);
  return Ka.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const da = 0.25, ua = 8, Ja = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ti(e, n) {
  const a = Fa(e), s = Fa(n);
  return a.num === s.num && a.den === s.den;
}
function sn(e, n) {
  return Ti(e.rate, n) ? { value: e.value, rate: n } : ds(e, n, "nearest");
}
function Qr(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Wt(e, n) {
  return sn(e.sourceRange.duration, n).value;
}
function _i(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const l of o.clips) {
      const h = l.timelineStart.value + Wt(l, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function Wn(e, n) {
  if (n === "in")
    return Ja.find((s) => s > e + 1e-6) ?? ua;
  for (let a = Ja.length - 1; a >= 0; a--) {
    const s = Ja[a];
    if (s < e - 1e-6)
      return s;
  }
  return da;
}
function Ei(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = sn(i.time, n);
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
        const o = sn(i.sourceRange.duration, n);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || Ls(l.time, o) > 0) continue;
          const h = Bs(i.timelineStart, l.time, n);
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
function $i(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), l = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * l)), v = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = v ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: ja(Mt(m, n)),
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
function Di(e, n = 48) {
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
const Ri = 220, Zn = 750, Un = 864e5, Vn = 9e4, Kn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ma = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Ya = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function mn(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Fi(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function ps(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function fs(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Ai(e, n) {
  if (fs(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Kn[mn(e) % Kn.length];
}
function Xn(e) {
  return fs(e) ? ea[e].colorHex : ma[mn(e) % ma.length];
}
const Pi = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Oi = {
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
}, Li = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Bi = /* @__PURE__ */ new Set([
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
function zi(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || Bi.has(a))
    return null;
  const s = n ? Pi.exec(n) : null, i = s ? s[1] : null, o = Oi[a];
  if (o)
    return i ?? o;
  if (!Li.has(a))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function rn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Hi(e, n, a) {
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
    return rn(o, 16);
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
function Wi(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, l) => ps(o.botId, l.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const l = mn(o.botId) % ma.length;
    let h = o.colorHex;
    for (let v = 0; v < ma.length; v++) {
      const f = ma[(l + v) % ma.length];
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
function Zi(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Ui(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Zi(a.botId)}`
  });
}
function Ma(e) {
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
      (o, l) => ps(e[o].botId, e[l].botId)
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
      const h = Ya[l % Ya.length], v = Math.floor(l / Ya.length), f = Math.min(0.92, Math.max(0.08, h.x + v * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ui(Wi(a));
}
const Vi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function on(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Ki(e, n, a, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return on(360 + n * 110 + o * 80, 555 + l * 24, a, s);
  const h = Vi[e] ?? { x: 480 + n * 90, y: 260 };
  return on(h.x + (o - 0.5) * 90, h.y + (l - 0.5) * 40, a, s);
}
function Xi(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), l = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const h = e.getBoundingClientRect(), v = l.getBoundingClientRect();
      if (v.width > 0 && v.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = v.left - h.left + v.width * f, m = v.top - h.top + v.height * u;
        return on(p, m, s, i);
      }
    }
  }
  return Ki(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function bs(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function qi(e, n, a) {
  const s = Ma(
    e.filter((f) => bs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, h = Math.max(24, l - 88), v = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Xi(n, u, f, o, l);
    for (let b = 0; b < 6 && v.some(
      (T) => Math.abs(T.point.x - p) < 156 && Math.abs(T.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: { x: p, y: m } });
  }
  return v;
}
function eo(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Ma(a);
  if (a.length === 0) return Ma(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Ma(Array.from(i.values()));
}
function Gi(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function to(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), l = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const m of p.clips)
      l.set(m.id, m);
  const h = Gi(n.tracks);
  for (const p of n.tracks) {
    const m = o.get(p.id), b = h.get(p.id) ?? "V1", N = `track:${b}`;
    m || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: N,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of p.clips) {
      const T = l.get(y.id);
      if (p.kind === "subtitle") {
        const O = new Map(
          (T?.subtitleCues ?? []).map((C) => [C.id, C])
        );
        for (const C of y.subtitleCues) {
          const F = O.get(C.id);
          (!T || !F || C.text !== F.text || JSON.stringify(C.range) !== JSON.stringify(F.range)) && (s[C.id] = i++, a.push({
            targetId: C.id,
            targetAnchor: `clip:${C.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!T) {
        s[y.id] = i++;
        const O = rn(y.name, 10);
        p.kind === "audio" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${O}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${O}`
        }) : a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${O}`
        });
        continue;
      }
      const A = JSON.stringify(y.transitionIn) !== JSON.stringify(T.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify(T.transitionOut), K = JSON.stringify(y.motion3D) !== JSON.stringify(T.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify(T.metadata?.commercialMotion), X = JSON.stringify(y.timelineStart) !== JSON.stringify(T.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify(T.sourceRange);
      (A || K || X) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: A || K ? "edit-export-bot" : "director-bot",
        actionBubbleZh: A ? "添加转场动效" : K ? "应用动效参数" : `调整 ${rn(y.name, 10)}`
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
function qn(e, n, a, s) {
  const i = s?.find((l) => l.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : ea[n].displayNameZh;
}
class ao {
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
    const a = n.phase === "stepping" ? Ri : Zn;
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
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find(($) => $.kind === "tool" && $.state === "running"), b = [...p].reverse().find(($) => $.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, T = zi(N, y);
      if (!T) continue;
      const A = Fi(h);
      if (A === void 0) continue;
      const K = Math.min(A, n);
      if (!v && n - K > Vn) continue;
      const X = i.get(l), O = X ? `${X.role ?? ""} ${X.displayName}` : void 0, C = Ai(l, O), F = v?.state === "working";
      o.push({
        botId: l,
        role: C,
        displayNameZh: qn(
          l,
          C,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Xn(l),
        status: "working",
        targetAnchor: T,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Hi(y, C, N),
        updatedAtIso: F ? new Date(n).toISOString() : new Date(K).toISOString(),
        ttlMs: F ? Un : Vn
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
      const b = !!l && l !== "bot" && (p === v || f.size === 1), N = b ? l : p, y = qn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: Xn(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? Zn : Un
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const l = Ma(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, v = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = l, this.cachedEnteringTargets = h, a && v && this.onChange();
  }
}
const gs = "ovs.workbench.layout.v1", vs = 356, Yt = 304, Ji = 580, xs = 312, Qt = 240, Yi = 540, ys = 260, Qa = 168, Qi = 52, Sa = 8, Ns = 42, er = 360, tr = 260, ar = 300, ws = {
  compact: 38,
  standard: 52,
  wide: 74
};
function lt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function ks(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function nr(e, n, a) {
  const s = (n ? Sa : 0) + (a ? Sa : 0), l = (n ? Yt : 0) + (a ? Qt : Ns) + s, h = Math.min(
    er,
    Math.max(tr, e - l)
  );
  return e < 480 ? Math.min(h, Math.max(180, Math.floor(e * 0.45))) : h;
}
function en(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, l = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, v = (l ? Sa : 0) + (h ? Sa : 0), f = nr(
    i,
    l,
    h
  ), u = Math.max(
    180,
    Math.min(Ji, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(Yi, Math.floor(i * 0.4))
  );
  let m, b, N, y, T, A;
  if (l && h) {
    const ne = Math.max(
      0,
      Math.floor(i - v - f)
    ), re = Math.min(Yt, u), M = Math.min(Qt, p);
    m = lt(a.leftHubWidth, re, u), b = lt(
      a.rightDrawerWidth,
      M,
      p
    );
    let _ = m + b - ne;
    if (_ > 0) {
      const U = Math.max(0, b - M), Z = Math.min(_, U);
      b -= Z, _ -= Z;
    }
    if (_ > 0) {
      const U = Math.max(0, m - re), Z = Math.min(_, U);
      m -= Z, _ -= Z;
    }
    if (_ > 0) {
      const U = Math.min(_, Math.max(0, b - 160));
      b -= U, _ -= U;
    }
    if (_ > 0) {
      const U = Math.min(_, Math.max(0, m - 180));
      m -= U, _ -= U;
    }
    if (_ > 0) {
      const U = Math.min(_, b);
      b -= U, _ -= U, m = Math.max(0, m - _);
    }
    const ee = Math.max(
      0,
      Math.floor(i - b - v - f)
    ), W = Math.max(
      0,
      Math.floor(i - m - v - f)
    );
    y = Math.max(m, Math.min(u, ee)), N = Math.min(Yt, y), A = Math.max(b, Math.min(p, W)), T = Math.min(Qt, A);
  } else if (l) {
    const ne = Math.max(
      0,
      Math.floor(
        i - Ns - v - f
      )
    );
    y = Math.max(
      Math.min(Yt, ne),
      Math.min(u, ne)
    ), N = Math.min(Yt, y), m = lt(a.leftHubWidth, N, y), A = p, T = Math.min(Qt, A), b = lt(a.rightDrawerWidth, T, A);
  } else if (h) {
    const ne = Math.max(
      0,
      Math.floor(i - v - f)
    );
    A = Math.max(
      Math.min(Qt, ne),
      Math.min(p, ne)
    ), T = Math.min(Qt, A), b = lt(a.rightDrawerWidth, T, A), y = u, N = Math.min(Yt, y), m = lt(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Yt, y), m = lt(a.leftHubWidth, N, y), A = p, T = Math.min(Qt, A), b = lt(a.rightDrawerWidth, T, A);
  const K = Qi + Sa, X = Math.max(
    0,
    Math.floor(o - K - Qa)
  ), O = Math.min(
    ar,
    X
  ), C = Math.max(
    Qa,
    Math.floor(o - K - O)
  ), F = Math.min(Qa, C), $ = lt(
    a.timelineHeight,
    F,
    C
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: $,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: T,
      rightMax: A,
      timelineMin: F,
      timelineMax: C
    }
  };
}
function sr() {
  const e = {
    leftHubWidth: vs,
    rightDrawerWidth: xs,
    timelineHeight: ys,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(gs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, h = ks(s.trackDensity) ? s.trackDensity : e.trackDensity;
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
function ir(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        gs,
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
function Gn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function no(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => sr()
  ), [l, h] = d.useState(() => Gn()), [v, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const q = e.current?.getBoundingClientRect(), me = Gn(), te = q && Number.isFinite(q.width) && q.width > 0 ? Math.round(q.width) : me.width, fe = q && Number.isFinite(q.height) && q.height > 0 ? Math.round(q.height) : me.height;
      h(
        (de) => de.width === te && de.height === fe ? de : { width: te, height: fe }
      );
    };
    Z(), window.addEventListener("resize", Z);
    let P = null;
    return typeof ResizeObserver < "u" && e.current && (P = new ResizeObserver((G) => {
      const q = G[0];
      if (!q) return;
      const { width: me, height: te } = q.contentRect;
      if (me > 0 && te > 0) {
        const fe = Math.round(me), de = Math.round(te);
        h(
          (Ie) => Ie.width === fe && Ie.height === de ? Ie : { width: fe, height: de }
        );
      }
    }), P.observe(e.current)), () => {
      window.removeEventListener("resize", Z), P?.disconnect();
    };
  }, [e]);
  const m = d.useMemo(
    () => en(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: T } = m, A = i.trackDensity, K = ws[A], X = d.useCallback(
    (Z) => {
      o((P) => {
        const G = Z(P);
        return ir(G), G;
      });
    },
    []
  ), O = d.useCallback(
    (Z) => {
      Number.isFinite(Z) && X((P) => {
        const G = en(
          l.width,
          l.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), q = lt(
          Z,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), me = a && s && P.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : P.rightDrawerWidth;
        return P.leftHubWidth === q && P.rightDrawerWidth === me ? P : { ...P, leftHubWidth: q, rightDrawerWidth: me };
      });
    },
    [l.width, l.height, a, s, X]
  ), C = d.useCallback(() => {
    O(vs);
  }, [O]), F = d.useCallback(
    (Z) => {
      Number.isFinite(Z) && X((P) => {
        const G = en(
          l.width,
          l.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), q = lt(
          Z,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), me = a && s && P.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : P.leftHubWidth;
        return P.rightDrawerWidth === q && P.leftHubWidth === me ? P : { ...P, leftHubWidth: me, rightDrawerWidth: q };
      });
    },
    [l.width, l.height, a, s, X]
  ), $ = d.useCallback(() => {
    F(xs);
  }, [F]), ne = d.useCallback(
    (Z) => {
      if (!Number.isFinite(Z)) return;
      const P = lt(
        Z,
        b.timelineMin,
        b.timelineMax
      );
      X(
        (G) => G.timelineHeight === P ? G : { ...G, timelineHeight: P }
      );
    },
    [b.timelineMin, b.timelineMax, X]
  ), re = d.useCallback(() => {
    const Z = lt(
      ys,
      b.timelineMin,
      b.timelineMax
    );
    X((P) => ({ ...P, timelineHeight: Z }));
  }, [b.timelineMin, b.timelineMax, X]), M = d.useCallback(
    (Z) => {
      ks(Z) && X(
        (P) => P.trackDensity === Z ? P : { ...P, trackDensity: Z }
      );
    },
    [X]
  ), _ = d.useCallback(() => {
    f((Z) => Z === "preview" ? "none" : "preview");
  }, []), ee = d.useCallback(() => {
    f((Z) => Z === "timeline" ? "none" : "timeline");
  }, []), W = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${T}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [N, y, T, K]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: T,
    trackDensity: A,
    trackRowHeight: K,
    bounds: b,
    expandedZone: v,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: O,
    resetLeftHubWidth: C,
    setRightDrawerWidth: F,
    resetRightDrawerWidth: $,
    setTimelineHeight: ne,
    resetTimelineHeight: re,
    setTrackDensity: M,
    toggleExpandPreview: _,
    toggleExpandTimeline: ee,
    restoreExpandedZone: W,
    setIsResizing: p
  };
}
const rr = 16;
function so({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: l = !1,
  stepPx: h = rr,
  title: v,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), T = d.useRef(null), A = d.useRef({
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
  const K = d.useCallback(() => {
    const C = y.current;
    if (C) {
      if (y.current = null, T.current = null, C.cleanup(), C.captureElement && typeof C.captureElement.releasePointerCapture == "function")
        try {
          C.captureElement.releasePointerCapture(C.pointerId);
        } catch {
        }
      N(!1), A.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    K();
  }, [K]);
  const X = (C) => {
    if (typeof C.button == "number" && C.button !== 0) return;
    C.preventDefault(), C.stopPropagation(), K();
    const F = C.currentTarget, $ = C.pointerId;
    if (T.current = $, typeof F.setPointerCapture == "function")
      try {
        F.setPointerCapture($);
      } catch {
      }
    const ne = n === "vertical" ? C.clientX : C.clientY, re = s, M = (ee) => {
      const W = ee;
      if (T.current !== null && typeof W.pointerId == "number" && W.pointerId !== T.current)
        return;
      const U = A.current, Z = U.orientation === "vertical" ? W.clientX : W.clientY;
      if (!Number.isFinite(Z)) return;
      const P = Z - ne, G = U.reverseDelta ? -P : P, q = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + G))
      );
      U.onResize(q);
    }, _ = (ee) => {
      ee.type !== "blur" && T.current !== null && typeof ee.pointerId == "number" && ee.pointerId !== T.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", M), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("blur", _)), y.current = {
      startPos: ne,
      startValue: re,
      pointerId: C.pointerId,
      captureElement: F,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", M), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("blur", _));
      }
    }, N(!0), f?.();
  }, O = (C) => {
    let F = 0;
    if (n === "vertical" ? C.key === "ArrowRight" ? F = 1 : C.key === "ArrowLeft" && (F = -1) : C.key === "ArrowDown" ? F = 1 : C.key === "ArrowUp" && (F = -1), F === 0) return;
    C.preventDefault();
    const $ = (l ? -F : F) * h, ne = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + $))
    );
    u(ne);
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
      onPointerDown: X,
      onKeyDown: O,
      onDoubleClick: (C) => {
        C.preventDefault(), C.stopPropagation(), m();
      }
    }
  );
}
function or(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function lr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = a?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : l === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function cr(e, n) {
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
function io({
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
  onRenameProject: T,
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: X,
  onTogglePluginProposals: O,
  onOpenExportModal: C,
  onToggleLocale: F,
  onToggleSystemPopover: $
}) {
  const [ne, re] = d.useState(!1), [M, _] = d.useState(e), ee = () => {
    re(!1);
    const G = M.trim();
    G && G !== e ? T(G) : _(e);
  }, W = or(v, h), U = lr(
    n,
    v,
    h,
    f,
    u,
    p
  ), Z = cr(n, m), P = u + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ne ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: M,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => _(G.target.value),
              onBlur: ee,
              onKeyDown: (G) => {
                G.key === "Enter" && ee(), G.key === "Escape" && (_(e), re(!1));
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
                _(e), re(!0);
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${W}`, "aria-hidden": "true" }),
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
              onClick: O,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${P})` : `Proposals / Needs Me (${P})` })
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
              onClick: X,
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
              onClick: C,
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
              onClick: $,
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${W}`, "aria-hidden": "true" }),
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
              onClick: K,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${Z.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: Z.label })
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
              onClick: C,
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
              onClick: F,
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
              onClick: $,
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
function ro({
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
    () => a ? [] : qi(e, n?.current, f),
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
const dr = 8, ka = 0.05, ur = 184;
function Jn(e) {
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
function mr() {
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
function hr(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function pr(e, n) {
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
function fr(e) {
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
function br(e, n) {
  const a = Math.max(1, Wt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const l = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function gr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Yn(e) {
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
function oo({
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
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: A,
  onMoveClip: K,
  onTrimClip: X,
  onRippleDeleteClip: O,
  onCloseTrackGaps: C,
  onSnapCutsToBeats: F,
  onToggleTrackSolo: $,
  onToggleTrackMute: ne,
  onToggleTrackLock: re,
  onAddVideoTrack: M,
  onAddAudioTrack: _,
  onInsertMediaClip: ee,
  onUpsertSubtitleCue: W,
  onUndo: U,
  onRedo: Z,
  onBeginTimelineTransaction: P,
  onEndTimelineTransaction: G,
  trackDensity: q,
  onChangeTrackDensity: me,
  isExpanded: te = !1,
  onToggleExpand: fe
}) {
  const [de, Ie] = d.useState("select"), [ht, L] = d.useState(!0), [V, he] = d.useState(1), [$t, Ut] = d.useState("standard"), Dt = q ?? $t, ta = d.useCallback(
    (c) => {
      me ? me(c) : Ut(c);
    },
    [me]
  ), at = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const w = Math.max(da, Math.min(ua, c)), k = Math.round(w / ka) * ka, j = Math.max(da, Math.min(ua, k));
    return Number(j.toFixed(2));
  }, []), [pt, Rt] = d.useState(!1), [Te, Fe] = d.useState(null), [Ce, Ge] = d.useState(
    null
  ), [Le, Be] = d.useState(null), [Je, Me] = d.useState(null), [ft, Bt] = d.useState(null), [St, Ft] = d.useState(
    () => b ?? Date.now()
  ), Ae = d.useRef(null), bt = d.useRef(null), jt = d.useRef(null), _e = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), ct = d.useRef(null), nt = d.useRef(null), ze = d.useRef(null);
  ze.current = Le;
  const He = d.useRef(null);
  He.current = Je;
  const oe = d.useRef(
    mr()
  ), le = d.useRef(null), It = d.useRef(null), ve = b ?? St;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Ft(Date.now());
    const c = setInterval(() => {
      Ft(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, h]), d.useEffect(() => () => {
    le.current?.dispose(), le.current = null, ct.current && clearTimeout(ct.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
  }, []);
  const pe = d.useCallback((c) => {
    Bt(c), ct.current && clearTimeout(ct.current), ct.current = setTimeout(() => {
      Bt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      It.current = null;
      return;
    }
    m !== It.current && (It.current = m, pe(m));
  }, [m, pe]);
  const Y = s.settings.fps, Ye = _i(s, 15), ue = V < 1 ? Math.max(Ye, Math.round(Ye / V)) : Ye, Tt = d.useMemo(
    () => i.reduce((c, w) => c + w.clips.length, 0),
    [i]
  ) === 0, gt = d.useMemo(
    () => pr(i, a),
    [i, a]
  ), vt = d.useMemo(() => Ei(s), [s]), We = d.useMemo(
    () => vt.filter((c) => c.isDownbeat).map((c) => c.frame),
    [vt]
  ), st = d.useMemo(
    () => zs(s),
    [s]
  ), Qe = d.useMemo(
    () => $i(ue, Y, V),
    [ue, Y, V]
  ), Ze = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  _e.current = { zoom: V, displayTotalFrames: ue, playheadPct: Ze };
  const dt = d.useCallback(
    (c, w) => {
      const k = c.getBoundingClientRect(), j = Ae.current?.getBoundingClientRect() ?? null, R = c.scrollLeft, H = c.clientWidth > 0 ? c.clientWidth : k.width, z = j && j.width > 0 ? Math.max(0, j.left - k.left + R) : ur, I = j && j.width > 0 ? j.width : c.scrollWidth > z ? c.scrollWidth - z : H > z ? Math.max(
        1,
        (w > 1 ? H * w : H) - z
      ) : 0, se = c.scrollWidth > H ? c.scrollWidth - H : w > 1 && H > 0 ? Math.max(0, Math.round(H * w) - H) : 0;
      return {
        scrollRect: k,
        rulerRect: j,
        oldScrollLeft: R,
        viewportWidth: H,
        gutterWidth: z,
        trackWidth: I,
        maxScrollLeft: se
      };
    },
    []
  ), Vt = d.useCallback(
    (c) => {
      const w = bt.current;
      if (!w) return;
      const k = _e.current, j = dt(w, k.zoom);
      if (j.trackWidth <= 0) return;
      let R;
      if (typeof c == "number" && Number.isFinite(c))
        R = c;
      else {
        const se = j.scrollRect.left + j.gutterWidth - j.oldScrollLeft + k.playheadPct / 100 * j.trackWidth, xe = j.scrollRect.left + j.gutterWidth, Ke = j.scrollRect.left + j.viewportWidth;
        se >= xe && se <= Ke ? R = se : R = xe + Math.max(0, Ke - xe) / 2;
      }
      const H = R - j.scrollRect.left - j.gutterWidth, I = (j.oldScrollLeft + H) / j.trackWidth * Math.max(1, k.displayTotalFrames);
      jt.current = {
        anchorFrame: I,
        anchorViewportOffset: H,
        gutterWidth: j.gutterWidth
      };
    },
    [dt]
  ), At = d.useCallback(
    (c, w) => {
      jt.current || Vt(w), he((k) => {
        const j = typeof c == "function" ? c(k) : c;
        return at(j);
      });
    },
    [Vt, at]
  );
  d.useLayoutEffect(() => {
    const c = jt.current;
    if (!c) return;
    jt.current = null;
    const w = bt.current;
    if (!w) return;
    const k = dt(w, V);
    if (k.trackWidth <= 0) return;
    const R = c.anchorFrame / Math.max(1, ue) * k.trackWidth - c.anchorViewportOffset, H = Math.max(
      0,
      Math.min(k.maxScrollLeft, Math.round(R))
    );
    w.scrollLeft = H;
  }, [V, ue, dt]), d.useEffect(() => {
    const c = bt.current;
    if (!c) return;
    const w = (k) => {
      if (!(k.ctrlKey || k.metaKey)) return;
      k.preventDefault();
      const j = k.deltaY < 0, R = j ? 1.2 : 1 / 1.2;
      At((H) => {
        let z = at(H * R);
        return j && z <= H && H < ua ? z = at(H + ka) : !j && z >= H && H > da && (z = at(H - ka)), z;
      }, k.clientX);
    };
    return c.addEventListener("wheel", w, { passive: !1 }), () => {
      c.removeEventListener("wheel", w);
    };
  }, [at, At]);
  const Pt = d.useCallback(
    (c) => {
      const w = c && c > 0 ? c : Ae.current?.getBoundingClientRect().width || 960, k = Math.max(1, ue / Math.max(1, Y));
      return Math.max(10, w / k);
    },
    [ue, Y]
  ), it = d.useCallback(
    (c) => {
      const w = [];
      for (const k of i)
        for (const j of k.clips) {
          if (c && j.id === c) continue;
          const R = j.timelineStart.value, H = R + Wt(j, Y);
          w.push(R, H);
        }
      return w;
    },
    [i, Y]
  ), ut = d.useCallback(
    (c, w) => Hs({
      rawFrame: c,
      snappingEnabled: ht,
      snapTolerancePx: dr,
      zoomPxPerSec: Pt(w?.laneWidthPx),
      fps: Y,
      playheadFrame: w?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(w?.excludeClipId),
      downbeatFrames: We
    }),
    [
      ht,
      Pt,
      Y,
      o.value,
      it,
      We
    ]
  ), Pe = d.useCallback(
    (c) => c ? i.find((w) => w.clips.some((k) => k.id === c)) ?? null : null,
    [i]
  ), Ee = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const k = gt.get(c.id)?.shortLabel ?? c.name;
      return pe(
        a === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gt, pe, a]
  ), Kt = d.useCallback(() => {
    if (!l) return;
    const c = Pe(l);
    Ee(c) || T(l);
  }, [l, Pe, Ee, T]), Xt = d.useCallback(() => {
    if (!l || !O) return;
    const c = Pe(l);
    Ee(c) || (O(l), pe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    O,
    Pe,
    Ee,
    pe,
    a
  ]), xt = d.useCallback(() => {
    const c = Pe(l), w = c && c.kind === "video" ? c : i.find((k) => k.kind === "video") ?? i[0];
    w && (Ee(w) || C(w.id));
  }, [l, Pe, i, Ee, C]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (w) => {
      if (hr(w.target)) return;
      const k = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && k === "b") {
        w.preventDefault(), Kt();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && k === "z") {
          w.preventDefault(), he(1);
          return;
        }
        if (k === "a" || k === "v") {
          w.preventDefault(), Ie("select"), Fe(null);
          return;
        }
        if (k === "b") {
          w.preventDefault(), Ie("blade");
          return;
        }
        if (k === "n") {
          w.preventDefault(), L((j) => !j);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && l && O && (w.preventDefault(), Xt());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    Kt,
    Xt,
    l,
    O
  ]);
  const g = d.useCallback(
    (c, w) => {
      const k = Math.max(1, w.width), j = Math.min(1, Math.max(0, (c - w.left) / k)), R = Math.min(Ye, Math.round(j * ue)), H = ut(R, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      Ge(H.guideFrame), y(Mt(H.frame, Y));
    },
    [Ye, ue, ut, y, Y]
  ), D = (c) => {
    if (c.button !== 0) return;
    const w = Ae.current;
    if (!w) return;
    c.preventDefault(), le.current?.dispose(), le.current = null;
    let k = null;
    const j = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), k = null;
    }, R = () => {
      nt.current = null, !(k === null || !Ae.current) && (g(k, Ae.current.getBoundingClientRect()), k = null);
    }, H = Jn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: P,
      onEndTransaction: () => {
        le.current = null, G?.();
      },
      onMove: (z) => {
        k = z.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(R)) : R();
      },
      onCommit: () => {
        const z = k;
        j(), z !== null && Ae.current && g(z, Ae.current.getBoundingClientRect()), Ge(null);
      },
      onAbort: () => {
        j(), Ge(null);
      },
      onCommitError: (z) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", z);
      }
    });
    le.current = H;
    try {
      const z = w.getBoundingClientRect();
      g(c.clientX, z);
    } catch (z) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", z), H.dispose();
    }
  }, Q = (c, w, k, j) => {
    if (c.button !== 0 || de === "blade" && w === "move" || (c.stopPropagation(), Ee(k))) return;
    le.current?.dispose(), le.current = null;
    const H = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), z = Math.max(1, H?.width ?? 960), I = j.timelineStart.value, se = Math.max(1, Wt(j, Y)), xe = I + se, Ke = Math.max(0, j.sourceRange.startTime.value), wt = br(j, Y);
    let _t = 0, Oe;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const S of k.clips) {
        if (S.id === j.id) continue;
        const E = S.timelineStart.value, we = E + Wt(S, Y);
        we <= I && we > _t && (_t = we), E >= xe && (Oe === void 0 || E < Oe) && (Oe = E);
      }
    N(j.id);
    const ye = {
      kind: w,
      clipId: j.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: c.clientX,
      origStartFrame: I,
      origDurationFrames: se,
      origSourceInFrame: Ke,
      mediaDurationFrames: wt,
      minNeighborStartFrame: _t,
      maxNeighborEndFrame: Oe,
      laneWidthPx: z,
      currentStartFrame: I,
      currentDurationFrames: se,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    Be(ye), ze.current = ye;
    const Ne = (S) => {
      const E = ze.current;
      if (!E) return;
      const we = S.clientX - E.startClientX, je = Math.round(we / E.laneWidthPx * ue);
      if (E.kind === "move") {
        const Lt = Math.max(0, E.origStartFrame + je), Et = ut(Lt, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        });
        Ge(Et.guideFrame);
        let tt = E.targetTrackId, rt = E.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const pa = document.elementsFromPoint(
            S.clientX,
            S.clientY
          );
          for (const aa of pa) {
            const fa = aa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (fa) {
              const ba = i.find((Ta) => Ta.id === fa);
              ba && (tt = ba.id, rt = ba.kind);
              break;
            }
          }
        }
        const zt = {
          ...E,
          currentStartFrame: Et.frame,
          targetTrackId: tt,
          targetTrackKind: rt,
          deltaFrames: Et.frame - E.origStartFrame
        };
        ze.current = zt, Be(zt);
      } else if (E.kind === "trim-in") {
        const Lt = E.origStartFrame + je, Et = ut(Lt, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        }), tt = $n({
          edge: "in",
          currentStartFrame: E.origStartFrame,
          currentEndFrame: E.origStartFrame + E.origDurationFrames,
          currentSourceInFrame: E.origSourceInFrame,
          currentSourceOutFrame: E.origSourceInFrame + E.origDurationFrames,
          mediaDurationFrames: E.mediaDurationFrames,
          requestedFrame: Et.frame,
          fps: Y,
          minStartFrame: E.minNeighborStartFrame
        });
        Ge(Et.snapped ? tt.clampedFrame : null);
        const rt = {
          ...E,
          currentStartFrame: tt.nextStartFrame,
          currentDurationFrames: tt.nextEndFrame - tt.nextStartFrame,
          deltaFrames: tt.nextStartFrame - E.origStartFrame
        };
        ze.current = rt, Be(rt);
      } else {
        const Lt = E.origStartFrame + E.origDurationFrames, Et = Lt + je, tt = ut(Et, {
          excludeClipId: E.clipId,
          laneWidthPx: E.laneWidthPx
        }), rt = $n({
          edge: "out",
          currentStartFrame: E.origStartFrame,
          currentEndFrame: Lt,
          currentSourceInFrame: E.origSourceInFrame,
          currentSourceOutFrame: E.origSourceInFrame + E.origDurationFrames,
          mediaDurationFrames: E.mediaDurationFrames,
          requestedFrame: tt.frame,
          fps: Y,
          maxEndFrame: E.maxNeighborEndFrame
        });
        Ge(tt.snapped ? rt.clampedFrame : null);
        const zt = {
          ...E,
          currentDurationFrames: rt.nextEndFrame - rt.nextStartFrame,
          deltaFrames: rt.nextEndFrame - Lt
        };
        ze.current = zt, Be(zt);
      }
    }, $e = Jn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: P,
      onEndTransaction: () => {
        le.current = null, G?.();
      },
      onMove: Ne,
      onAbort: () => {
        ze.current = null, Be(null), Ge(null);
      },
      onCommit: () => {
        const S = ze.current;
        if (ze.current = null, Be(null), Ge(null), !!S)
          if (S.kind === "move") {
            const E = i.find(
              (we) => we.id === S.targetTrackId
            );
            E && E.kind !== S.sourceTrackKind ? pe(
              a === "zh-CN" ? `「${Yn(S.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${S.sourceTrackKind} clip onto ${E.kind} track`
            ) : E && E.locked ? Ee(E) : K && (S.currentStartFrame !== S.origStartFrame || S.targetTrackId !== S.sourceTrackId) && K(
              S.clipId,
              S.targetTrackId,
              Mt(S.currentStartFrame, Y)
            );
          } else S.kind === "trim-in" && X ? S.deltaFrames !== 0 && X(
            S.clipId,
            "in",
            Mt(S.deltaFrames, Y)
          ) : S.kind === "trim-out" && X && S.deltaFrames !== 0 && X(
            S.clipId,
            "out",
            Mt(S.deltaFrames, Y)
          );
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", S), pe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = $e;
  }, ie = (c, w) => {
    const k = w.timelineStart.value, j = Math.max(1, Wt(w, Y)), R = k + j, z = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let I;
    if (z && z.width > 0) {
      const Ke = Math.min(
        1,
        Math.max(0, (c.clientX - z.left) / z.width)
      );
      I = Math.round(Ke * ue);
    } else
      I = Math.round(k + j / 2);
    const se = ut(I, {
      excludeClipId: w.id,
      laneWidthPx: z?.width
    }), xe = En(Y);
    return j >= xe * 2 ? Math.min(R - xe, Math.max(k + xe, se.frame)) : Math.min(R - 1, Math.max(k + 1, se.frame));
  }, ge = (c, w, k) => {
    if (de === "blade") {
      if (c.stopPropagation(), Ee(w)) return;
      const j = k.timelineStart.value, R = Math.max(1, Wt(k, Y)), H = j + R, z = En(Y), I = Te && Te.clipId === k.id ? Te.frame : ie(c, k);
      if (R < z * 2 || I - j < z || H - I < z) {
        pe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${z} 帧` : `Cannot split: both resulting segments must be at least ${z} frames`
        ), Fe(null);
        return;
      }
      A ? A(k.id, I) : (y(Mt(I, Y)), T(k.id)), Fe(null);
      return;
    }
    N(k.id);
  }, ke = (c, w, k) => {
    if (!ee) return;
    const j = c.kind === "audio" ? "audio" : "video", R = w ? i.find((z) => z.id === w) : (() => {
      const z = i.filter((se) => se.kind === j);
      return z.find((se) => !se.locked) ?? z[0];
    })();
    if (!R) return;
    if (R.kind !== j) {
      pe(
        a === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Yn(R.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Ee(R)) return;
    ee(R.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(Y * 4)),
      mode: "insert"
    });
    const H = gt.get(R.id);
    pe(
      a === "zh-CN" ? `已将素材插入到 ${H?.shortLabel ?? R.name}` : `Inserted media onto ${H?.shortLabel ?? R.name}`
    );
  }, Ue = (c, w) => {
    c.preventDefault();
    const k = c.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const j = JSON.parse(k), R = c.currentTarget.getBoundingClientRect(), H = R.width > 0 ? Math.min(1, Math.max(0, (c.clientX - R.left) / R.width)) : 0, z = Math.round(H * ue);
        ke(j, w.id, z);
      } catch {
      }
  }, Se = d.useCallback(() => {
    const c = He.current;
    if (!c || !W) {
      He.current = null, Me(null);
      return;
    }
    const w = c.text.trim();
    if (!w) {
      He.current = null, Me(null);
      return;
    }
    const k = Math.max(0, Math.round(c.startFrame)), j = Math.max(k + 1, Math.round(c.endFrame));
    He.current = null, Me(null), W(c.trackId, c.clipId, {
      id: c.cueId,
      range: _n(
        Mt(k, Y),
        Mt(j - k, Y)
      ),
      text: w
    });
  }, [W, Y]), mt = d.useCallback(() => {
    He.current = null, Me(null);
  }, []), et = (c) => {
    if (Ee(c) || !W) return;
    const w = c.clips[0];
    if (!w) return;
    const k = Math.max(0, o.value), j = Math.max(12, Math.round(Y * 2)), R = `cue_custom_${Date.now().toString(36).slice(-5)}`, H = {
      id: R,
      range: _n(
        Mt(k, Y),
        Mt(j, Y)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    W(c.id, w.id, H), oe.current.open();
    const z = {
      trackId: c.id,
      clipId: w.id,
      cueId: R,
      text: H.text,
      startFrame: k,
      endFrame: k + j
    };
    He.current = z, Me(z);
  }, yt = h.filter(
    (c) => bs(c, ve)
  ), Ve = v.slice(-3).reverse(), Ot = Ve.length > 0 ? Ve.map((c) => ({
    id: c.id,
    name: ea[c.role].displayNameZh,
    color: ea[c.role].colorHex,
    text: c.summaryZh
  })) : yt.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), Nt = (c) => yt.find((w) => w.targetAnchor === c) ?? null, qt = (c) => {
    const w = Di(c.id, 36), k = w.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((j, R) => {
          const H = Math.max(2, j * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: R * 4 + 0.5,
              y: (14 - H) / 2,
              width: 2.5,
              height: H,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            R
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
      "data-snapping-enabled": ht ? "true" : "false",
      "data-track-density": Dt,
      style: {
        "--aio-track-row-height": `${ws[Dt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ot.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ot.map((c) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              ft && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: ft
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
                    Ie("select"), Fe(null);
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
                  onClick: () => Ie("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ht ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ht,
                title: "磁吸对齐开关 (N)",
                onClick: () => L((c) => !c),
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
                disabled: Tt || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Kt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Tt || !l || !O,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Xt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Tt,
                onClick: xt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Tt,
                onClick: F,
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
                disabled: !p || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${pt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": pt,
                onClick: () => Rt((c) => !c),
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
                children: ja(o)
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
                max: Ye,
                step: 1,
                value: o.value,
                onChange: (c) => y(Mt(Number(c.target.value), Y))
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
                    className: `aio-density-btn ${Dt === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": Dt === c.id,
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
                  disabled: V <= da,
                  onClick: () => At((c) => Wn(c, "out")),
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
                  min: da,
                  max: ua,
                  step: ka,
                  value: V,
                  onChange: (c) => At(Number(c.target.value))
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
                  disabled: V >= ua,
                  onClick: () => At((c) => Wn(c, "in")),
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
                className: `btn btn-secondary btn-compact ${te ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": te,
                title: te ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => fe?.(),
                children: te ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        pt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: st.map((c) => {
            const w = Aa(c.label), k = (c.durationFrames / Math.max(1, Y)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (j) => {
                  j.dataTransfer?.setData(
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
                      onClick: () => ke(c),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        Tt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: bt, children: /* @__PURE__ */ t.jsxs(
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
                      disabled: !M,
                      onClick: () => M?.(),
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
                      disabled: !_,
                      onClick: () => _?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Ae,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ye,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: D,
                    children: [
                      Qe.map((c) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      Ce !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ce / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ze}%` },
                          title: ja(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const w = gt.get(c.id), k = w?.anchor ?? `track:${c.id}`, j = w?.shortLabel ?? c.name, R = Nt(k), H = Le !== null && Le.kind === "move" && Le.targetTrackId === c.id && Le.sourceTrackId !== c.id, z = f?.[c.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${H ? "aio-track-drop-target" : ""} ${z !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": k,
                    "data-ovs-choreo-entering": z !== void 0 ? "true" : void 0,
                    style: R || z !== void 0 ? {
                      ...R ? {
                        boxShadow: `inset 0 0 0 1.5px ${R.colorHex}`,
                        background: `${R.colorHex}12`
                      } : {},
                      ...z !== void 0 ? { "--stagger-index": z } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: j }),
                          R && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: R.colorHex },
                              children: R.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && W && /* @__PURE__ */ t.jsx(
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
                              onClick: () => $?.(c.id),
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
                              onClick: () => ne(c.id),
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
                              onClick: () => re(c.id),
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
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => Ue(I, c),
                          onMouseLeave: () => {
                            Te?.trackId === c.id && Fe(null);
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
                            vt.filter((I) => I.isDownbeat).map((I) => {
                              const se = Math.min(
                                100,
                                I.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${se}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${I.id}`
                              );
                            }),
                            Ce !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ce / Math.max(1, ue) * 100)}%`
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
                                style: { left: `${Ze}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (I) => I.subtitleCues.map((se) => {
                                const xe = se.range.startTime.value, Ke = Math.max(1, se.range.duration.value), wt = xe / Math.max(1, ue) * 100, _t = Math.max(
                                  8,
                                  Ke / Math.max(1, ue) * 100
                                ), Oe = Je !== null && Je.cueId === se.id, ye = f?.[se.id], Ne = `clip:${se.id}`, $e = Nt(Ne);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Oe ? "aio-subtitle-editing" : ""} ${ye !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${se.id}`,
                                    "data-ovs-target": Ne,
                                    "data-ovs-choreo-entering": ye !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${wt}%`,
                                      width: `${_t}%`,
                                      opacity: c.muted ? 0.45 : 1,
                                      ...$e ? {
                                        borderColor: $e.colorHex,
                                        boxShadow: `0 0 0 1.5px ${$e.colorHex}`
                                      } : {},
                                      ...ye !== void 0 ? { "--stagger-index": ye } : {}
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (S) => {
                                      if (S.stopPropagation(), Ee(c)) return;
                                      oe.current.open();
                                      const E = {
                                        trackId: c.id,
                                        clipId: I.id,
                                        cueId: se.id,
                                        text: se.text,
                                        startFrame: xe,
                                        endFrame: xe + Ke
                                      };
                                      He.current = E, Me(E);
                                    },
                                    children: Oe ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (S) => S.stopPropagation(),
                                        onPointerDown: (S) => S.stopPropagation(),
                                        onBlur: (S) => {
                                          const E = S.relatedTarget, we = !!(E && S.currentTarget.contains(E));
                                          oe.current.handleBlur(
                                            we,
                                            Se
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
                                                Me((we) => {
                                                  const je = we ? { ...we, text: E } : null;
                                                  return He.current = je, je;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), oe.current.handleKeyDown(
                                                  S.key,
                                                  Se,
                                                  mt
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
                                                Me((we) => {
                                                  const je = we ? { ...we, startFrame: E } : null;
                                                  return He.current = je, je;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), oe.current.handleKeyDown(
                                                  S.key,
                                                  Se,
                                                  mt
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
                                                Me((we) => {
                                                  const je = we ? { ...we, endFrame: E } : null;
                                                  return He.current = je, je;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), oe.current.handleKeyDown(
                                                  S.key,
                                                  Se,
                                                  mt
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
                                                  Se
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
                                        children: se.text
                                      }
                                    )
                                  },
                                  se.id
                                );
                              })
                            ) : c.clips.map((I) => {
                              const se = Le?.clipId === I.id, xe = se ? Le.currentStartFrame : I.timelineStart.value, Ke = se ? Le.currentDurationFrames : Math.max(1, Wt(I, Y)), wt = xe / Math.max(1, ue) * 100, _t = Math.max(
                                4,
                                Ke / Math.max(1, ue) * 100
                              ), Oe = I.id === l, ye = `clip:${I.id}`, Ne = Nt(ye), $e = f?.[I.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Oe,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": xe,
                                  "data-clip-duration-frames": Ke,
                                  "data-ovs-target": ye,
                                  "data-ovs-choreo-entering": $e !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${fr(c.kind)} ${Oe ? "clip-selected" : ""} ${se ? "clip-dragging" : ""} ${$e !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${wt}%`,
                                    width: `${_t}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...Ne ? {
                                      borderColor: Ne.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ne.colorHex}`
                                    } : {},
                                    ...$e !== void 0 ? { "--stagger-index": $e } : {}
                                  },
                                  onPointerDown: (S) => Q(S, "move", c, I),
                                  onMouseMove: (S) => {
                                    if (de !== "blade" || c.locked) return;
                                    const E = ie(S, I);
                                    Fe({
                                      trackId: c.id,
                                      clipId: I.id,
                                      frame: E
                                    });
                                  },
                                  onClick: (S) => ge(S, c, I),
                                  onKeyDown: (S) => {
                                    (S.key === "Enter" || S.key === " ") && (S.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (S) => Q(S, "trim-in", c, I)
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
                                      Ne && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ne.colorHex },
                                          children: Ne.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && qt(I),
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
                                    se && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: gr(Le.deltaFrames, Y)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (S) => Q(S, "trim-out", c, I)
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
const vr = {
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
function xr(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function yr({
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
  const [b, N] = d.useState(""), [y, T] = d.useState({}), A = vr[n.triggerKind], K = i ?? Ws, X = [...n.options].sort((M, _) => M.recommended && !_.recommended ? -1 : !M.recommended && _.recommended ? 1 : 0), O = a ? Math.round(
    a.steps.reduce((M, _) => {
      const ee = y[_.stepId], W = ee?.enabledByUser ?? _.enabledByUser, U = !!ee?.downgradeToLocal;
      return !W || U || _.routeTier !== "external_paid_hero" ? M : M + _.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (M) => {
    M.preventDefault();
    const _ = b.trim();
    _ && (f(n, _), N(""));
  }, F = s?.candidates[0] ?? null, $ = Aa(n.pausedNodeId), ne = new Set(l), re = (o ?? []).filter(
    (M) => !ne.has(M.auditId)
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
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${$}` : `Paused: ${$}` })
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
                    (O ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((M) => {
                const _ = y[M.stepId], ee = _?.enabledByUser ?? M.enabledByUser, W = !!_?.downgradeToLocal, U = xr(M, W);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ee ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": W ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: (Z) => T((P) => ({
                              ...P,
                              [M.stepId]: {
                                ...P[M.stepId],
                                enabledByUser: Z.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: M.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        M.routeTier === "external_paid_hero" && !W && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => T((Z) => ({
                              ...Z,
                              [M.stepId]: {
                                ...Z[M.stepId],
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((M) => /* @__PURE__ */ t.jsx("li", { children: M }, M)) })
              ] }),
              F && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    F.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === F.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        F.candidateId,
                        F.patchPayload
                      ),
                      children: h === F.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: F.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: F.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: F.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: F.score.narrativeIntegrityScore
                  }
                ].map((M) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: M.label }),
                    /* @__PURE__ */ t.jsx("span", { children: M.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${M.val}%` }
                    }
                  ) })
                ] }, M.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((M, _) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${M.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      _ + 1,
                      " ",
                      M.origin === "hybrid_merged" ? "融合最优" : M.authorBotIds.map((ee) => Aa(ee)).join(" + "),
                      " · ",
                      M.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      M.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                M.candidateId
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
                        checked: K.mode === "authorized_bot_auto",
                        onChange: (M) => p(M.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      K.mode === "authorized_bot_auto" ? `开启 · >=${K.minOutcomeScore}分且领先+${K.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              re.length > 0 && m && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((M, _) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  _ + 1,
                  " · ",
                  M.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${M.auditId}`,
                    onClick: () => m(M.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, M.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: X.map((M) => /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${M.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${M.optionId}`,
            "data-action-type": M.actionType,
            onClick: () => v(n, M, y),
            children: M.labelZh
          },
          M.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: C, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: b,
              onChange: (M) => N(M.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Nr(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function ha(e, n = 0) {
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
      const N = Nr(e.slice(b + 2, m)), y = ha(e.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ t.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ t.jsx(d.Fragment, { children: y }, u);
    } else if (e[u] === "*") {
      const b = e[u + 1] === "*", N = u + (b ? 2 : 1), y = l[N] ?? 0;
      if (y <= N || b && e[y + 1] !== "*") continue;
      const T = ha(e.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: T }, u) : /* @__PURE__ */ t.jsx("em", { children: T }, u);
    } else continue;
    v.push(e.slice(f, u), p), f = m + 1, u = m;
  }
  return v.push(e.slice(f)), v;
}
const Cs = /^\s*```/, Ms = /^\s*(#{1,6})\s+(.+)$/, ln = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ca = /^\s*>\s?/, Qn = (e) => Cs.test(e) || Ms.test(e) || ln.test(e) || Ca.test(e);
function cn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function wr(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = cn(e), s = cn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const es = (e) => ha(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function ts(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    ha(n)
  ] }, a));
}
function kr({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const l = o.match(Ms), h = o.match(ln), v = wr(o, n[s]);
    if (Cs.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (l) {
      const f = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: ha(l[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(ln);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ t.jsx("li", { children: ha(m) }, b)) }, i));
    } else if (Ca.test(o)) {
      const f = [o.replace(Ca, "")];
      for (; s < n.length && Ca.test(n[s]); ) f.push(n[s++].replace(Ca, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: ts(f) }, i));
    } else if (v) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !Qn(n[s]); )
        f.push(cn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((u, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: v.align[p] }, children: es(u) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ t.jsx("tr", { children: v.cells.map((m, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: v.align[b] }, children: es(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !Qn(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: ts(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Cr({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [l, h] = d.useState(!1), [v, f] = d.useState(!1), [u, p] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [N, y] = d.useState(null), T = u ?? e.contactSheetPreviewDataUrl, A = async () => {
    const C = !l;
    if (h(C), y(null), C && !T && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const F = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        F && F.startsWith("data:image/png;base64,") && p(F);
      } catch (F) {
        y(
          F instanceof Error ? F.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, K = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", X = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", O = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${K}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: X })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Zs.map((C) => {
          const F = Us[C], $ = o.dimensions[C];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${$.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: F.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  $.earnedPoints,
                  "/",
                  $.maxPoints
                ] })
              ]
            },
            C
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((C, F) => /* @__PURE__ */ t.jsx("li", { children: C }, F)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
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
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": v,
              onClick: () => f((C) => !C),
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
        l && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              m && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              N && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: N }),
              T ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: T,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !m && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: O ? `已生成本地 1920x1080 接触表（${O}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          ri,
          {
            open: v,
            report: o,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => f(!1),
            onSubmitTasteCorrection: s
          }
        )
      ]
    }
  );
}
function Mr({
  data: e,
  onStartShoot: n,
  onSwitchLook: a
}) {
  const s = e.lutLabel ?? e.lutId, i = [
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
        (s || i || e.budgetLabel) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-meta", children: [
          s && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            s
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
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((o, l) => {
            const h = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ t.jsx("li", { children: h }, l);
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
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((o, l) => /* @__PURE__ */ t.jsx("li", { children: o }, l)) })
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
              onClick: () => a?.(e),
              children: "换一套影调"
            }
          )
        ] })
      ]
    }
  );
}
function Sr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function jr(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function Ir({ messageId: e, steps: n, live: a }) {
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
function Tr(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, l]) => l > 1 ? `${o} ×${l}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const _r = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], as = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Er = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function $r(e) {
  return ea[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Dr(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function lo({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: h,
  permissionMode: v = "ask_before_generating",
  budgetGuard: f = Gs,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: T = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: K = null,
  roomMode: X = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: C = !1,
  discoveredBots: F,
  defaultResponderBotId: $ = "director-bot",
  roomMessages: ne = [],
  harnessManifest: re,
  continueInOrcaNote: M = null,
  orcaDispatchFeedback: _,
  projectName: ee = "未命名工程",
  environments: W = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: Z,
  installedEngines: P = [],
  loadingEngines: G = !1,
  engineModels: q = [],
  loadingModels: me = !1,
  selectedAgentId: te = null,
  selectedModelId: fe = null,
  selectedEffort: de = null,
  onSelectEngine: Ie,
  onSelectModel: ht,
  onSelectEffort: L,
  memberSessions: V = [],
  activeSessionId: he = null,
  loadingSessions: $t = !1,
  onOpenSessionsPopover: Ut,
  onSelectSession: Dt,
  onCreateNewSession: ta,
  onRenameSession: at,
  mentionOnlyMode: pt = !1,
  onToggleMentionOnlyMode: Rt,
  onSteerNowMessage: Te,
  onResolveRuntimeApproval: Fe,
  onRecoverFailedMessage: Ce,
  onOpenRoleSoulEditor: Ge,
  queuedFollowUps: Le = [],
  nativeFollowUp: Be = !1,
  canRetryOrcaReply: Je,
  onRetryOrcaReply: Me,
  canUndoChatActions: ft,
  onUndoChatActions: Bt,
  onAdoptChatActions: St,
  onConfirmChatMedia: Ft,
  teamLiveStatus: Ae = [],
  initialTeamMenuOpen: bt = !1,
  initialMoreMenuOpen: jt = !1,
  initialMembersPopoverOpen: _e = !1,
  onSetDefaultResponderBotId: ct,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: ze,
  onOpenCreateTeamTemplateWizard: He,
  onRetryOrcaDispatch: oe,
  onPickAttachments: le,
  onDropAttachments: It,
  onSendRoomMessage: ve,
  onInterruptTurn: pe,
  onQueueFollowUp: Y,
  onRunFourBotDemo: Ye,
  onSendInstruction: ue,
  onAcceptPatch: Ia,
  onRetryPatch: Tt,
  onRejectPatch: gt,
  onToggleComparePatch: vt,
  onPromoteTakeProposal: We,
  onChangePermissionMode: st,
  onUpdateBudgetCap: Qe,
  onSelectNeedsMeOption: Ze,
  onFreeformNeedsMeReply: dt,
  onToggleSplitCompareCandidate: Vt,
  onToggleAutoApprovePolicy: At,
  onRollbackConflictAudit: Pt,
  shotRoutingPreview: it = null,
  onOpenModelSettings: ut,
  defaultAestheticScopeTag: Pe,
  onLoadContactSheetPreview: Ee,
  onSubmitTasteCorrection: Kt,
  onDirectExportFromAesthetic: Xt
}) {
  const [xt, g] = d.useState(""), [D, Q] = d.useState(bt), [ie, ge] = d.useState(jt), [ke, Ue] = d.useState(
    _e
  ), [Se, mt] = d.useState(A), [et, yt] = d.useState(!1), [Ve, Ot] = d.useState(!1), [Nt, qt] = d.useState(!1), [c, w] = d.useState(!1), [k, j] = d.useState({}), [R, H] = d.useState([]), [z, I] = d.useState(null), [se, xe] = d.useState(!1), [Ke, wt] = d.useState(!1), [_t, Oe] = d.useState(!1), [ye, Ne] = d.useState(), [$e, S] = d.useState(-1), [E, we] = d.useState([]), je = d.useRef(), [Lt, Et] = d.useState({}), tt = d.useRef(null), rt = d.useRef(null), zt = d.useRef(null), pa = d.useRef(null), aa = d.useRef(!0), Oa = d.useRef(0), fa = ne.some((r) => r.turnTrace?.state === "working"), [ba, Ta] = d.useState(Date.now), kt = d.useRef(null), fn = d.useRef(null), bn = Vs(u);
  d.useEffect(() => {
    const r = pa.current;
    r && aa.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ne]), d.useEffect(() => {
    const r = pa.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      aa.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!fa) return;
    Ta(Date.now());
    const r = setInterval(() => Ta(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [fa]);
  const La = F?.filter((r) => r.origin === "orca_real_bot") ?? [], na = X === "orca_linked_group" ? La.filter(Dn) : [], sa = na.length > 0 ? na : Ks($), gn = ye?.query ?? "", vn = na.filter(({ displayName: r }) => r.toLowerCase().includes(gn)), xn = /* @__PURE__ */ new Set([...E, ...[...ne].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), yn = [
    ...Xs.some((r) => r.includes(gn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(xn).flatMap((r) => vn.filter(({ botId: x }) => x === r))
  ], Nn = vn.filter(({ botId: r }) => !xn.has(r)), ia = [...yn, ...Nn], ga = !!(ye && ia.length);
  d.useEffect(() => {
    if (je.current === void 0 || !kt.current) return;
    const r = je.current;
    je.current = void 0, kt.current.focus(), kt.current.setSelectionRange(r, r);
  }, [xt]);
  const va = na.filter((r) => !r.paused).length, ra = na.length > 0 ? "orca_linked_group" : "local_builtin_studio", wn = ra === "local_builtin_studio" && La.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    La.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ze, children: "导入已有团队" })
  ] }), xa = sa.find((r) => r.botId === $) ?? sa[0] ?? null, Ba = re ?? qs({
    roomMode: ra,
    orcaConnected: C,
    linkedBotCount: va
  }), oa = [...ne].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Gt = () => {
    Q(!1), ge(!1), Ue(!1);
  }, De = () => {
    Ne(void 0), wt(!1), Oe(!1), mt(!1), yt(!1), Ot(!1), qt(!1), w(!1);
  }, kn = D || ie || ke || ga || Ke || _t || Se || et || Ve || Nt || c;
  d.useEffect(() => {
    if (!kn) return;
    const r = (B) => {
      B.key === "Escape" && (Gt(), De());
    }, x = (B) => {
      const ae = B.target;
      if (ae instanceof Node) {
        if (!tt.current?.contains(ae)) {
          Gt(), De();
          return;
        }
        rt.current?.contains(ae) || Gt(), zt.current?.contains(ae) || De();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [kn]);
  const Ss = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, za = (r, x) => {
    const B = r.slice(0, x), ae = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(B), be = ae?.[1]?.toLowerCase();
    if (be === void 0 || be.includes(" ") && !na.some(({ displayName: Da }) => Da.toLowerCase().startsWith(be))) {
      Ne(void 0);
      return;
    }
    const Re = x - (ae?.[1]?.length ?? 0) - 1, Ct = r[Re - 1];
    if (Ct && /[._%+@-]/.test(Ct)) {
      Ne(void 0);
      return;
    }
    ye?.start === Re && ye.end === x && ye.query === be || (Ne({ start: Re, end: x, query: be }), S(-1), Oe(!1), mt(!1));
  }, js = (r, x) => {
    g(r), r.startsWith("/") ? (wt(!0), Ne(void 0), Oe(!1), mt(!1)) : (wt(!1), za(r, x));
  }, Ha = async (r) => {
    I(null);
    try {
      const x = await r();
      H((B) => [...new Map(
        [...B, ...x].map((ae) => [ae.filePath, ae])
      ).values()].slice(0, 16));
    } catch (x) {
      I(x instanceof Error ? x.message : String(x));
    }
  }, Cn = (r) => Ha(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Ys(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Is = (r) => {
    r.preventDefault(), xe(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (It ? Ha(() => It(x)) : Cn(x));
  }, _a = (r = "idle") => {
    const x = xt.trim();
    if (!(!x && R.length === 0)) {
      if (r === "steer_now" && Te) {
        Te({
          content: x,
          ...R.length > 0 ? { attachments: R } : {}
        }), g(""), H([]), De(), kt.current && (kt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !Be && Y) {
        Y(x), g(""), kt.current && (kt.current.style.height = "auto");
        return;
      }
      ve ? ve({
        content: x,
        ...R.length > 0 ? { attachments: R } : {}
      }) : ue(x), g(""), H([]), De(), kt.current && (kt.current.style.height = "auto");
    }
  }, Ts = (r) => {
    r.preventDefault(), _a(oa ? "queue" : "idle");
  }, _s = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (ga) {
        if (r.key === "Escape") {
          r.preventDefault(), Ne(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ia.length, B = $e < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : ($e + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          S(B), document.getElementById(`mention-option-${ia[B]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ia[Math.max($e, 0)];
          x && Mn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), _a(oa ? "queue" : "idle"));
    }
  }, Mn = (r) => {
    if (!ye) return;
    const x = `@${r.displayName} `, B = xt.slice(ye.end).replace(/^ +/, "");
    je.current = ye.start + x.length, g(xt.slice(0, ye.start) + x + B), r.botId !== "everyone" && we((ae) => [r.botId, ...ae.filter((be) => be !== r.botId)]), Ne(void 0);
  }, Es = (r) => {
    Et((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Ht = xa ? xa.displayName : "分镜导演", Wa = P.find((r) => r.agentId === te) ?? P.find((r) => r.isDefault) ?? P[0] ?? null, Jt = q.find((r) => r.modelId === fe) ?? q.find((r) => r.isDefault) ?? q[0] ?? null, $s = W.find((r) => r.id === U) ?? W[0] ?? { label: "本机" }, Ea = V.find((r) => r.sessionId === he) ?? null, $a = C && P.length > 0, Sn = $a ? [
    Wa?.displayName ?? Wa?.agentId,
    Jt?.label ?? Jt?.modelId,
    Jt && Jt.effortsKnown !== !1 && Jt.efforts.length > 0 ? de ?? Jt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", jn = new Map(Ae.map((r) => [r.botId, r])), Ds = Ae.filter(({ state: r }) => r === "working").length, ya = Ba.mcpServers[0], Za = K?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Na = ra === "orca_linked_group" ? `${va} 位真实 Bot 已连接 · ${Ds} 位工作中 · 默认负责人：${Ht}` : `本地协作模式 · 默认负责人：${Ht}（连接 Orca 后可切换真实团队）`, Rs = new Set(T), wa = [...y].reverse().find((r) => !Rs.has(r.auditId)), Fs = s.length > 0 || i.length > 0, In = ne.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(wa && Pt), As = `$${bn.toFixed(2)}/$${Dr(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: tt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ra,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: rt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${va > 0 && C ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": va > 0 && C ? "green" : "muted",
                    title: O ? `${O} · ${Na}` : Na,
                    "aria-label": O ? `${O} · ${Na}` : Na
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? Za, children: O ? `Orca Group · ${O}` : Za }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": ke,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ht}）`,
                    onClick: () => {
                      const r = !ke;
                      Gt(), Ue(r);
                    },
                    children: [
                      ra === "local_builtin_studio" ? "内置预览 · " : "",
                      sa.length,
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
                    className: `ovs-header-icon-btn ${D ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": D,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !D;
                      Gt(), Q(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${ie ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": ie,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ie;
                      Gt(), ge(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              ke && /* @__PURE__ */ t.jsxs(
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
                        Ht,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ra === "orca_linked_group" ? `${va} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    sa.map((r) => {
                      const x = r.botId === xa?.botId, B = C && r.origin === "orca_real_bot" && Dn(r) && !r.paused, ae = jn.get(r.botId), be = ae?.state === "waiting" ? "dot-warn" : ae?.state === "offline" ? "dot-muted" : B ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": B ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${be}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : ae ? as[ae.state] : B ? "在线" : "待命"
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
                                  ct?.(r.botId), Ue(!1);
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
              D && /* @__PURE__ */ t.jsxs(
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
                          Q(!1), ze?.();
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
                          Q(!1), He?.();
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
                          Q(!1), nt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Ge && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Q(!1), Ge(xa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ya && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ya.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: ya.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              ie && /* @__PURE__ */ t.jsxs(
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
                          ge(!1), Ye("brand-15s-flagship");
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
                          ge(!1), Ye("tech-unboxing-15s");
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
                          ge(!1), Ye("mood-color-demo");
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
                          ge(!1), De(), mt((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          As,
                          "）"
                        ]
                      }
                    ),
                    ut && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ge(!1), ut();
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
        Ae.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: sa.map(({ botId: r, displayName: x }) => {
          const B = jn.get(r);
          return B && /* @__PURE__ */ t.jsxs("div", { "data-state": B.state, "data-active-chat-id": B.activeChatId, title: B.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              as[B.state]
            ] }),
            B.activeSummary && /* @__PURE__ */ t.jsx("small", { children: B.activeSummary })
          ] }, r);
        }) }),
        wn,
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: pa,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? aa.current = !0 : r.scrollTop < Oa.current && (aa.current = !1), Oa.current = r.scrollTop;
            },
            onClick: Gt,
            children: [
              O && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${O}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${O}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              M && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: M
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
              !In && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                wn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: _r.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ve ? ve({ content: r }) : ue(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              ne.map((r) => {
                const x = r.turnTrace, B = x?.actionExecution, ae = _?.[r.messageId], be = !!Lt[r.messageId], Re = x?.state === "working", Ct = x?.activitySteps?.length ? x.activitySteps : x ? Sr(x) : [], Da = [...Ct].reverse().find((J) => J.kind === "tool" && J.state === "running"), Tn = [...Ct].reverse().find((J) => J.kind === "assistant_note"), Ua = Re && x.agentStatusDetail === "waiting_approval", Va = jr(x?.startedAtMs, Re ? Math.max(ba, x.startedAtMs ?? 0) : x?.completedAtMs), Ps = Ua ? "等待确认中" : Da ? `正在执行：${Da.label}` : "思考中", Os = !Re || r.content !== Tn?.label && r.content !== Tn?.detail && !(x.orcaChatId && Ct.length && r.content.startsWith("已发送给「"));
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
                            children: Er[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Ps,
                        Ct.length > 0 && ` · ${Ct.length} 步`,
                        Va !== void 0 && ` · ${Va}s`
                      ] }),
                      Ct.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": be,
                            onClick: () => Es(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: be ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: Tr(Ct, Va) })
                            ]
                          }
                        ),
                        (Re || be) && /* @__PURE__ */ t.jsx(Ir, { messageId: r.messageId, steps: Ct, live: Re })
                      ] }),
                      Os && (r.senderType === "bot" && (x?.state === "done" || !x) ? oi(r.content).map((J, ot) => {
                        if (J.kind === "treatment") {
                          const la = (ca) => {
                            ve ? ve({ content: ca }) : ue(ca);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Mr,
                            {
                              data: J.data,
                              onStartShoot: (ca) => la(`按视觉方案「${ca.title}」立即按此开拍执行`),
                              onSwitchLook: (ca) => la(`保留「${ca.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${ot}`
                          );
                        }
                        return J.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Cr,
                          {
                            data: J.data,
                            defaultScopeTag: Pe,
                            onLoadContactSheetPreview: Ee,
                            onSubmitTasteCorrection: Kt,
                            onDirectExport: Xt
                          },
                          `${r.messageId}_r_${ot}`
                        ) : /* @__PURE__ */ t.jsx(kr, { text: J.text }, `${r.messageId}_m_${ot}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      B && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: B.summaryZh }),
                        B.status === "applied" && ft?.(B.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Bt?.(r.messageId), children: "撤销" }),
                        B.pendingActions?.some((J) => J.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => St?.(r.messageId), children: "采纳到时间轴" }),
                        B.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          B.skippedCount,
                          " 项：",
                          B.warnings?.at(-1)
                        ] }),
                        B.pendingMediaAuthorizations?.map((J) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ot) => {
                              ot.preventDefault(), Ft?.(r.messageId, J.requestId, new FormData(ot.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: J.title ?? J.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: J.filePath, children: J.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[J.mediaKind],
                                " · ",
                                J.sizeBytes.toLocaleString(),
                                " B · ",
                                J.targetTrack ?? (J.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                J.startFrame !== void 0 ? `${J.startFrame} 帧` : J.startSec !== void 0 ? `${J.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Ft, children: "确认授权并导入时间轴" })
                            ]
                          },
                          J.requestId
                        )),
                        B.pendingActions?.map((J, ot) => J.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          J.prompt
                        ] }, ot))
                      ] }),
                      r.senderType === "system" && r.content === Js && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: ze,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (Ua || x?.state === "blocked" && Je?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Ua && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: k[r.messageId] ?? "",
                                onChange: (J) => {
                                  const ot = J.target.value;
                                  j((la) => ({ ...la, [r.messageId]: ot }));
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
                                  const J = r.orcaChatId ?? x?.orcaChatId ?? "", ot = (k[r.messageId] ?? "").trim() || "同意继续";
                                  Fe && J ? Fe({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: J,
                                    replyText: ot
                                  }) : ve && ve({ content: ot }), j((la) => ({ ...la, [r.messageId]: "" }));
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
                            onClick: () => Me?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      ae && /* @__PURE__ */ t.jsxs("div", { role: "error" in ae ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ae ? `未能投递至执行引擎：${ae.error}` : `已投递 · 回执：${ae.messageId}`,
                        "error" in ae && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                Ce ? Ce(r, { kind: "retry", labelZh: "一键重试投递" }) : oe?.(r);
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
                                Ce ? Ce(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : oe?.(r);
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
                                Ce ? Ce(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (De(), qt(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((J) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        J.displayName
                      ] }, J.attachmentId)) }),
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
                          children: x.artifactLinks.map((J) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            J.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            J.labelZh
                          ] }, J.artifactId))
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
                      const B = r.chosenChannel === "local_motion_graphic_ae";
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
                                className: B ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: B ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((ae) => Aa(ae)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                  (ae) => ae.conflictId === r.conflictId
                ) ?? null : null, B = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ t.jsx(
                  yr,
                  {
                    locale: e,
                    card: r,
                    activePlan: B,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: T,
                    activeCompareCandidateId: l,
                    onSelectOption: (ae, be, Re) => Ze?.(ae, be, Re),
                    onFreeformReply: (ae, be) => dt?.(ae, be),
                    onToggleSplitComparePatch: Vt,
                    onToggleAutoApprovePolicy: At,
                    onRollbackConflictAudit: Pt
                  },
                  r.decisionId
                );
              }) }),
              wa && Pt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      wa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      wa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Pt(wa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              In && Fs && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = $r(r.authorBotId), B = o === r.patchId;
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
                                onClick: () => Ia(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${B ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => vt(r.patchId),
                                children: B ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => Tt(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => gt(r.patchId),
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
                            onClick: () => We(r.clipId, r.takeId),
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
            ref: zt,
            className: `ovs-composer-dock${se ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Ts,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), xe(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && xe(!1);
            },
            onDrop: Is,
            children: [
              /* @__PURE__ */ t.jsx(
                li,
                {
                  open: Se,
                  locale: e,
                  permissionMode: v,
                  budgetGuard: f,
                  projectSpentUsd: bn,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Qe,
                  onOpenModelSettings: ut
                }
              ),
              /* @__PURE__ */ t.jsx(
                ci,
                {
                  open: et,
                  locale: e,
                  onPickAttachment: () => {
                    De(), le ? Ha(le) : fn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = kt.current;
                    if (De(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: B } = r, ae = xt.slice(0, x), be = ae + (ae && !/[\s\p{P}]$/u.test(ae) ? " @" : "@"), Re = be + xt.slice(B);
                    je.current = be.length, g(Re), za(Re, be.length);
                  },
                  onTriggerSlash: () => {
                    De(), wt(!0);
                  },
                  onTriggerSkills: () => {
                    De(), Oe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                di,
                {
                  open: Ve,
                  locale: e,
                  members: sa,
                  defaultResponderBotId: xa?.botId ?? null,
                  mentionOnly: pt,
                  onSelectResponder: (r) => {
                    Rt?.(!1), ct?.(r), Ot(!1);
                  },
                  onSelectMentionOnly: () => {
                    Rt?.(!0), Ot(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                ui,
                {
                  open: Nt,
                  locale: e,
                  orcaConnected: C,
                  loadingEngines: G,
                  loadingModels: me,
                  engines: P,
                  models: q,
                  selectedAgentId: Wa?.agentId ?? null,
                  selectedModelId: Jt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(he || ne.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => Ie?.(r),
                  onSelectModel: (r, x) => {
                    ht?.(r, x), qt(!1);
                  },
                  onSelectEffort: (r) => {
                    L?.(r), qt(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                mi,
                {
                  open: c,
                  locale: e,
                  memberName: Ht,
                  environments: W,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: he,
                  loading: $t,
                  onClose: () => w(!1),
                  onSelectEnvironment: Z,
                  onSelectSession: (r) => {
                    Dt?.(r), w(!1);
                  },
                  onCreateNewSession: () => {
                    ta?.(), w(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !le && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: fn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Cn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              z && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                z
              ] }),
              ga && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", yn], ["BOTS", Nn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((B, ae) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${B.botId}`,
                        "data-testid": `mention-option-${B.botId}`,
                        "aria-selected": ia[Math.max($e, 0)]?.botId === B.botId,
                        onMouseDown: (be) => be.preventDefault(),
                        onClick: () => Mn(B),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ae % 3}`, children: B.botId === "everyone" ? "👥" : B.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: B.displayName }),
                          B.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      B.botId
                    ))
                  ] }, r))
                }
              ),
              Ke && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Ba.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        g(`${r.command} `), wt(!1);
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
              _t && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: Ba.installedSkills.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${r.skillId}`,
                      onClick: () => {
                        g(r.triggerPromptZh), Oe(!1);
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
                R.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: R.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => H(
                                (x) => x.filter(
                                  (B) => B.attachmentId !== r.attachmentId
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
                Le.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Le.length,
                      "）：",
                      Le[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: kt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ht}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: xt,
                    "aria-autocomplete": "list",
                    "aria-controls": ga ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ga && $e >= 0 ? `mention-option-${ia[$e]?.botId}` : void 0,
                    onChange: (r) => {
                      js(r.target.value, r.target.selectionStart), Ss(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? za(x.value, x.selectionStart) : Ne(void 0);
                    },
                    onKeyDown: _s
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
                            className: `ovs-composer-icon-btn ${et ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": et,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !et;
                              De(), yt(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ve ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ve,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !Ve;
                              De(), Ot(r);
                            },
                            children: e === "zh-CN" ? `回复：${pt ? "仅 @" : Ht} ▾` : `Replies: ${pt ? "Mentions" : Ht} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Se ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": Se,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !Se;
                              De(), mt(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Nt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !$a,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Nt,
                            title: Sn,
                            onClick: () => {
                              if (!$a) return;
                              const r = !Nt;
                              De(), qt(r);
                            },
                            children: [
                              Sn,
                              $a ? " ▾" : ""
                            ]
                          }
                        ),
                        oa ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!oa.turnTrace?.workerLinks?.length || !oa.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => pe?.(oa.messageId),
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
                              onClick: () => _a("queue"),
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
                              onClick: () => _a("steer_now"),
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
                        "aria-expanded": c,
                        onClick: () => {
                          const r = !c;
                          De(), r && Ut?.(), w(r);
                        },
                        children: [
                          "🖥 ",
                          $s.label,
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
                        "aria-expanded": c,
                        onClick: () => {
                          const r = !c;
                          De(), r && Ut?.(), w(r);
                        },
                        children: [
                          "👥 ",
                          O || ee || Za,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ea ? Ea.title : Na,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ya?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Ea ? Ea.title : ya?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Rr(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function ns(e, n, a, s, i, o, l, h, v) {
  const f = Rr(e) ? e.mediaRef.uri : void 0, u = e?.mediaRef.kind === "image", p = f ? l?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === v ? m?.url : void 0), [y, T] = d.useState(), A = d.useRef(null), K = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, X = d.useRef({ sourceTime: K, playing: a, muted: s });
  return X.current = { sourceTime: K, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let O = !0;
    return h(f).then((C) => {
      O && b({ uri: f, url: C, projectFilePath: v });
    }).catch(() => {
    }), () => {
      O = !1;
    };
  }, [f, p, h, v]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const O = document.createElement("canvas");
    O.width = i, O.height = o;
    const C = O.getContext("2d", { willReadFrequently: !0 });
    if (!C) return;
    const F = (_, ee, W) => {
      if (!ee || !W) return;
      const U = Math.min(i / ee, o / W);
      C.fillStyle = "#000", C.fillRect(0, 0, i, o), C.drawImage(_, (i - ee * U) / 2, (o - W * U) / 2, ee * U, W * U), T({ url: N, frame: C.getImageData(0, 0, i, o) });
    };
    if (u) {
      const _ = new Image();
      return _.crossOrigin = "anonymous", _.onload = () => F(_, _.naturalWidth, _.naturalHeight), _.src = N, () => {
        _.onload = null, _.removeAttribute("src");
      };
    }
    const $ = document.createElement("video");
    A.current = $, $.playsInline = !0, $.crossOrigin = "anonymous", $.preload = "auto";
    let ne;
    const re = () => {
      !$.seeking && $.readyState >= 2 && F($, $.videoWidth, $.videoHeight);
    }, M = () => {
      A.current === $ && (re(), ne = $.requestVideoFrameCallback(M));
    };
    return $.onloadedmetadata = () => ss($, X.current, !0), $.onloadeddata = re, $.onseeked = re, $.requestVideoFrameCallback ? ne = $.requestVideoFrameCallback(M) : $.ontimeupdate = re, $.src = N, () => {
      A.current = null, ne !== void 0 && $.cancelVideoFrameCallback(ne), $.pause(), $.onloadedmetadata = $.onloadeddata = $.onseeked = $.ontimeupdate = null, $.removeAttribute("src"), $.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    A.current && ss(A.current, X.current);
  }, [N, e?.id, K, a, s]), y?.url === N ? y?.frame : void 0;
}
function ss(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const hn = 0.25, pn = 4, tn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], is = [0.5, 1, 1.5, 2, 3], Xe = 480, qe = 270;
function rs(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(hn, Math.min(pn, e));
  return Math.round(n * 100) / 100;
}
function os(e, n) {
  if (n === "in")
    return tn.find((s) => s > e + 1e-4) ?? pn;
  for (let a = tn.length - 1; a >= 0; a -= 1) {
    const s = tn[a];
    if (s < e - 1e-4)
      return s;
  }
  return hn;
}
function Fr(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Ar(e, n) {
  const a = Fa(e.rate), s = Fa(n);
  return a.num === s.num && a.den === s.den ? e.value : ds(e, n, "nearest").value;
}
function Pr(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Ar(n, s));
  return ti(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Or(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Zt(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const y = ce(N.timelineStart), T = y + Math.max(0.04, ce(N.sourceRange.duration));
        if (s >= y - 1e-4 && s <= T + 1e-4) {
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
      const T = Math.max(0.02, Math.min(0.98, y / N)), A = Rn(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: T,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: T,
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
      const T = Math.max(0.02, Math.min(0.98, (s - y) / N)), A = Rn(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: T,
        displayNameZh: A.displayNameZh,
        displayNameEn: A.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: T,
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
function ls(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = xi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = yi(s.data), o = Ni.safeParse({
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
function Lr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, l = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Zt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = ce(u.timelineStart), m = Math.max(0.04, ce(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = ls(u);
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
  const h = ls(n);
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
function cs(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = ai.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Si(s.data), o = ni.safeParse({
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
function Br(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = Fn(h.mathExplainer.templateId);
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
  const o = Fn(n.mathExplainer.templateId);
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
function zr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = On(h.motion3D.presetId);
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
  const o = On(n.motion3D.presetId);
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
function Hr(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = cs(h);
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
  const o = cs(n);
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
function co({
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
  splitPositionPct: T,
  comparePatch: A,
  isExpanded: K = !1,
  onToggleExpand: X,
  onImportMedia: O,
  onOpenProject: C,
  onGenerateFirstShot: F,
  onTogglePlay: $,
  onUndo: ne,
  onRedo: re,
  onToggleCursorsHidden: M,
  onToggleSplitCompare: _,
  onChangeSplitPosition: ee
}) {
  const W = s?.enabled && !a.tracks.some((g) => !Zt(g) && g.clips.some((D) => D.id === s.id)) ? s : null, [U, Z] = d.useState("16:9"), [P, G] = d.useState(!1), [q, me] = d.useState("fit"), [te, fe] = d.useState(1), [de, Ie] = d.useState({
    x: 0,
    y: 0
  }), [ht, L] = d.useState(!1), [V, he] = d.useState({ width: 0, height: 0 }), $t = d.useRef(null), Ut = d.useRef(null), Dt = d.useRef(null), ta = d.useRef(null), at = d.useRef(null), pt = d.useRef(null), Rt = d.useRef(null), Te = d.useRef(null), Fe = d.useRef(null), Ce = d.useRef(null), [Ge, Le] = d.useState(!1);
  d.useEffect(() => {
    const g = $t.current;
    if (!g) return;
    (() => {
      const ie = g.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const ge = Math.floor(ie.width), ke = Math.floor(ie.height);
        he(
          (Ue) => Ue.width === ge && Ue.height === ke ? Ue : { width: ge, height: ke }
        );
      }
    })();
    let Q = null;
    return typeof ResizeObserver < "u" && (Q = new ResizeObserver((ie) => {
      const ge = ie[0];
      if (!ge) return;
      const ke = Math.floor(ge.contentRect.width), Ue = Math.floor(ge.contentRect.height);
      ke > 0 && Ue > 0 && he(
        (Se) => Se.width === ke && Se.height === Ue ? Se : { width: ke, height: Ue }
      );
    }), Q.observe(g)), () => {
      Q?.disconnect();
    };
  }, []);
  const Be = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const g = Fr(U), D = Math.max(1, V.width - 4), Q = Math.max(1, V.height - 4), ie = Math.max(1, Math.floor(Math.min(D, Q * g))), ge = Math.max(1, Math.floor(ie / g));
    return { width: ie, height: ge };
  }, [V.width, V.height, U]), Je = q === "fit" ? 1 : te, Me = q === "custom" && te > 1, ft = d.useMemo(() => {
    if (!Me) return { maxX: 0, maxY: 0 };
    const g = Be?.width ?? Xe, D = Be?.height ?? qe, Q = V.width > 0 ? V.width : g, ie = V.height > 0 ? V.height : D;
    return {
      maxX: Math.max(0, Math.round((g * te - Q) / 2)),
      maxY: Math.max(0, Math.round((D * te - ie) / 2))
    };
  }, [Me, Be, V.width, V.height, te]), Bt = d.useCallback(
    (g, D) => ({
      x: Math.max(-ft.maxX, Math.min(ft.maxX, Math.round(g))),
      y: Math.max(-ft.maxY, Math.min(ft.maxY, Math.round(D)))
    }),
    [ft.maxX, ft.maxY]
  ), St = d.useMemo(
    () => Me ? Bt(de.x, de.y) : { x: 0, y: 0 },
    [Me, Bt, de.x, de.y]
  ), Ft = d.useCallback(() => {
    me("fit"), fe(1), Ie({ x: 0, y: 0 });
  }, []), Ae = d.useCallback((g) => {
    const D = rs(g);
    me("custom"), fe(D), D <= 1 && Ie({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const g = $t.current;
    if (!g) return;
    const D = (Q) => {
      if (!(Q.ctrlKey || Q.metaKey)) return;
      Q.preventDefault();
      const ie = Q.deltaY < 0 ? 1.2 : 1 / 1.2;
      me("custom"), fe((ge) => {
        const ke = rs(ge * ie);
        return ke <= 1 && Ie({ x: 0, y: 0 }), ke;
      });
    };
    return g.addEventListener("wheel", D, { passive: !1 }), () => {
      g.removeEventListener("wheel", D);
    };
  }, []), d.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const bt = d.useMemo(() => Pa(f), [f]), jt = d.useMemo(
    () => Pr(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), _e = d.useMemo(
    () => Or(a, W, u),
    [a, W, u]
  ), ct = Math.max(2, jt.reduce((g, D) => g + D.text.split(/\r?\n/).length, 0)), nt = ce(u), ze = (g) => g ? a.tracks.filter(Zt).flatMap((D) => D.clips).find((D) => D.id === g && D.enabled) : void 0, He = a.tracks.filter((g) => g.kind === "video" && Zt(g)).reverse().flatMap((g) => g.clips).find((g) => {
    const D = nt - ce(g.timelineStart);
    return Qs(g) && D >= 0 && D < ce(g.sourceRange.duration);
  }), oe = i && !p ? W : He, le = !!oe, It = _e?.blendOptions, ve = oe && (oe.id === It?.fromSeed || oe.id === It?.toSeed) ? It : void 0, pe = ve ? ze(oe?.id === ve.fromSeed ? ve.toSeed : ve.fromSeed) : void 0, Y = ns(
    oe,
    oe ? nt - ce(oe.timelineStart) : 0,
    p,
    !1,
    Xe,
    qe,
    l,
    h,
    v
  ), Ye = _e?.transition.durationSec ?? 0, ue = pe ? ce(pe.sourceRange.duration) : 0, Ia = (pe?.id === ve?.fromSeed ? ue - Ye : 0) + Ye * (ve?.progress ?? 0), Tt = ns(
    pe?.id !== oe?.id ? pe : null,
    Ia,
    !1,
    !0,
    Xe,
    qe,
    l,
    h,
    v
  ), gt = d.useMemo(() => ({
    ...oe ? { [oe.id]: Y ?? nn(oe, Xe, qe) } : {},
    ...pe ? { [pe.id]: Tt ?? nn(pe, Xe, qe) } : {}
  }), [oe, Y, pe, Tt]), vt = !!(ms(oe?.id, gt, ve) || oe?.metadata?.storyboard === !0), We = d.useMemo(
    () => Lr(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), st = d.useMemo(
    () => zr(a, W, u, p),
    [a, W, u, p]
  ), Qe = d.useMemo(
    () => Br(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), Ze = d.useMemo(
    () => Hr(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), dt = d.useMemo(() => {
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
      const D = ei(a, {
        ...g,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: D.nodeGraphs.find((ie) => ie.id === o.id) ?? D.nodeGraphs[0] ?? o,
        luts: Pa(D.luts),
        label: g.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: bt,
        label: g.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, A, a, bt]);
  d.useEffect(() => {
    let g = !1;
    const D = Bn(), Q = Bn();
    return pt.current = D, Rt.current = Q, Promise.all([
      D.initialize(Dt.current),
      Q.initialize(at.current)
    ]).then(() => {
      g || Le(!0);
    }), () => {
      g = !0, D.dispose(), Q.dispose(), pt.current = null, Rt.current = null;
    };
  }, []), d.useEffect(() => {
    const g = a.nodeGraphs.find((Q) => Q.id === oe?.nodeGraphId) ?? o;
    !Ge || !g || !vt || !Ln(g)?.ok || (zn({
      graph: g,
      luts: bt,
      activeClip: oe ?? null,
      width: Xe,
      height: qe,
      renderer: pt.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: gt
    }), y && dt && at.current && (Rt.current?.attachFallbackCanvas(at.current), Ln(dt.graph)?.ok && zn({
      graph: dt.graph,
      luts: dt.luts,
      activeClip: oe ?? null,
      width: Xe,
      height: qe,
      renderer: Rt.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: gt
    })));
  }, [
    Ge,
    vt,
    o,
    bt,
    oe,
    a.nodeGraphs,
    gt,
    u,
    y,
    dt,
    ve
  ]), d.useEffect(() => {
    const g = ta.current;
    if (!g) return;
    const D = g.getContext("2d");
    if (!D) return;
    if (Qe) {
      const ie = wi({
        scene: Qe.scene,
        timeSec: Qe.localTimeSec,
        width: Xe,
        height: qe
      });
      Ra(D, ie);
      return;
    }
    if (st) {
      const ie = ki({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: Xe,
        height: qe
      });
      Ra(D, ie);
      return;
    }
    if (Ze) {
      const ie = Ci({
        templateId: Ze.templateId,
        timeSec: Ze.localTimeSec,
        params: Ze.params,
        width: Xe,
        height: qe
      });
      Ra(D, ie);
      return;
    }
    if (!We) {
      D.clearRect(0, 0, Xe, qe);
      return;
    }
    const Q = Mi({
      templateId: We.templateId,
      timeSec: We.localTimeSec,
      params: We.params,
      width: Xe,
      height: qe
    });
    Ra(D, Q);
  }, [Qe, st, Ze, We]);
  const Vt = (g) => {
    const D = Ut.current;
    if (!D) return;
    const Q = D.getBoundingClientRect();
    if (Q.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (g - Q.left) / Q.width * 100))
    );
    ee(ie);
  }, At = (g) => {
    if (g.stopPropagation(), g.preventDefault(), Ce.current = g.pointerId, G(!0), typeof g.currentTarget.setPointerCapture == "function")
      try {
        g.currentTarget.setPointerCapture(g.pointerId);
      } catch {
      }
    Vt(g.clientX);
  }, Pt = (g) => {
    P && (Ce.current !== null && typeof g.pointerId == "number" && g.pointerId !== Ce.current || (g.stopPropagation(), Vt(g.clientX)));
  }, it = (g) => {
    if (P && !(Ce.current !== null && typeof g.pointerId == "number" && g.pointerId !== Ce.current) && (g.stopPropagation(), Ce.current = null, G(!1), typeof g.currentTarget.releasePointerCapture == "function"))
      try {
        g.currentTarget.releasePointerCapture(g.pointerId);
      } catch {
      }
  }, ut = (g) => {
    if (!Me || typeof g.button == "number" && g.button !== 0 || g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]'))
      return;
    g.preventDefault(), Te.current?.(), Te.current = null;
    const D = g.currentTarget, Q = g.pointerId;
    if (Fe.current = Q, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(Q);
      } catch {
      }
    const ie = g.clientX, ge = g.clientY, ke = St.x, Ue = St.y, Se = (yt) => {
      const Ve = yt;
      if (Fe.current !== null && typeof Ve.pointerId == "number" && Ve.pointerId !== Fe.current || !Number.isFinite(Ve.clientX) || !Number.isFinite(Ve.clientY))
        return;
      const Ot = Ve.clientX - ie, Nt = Ve.clientY - ge;
      Ie(Bt(ke + Ot, Ue + Nt));
    }, mt = () => {
      if (Fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Se), window.removeEventListener("pointerup", et), window.removeEventListener("pointercancel", et), window.removeEventListener("blur", et)), typeof D.releasePointerCapture == "function")
        try {
          D.releasePointerCapture(Q);
        } catch {
        }
    }, et = (yt) => {
      yt.type !== "blur" && Fe.current !== null && typeof yt.pointerId == "number" && yt.pointerId !== Fe.current || (Te.current = null, mt(), L(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Se), window.addEventListener("pointerup", et), window.addEventListener("pointercancel", et), window.addEventListener("blur", et)), Te.current = mt, L(!0);
  }, Pe = Math.max(0, Math.min(100, T)), Ee = hs(a).length, Kt = q === "custom" && is.some((g) => Math.abs(g - te) < 1e-4), Xt = q === "fit" ? "fit" : String(te), xt = {
    ...Be ? {
      width: `${Be.width}px`,
      height: `${Be.height}px`
    } : {},
    ...q === "custom" ? {
      transform: `translate3d(${St.x}px, ${St.y}px, 0) scale(${Je})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: W?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: q === "custom" && te <= hn,
                  onClick: () => Ae(os(Je, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Xt,
                  onChange: (g) => {
                    const D = g.target.value;
                    D === "fit" ? Ft() : Ae(Number(D));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    q === "custom" && !Kt && /* @__PURE__ */ t.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    is.map((g) => /* @__PURE__ */ t.jsxs("option", { value: String(g), children: [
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
                  disabled: q === "custom" && te >= pn,
                  onClick: () => Ae(os(Je, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${q === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ft,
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
                onClick: _,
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
                onClick: M,
                children: N ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": K,
                title: K ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => X?.(),
                children: K ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ee && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => O?.(),
            children: [
              "含未绑定占位分镜 (",
              Ee,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: $t,
              className: `aio-viewport-stage-box ${Me ? "aio-viewport-pannable" : ""} ${ht ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Ut,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": q,
                  "data-preview-zoom-scale": Je.toFixed(2),
                  "data-preview-pan-x": String(St.x),
                  "data-preview-pan-y": String(St.y),
                  style: xt,
                  onDragOver: (g) => {
                    !le && O && g.dataTransfer.types.includes("Files") && g.preventDefault();
                  },
                  onDrop: (g) => {
                    !le && O && g.dataTransfer.files.length && (g.preventDefault(), O(Array.from(g.dataTransfer.files)));
                  },
                  onPointerDown: ut,
                  onDoubleClick: (g) => {
                    g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]') || Ft();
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
                            disabled: !O,
                            onClick: () => O?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: F, children: "AI 生成首镜" }),
                        C && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: C, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    le && !vt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: oe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Dt,
                        width: Xe,
                        height: qe,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": oe?.metadata?.storyboard === !0 ? oe.name : void 0,
                        "data-decoded-media": Y ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !vt,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: ta,
                        width: Xe,
                        height: qe,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": We?.templateId ?? "",
                        "data-motion-window-mode": We?.mode ?? "",
                        hidden: !le,
                        "aria-hidden": "true"
                      }
                    ),
                    le && _e && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    le && !_e && Qe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Qe.titleZh}` : `Math Motion · ${Qe.titleEn}`
                      }
                    ),
                    le && !_e && !Qe && st && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    le && !_e && !Qe && !st && Ze && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${Ze.titleZh}` : `Motion Canvas · ${Ze.titleEn}`
                      }
                    ),
                    le && !_e && !Qe && !st && !Ze && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${We.nameZh}` : `Motion · ${We.nameEn}`
                      }
                    ),
                    le && jt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: ct > 2 ? {
                          WebkitLineClamp: ct,
                          fontSize: `${10.5 / ct}cqh`
                        } : void 0, children: jt.map((g, D) => /* @__PURE__ */ t.jsxs(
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
                              style: { clipPath: `inset(0 0 0 ${Pe}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: Xe,
                                  height: qe,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !vt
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
                              "aria-valuenow": Pe,
                              tabIndex: 0,
                              style: { left: `${Pe}%` },
                              onMouseDown: (g) => g.stopPropagation(),
                              onDoubleClick: (g) => g.stopPropagation(),
                              onPointerDown: At,
                              onPointerMove: Pt,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (g) => {
                                g.key === "ArrowLeft" ? (g.preventDefault(), ee(Math.max(0, Pe - 5))) : g.key === "ArrowRight" && (g.preventDefault(), ee(Math.min(100, Pe + 5)));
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
                value: Pe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (g) => ee(Number(g.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Pe,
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
                onClick: ne,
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
                onClick: $,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ja(u) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((g) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${U === g ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${g}`,
              onClick: () => Z(g),
              children: g
            },
            g
          )) })
        ] })
      ]
    }
  );
}
const Wr = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function uo({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: l, audition: h, openSettings: v, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), T = d.useRef(null);
  d.useEffect(() => {
    f && T.current?.focus();
  }, [f]);
  const [A, K] = d.useState(5), [X, O] = d.useState("480p"), [C, F] = d.useState("16:9"), [$, ne] = d.useState(!1), [re, M] = d.useState({}), [_, ee] = d.useState(), [W, U] = d.useState(!1), [Z, P] = d.useState(), G = e.modelPoolConfig ?? si, q = d.useMemo(() => ii(G.customFalEndpoints).filter((L) => L.modality === "video" && G.enabledModelIds.includes(L.modelId)), [G]), me = n?.id ?? "new-shot", te = d.useMemo(() => {
    const L = m.filter((he) => q.some(($t) => $t.modelId === he)), V = (he) => re[he]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: me,
      prompt: N.trim(),
      endpointIds: (L.length ? L : q.slice(0, 1).map((he) => he.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: A,
      resolution: X,
      aspectRatio: C,
      audio: $,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: V("referenceImageUrls"),
      referenceVideoUrls: V("referenceVideoUrls"),
      referenceAudioUrls: V("referenceAudioUrls")
    };
  }, [N, q, m, u, me, e.id, A, X, C, $, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !te.prompt || !te.endpointIds.length || !te.durationSec || te.durationSec < 2 || te.durationSec > 45) return;
    let L = !0;
    const V = setTimeout(() => {
      i(te).then((he) => {
        L && ee({ request: te, quote: he });
      }).catch(() => {
        L && ee({ request: te, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      L = !1, clearTimeout(V);
    };
  }, [a, s, i, te, e.costLedger, e.budgetGuard]);
  const fe = _?.request === te ? _.quote : void 0, de = fe?.ok ? fe.reservedCostUsd : fe?.estimatedCostUsd, Ie = e.tracks.filter((L) => L.kind === "take-candidates").flatMap((L) => L.clips.flatMap((V) => V.takes.filter((he) => he.mediaRef.metadata?.gatewayProviderId === "fal").map((he) => ({ carrier: V, take: he })))), ht = async () => {
    if (!(W || !fe?.ok)) {
      U(!0), P(void 0);
      try {
        P(await o({ ...te, confirmedMaxCostUsd: fe.reservedCostUsd }));
      } catch {
        P({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        U(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: T, value: N, maxLength: 4e3, disabled: W, onChange: (L) => y(L.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: W, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: u, onChange: (L) => p(L.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...te.endpointIds] : te.endpointIds[0] ?? "",
            onChange: (L) => b(Array.from(L.target.selectedOptions, (V) => V.value).slice(0, 3)),
            children: [
              !q.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              q.map((L) => /* @__PURE__ */ t.jsx("option", { value: L.modelId, children: L.displayName }, L.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: A, onChange: (L) => K(Number(L.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: X, onChange: (L) => O(An.parse(L.target.value)), children: An.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: C, onChange: (L) => F(Pn.parse(L.target.value)), children: Pn.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: $, onChange: (L) => ne(L.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Wr.map(([L, V]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[L] ?? "",
              placeholder: L.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (he) => M({ ...re, [L]: he.target.value })
            }
          )
        ] }, L))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        fe?.ok ? "预算充足" : fe?.messageZh ?? "填写生成参数后显示预算与费用。",
        fe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void ht(), disabled: !fe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (W || Z) && /* @__PURE__ */ t.jsx("p", { role: "status", children: W ? "正在生成并下载候选镜头…" : Z?.messageZh }),
    Z?.lanes?.filter((L) => !L.ok).map((L) => /* @__PURE__ */ t.jsxs("small", { children: [
      L.endpointId,
      "：",
      L.errorMessage ?? "生成失败"
    ] }, L.endpointId)),
    Ie.map(({ carrier: L, take: V }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: V.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => h(L.id, V.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => l(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  io as A,
  ao as B,
  uo as F,
  ro as M,
  yr as N,
  co as P,
  Jr as S,
  Mr as V,
  Yr as a,
  Ga as b,
  ji as c,
  to as d,
  Hn as e,
  Qr as f,
  Pa as g,
  no as h,
  _i as i,
  bs as j,
  lo as k,
  so as l,
  eo as m,
  oo as n,
  Cr as o,
  qr as p,
  Or as q,
  zn as r,
  ls as s,
  Gr as u
};
