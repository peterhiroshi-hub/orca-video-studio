/* Bundled offline from IcestoneTech/video-studio-core@5ca5eb4efe173fb2ae0727c2acf8ad6dd751238e (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { a1 as ua, J as le, a2 as Ma, E as Fa, u as Qn, z as es, i as Mt, K as En, B as ba, a3 as Gt, a4 as ts, a5 as as, h as Ja, a6 as aa, a7 as Ya, a8 as Qa, a9 as ns, aa as ss, ab as is, ac as rs, ad as en, ae as os, BROADCAST_MENTION_ALIASES as cs, af as ls, ag as ds, ah as us, ai as ms, I as zt, N as tn, aj as hs, ak as ps, al as fs, getMathExplainerTemplate as an, e as bs, d as gs, am as vs, an as xs, H as nn, k as sn } from "./core-schema.js";
import { A as ys, s as Ns } from "./workbench-modals.js";
import { c as ws, a as ks, e as Dn, N as Cs, r as Sa, C as Ms, b as ja, W as Ss, p as js, d as Is, g as Ts, f as _s, h as $s, i as fa, j as Es, k as Ds, l as Fs, m as rn, n as Rs } from "./ovs-engines.js";
const As = ws();
function ga(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...As])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function on(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Dn(e) };
  } catch (n) {
    return n instanceof Cs ? {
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
function cn() {
  return new Ss();
}
function nr(e) {
  return js(e);
}
function Fn(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function Ra(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = ks(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const h = n * 0.075, g = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${ua(e.timelineStart)} · ${le(e.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= g) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= g) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > g; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (T) => T.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > g; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function ln(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = Fn(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : Ra(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: ga(e.luts) };
    return e.renderer?.renderFrame(g) ?? Sa(g, e.capability);
  }
  if (!i)
    return {
      frame: ja(n, a, [10, 14, 24, 255]),
      plan: Dn(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Ms,
      renderTimeMs: 0
    };
  const { source: c } = i, h = ga(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : ja(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : ja(n, a, [10, 14, 24, 255]), u = e.graph.nodes.find((m) => m.kind === "output"), p = u ? e.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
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
        sourceFrame: g,
        secondarySources: { secondary: f },
        luts: h
      }) : Sa(
        {
          graph: m,
          sourceFrame: g,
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
  }) : Sa(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: h
    },
    e.capability
  );
}
function Rn(e) {
  return Fa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function sr(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const g = Fa(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (u) => {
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
  const { video: i, all: o } = Fa(e.tracks), c = n && a?.project === e ? o.filter((h) => a.ids.has(h.id)) : Rn(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const ir = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let za = null;
function Ha(e, n = {}) {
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
function Ps(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = e.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = dn(e, "otio", a);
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
    const p = dn(e, "fcpxml", a);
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
  const g = Ha(e, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: g.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: f,
        localRender: g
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
      { label: "Codec", value: g.videoCodec },
      { label: "Container", value: g.container },
      { label: "Alpha", value: f }
    ]
  };
}
function Ia(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : za;
  if (!s)
    return Ps(e, n, a);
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
  const g = h !== void 0 && Object.keys(h).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: h } : {},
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
async function rr(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Ia(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : za, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : Ha(e, a.localRender), o = a.outputDir ?? ".work/renders", h = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Ia(e, n, {
      ...a,
      overlayAssets: h
    });
  }
  return Ia(e, n, a);
}
function dn(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ma.parse({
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
    return Ma.parse({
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
  const o = a.provider !== void 0 ? a.provider : za, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : Ha(e, a.localRender);
  return Ma.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const Qt = 0.25, ea = 8, Ta = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Os(e, n) {
  const a = ba(e), s = ba(n);
  return a.num === s.num && a.den === s.den;
}
function Aa(e, n) {
  return Os(e.rate, n) ? { value: e.value, rate: n } : En(e, n, "nearest");
}
function or(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Bt(e, n) {
  return Aa(e.sourceRange.duration, n).value;
}
function Ls(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const h = c.timelineStart.value + Bt(c, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function un(e, n) {
  if (n === "in")
    return Ta.find((s) => s > e + 1e-6) ?? ea;
  for (let a = Ta.length - 1; a >= 0; a--) {
    const s = Ta[a];
    if (s < e - 1e-6)
      return s;
  }
  return Qt;
}
function Bs(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Aa(i.time, n);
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
        const o = Aa(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Qn(c.time, o) > 0) continue;
          const h = es(i.timelineStart, c.time, n);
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
function zs(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = g ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: ua(Mt(m, n)),
      isMajor: !0
    }), p = m);
    for (let b = 1; b < f; b += 1) {
      const N = g ? m + h / g * b : m + Math.round(h * b / f);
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
function Hs(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * h);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const Ws = 220, mn = 750, hn = 864e5, pn = 9e4, fn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ta = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], _a = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Wa(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Zs(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function An(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Pn(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Us(e, n) {
  if (Pn(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : fn[Wa(e) % fn.length];
}
function bn(e) {
  return Pn(e) ? Gt[e].colorHex : ta[Wa(e) % ta.length];
}
const Vs = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Ks = {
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
}, Xs = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), qs = /* @__PURE__ */ new Set([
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
function Gs(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || qs.has(a))
    return null;
  const s = n ? Vs.exec(n) : null, i = s ? s[1] : null, o = Ks[a];
  if (o)
    return i ?? o;
  if (!Xs.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function Pa(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Js(e, n, a) {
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
    return Pa(o, 16);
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
function Ys(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => An(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = Wa(o.botId) % ta.length;
    let h = o.colorHex;
    for (let g = 0; g < ta.length; g++) {
      const f = ta[(c + g) % ta.length];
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
function Qs(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function ei(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Qs(a.botId)}`
  });
}
function la(e) {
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
      (o, c) => An(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let h = o + 1; h < s.length; h++) {
        const g = e[s[h]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const h = _a[c % _a.length], g = Math.floor(c / _a.length), f = Math.min(0.92, Math.max(0.08, h.x + g * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return ei(Ys(a));
}
const ti = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Oa(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function ai(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Oa(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const h = ti[e] ?? { x: 480 + n * 90, y: 260 };
  return Oa(h.x + (o - 0.5) * 90, h.y + (c - 0.5) * 40, a, s);
}
function ni(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const h = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = g.left - h.left + g.width * f, m = g.top - h.top + g.height * u;
        return Oa(p, m, s, i);
      }
    }
  }
  return ai(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function On(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function si(e, n, a) {
  const s = la(
    e.filter((f) => On(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, h = Math.max(24, c - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = ni(n, u, f, o, c);
    for (let b = 0; b < 6 && g.some(
      (T) => Math.abs(T.point.x - p) < 156 && Math.abs(T.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: u, point: { x: p, y: m } });
  }
  return g;
}
function cr(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return la(a);
  if (a.length === 0) return la(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return la(Array.from(i.values()));
}
function ii(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function lr(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const m of p.clips)
      c.set(m.id, m);
  const h = ii(n.tracks);
  for (const p of n.tracks) {
    const m = o.get(p.id), b = h.get(p.id) ?? "V1", N = `track:${b}`;
    m || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: N,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of p.clips) {
      const T = c.get(y.id);
      if (p.kind === "subtitle") {
        const P = new Map(
          (T?.subtitleCues ?? []).map((M) => [M.id, M])
        );
        for (const M of y.subtitleCues) {
          const D = P.get(M.id);
          (!T || !D || M.text !== D.text || JSON.stringify(M.range) !== JSON.stringify(D.range)) && (s[M.id] = i++, a.push({
            targetId: M.id,
            targetAnchor: `clip:${M.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!T) {
        s[y.id] = i++;
        const P = Pa(y.name, 10);
        p.kind === "audio" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${P}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${P}`
        }) : a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${P}`
        });
        continue;
      }
      const F = JSON.stringify(y.transitionIn) !== JSON.stringify(T.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify(T.transitionOut), X = JSON.stringify(y.motion3D) !== JSON.stringify(T.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify(T.metadata?.commercialMotion), q = JSON.stringify(y.timelineStart) !== JSON.stringify(T.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify(T.sourceRange);
      (F || X || q) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: F || X ? "edit-export-bot" : "director-bot",
        actionBubbleZh: F ? "添加转场动效" : X ? "应用动效参数" : `调整 ${Pa(y.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const p of e.nodeGraphs)
    for (const m of p.nodes)
      (m.kind === "color_grade" || m.kind === "lut_3d") && g.set(`${p.id}:${m.id}`, m.params);
  let f = !1, u = "更新调色";
  for (const p of n.nodeGraphs)
    for (const m of p.nodes) {
      if (m.kind !== "color_grade" && m.kind !== "lut_3d") continue;
      const b = g.get(`${p.id}:${m.id}`);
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
function gn(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : Gt[n].displayNameZh;
}
class dr {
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
    const a = n.phase === "stepping" ? Ws : mn;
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
      const g = s.get(c);
      if (g && g.state !== "working") continue;
      const f = h.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((E) => E.kind === "tool" && E.state === "running"), b = [...p].reverse().find((E) => E.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, T = Gs(N, y);
      if (!T) continue;
      const F = Zs(h);
      if (F === void 0) continue;
      const X = Math.min(F, n);
      if (!g && n - X > pn) continue;
      const q = i.get(c), P = q ? `${q.role ?? ""} ${q.displayName}` : void 0, M = Us(c, P), D = g?.state === "working";
      o.push({
        botId: c,
        role: M,
        displayNameZh: gn(
          c,
          M,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: bn(c),
        status: "working",
        targetAnchor: T,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Js(y, M, N),
        updatedAtIso: D ? new Date(n).toISOString() : new Date(X).toISOString(),
        ttlMs: D ? hn : pn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, h = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const m = a.steps[p];
      f.set(m.role, m);
    }
    const u = [];
    for (const [p, m] of f.entries()) {
      const b = !!c && c !== "bot" && (p === g || f.size === 1), N = b ? c : p, y = gn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: bn(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? mn : hn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = la(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = c, this.cachedEnteringTargets = h, a && g && this.onChange();
  }
}
const Ln = "ovs.workbench.layout.v1", Bn = 356, Xt = 304, ri = 580, zn = 312, qt = 240, oi = 540, Hn = 260, $a = 168, ci = 52, da = 8, Wn = 42, li = 360, di = 260, ui = 300, Zn = {
  compact: 38,
  standard: 52,
  wide: 74
};
function mt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function Un(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function mi(e, n, a) {
  const s = (n ? da : 0) + (a ? da : 0), c = (n ? Xt : 0) + (a ? qt : Wn) + s, h = Math.min(
    li,
    Math.max(di, e - c)
  );
  return e < 480 ? Math.min(h, Math.max(180, Math.floor(e * 0.45))) : h;
}
function Ea(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, g = (c ? da : 0) + (h ? da : 0), f = mi(
    i,
    c,
    h
  ), u = Math.max(
    180,
    Math.min(ri, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(oi, Math.floor(i * 0.4))
  );
  let m, b, N, y, T, F;
  if (c && h) {
    const ie = Math.max(
      0,
      Math.floor(i - g - f)
    ), re = Math.min(Xt, u), S = Math.min(qt, p);
    m = mt(a.leftHubWidth, re, u), b = mt(
      a.rightDrawerWidth,
      S,
      p
    );
    let _ = m + b - ie;
    if (_ > 0) {
      const V = Math.max(0, b - S), H = Math.min(_, V);
      b -= H, _ -= H;
    }
    if (_ > 0) {
      const V = Math.max(0, m - re), H = Math.min(_, V);
      m -= H, _ -= H;
    }
    if (_ > 0) {
      const V = Math.min(_, Math.max(0, b - 160));
      b -= V, _ -= V;
    }
    if (_ > 0) {
      const V = Math.min(_, Math.max(0, m - 180));
      m -= V, _ -= V;
    }
    if (_ > 0) {
      const V = Math.min(_, b);
      b -= V, _ -= V, m = Math.max(0, m - _);
    }
    const Y = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), W = Math.max(
      0,
      Math.floor(i - m - g - f)
    );
    y = Math.max(m, Math.min(u, Y)), N = Math.min(Xt, y), F = Math.max(b, Math.min(p, W)), T = Math.min(qt, F);
  } else if (c) {
    const ie = Math.max(
      0,
      Math.floor(
        i - Wn - g - f
      )
    );
    y = Math.max(
      Math.min(Xt, ie),
      Math.min(u, ie)
    ), N = Math.min(Xt, y), m = mt(a.leftHubWidth, N, y), F = p, T = Math.min(qt, F), b = mt(a.rightDrawerWidth, T, F);
  } else if (h) {
    const ie = Math.max(
      0,
      Math.floor(i - g - f)
    );
    F = Math.max(
      Math.min(qt, ie),
      Math.min(p, ie)
    ), T = Math.min(qt, F), b = mt(a.rightDrawerWidth, T, F), y = u, N = Math.min(Xt, y), m = mt(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Xt, y), m = mt(a.leftHubWidth, N, y), F = p, T = Math.min(qt, F), b = mt(a.rightDrawerWidth, T, F);
  const X = ci + da, q = Math.max(
    0,
    Math.floor(o - X - $a)
  ), P = Math.min(
    ui,
    q
  ), M = Math.max(
    $a,
    Math.floor(o - X - P)
  ), D = Math.min($a, M), E = mt(
    a.timelineHeight,
    D,
    M
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: E,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: T,
      rightMax: F,
      timelineMin: D,
      timelineMax: M
    }
  };
}
function hi() {
  const e = {
    leftHubWidth: Bn,
    rightDrawerWidth: zn,
    timelineHeight: Hn,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(Ln);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, h = Un(s.trackDensity) ? s.trackDensity : e.trackDensity;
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
function pi(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ln,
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
function vn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function ur(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => hi()
  ), [c, h] = d.useState(() => vn()), [g, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const H = () => {
      const Q = e.current?.getBoundingClientRect(), he = vn(), ee = Q && Number.isFinite(Q.width) && Q.width > 0 ? Math.round(Q.width) : he.width, fe = Q && Number.isFinite(Q.height) && Q.height > 0 ? Math.round(Q.height) : he.height;
      h(
        (me) => me.width === ee && me.height === fe ? me : { width: ee, height: fe }
      );
    };
    H(), window.addEventListener("resize", H);
    let z = null;
    return typeof ResizeObserver < "u" && e.current && (z = new ResizeObserver((G) => {
      const Q = G[0];
      if (!Q) return;
      const { width: he, height: ee } = Q.contentRect;
      if (he > 0 && ee > 0) {
        const fe = Math.round(he), me = Math.round(ee);
        h(
          (_e) => _e.width === fe && _e.height === me ? _e : { width: fe, height: me }
        );
      }
    }), z.observe(e.current)), () => {
      window.removeEventListener("resize", H), z?.disconnect();
    };
  }, [e]);
  const m = d.useMemo(
    () => Ea(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: T } = m, F = i.trackDensity, X = Zn[F], q = d.useCallback(
    (H) => {
      o((z) => {
        const G = H(z);
        return pi(G), G;
      });
    },
    []
  ), P = d.useCallback(
    (H) => {
      Number.isFinite(H) && q((z) => {
        const G = Ea(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), Q = mt(
          H,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), he = a && s && z.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : z.rightDrawerWidth;
        return z.leftHubWidth === Q && z.rightDrawerWidth === he ? z : { ...z, leftHubWidth: Q, rightDrawerWidth: he };
      });
    },
    [c.width, c.height, a, s, q]
  ), M = d.useCallback(() => {
    P(Bn);
  }, [P]), D = d.useCallback(
    (H) => {
      Number.isFinite(H) && q((z) => {
        const G = Ea(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), Q = mt(
          H,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), he = a && s && z.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : z.leftHubWidth;
        return z.rightDrawerWidth === Q && z.leftHubWidth === he ? z : { ...z, leftHubWidth: he, rightDrawerWidth: Q };
      });
    },
    [c.width, c.height, a, s, q]
  ), E = d.useCallback(() => {
    D(zn);
  }, [D]), ie = d.useCallback(
    (H) => {
      if (!Number.isFinite(H)) return;
      const z = mt(
        H,
        b.timelineMin,
        b.timelineMax
      );
      q(
        (G) => G.timelineHeight === z ? G : { ...G, timelineHeight: z }
      );
    },
    [b.timelineMin, b.timelineMax, q]
  ), re = d.useCallback(() => {
    const H = mt(
      Hn,
      b.timelineMin,
      b.timelineMax
    );
    q((z) => ({ ...z, timelineHeight: H }));
  }, [b.timelineMin, b.timelineMax, q]), S = d.useCallback(
    (H) => {
      Un(H) && q(
        (z) => z.trackDensity === H ? z : { ...z, trackDensity: H }
      );
    },
    [q]
  ), _ = d.useCallback(() => {
    f((H) => H === "preview" ? "none" : "preview");
  }, []), Y = d.useCallback(() => {
    f((H) => H === "timeline" ? "none" : "timeline");
  }, []), W = d.useCallback(() => {
    f("none");
  }, []), V = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${T}px`,
      "--aio-track-row-height": `${X}px`
    }),
    [N, y, T, X]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: T,
    trackDensity: F,
    trackRowHeight: X,
    bounds: b,
    expandedZone: g,
    isResizing: u,
    layoutStyle: V,
    setLeftHubWidth: P,
    resetLeftHubWidth: M,
    setRightDrawerWidth: D,
    resetRightDrawerWidth: E,
    setTimelineHeight: ie,
    resetTimelineHeight: re,
    setTrackDensity: S,
    toggleExpandPreview: _,
    toggleExpandTimeline: Y,
    restoreExpandedZone: W,
    setIsResizing: p
  };
}
const fi = 16;
function mr({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: h = fi,
  title: g,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), T = d.useRef(null), F = d.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  });
  F.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  };
  const X = d.useCallback(() => {
    const M = y.current;
    if (M) {
      if (y.current = null, T.current = null, M.cleanup(), M.captureElement && typeof M.captureElement.releasePointerCapture == "function")
        try {
          M.captureElement.releasePointerCapture(M.pointerId);
        } catch {
        }
      N(!1), F.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    X();
  }, [X]);
  const q = (M) => {
    if (typeof M.button == "number" && M.button !== 0) return;
    M.preventDefault(), M.stopPropagation(), X();
    const D = M.currentTarget, E = M.pointerId;
    if (T.current = E, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(E);
      } catch {
      }
    const ie = n === "vertical" ? M.clientX : M.clientY, re = s, S = (Y) => {
      const W = Y;
      if (T.current !== null && typeof W.pointerId == "number" && W.pointerId !== T.current)
        return;
      const V = F.current, H = V.orientation === "vertical" ? W.clientX : W.clientY;
      if (!Number.isFinite(H)) return;
      const z = H - ie, G = V.reverseDelta ? -z : z, Q = Math.max(
        V.min,
        Math.min(Math.max(V.min, V.max), Math.round(re + G))
      );
      V.onResize(Q);
    }, _ = (Y) => {
      Y.type !== "blur" && T.current !== null && typeof Y.pointerId == "number" && Y.pointerId !== T.current || X();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("blur", _)), y.current = {
      startPos: ie,
      startValue: re,
      pointerId: M.pointerId,
      captureElement: D,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("blur", _));
      }
    }, N(!0), f?.();
  }, P = (M) => {
    let D = 0;
    if (n === "vertical" ? M.key === "ArrowRight" ? D = 1 : M.key === "ArrowLeft" && (D = -1) : M.key === "ArrowDown" ? D = 1 : M.key === "ArrowUp" && (D = -1), D === 0) return;
    M.preventDefault();
    const E = (c ? -D : D) * h, ie = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + E))
    );
    u(ie);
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
      title: g ?? a,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: q,
      onKeyDown: P,
      onDoubleClick: (M) => {
        M.preventDefault(), M.stopPropagation(), m();
      }
    }
  );
}
function bi(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function gi(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function vi(e, n) {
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
function hr({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: h,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: p = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: N,
  systemPopoverOpen: y,
  onRenameProject: T,
  onToggleOrcaPopover: F,
  onToggleGitHubPopover: X,
  onToggleSplitCompare: q,
  onTogglePluginProposals: P,
  onOpenExportModal: M,
  onToggleLocale: D,
  onToggleSystemPopover: E
}) {
  const [ie, re] = d.useState(!1), [S, _] = d.useState(e), Y = () => {
    re(!1);
    const G = S.trim();
    G && G !== e ? T(G) : _(e);
  }, W = bi(g, h), V = gi(
    n,
    g,
    h,
    f,
    u,
    p
  ), H = vi(n, m), z = u + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ie ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: S,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => _(G.target.value),
              onBlur: Y,
              onKeyDown: (G) => {
                G.key === "Enter" && Y(), G.key === "Escape" && (_(e), re(!1));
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
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: P,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${z})` : `Proposals / Needs Me (${z})` })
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
              onClick: q,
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
              onClick: M,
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
              onClick: E,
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
              onClick: F,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${W}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: V })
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
              onClick: X,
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
              onClick: M,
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
              onClick: D,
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
              onClick: E,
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
function pr({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = d.useState(
    () => s ?? Date.now()
  ), [h, g] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const m = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [s, a, e]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const m = () => g((N) => N + 1);
    window.addEventListener("resize", m);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [e, a]);
  const p = d.useMemo(
    () => a ? [] : si(e, n?.current, f),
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
const xi = 8, oa = 0.05, yi = 184;
function xn(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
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
      } catch (g) {
        e.onCommitError?.(g);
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
function Ni() {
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
function wi(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function ki(e, n) {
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
function Ci(e) {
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
function Mi(e, n) {
  const a = Math.max(1, Bt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Si(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function yn(e) {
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
function fr({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: h,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: y,
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: F,
  onMoveClip: X,
  onTrimClip: q,
  onRippleDeleteClip: P,
  onCloseTrackGaps: M,
  onSnapCutsToBeats: D,
  onToggleTrackSolo: E,
  onToggleTrackMute: ie,
  onToggleTrackLock: re,
  onAddVideoTrack: S,
  onAddAudioTrack: _,
  onInsertMediaClip: Y,
  onUpsertSubtitleCue: W,
  onUndo: V,
  onRedo: H,
  onBeginTimelineTransaction: z,
  onEndTimelineTransaction: G,
  trackDensity: Q,
  onChangeTrackDensity: he,
  isExpanded: ee = !1,
  onToggleExpand: fe
}) {
  const [me, _e] = d.useState("select"), [vt, R] = d.useState(!0), [U, ge] = d.useState(1), [xt, Jt] = d.useState("standard"), yt = Q ?? xt, Ht = d.useCallback(
    (l) => {
      he ? he(l) : Jt(l);
    },
    [he]
  ), Ce = d.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const w = Math.max(Qt, Math.min(ea, l)), k = Math.round(w / oa) * oa, j = Math.max(Qt, Math.min(ea, k));
    return Number(j.toFixed(2));
  }, []), [St, $t] = d.useState(!1), [Me, $e] = d.useState(null), [st, it] = d.useState(
    null
  ), [rt, Be] = d.useState(null), [ot, xe] = d.useState(null), [ht, At] = d.useState(null), [jt, Pt] = d.useState(
    () => b ?? Date.now()
  ), Ge = d.useRef(null), Je = d.useRef(null), Ae = d.useRef(null), ye = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Nt = d.useRef(null), ct = d.useRef(null), lt = d.useRef(null);
  lt.current = rt;
  const ze = d.useRef(null);
  ze.current = ot;
  const ae = d.useRef(
    Ni()
  ), oe = d.useRef(null), dt = d.useRef(null), we = b ?? jt;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Pt(Date.now());
    const l = setInterval(() => {
      Pt(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, h]), d.useEffect(() => () => {
    oe.current?.dispose(), oe.current = null, Nt.current && clearTimeout(Nt.current), ct.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(ct.current);
  }, []);
  const de = d.useCallback((l) => {
    At(l), Nt.current && clearTimeout(Nt.current), Nt.current = setTimeout(() => {
      At(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      dt.current = null;
      return;
    }
    m !== dt.current && (dt.current = m, de(m));
  }, [m, de]);
  const K = s.settings.fps, He = Ls(s, 15), ue = U < 1 ? Math.max(He, Math.round(He / U)) : He, Ye = d.useMemo(
    () => i.reduce((l, w) => l + w.clips.length, 0),
    [i]
  ) === 0, We = d.useMemo(
    () => ki(i, a),
    [i, a]
  ), ut = d.useMemo(() => Bs(s), [s]), Pe = d.useMemo(
    () => ut.filter((l) => l.isDownbeat).map((l) => l.frame),
    [ut]
  ), Qe = d.useMemo(
    () => ts(s),
    [s]
  ), et = d.useMemo(
    () => zs(ue, K, U),
    [ue, K, U]
  ), Ee = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  ye.current = { zoom: U, displayTotalFrames: ue, playheadPct: Ee };
  const Ze = d.useCallback(
    (l, w) => {
      const k = l.getBoundingClientRect(), j = Ge.current?.getBoundingClientRect() ?? null, L = l.scrollLeft, Z = l.clientWidth > 0 ? l.clientWidth : k.width, B = j && j.width > 0 ? Math.max(0, j.left - k.left + L) : yi, I = j && j.width > 0 ? j.width : l.scrollWidth > B ? l.scrollWidth - B : Z > B ? Math.max(
        1,
        (w > 1 ? Z * w : Z) - B
      ) : 0, J = l.scrollWidth > Z ? l.scrollWidth - Z : w > 1 && Z > 0 ? Math.max(0, Math.round(Z * w) - Z) : 0;
      return {
        scrollRect: k,
        rulerRect: j,
        oldScrollLeft: L,
        viewportWidth: Z,
        gutterWidth: B,
        trackWidth: I,
        maxScrollLeft: J
      };
    },
    []
  ), wt = d.useCallback(
    (l) => {
      const w = Je.current;
      if (!w) return;
      const k = ye.current, j = Ze(w, k.zoom);
      if (j.trackWidth <= 0) return;
      let L;
      if (typeof l == "number" && Number.isFinite(l))
        L = l;
      else {
        const J = j.scrollRect.left + j.gutterWidth - j.oldScrollLeft + k.playheadPct / 100 * j.trackWidth, pe = j.scrollRect.left + j.gutterWidth, Ie = j.scrollRect.left + j.viewportWidth;
        J >= pe && J <= Ie ? L = J : L = pe + Math.max(0, Ie - pe) / 2;
      }
      const Z = L - j.scrollRect.left - j.gutterWidth, I = (j.oldScrollLeft + Z) / j.trackWidth * Math.max(1, k.displayTotalFrames);
      Ae.current = {
        anchorFrame: I,
        anchorViewportOffset: Z,
        gutterWidth: j.gutterWidth
      };
    },
    [Ze]
  ), pt = d.useCallback(
    (l, w) => {
      Ae.current || wt(w), ge((k) => {
        const j = typeof l == "function" ? l(k) : l;
        return Ce(j);
      });
    },
    [wt, Ce]
  );
  d.useLayoutEffect(() => {
    const l = Ae.current;
    if (!l) return;
    Ae.current = null;
    const w = Je.current;
    if (!w) return;
    const k = Ze(w, U);
    if (k.trackWidth <= 0) return;
    const L = l.anchorFrame / Math.max(1, ue) * k.trackWidth - l.anchorViewportOffset, Z = Math.max(
      0,
      Math.min(k.maxScrollLeft, Math.round(L))
    );
    w.scrollLeft = Z;
  }, [U, ue, Ze]), d.useEffect(() => {
    const l = Je.current;
    if (!l) return;
    const w = (k) => {
      if (!(k.ctrlKey || k.metaKey)) return;
      k.preventDefault();
      const j = k.deltaY < 0, L = j ? 1.2 : 1 / 1.2;
      pt((Z) => {
        let B = Ce(Z * L);
        return j && B <= Z && Z < ea ? B = Ce(Z + oa) : !j && B >= Z && Z > Qt && (B = Ce(Z - oa)), B;
      }, k.clientX);
    };
    return l.addEventListener("wheel", w, { passive: !1 }), () => {
      l.removeEventListener("wheel", w);
    };
  }, [Ce, pt]);
  const It = d.useCallback(
    (l) => {
      const w = l && l > 0 ? l : Ge.current?.getBoundingClientRect().width || 960, k = Math.max(1, ue / Math.max(1, K));
      return Math.max(10, w / k);
    },
    [ue, K]
  ), Ue = d.useCallback(
    (l) => {
      const w = [];
      for (const k of i)
        for (const j of k.clips) {
          if (l && j.id === l) continue;
          const L = j.timelineStart.value, Z = L + Bt(j, K);
          w.push(L, Z);
        }
      return w;
    },
    [i, K]
  ), De = d.useCallback(
    (l, w) => as({
      rawFrame: l,
      snappingEnabled: vt,
      snapTolerancePx: xi,
      zoomPxPerSec: It(w?.laneWidthPx),
      fps: K,
      playheadFrame: w?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: Ue(w?.excludeClipId),
      downbeatFrames: Pe
    }),
    [
      vt,
      It,
      K,
      o.value,
      Ue,
      Pe
    ]
  ), ve = d.useCallback(
    (l) => l ? i.find((w) => w.clips.some((k) => k.id === l)) ?? null : null,
    [i]
  ), Se = d.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const k = We.get(l.id)?.shortLabel ?? l.name;
      return de(
        a === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [We, de, a]
  ), Wt = d.useCallback(() => {
    if (!c) return;
    const l = ve(c);
    Se(l) || T(c);
  }, [c, ve, Se, T]), Zt = d.useCallback(() => {
    if (!c || !P) return;
    const l = ve(c);
    Se(l) || (P(c), de(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    P,
    ve,
    Se,
    de,
    a
  ]), Et = d.useCallback(() => {
    const l = ve(c), w = l && l.kind === "video" ? l : i.find((k) => k.kind === "video") ?? i[0];
    w && (Se(w) || M(w.id));
  }, [c, ve, i, Se, M]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const l = (w) => {
      if (wi(w.target)) return;
      const k = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && k === "b") {
        w.preventDefault(), Wt();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && k === "z") {
          w.preventDefault(), ge(1);
          return;
        }
        if (k === "a" || k === "v") {
          w.preventDefault(), _e("select"), $e(null);
          return;
        }
        if (k === "b") {
          w.preventDefault(), _e("blade");
          return;
        }
        if (k === "n") {
          w.preventDefault(), R((j) => !j);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && c && P && (w.preventDefault(), Zt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    Wt,
    Zt,
    c,
    P
  ]);
  const v = d.useCallback(
    (l, w) => {
      const k = Math.max(1, w.width), j = Math.min(1, Math.max(0, (l - w.left) / k)), L = Math.min(He, Math.round(j * ue)), Z = De(L, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      it(Z.guideFrame), y(Mt(Z.frame, K));
    },
    [He, ue, De, y, K]
  ), A = (l) => {
    if (l.button !== 0) return;
    const w = Ge.current;
    if (!w) return;
    l.preventDefault(), oe.current?.dispose(), oe.current = null;
    let k = null;
    const j = () => {
      ct.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(ct.current), ct.current = null), k = null;
    }, L = () => {
      ct.current = null, !(k === null || !Ge.current) && (v(k, Ge.current.getBoundingClientRect()), k = null);
    }, Z = xn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        oe.current = null, G?.();
      },
      onMove: (B) => {
        k = B.clientX, typeof requestAnimationFrame == "function" ? ct.current === null && (ct.current = requestAnimationFrame(L)) : L();
      },
      onCommit: () => {
        const B = k;
        j(), B !== null && Ge.current && v(B, Ge.current.getBoundingClientRect()), it(null);
      },
      onAbort: () => {
        j(), it(null);
      },
      onCommitError: (B) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", B);
      }
    });
    oe.current = Z;
    try {
      const B = w.getBoundingClientRect();
      v(l.clientX, B);
    } catch (B) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", B), Z.dispose();
    }
  }, ne = (l, w, k, j) => {
    if (l.button !== 0 || me === "blade" && w === "move" || (l.stopPropagation(), Se(k))) return;
    oe.current?.dispose(), oe.current = null;
    const Z = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), B = Math.max(1, Z?.width ?? 960), I = j.timelineStart.value, J = Math.max(1, Bt(j, K)), pe = I + J, Ie = Math.max(0, j.sourceRange.startTime.value), ft = Mi(j, K);
    let _t = 0, tt;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const C of k.clips) {
        if (C.id === j.id) continue;
        const $ = C.timelineStart.value, Ne = $ + Bt(C, K);
        Ne <= I && Ne > _t && (_t = Ne), $ >= pe && (tt === void 0 || $ < tt) && (tt = $);
      }
    N(j.id);
    const at = {
      kind: w,
      clipId: j.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: l.clientX,
      origStartFrame: I,
      origDurationFrames: J,
      origSourceInFrame: Ie,
      mediaDurationFrames: ft,
      minNeighborStartFrame: _t,
      maxNeighborEndFrame: tt,
      laneWidthPx: B,
      currentStartFrame: I,
      currentDurationFrames: J,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    Be(at), lt.current = at;
    const Ke = (C) => {
      const $ = lt.current;
      if (!$) return;
      const Ne = C.clientX - $.startClientX, Le = Math.round(Ne / $.laneWidthPx * ue);
      if ($.kind === "move") {
        const Ft = Math.max(0, $.origStartFrame + Le), bt = De(Ft, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        });
        it(bt.guideFrame);
        let nt = $.targetTrackId, gt = $.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const va = document.elementsFromPoint(
            C.clientX,
            C.clientY
          );
          for (const xa of va) {
            const ma = xa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ma) {
              const ia = i.find((Kt) => Kt.id === ma);
              ia && (nt = ia.id, gt = ia.kind);
              break;
            }
          }
        }
        const Rt = {
          ...$,
          currentStartFrame: bt.frame,
          targetTrackId: nt,
          targetTrackKind: gt,
          deltaFrames: bt.frame - $.origStartFrame
        };
        lt.current = Rt, Be(Rt);
      } else if ($.kind === "trim-in") {
        const Ft = $.origStartFrame + Le, bt = De(Ft, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), nt = Qa({
          edge: "in",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: $.origStartFrame + $.origDurationFrames,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: bt.frame,
          fps: K,
          minStartFrame: $.minNeighborStartFrame
        });
        it(bt.snapped ? nt.clampedFrame : null);
        const gt = {
          ...$,
          currentStartFrame: nt.nextStartFrame,
          currentDurationFrames: nt.nextEndFrame - nt.nextStartFrame,
          deltaFrames: nt.nextStartFrame - $.origStartFrame
        };
        lt.current = gt, Be(gt);
      } else {
        const Ft = $.origStartFrame + $.origDurationFrames, bt = Ft + Le, nt = De(bt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), gt = Qa({
          edge: "out",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: Ft,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: nt.frame,
          fps: K,
          maxEndFrame: $.maxNeighborEndFrame
        });
        it(nt.snapped ? gt.clampedFrame : null);
        const Rt = {
          ...$,
          currentDurationFrames: gt.nextEndFrame - gt.nextStartFrame,
          deltaFrames: gt.nextEndFrame - Ft
        };
        lt.current = Rt, Be(Rt);
      }
    }, Te = xn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        oe.current = null, G?.();
      },
      onMove: Ke,
      onAbort: () => {
        lt.current = null, Be(null), it(null);
      },
      onCommit: () => {
        const C = lt.current;
        if (lt.current = null, Be(null), it(null), !!C)
          if (C.kind === "move") {
            const $ = i.find(
              (Ne) => Ne.id === C.targetTrackId
            );
            $ && $.kind !== C.sourceTrackKind ? de(
              a === "zh-CN" ? `「${yn(C.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${C.sourceTrackKind} clip onto ${$.kind} track`
            ) : $ && $.locked ? Se($) : X && (C.currentStartFrame !== C.origStartFrame || C.targetTrackId !== C.sourceTrackId) && X(
              C.clipId,
              C.targetTrackId,
              Mt(C.currentStartFrame, K)
            );
          } else C.kind === "trim-in" && q ? C.deltaFrames !== 0 && q(
            C.clipId,
            "in",
            Mt(C.deltaFrames, K)
          ) : C.kind === "trim-out" && q && C.deltaFrames !== 0 && q(
            C.clipId,
            "out",
            Mt(C.deltaFrames, K)
          );
      },
      onCommitError: (C) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", C), de(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    oe.current = Te;
  }, ce = (l, w) => {
    const k = w.timelineStart.value, j = Math.max(1, Bt(w, K)), L = k + j, B = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let I;
    if (B && B.width > 0) {
      const Ie = Math.min(
        1,
        Math.max(0, (l.clientX - B.left) / B.width)
      );
      I = Math.round(Ie * ue);
    } else
      I = Math.round(k + j / 2);
    const J = De(I, {
      excludeClipId: w.id,
      laneWidthPx: B?.width
    }), pe = Ya(K);
    return j >= pe * 2 ? Math.min(L - pe, Math.max(k + pe, J.frame)) : Math.min(L - 1, Math.max(k + 1, J.frame));
  }, Fe = (l, w, k) => {
    if (me === "blade") {
      if (l.stopPropagation(), Se(w)) return;
      const j = k.timelineStart.value, L = Math.max(1, Bt(k, K)), Z = j + L, B = Ya(K), I = Me && Me.clipId === k.id ? Me.frame : ce(l, k);
      if (L < B * 2 || I - j < B || Z - I < B) {
        de(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${B} 帧` : `Cannot split: both resulting segments must be at least ${B} frames`
        ), $e(null);
        return;
      }
      F ? F(k.id, I) : (y(Mt(I, K)), T(k.id)), $e(null);
      return;
    }
    N(k.id);
  }, je = (l, w, k) => {
    if (!Y) return;
    const j = l.kind === "audio" ? "audio" : "video", L = w ? i.find((B) => B.id === w) : (() => {
      const B = i.filter((J) => J.kind === j);
      return B.find((J) => !J.locked) ?? B[0];
    })();
    if (!L) return;
    if (L.kind !== j) {
      de(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${yn(L.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (Se(L)) return;
    Y(L.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(K * 4)),
      mode: "insert"
    });
    const Z = We.get(L.id);
    de(
      a === "zh-CN" ? `已将素材插入到 ${Z?.shortLabel ?? L.name}` : `Inserted media onto ${Z?.shortLabel ?? L.name}`
    );
  }, Oe = (l, w) => {
    l.preventDefault();
    const k = l.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const j = JSON.parse(k), L = l.currentTarget.getBoundingClientRect(), Z = L.width > 0 ? Math.min(1, Math.max(0, (l.clientX - L.left) / L.width)) : 0, B = Math.round(Z * ue);
        je(j, w.id, B);
      } catch {
      }
  }, Ve = d.useCallback(() => {
    const l = ze.current;
    if (!l || !W) {
      ze.current = null, xe(null);
      return;
    }
    const w = l.text.trim();
    if (!w) {
      ze.current = null, xe(null);
      return;
    }
    const k = Math.max(0, Math.round(l.startFrame)), j = Math.max(k + 1, Math.round(l.endFrame));
    ze.current = null, xe(null), W(l.trackId, l.clipId, {
      id: l.cueId,
      range: Ja(
        Mt(k, K),
        Mt(j - k, K)
      ),
      text: w
    });
  }, [W, K]), Dt = d.useCallback(() => {
    ze.current = null, xe(null);
  }, []), Tt = (l) => {
    if (Se(l) || !W) return;
    const w = l.clips[0];
    if (!w) return;
    const k = Math.max(0, o.value), j = Math.max(12, Math.round(K * 2)), L = `cue_custom_${Date.now().toString(36).slice(-5)}`, Z = {
      id: L,
      range: Ja(
        Mt(k, K),
        Mt(j, K)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    W(l.id, w.id, Z), ae.current.open();
    const B = {
      trackId: l.id,
      clipId: w.id,
      cueId: L,
      text: Z.text,
      startFrame: k,
      endFrame: k + j
    };
    ze.current = B, xe(B);
  }, kt = h.filter(
    (l) => On(l, we)
  ), ke = g.slice(-3).reverse(), Ut = ke.length > 0 ? ke.map((l) => ({
    id: l.id,
    name: Gt[l.role].displayNameZh,
    color: Gt[l.role].colorHex,
    text: l.summaryZh
  })) : kt.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), Vt = (l) => kt.find((w) => w.targetAnchor === l) ?? null, sa = (l) => {
    const w = Hs(l.id, 36), k = w.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((j, L) => {
          const Z = Math.max(2, j * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: L * 4 + 0.5,
              y: (14 - Z) / 2,
              width: 2.5,
              height: Z,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            L
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${me === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": me,
      "data-snapping-enabled": vt ? "true" : "false",
      "data-track-density": yt,
      style: {
        "--aio-track-row-height": `${Zn[yt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ut.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ut.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              ht && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: ht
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
                  className: `aio-tool-btn ${me === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": me === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    _e("select"), $e(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${me === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": me === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => _e("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${vt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": vt,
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
                disabled: Ye || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Wt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Ye || !c || !P,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Zt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Ye,
                onClick: Et,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Ye,
                onClick: D,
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
                disabled: !u || !V,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => V?.(),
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
                className: `btn btn-secondary btn-compact ${St ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": St,
                onClick: () => $t((l) => !l),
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
                children: ua(o)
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
                max: He,
                step: 1,
                value: o.value,
                onChange: (l) => y(Mt(Number(l.target.value), K))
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
                    className: `aio-density-btn ${yt === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": yt === l.id,
                    title: `${a === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => Ht(l.id),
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
                  disabled: U <= Qt,
                  onClick: () => pt((l) => un(l, "out")),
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
                  min: Qt,
                  max: ea,
                  step: oa,
                  value: U,
                  onChange: (l) => pt(Number(l.target.value))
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
                  disabled: U >= ea,
                  onClick: () => pt((l) => un(l, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(U * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ge(1),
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
                onClick: () => fe?.(),
                children: ee ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        St && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: Qe.map((l) => {
            const w = aa(l.label), k = (l.durationFrames / Math.max(1, K)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (j) => {
                  j.dataTransfer?.setData(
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
                      onClick: () => je(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        Ye && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Je, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: U > 1 ? `${Math.round(U * 100)}%` : "100%" },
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
                      disabled: !S,
                      onClick: () => S?.(),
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
                    ref: Ge,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": He,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: A,
                    children: [
                      et.map((l) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      st !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, st / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ee}%` },
                          title: ua(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const w = We.get(l.id), k = w?.anchor ?? `track:${l.id}`, j = w?.shortLabel ?? l.name, L = Vt(k), Z = rt !== null && rt.kind === "move" && rt.targetTrackId === l.id && rt.sourceTrackId !== l.id, B = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${Z ? "aio-track-drop-target" : ""} ${B !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": k,
                    "data-ovs-choreo-entering": B !== void 0 ? "true" : void 0,
                    style: L || B !== void 0 ? {
                      ...L ? {
                        boxShadow: `inset 0 0 0 1.5px ${L.colorHex}`,
                        background: `${L.colorHex}12`
                      } : {},
                      ...B !== void 0 ? { "--stagger-index": B } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: j }),
                          L && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: L.colorHex },
                              children: L.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && W && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Tt(l),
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
                              onClick: () => E?.(l.id),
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
                              onClick: () => ie(l.id),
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
                          onDrop: (I) => Oe(I, l),
                          onMouseLeave: () => {
                            Me?.trackId === l.id && $e(null);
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
                            ut.filter((I) => I.isDownbeat).map((I) => {
                              const J = Math.min(
                                100,
                                I.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${J}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${I.id}`
                              );
                            }),
                            st !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, st / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Me && Me.trackId === l.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Me.frame / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ee}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              (I) => I.subtitleCues.map((J) => {
                                const pe = J.range.startTime.value, Ie = Math.max(1, J.range.duration.value), ft = pe / Math.max(1, ue) * 100, _t = Math.max(
                                  8,
                                  Ie / Math.max(1, ue) * 100
                                ), tt = ot !== null && ot.cueId === J.id, at = f?.[J.id], Ke = `clip:${J.id}`, Te = Vt(Ke);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${tt ? "aio-subtitle-editing" : ""} ${at !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${J.id}`,
                                    "data-ovs-target": Ke,
                                    "data-ovs-choreo-entering": at !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${ft}%`,
                                      width: `${_t}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ...Te ? {
                                        borderColor: Te.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Te.colorHex}`
                                      } : {},
                                      ...at !== void 0 ? { "--stagger-index": at } : {}
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (C) => {
                                      if (C.stopPropagation(), Se(l)) return;
                                      ae.current.open();
                                      const $ = {
                                        trackId: l.id,
                                        clipId: I.id,
                                        cueId: J.id,
                                        text: J.text,
                                        startFrame: pe,
                                        endFrame: pe + Ie
                                      };
                                      ze.current = $, xe($);
                                    },
                                    children: tt ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (C) => C.stopPropagation(),
                                        onPointerDown: (C) => C.stopPropagation(),
                                        onBlur: (C) => {
                                          const $ = C.relatedTarget, Ne = !!($ && C.currentTarget.contains($));
                                          ae.current.handleBlur(
                                            Ne,
                                            Ve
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
                                              value: ot.text,
                                              onChange: (C) => {
                                                const $ = C.target.value;
                                                xe((Ne) => {
                                                  const Le = Ne ? { ...Ne, text: $ } : null;
                                                  return ze.current = Le, Le;
                                                });
                                              },
                                              onKeyDown: (C) => {
                                                (C.key === "Enter" || C.key === "Escape") && (C.preventDefault(), ae.current.handleKeyDown(
                                                  C.key,
                                                  Ve,
                                                  Dt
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
                                              value: ot.startFrame,
                                              onChange: (C) => {
                                                const $ = Number(C.target.value);
                                                xe((Ne) => {
                                                  const Le = Ne ? { ...Ne, startFrame: $ } : null;
                                                  return ze.current = Le, Le;
                                                });
                                              },
                                              onKeyDown: (C) => {
                                                (C.key === "Enter" || C.key === "Escape") && (C.preventDefault(), ae.current.handleKeyDown(
                                                  C.key,
                                                  Ve,
                                                  Dt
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
                                              value: ot.endFrame,
                                              onChange: (C) => {
                                                const $ = Number(C.target.value);
                                                xe((Ne) => {
                                                  const Le = Ne ? { ...Ne, endFrame: $ } : null;
                                                  return ze.current = Le, Le;
                                                });
                                              },
                                              onKeyDown: (C) => {
                                                (C.key === "Enter" || C.key === "Escape") && (C.preventDefault(), ae.current.handleKeyDown(
                                                  C.key,
                                                  Ve,
                                                  Dt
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
                                                ae.current.handleExplicitSave(
                                                  Ve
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
                                        children: J.text
                                      }
                                    )
                                  },
                                  J.id
                                );
                              })
                            ) : l.clips.map((I) => {
                              const J = rt?.clipId === I.id, pe = J ? rt.currentStartFrame : I.timelineStart.value, Ie = J ? rt.currentDurationFrames : Math.max(1, Bt(I, K)), ft = pe / Math.max(1, ue) * 100, _t = Math.max(
                                4,
                                Ie / Math.max(1, ue) * 100
                              ), tt = I.id === c, at = `clip:${I.id}`, Ke = Vt(at), Te = f?.[I.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": tt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": pe,
                                  "data-clip-duration-frames": Ie,
                                  "data-ovs-target": at,
                                  "data-ovs-choreo-entering": Te !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Ci(l.kind)} ${tt ? "clip-selected" : ""} ${J ? "clip-dragging" : ""} ${Te !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${ft}%`,
                                    width: `${_t}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...Ke ? {
                                      borderColor: Ke.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ke.colorHex}`
                                    } : {},
                                    ...Te !== void 0 ? { "--stagger-index": Te } : {}
                                  },
                                  onPointerDown: (C) => ne(C, "move", l, I),
                                  onMouseMove: (C) => {
                                    if (me !== "blade" || l.locked) return;
                                    const $ = ce(C, I);
                                    $e({
                                      trackId: l.id,
                                      clipId: I.id,
                                      frame: $
                                    });
                                  },
                                  onClick: (C) => Fe(C, l, I),
                                  onKeyDown: (C) => {
                                    (C.key === "Enter" || C.key === " ") && (C.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (C) => ne(C, "trim-in", l, I)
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
                                      Ke && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ke.colorHex },
                                          children: Ke.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && sa(I),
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
                                    J && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Si(rt.deltaFrames, K)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (C) => ne(C, "trim-out", l, I)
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
const ji = {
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
function Ii(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Ti({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: h,
  onSelectOption: g,
  onFreeformReply: f,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: m
}) {
  const [b, N] = d.useState(""), [y, T] = d.useState({}), F = ji[n.triggerKind], X = i ?? ns, q = [...n.options].sort((S, _) => S.recommended && !_.recommended ? -1 : !S.recommended && _.recommended ? 1 : 0), P = a ? Math.round(
    a.steps.reduce((S, _) => {
      const Y = y[_.stepId], W = Y?.enabledByUser ?? _.enabledByUser, V = !!Y?.downgradeToLocal;
      return !W || V || _.routeTier !== "external_paid_hero" ? S : S + _.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, M = (S) => {
    S.preventDefault();
    const _ = b.trim();
    _ && (f(n, _), N(""));
  }, D = s?.candidates[0] ?? null, E = aa(n.pausedNodeId), ie = new Set(c), re = (o ?? []).filter(
    (S) => !ie.has(S.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${F.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": F.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? F.badgeZh : F.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${E}` : `Paused: ${E}` })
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
                    (P ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((S) => {
                const _ = y[S.stepId], Y = _?.enabledByUser ?? S.enabledByUser, W = !!_?.downgradeToLocal, V = Ii(S, W);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${S.stepId}`,
                    "data-route-tier": W ? "local_zero_cost" : S.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (H) => T((z) => ({
                              ...z,
                              [S.stepId]: {
                                ...z[S.stepId],
                                enabledByUser: H.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: S.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${V.cls}`, children: V.label }),
                        S.routeTier === "external_paid_hero" && !W && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${S.stepId}`,
                            onClick: () => T((H) => ({
                              ...H,
                              [S.stepId]: {
                                ...H[S.stepId],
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((S) => /* @__PURE__ */ t.jsx("li", { children: S }, S)) })
              ] }),
              D && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    D.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === D.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        D.candidateId,
                        D.patchPayload
                      ),
                      children: h === D.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: D.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: D.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: D.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: D.score.narrativeIntegrityScore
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
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((S, _) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${S.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      _ + 1,
                      " ",
                      S.origin === "hybrid_merged" ? "融合最优" : S.authorBotIds.map((Y) => aa(Y)).join(" + "),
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
                        checked: X.mode === "authorized_bot_auto",
                        onChange: (S) => p(S.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      X.mode === "authorized_bot_auto" ? `开启 · >=${X.minOutcomeScore}分且领先+${X.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              re.length > 0 && m && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((S, _) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  _ + 1,
                  " · ",
                  S.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${S.auditId}`,
                    onClick: () => m(S.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, S.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: q.map((S) => /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${S.optionId}`,
            "data-action-type": S.actionType,
            onClick: () => g(n, S, y),
            children: S.labelZh
          },
          S.optionId
        )) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: M, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: b,
              onChange: (S) => N(S.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function _i(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function na(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let u = 0; u < e.length; u++)
    e[u] === "\\" && /[\\`*_[\]()]/.test(e[u + 1] ?? "") ? a[++u] = 1 : e[u] === "(" ? i.push(u) : e[u] === ")" && i.length && (s[i.pop()] = u);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), h = new Int32Array(e.length + 1);
  for (let u = e.length - 1; u >= 0; u--)
    o[u] = e[u] === "`" ? u : o[u + 1], c[u] = !a[u] && e[u] === "*" ? u : c[u + 1], h[u] = !a[u] && e[u] === "]" ? u : h[u + 1];
  const g = [];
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
      const N = _i(e.slice(b + 2, m)), y = na(e.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ t.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ t.jsx(d.Fragment, { children: y }, u);
    } else if (e[u] === "*") {
      const b = e[u + 1] === "*", N = u + (b ? 2 : 1), y = c[N] ?? 0;
      if (y <= N || b && e[y + 1] !== "*") continue;
      const T = na(e.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: T }, u) : /* @__PURE__ */ t.jsx("em", { children: T }, u);
    } else continue;
    g.push(e.slice(f, u), p), f = m + 1, u = m;
  }
  return g.push(e.slice(f)), g;
}
const Vn = /^\s*```/, Kn = /^\s*(#{1,6})\s+(.+)$/, La = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ca = /^\s*>\s?/, Nn = (e) => Vn.test(e) || Kn.test(e) || La.test(e) || ca.test(e);
function Ba(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function $i(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = Ba(e), s = Ba(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const wn = (e) => na(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function kn(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    na(n)
  ] }, a));
}
function Ei({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(Kn), h = o.match(La), g = $i(o, n[s]);
    if (Vn.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: na(c[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(La);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ t.jsx("li", { children: na(m) }, b)) }, i));
    } else if (ca.test(o)) {
      const f = [o.replace(ca, "")];
      for (; s < n.length && ca.test(n[s]); ) f.push(n[s++].replace(ca, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: kn(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !Nn(n[s]); )
        f.push(Ba(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((u, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: wn(u) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[b] }, children: wn(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !Nn(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: kn(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Di({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, h] = d.useState(!1), [g, f] = d.useState(!1), [u, p] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [N, y] = d.useState(null), T = u ?? e.contactSheetPreviewDataUrl, F = async () => {
    const M = !c;
    if (h(M), y(null), M && !T && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const D = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        D && D.startsWith("data:image/png;base64,") && p(D);
      } catch (D) {
        y(
          D instanceof Error ? D.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, X = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", P = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${X}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: ss.map((M) => {
          const D = is[M], E = o.dimensions[M];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${E.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: D.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  E.earnedPoints,
                  "/",
                  E.maxPoints
                ] })
              ]
            },
            M
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((M, D) => /* @__PURE__ */ t.jsx("li", { children: M }, D)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void F(),
              children: c ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": g,
              onClick: () => f((M) => !M),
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
        c && /* @__PURE__ */ t.jsxs(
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
              ) : !m && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: P ? `已生成本地 1920x1080 接触表（${P}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          ys,
          {
            open: g,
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
function Fi({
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
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((o, c) => {
            const h = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ t.jsx("li", { children: h }, c);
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
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((o, c) => /* @__PURE__ */ t.jsx("li", { children: o }, c)) })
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
function Ri(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Ai(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function Pi({ messageId: e, steps: n, live: a }) {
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
function Oi(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const Li = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Cn = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Bi = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function zi(e) {
  return Gt[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Hi(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function br({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = ds,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: T = [],
  initialCostLedgerOpen: F = !1,
  roomTitle: X = null,
  roomMode: q = "local_builtin_studio",
  orcaGroupTitle: P,
  orcaConnected: M = !1,
  discoveredBots: D,
  defaultResponderBotId: E = "director-bot",
  roomMessages: ie = [],
  harnessManifest: re,
  continueInOrcaNote: S = null,
  orcaDispatchFeedback: _,
  queuedFollowUps: Y = [],
  nativeFollowUp: W = !1,
  canRetryOrcaReply: V,
  onRetryOrcaReply: H,
  canUndoChatActions: z,
  onUndoChatActions: G,
  onAdoptChatActions: Q,
  onConfirmChatMedia: he,
  teamLiveStatus: ee = [],
  initialTeamMenuOpen: fe = !1,
  initialMoreMenuOpen: me = !1,
  initialMembersPopoverOpen: _e = !1,
  onSetDefaultResponderBotId: vt,
  onOpenManageBotsDrawer: R,
  onOpenImportOrcaGroupWizard: U,
  onOpenCreateTeamTemplateWizard: ge,
  onContinueInOrca: xt,
  onRetryOrcaDispatch: Jt,
  onPickAttachments: yt,
  onDropAttachments: Ht,
  onSendRoomMessage: Ce,
  onInterruptTurn: St,
  onQueueFollowUp: $t,
  onRunFourBotDemo: Me,
  onSendInstruction: $e,
  onAcceptPatch: st,
  onRetryPatch: it,
  onRejectPatch: rt,
  onToggleComparePatch: Be,
  onPromoteTakeProposal: ot,
  onChangePermissionMode: xe,
  onUpdateBudgetCap: ht,
  onSelectNeedsMeOption: At,
  onFreeformNeedsMeReply: jt,
  onToggleSplitCompareCandidate: Pt,
  onToggleAutoApprovePolicy: Ge,
  onRollbackConflictAudit: Je,
  shotRoutingPreview: Ae = null,
  onOpenModelSettings: ye,
  defaultAestheticScopeTag: Nt,
  onLoadContactSheetPreview: ct,
  onSubmitTasteCorrection: lt,
  onDirectExportFromAesthetic: ze
}) {
  const [ae, oe] = d.useState(""), [dt, we] = d.useState(fe), [de, K] = d.useState(me), [He, ue] = d.useState(
    _e
  ), [Ot, Ye] = d.useState(F), [We, ut] = d.useState([]), [Pe, Qe] = d.useState(null), [et, Ee] = d.useState(!1), [Ze, wt] = d.useState(!1), [pt, It] = d.useState(!1), [Ue, De] = d.useState(), [ve, Se] = d.useState(-1), [Wt, Zt] = d.useState([]), Et = d.useRef(), [v, A] = d.useState({}), ne = d.useRef(null), ce = d.useRef(null), Fe = d.useRef(null), je = d.useRef(null), Oe = d.useRef(!0), Ve = d.useRef(0), Dt = ie.some((r) => r.turnTrace?.state === "working"), [Tt, kt] = d.useState(Date.now), ke = d.useRef(null), Ut = d.useRef(null), Vt = rs(u);
  d.useEffect(() => {
    const r = je.current;
    r && Oe.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ie]), d.useEffect(() => {
    const r = je.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Oe.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!Dt) return;
    kt(Date.now());
    const r = setInterval(() => kt(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Dt]);
  const sa = D?.filter((r) => r.origin === "orca_real_bot") ?? [], l = q === "orca_linked_group" ? sa.filter(en) : [], w = l.length > 0 ? l : os(E), k = Ue?.query ?? "", j = l.filter(({ displayName: r }) => r.toLowerCase().includes(k)), L = /* @__PURE__ */ new Set([...Wt, ...[...ie].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), B = [
    ...cs.some((r) => r.includes(k)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(L).flatMap((r) => j.filter(({ botId: x }) => x === r))
  ], I = j.filter(({ botId: r }) => !L.has(r)), J = [...B, ...I], pe = !!(Ue && J.length);
  d.useEffect(() => {
    if (Et.current === void 0 || !ke.current) return;
    const r = Et.current;
    Et.current = void 0, ke.current.focus(), ke.current.setSelectionRange(r, r);
  }, [ae]);
  const Ie = l.filter((r) => !r.paused).length, ft = l.length > 0 ? "orca_linked_group" : "local_builtin_studio", _t = ft === "local_builtin_studio" && sa.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    sa.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: U, children: "导入已有团队" })
  ] }), tt = w.find((r) => r.botId === E) ?? w[0] ?? null, at = re ?? ls({
    roomMode: ft,
    orcaConnected: M,
    linkedBotCount: Ie
  }), Ke = [...ie].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Te = () => {
    we(!1), K(!1), ue(!1);
  }, C = () => {
    De(void 0), wt(!1), It(!1), Ye(!1);
  }, $ = dt || de || He || pe || Ze || pt || Ot;
  d.useEffect(() => {
    if (!$) return;
    const r = (O) => {
      O.key === "Escape" && (Te(), C());
    }, x = (O) => {
      const te = O.target;
      if (te instanceof Node) {
        if (!ne.current?.contains(te)) {
          Te(), C();
          return;
        }
        ce.current?.contains(te) || Te(), Fe.current?.contains(te) || C();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [$]);
  const Ne = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, Le = (r, x) => {
    const O = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(O), be = te?.[1]?.toLowerCase();
    if (be === void 0 || be.includes(" ") && !l.some(({ displayName: pa }) => pa.toLowerCase().startsWith(be))) {
      De(void 0);
      return;
    }
    const Re = x - (te?.[1]?.length ?? 0) - 1, Ct = r[Re - 1];
    if (Ct && /[._%+@-]/.test(Ct)) {
      De(void 0);
      return;
    }
    Ue?.start === Re && Ue.end === x && Ue.query === be || (De({ start: Re, end: x, query: be }), Se(-1), It(!1), Ye(!1));
  }, Ft = (r, x) => {
    oe(r), r.startsWith("/") ? (wt(!0), De(void 0), It(!1), Ye(!1)) : (wt(!1), Le(r, x));
  }, bt = async (r) => {
    Qe(null);
    try {
      const x = await r();
      ut((O) => [...new Map(
        [...O, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      Qe(x instanceof Error ? x.message : String(x));
    }
  }, nt = (r) => bt(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ms(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), gt = (r) => {
    r.preventDefault(), Ee(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Ht ? bt(() => Ht(x)) : nt(x));
  }, Rt = (r = !1) => {
    const x = ae.trim();
    if (!(!x && We.length === 0)) {
      if (r && !W && $t) {
        $t(x), oe(""), ke.current && (ke.current.style.height = "auto");
        return;
      }
      Ce ? Ce({
        content: x,
        ...We.length > 0 ? { attachments: We } : {}
      }) : $e(x), oe(""), ut([]), C(), ke.current && (ke.current.style.height = "auto");
    }
  }, va = (r) => {
    r.preventDefault(), Rt(!1);
  }, xa = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (pe) {
        if (r.key === "Escape") {
          r.preventDefault(), De(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = J.length, O = ve < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (ve + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          Se(O), document.getElementById(`mention-option-${J[O]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = J[Math.max(ve, 0)];
          x && ya(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Rt(!!Ke));
    }
  }, ya = (r) => {
    if (!Ue) return;
    const x = `@${r.displayName} `, O = ae.slice(Ue.end).replace(/^ +/, "");
    Et.current = Ue.start + x.length, oe(ae.slice(0, Ue.start) + x + O), r.botId !== "everyone" && Zt((te) => [r.botId, ...te.filter((be) => be !== r.botId)]), De(void 0);
  }, ma = (r) => {
    A((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, ia = () => {
    xe?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Kt = tt ? tt.displayName : "分镜导演", Va = new Map(ee.map((r) => [r.botId, r])), Xn = ee.filter(({ state: r }) => r === "working").length, Na = at.mcpServers[0], Ka = X?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ha = ft === "orca_linked_group" ? `${Ie} 位真实 Bot 已连接 · ${Xn} 位工作中 · 默认负责人：${Kt}` : `本地协作模式 · 默认负责人：${Kt}（连接 Orca 后可切换真实团队）`, qn = new Set(T), ra = [...y].reverse().find((r) => !qn.has(r.auditId)), Gn = s.length > 0 || i.length > 0, Xa = ie.length > 0 || m.length > 0 || !!(Ae && Ae.length > 0) || !!(ra && Je), wa = `$${Vt.toFixed(2)}/$${Hi(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: ne,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ft,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: ce,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ie > 0 && M ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ie > 0 && M ? "green" : "muted",
                    title: P ? `${P} · ${ha}` : ha,
                    "aria-label": P ? `${P} · ${ha}` : ha
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": P ? !0 : void 0, title: P ?? Ka, children: P ? `Orca Group · ${P}` : Ka }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": He,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Kt}）`,
                    onClick: () => {
                      const r = !He;
                      Te(), ue(r);
                    },
                    children: [
                      ft === "local_builtin_studio" ? "内置预览 · " : "",
                      w.length,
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
                    className: `ovs-header-icon-btn ${dt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": dt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !dt;
                      Te(), we(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${de ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": de,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !de;
                      Te(), K(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              He && /* @__PURE__ */ t.jsxs(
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
                        Kt,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ft === "orca_linked_group" ? `${Ie} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    w.map((r) => {
                      const x = r.botId === tt?.botId, O = M && r.origin === "orca_real_bot" && en(r) && !r.paused, te = Va.get(r.botId), be = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : O ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": O ? "green" : "muted",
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
                                r.paused ? "暂停" : te ? Cn[te.state] : O ? "在线" : "待命"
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
                                  vt?.(r.botId), ue(!1);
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
              dt && /* @__PURE__ */ t.jsxs(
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
                          we(!1), U?.();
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
                          we(!1), ge?.();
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
                          we(!1), R?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "continue-in-orca-btn",
                        onClick: () => {
                          we(!1), xt?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    Na && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Na.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Na.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              de && /* @__PURE__ */ t.jsxs(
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
                          K(!1), Me("brand-15s-flagship");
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
                          K(!1), Me("tech-unboxing-15s");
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
                          K(!1), Me("mood-color-demo");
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
                          K(!1), C(), Ye((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          wa,
                          "）"
                        ]
                      }
                    ),
                    ye && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          K(!1), ye();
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
        ee.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: w.map(({ botId: r, displayName: x }) => {
          const O = Va.get(r);
          return O && /* @__PURE__ */ t.jsxs("div", { "data-state": O.state, "data-active-chat-id": O.activeChatId, title: O.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Cn[O.state]
            ] }),
            O.activeSummary && /* @__PURE__ */ t.jsx("small", { children: O.activeSummary })
          ] }, r);
        }) }),
        _t,
        /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: je,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Oe.current = !0 : r.scrollTop < Ve.current && (Oe.current = !1), Ve.current = r.scrollTop;
            },
            onClick: Te,
            children: [
              P && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${P}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${P}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              S && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: S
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
              !Xa && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                _t,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Li.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ce ? Ce({ content: r }) : $e(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              ie.map((r) => {
                const x = r.turnTrace, O = x?.actionExecution, te = _?.[r.messageId], be = !!v[r.messageId], Re = x?.state === "working", Ct = x?.activitySteps?.length ? x.activitySteps : x ? Ri(x) : [], pa = [...Ct].reverse().find((se) => se.kind === "tool" && se.state === "running"), qa = [...Ct].reverse().find((se) => se.kind === "assistant_note"), ka = Re && x.agentStatusDetail === "waiting_approval", Ca = Ai(x?.startedAtMs, Re ? Math.max(Tt, x.startedAtMs ?? 0) : x?.completedAtMs), Jn = ka ? "等待确认中" : pa ? `正在执行：${pa.label}` : "思考中", Yn = !Re || r.content !== qa?.label && r.content !== qa?.detail && !(x.orcaChatId && Ct.length && r.content.startsWith("已发送给「"));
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
                            children: Bi[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Jn,
                        Ct.length > 0 && ` · ${Ct.length} 步`,
                        Ca !== void 0 && ` · ${Ca}s`
                      ] }),
                      Ct.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": be,
                            onClick: () => ma(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: be ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: Oi(Ct, Ca) })
                            ]
                          }
                        ),
                        (Re || be) && /* @__PURE__ */ t.jsx(Pi, { messageId: r.messageId, steps: Ct, live: Re })
                      ] }),
                      Yn && (r.senderType === "bot" && (x?.state === "done" || !x) ? Ns(r.content).map((se, Lt) => {
                        if (se.kind === "treatment") {
                          const Ga = (Yt) => {
                            Ce ? Ce({ content: Yt }) : $e(Yt);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Fi,
                            {
                              data: se.data,
                              onStartShoot: (Yt) => Ga(`按视觉方案「${Yt.title}」立即按此开拍执行`),
                              onSwitchLook: (Yt) => Ga(`保留「${Yt.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${Lt}`
                          );
                        }
                        return se.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Di,
                          {
                            data: se.data,
                            defaultScopeTag: Nt,
                            onLoadContactSheetPreview: ct,
                            onSubmitTasteCorrection: lt,
                            onDirectExport: ze
                          },
                          `${r.messageId}_r_${Lt}`
                        ) : /* @__PURE__ */ t.jsx(Ei, { text: se.text }, `${r.messageId}_m_${Lt}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      O && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: O.summaryZh }),
                        O.status === "applied" && z?.(O.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => G?.(r.messageId), children: "撤销" }),
                        O.pendingActions?.some((se) => se.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Q?.(r.messageId), children: "采纳到时间轴" }),
                        O.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          O.skippedCount,
                          " 项：",
                          O.warnings?.at(-1)
                        ] }),
                        O.pendingMediaAuthorizations?.map((se) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (Lt) => {
                              Lt.preventDefault(), he?.(r.messageId, se.requestId, new FormData(Lt.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !he, children: "确认授权并导入时间轴" })
                            ]
                          },
                          se.requestId
                        )),
                        O.pendingActions?.map((se, Lt) => se.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          se.prompt
                        ] }, Lt))
                      ] }),
                      r.senderType === "system" && r.content === us && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: U,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ka && /* @__PURE__ */ t.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        x?.state === "blocked" && V?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => H?.(r.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => xt?.({
                          botId: r.senderId,
                          chatId: r.orcaChatId ?? x?.orcaChatId,
                          environment: x?.orcaChatEnvironment
                        }), children: ka ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      te && /* @__PURE__ */ t.jsxs("div", { role: "error" in te ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in te ? `未能派单到 Orca：${te.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${te.messageId}`,
                        "error" in te && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Jt?.(r), children: "重试" }),
                        "error" in te && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => xt?.(),
                            children: "在 Orca 中查看"
                          }
                        )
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
                          onClick: () => St?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              Ae && Ae.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Ae.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        Ae.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: Ae.map((r, x) => {
                      const O = r.chosenChannel === "local_motion_graphic_ae";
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
                                className: O ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: O ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((te) => aa(te)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                ) ?? null : null, O = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ t.jsx(
                  Ti,
                  {
                    locale: e,
                    card: r,
                    activePlan: O,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: T,
                    activeCompareCandidateId: c,
                    onSelectOption: (te, be, Re) => At?.(te, be, Re),
                    onFreeformReply: (te, be) => jt?.(te, be),
                    onToggleSplitComparePatch: Pt,
                    onToggleAutoApprovePolicy: Ge,
                    onRollbackConflictAudit: Je
                  },
                  r.decisionId
                );
              }) }),
              ra && Je && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ra.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ra.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Je(ra.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Xa && Gn && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = zi(r.authorBotId), O = o === r.patchId;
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
                                onClick: () => st(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${O ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => Be(r.patchId),
                                children: O ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => it(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => rt(r.patchId),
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
                        borderLeftColor: Gt["director-bot"].colorHex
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
                              children: Gt["director-bot"].displayNameZh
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
                            onClick: () => ot(r.clipId, r.takeId),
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
            ref: Fe,
            className: `ovs-composer-dock${et ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: va,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Ee(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Ee(!1);
            },
            onDrop: gt,
            children: [
              Ot && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        f.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        wa
                      ] })
                    ] }),
                    ht && /* @__PURE__ */ t.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((r) => /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${f.runCostCapUsd === r.run ? "aio-btn-active" : ""}`,
                          onClick: () => ht(r.run, r.proj),
                          children: r.label
                        },
                        r.label
                      )),
                      ye && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: ye,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    u.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ t.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: u.slice(-6).map((r) => /* @__PURE__ */ t.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ t.jsxs("span", { className: "aio-ledger-step", children: [
                        aa(r.stepId),
                        " ·",
                        " ",
                        aa(r.providerId)
                      ] }),
                      /* @__PURE__ */ t.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (r.actualCostUsd ?? r.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, r.entryId)) })
                  ]
                }
              ),
              !yt && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Ut,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    nt(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              Pe && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Pe
              ] }),
              pe && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", B], ["BOTS", I]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((O, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${O.botId}`,
                        "data-testid": `mention-option-${O.botId}`,
                        "aria-selected": J[Math.max(ve, 0)]?.botId === O.botId,
                        onMouseDown: (be) => be.preventDefault(),
                        onClick: () => ya(O),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: O.botId === "everyone" ? "👥" : O.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: O.displayName }),
                          O.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      O.botId
                    ))
                  ] }, r))
                }
              ),
              Ze && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: at.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        oe(`${r.command} `), wt(!1);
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
              pt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: at.installedSkills.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${r.skillId}`,
                      onClick: () => {
                        oe(r.triggerPromptZh), It(!1);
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
                We.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: We.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => ut(
                                (x) => x.filter(
                                  (O) => O.attachmentId !== r.attachmentId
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
                Y.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Y.length,
                      "）：",
                      Y[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: ke,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Kt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ae,
                    "aria-autocomplete": "list",
                    "aria-controls": pe ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": pe && ve >= 0 ? `mention-option-${J[ve]?.botId}` : void 0,
                    onChange: (r) => {
                      Ft(r.target.value, r.target.selectionStart), Ne(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Le(x.value, x.selectionStart) : De(void 0);
                    },
                    onKeyDown: xa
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
                            className: "ovs-composer-icon-btn",
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              C(), yt ? bt(yt) : Ut.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${pe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const r = ke.current;
                              if (!r || (r.focus(), pe)) return;
                              C();
                              const { selectionStart: x, selectionEnd: O } = r, te = ae.slice(0, x), be = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), Re = be + ae.slice(O);
                              Et.current = be.length, oe(Re), Le(Re, be.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ze ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const r = !Ze;
                              C(), wt(r);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${pt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const r = !pt;
                              C(), It(r);
                            },
                            children: "✦"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${g === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": g,
                            "aria-pressed": g === "generate_without_asking",
                            title: g === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: ia,
                            children: g === "plan_only" ? "仅计划" : g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        xe && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": g === "plan_only",
                            onClick: () => xe(g === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${Ot ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": Ot,
                            title: `点击展开费用账本（单次上限 $${f.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const r = !Ot;
                              C(), Ye(r);
                            },
                            children: wa
                          }
                        ),
                        Ke ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => St?.(Ke.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-send-btn",
                              "data-testid": "harness-queue-followup-btn",
                              "aria-label": "队列追问",
                              title: "加入追问队列",
                              onClick: () => Rt(!0),
                              children: "↵"
                            }
                          )
                        ] }) : /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn",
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
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Wi(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function Mn(e, n, a, s, i, o, c, h, g) {
  const f = Wi(e) ? e.mediaRef.uri : void 0, u = e?.mediaRef.kind === "image", p = f ? c?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === g ? m?.url : void 0), [y, T] = d.useState(), F = d.useRef(null), X = e ? le(e.sourceRange.startTime) + Math.min(Math.max(0, le(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, q = d.useRef({ sourceTime: X, playing: a, muted: s });
  return q.current = { sourceTime: X, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let P = !0;
    return h(f).then((M) => {
      P && b({ uri: f, url: M, projectFilePath: g });
    }).catch(() => {
    }), () => {
      P = !1;
    };
  }, [f, p, h, g]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const P = document.createElement("canvas");
    P.width = i, P.height = o;
    const M = P.getContext("2d", { willReadFrequently: !0 });
    if (!M) return;
    const D = (_, Y, W) => {
      if (!Y || !W) return;
      const V = Math.min(i / Y, o / W);
      M.fillStyle = "#000", M.fillRect(0, 0, i, o), M.drawImage(_, (i - Y * V) / 2, (o - W * V) / 2, Y * V, W * V), T({ url: N, frame: M.getImageData(0, 0, i, o) });
    };
    if (u) {
      const _ = new Image();
      return _.crossOrigin = "anonymous", _.onload = () => D(_, _.naturalWidth, _.naturalHeight), _.src = N, () => {
        _.onload = null, _.removeAttribute("src");
      };
    }
    const E = document.createElement("video");
    F.current = E, E.playsInline = !0, E.crossOrigin = "anonymous", E.preload = "auto";
    let ie;
    const re = () => {
      !E.seeking && E.readyState >= 2 && D(E, E.videoWidth, E.videoHeight);
    }, S = () => {
      F.current === E && (re(), ie = E.requestVideoFrameCallback(S));
    };
    return E.onloadedmetadata = () => Sn(E, q.current, !0), E.onloadeddata = re, E.onseeked = re, E.requestVideoFrameCallback ? ie = E.requestVideoFrameCallback(S) : E.ontimeupdate = re, E.src = N, () => {
      F.current = null, ie !== void 0 && E.cancelVideoFrameCallback(ie), E.pause(), E.onloadedmetadata = E.onloadeddata = E.onseeked = E.ontimeupdate = null, E.removeAttribute("src"), E.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    F.current && Sn(F.current, q.current);
  }, [N, e?.id, X, a, s]), y?.url === N ? y?.frame : void 0;
}
function Sn(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const Za = 0.25, Ua = 4, Da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], jn = [0.5, 1, 1.5, 2, 3], Xe = 480, qe = 270;
function In(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(Za, Math.min(Ua, e));
  return Math.round(n * 100) / 100;
}
function Tn(e, n) {
  if (n === "in")
    return Da.find((s) => s > e + 1e-4) ?? Ua;
  for (let a = Da.length - 1; a >= 0; a -= 1) {
    const s = Da[a];
    if (s < e - 1e-4)
      return s;
  }
  return Za;
}
function Zi(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Ui(e, n) {
  const a = ba(e.rate), s = ba(n);
  return a.num === s.num && a.den === s.den ? e.value : En(e, n, "nearest").value;
}
function Vi(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Ui(n, s));
  return fs(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Ki(e, n, a) {
  const s = Math.max(0, le(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !zt(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const y = le(N.timelineStart), T = y + Math.max(0.04, le(N.sourceRange.duration));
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
  const o = le(i.timelineStart), c = Math.max(0.04, le(i.sourceRange.duration)), h = o + c;
  if (s < o - 1e-4 || s > h + 1e-4)
    return null;
  const g = e.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, N) => le(b.timelineStart) - le(N.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), p = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= N + 1e-4) {
      const T = Math.max(0.02, Math.min(0.98, y / N)), F = tn(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: T,
        displayNameZh: F.displayNameZh,
        displayNameEn: F.displayNameEn,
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
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), y = h - N;
    if (s >= y - 1e-4 && s <= h + 1e-4) {
      const T = Math.max(0.02, Math.min(0.98, (s - y) / N)), F = tn(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: T,
        displayNameZh: F.displayNameZh,
        displayNameEn: F.displayNameEn,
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
function _n(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Is.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ts(s.data), o = _s.safeParse({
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
function Xi(e, n, a, s) {
  const i = Math.max(0, le(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !zt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = le(u.timelineStart), m = Math.max(0.04, le(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = _n(u);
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
    const f = le(o.timelineStart), u = Math.max(0, i - f), p = Math.min(c.params.durationSec, u);
    return {
      ...c,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (s)
    return null;
  const h = _n(n);
  if (!n || !h)
    return null;
  const g = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function $n(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = bs.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Rs(s.data), o = gs.safeParse({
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
function qi(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !zt(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = an(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = an(n.mathExplainer.templateId);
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
function Gi(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !zt(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = rn(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = rn(n.motion3D.presetId);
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
function Ji(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !zt(c)))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = $n(h);
          if (u)
            return {
              clipId: h.id,
              ...u,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = $n(n);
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
function gr({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: h,
  projectFilePath: g,
  luts: f,
  playhead: u,
  isPlaying: p,
  canUndo: m,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: y,
  splitPositionPct: T,
  comparePatch: F,
  isExpanded: X = !1,
  onToggleExpand: q,
  onImportMedia: P,
  onOpenProject: M,
  onGenerateFirstShot: D,
  onTogglePlay: E,
  onUndo: ie,
  onRedo: re,
  onToggleCursorsHidden: S,
  onToggleSplitCompare: _,
  onChangeSplitPosition: Y
}) {
  const W = s?.enabled && !a.tracks.some((v) => !zt(v) && v.clips.some((A) => A.id === s.id)) ? s : null, [V, H] = d.useState("16:9"), [z, G] = d.useState(!1), [Q, he] = d.useState("fit"), [ee, fe] = d.useState(1), [me, _e] = d.useState({
    x: 0,
    y: 0
  }), [vt, R] = d.useState(!1), [U, ge] = d.useState({ width: 0, height: 0 }), xt = d.useRef(null), Jt = d.useRef(null), yt = d.useRef(null), Ht = d.useRef(null), Ce = d.useRef(null), St = d.useRef(null), $t = d.useRef(null), Me = d.useRef(null), $e = d.useRef(null), st = d.useRef(null), [it, rt] = d.useState(!1);
  d.useEffect(() => {
    const v = xt.current;
    if (!v) return;
    (() => {
      const ce = v.getBoundingClientRect();
      if (ce.width > 0 && ce.height > 0) {
        const Fe = Math.floor(ce.width), je = Math.floor(ce.height);
        ge(
          (Oe) => Oe.width === Fe && Oe.height === je ? Oe : { width: Fe, height: je }
        );
      }
    })();
    let ne = null;
    return typeof ResizeObserver < "u" && (ne = new ResizeObserver((ce) => {
      const Fe = ce[0];
      if (!Fe) return;
      const je = Math.floor(Fe.contentRect.width), Oe = Math.floor(Fe.contentRect.height);
      je > 0 && Oe > 0 && ge(
        (Ve) => Ve.width === je && Ve.height === Oe ? Ve : { width: je, height: Oe }
      );
    }), ne.observe(v)), () => {
      ne?.disconnect();
    };
  }, []);
  const Be = d.useMemo(() => {
    if (U.width <= 0 || U.height <= 0) return null;
    const v = Zi(V), A = Math.max(1, U.width - 4), ne = Math.max(1, U.height - 4), ce = Math.max(1, Math.floor(Math.min(A, ne * v))), Fe = Math.max(1, Math.floor(ce / v));
    return { width: ce, height: Fe };
  }, [U.width, U.height, V]), ot = Q === "fit" ? 1 : ee, xe = Q === "custom" && ee > 1, ht = d.useMemo(() => {
    if (!xe) return { maxX: 0, maxY: 0 };
    const v = Be?.width ?? Xe, A = Be?.height ?? qe, ne = U.width > 0 ? U.width : v, ce = U.height > 0 ? U.height : A;
    return {
      maxX: Math.max(0, Math.round((v * ee - ne) / 2)),
      maxY: Math.max(0, Math.round((A * ee - ce) / 2))
    };
  }, [xe, Be, U.width, U.height, ee]), At = d.useCallback(
    (v, A) => ({
      x: Math.max(-ht.maxX, Math.min(ht.maxX, Math.round(v))),
      y: Math.max(-ht.maxY, Math.min(ht.maxY, Math.round(A)))
    }),
    [ht.maxX, ht.maxY]
  ), jt = d.useMemo(
    () => xe ? At(me.x, me.y) : { x: 0, y: 0 },
    [xe, At, me.x, me.y]
  ), Pt = d.useCallback(() => {
    he("fit"), fe(1), _e({ x: 0, y: 0 });
  }, []), Ge = d.useCallback((v) => {
    const A = In(v);
    he("custom"), fe(A), A <= 1 && _e({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const v = xt.current;
    if (!v) return;
    const A = (ne) => {
      if (!(ne.ctrlKey || ne.metaKey)) return;
      ne.preventDefault();
      const ce = ne.deltaY < 0 ? 1.2 : 1 / 1.2;
      he("custom"), fe((Fe) => {
        const je = In(Fe * ce);
        return je <= 1 && _e({ x: 0, y: 0 }), je;
      });
    };
    return v.addEventListener("wheel", A, { passive: !1 }), () => {
      v.removeEventListener("wheel", A);
    };
  }, []), d.useEffect(() => () => {
    Me.current?.(), Me.current = null;
  }, []);
  const Je = d.useMemo(() => ga(f), [f]), Ae = d.useMemo(
    () => Vi(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), ye = d.useMemo(
    () => Ki(a, W, u),
    [a, W, u]
  ), Nt = Math.max(2, Ae.reduce((v, A) => v + A.text.split(/\r?\n/).length, 0)), ct = le(u), lt = (v) => v ? a.tracks.filter(zt).flatMap((A) => A.clips).find((A) => A.id === v && A.enabled) : void 0, ze = a.tracks.filter((v) => v.kind === "video" && zt(v)).reverse().flatMap((v) => v.clips).find((v) => {
    const A = ct - le(v.timelineStart);
    return hs(v) && A >= 0 && A < le(v.sourceRange.duration);
  }), ae = i && !p ? W : ze, oe = !!ae, dt = ye?.blendOptions, we = ae && (ae.id === dt?.fromSeed || ae.id === dt?.toSeed) ? dt : void 0, de = we ? lt(ae?.id === we.fromSeed ? we.toSeed : we.fromSeed) : void 0, K = Mn(
    ae,
    ae ? ct - le(ae.timelineStart) : 0,
    p,
    !1,
    Xe,
    qe,
    c,
    h,
    g
  ), He = ye?.transition.durationSec ?? 0, ue = de ? le(de.sourceRange.duration) : 0, Ot = (de?.id === we?.fromSeed ? ue - He : 0) + He * (we?.progress ?? 0), Ye = Mn(
    de?.id !== ae?.id ? de : null,
    Ot,
    !1,
    !0,
    Xe,
    qe,
    c,
    h,
    g
  ), We = d.useMemo(() => ({
    ...ae ? { [ae.id]: K ?? Ra(ae, Xe, qe) } : {},
    ...de ? { [de.id]: Ye ?? Ra(de, Xe, qe) } : {}
  }), [ae, K, de, Ye]), ut = !!(Fn(ae?.id, We, we) || ae?.metadata?.storyboard === !0), Pe = d.useMemo(
    () => Xi(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), Qe = d.useMemo(
    () => Gi(a, W, u, p),
    [a, W, u, p]
  ), et = d.useMemo(
    () => qi(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), Ee = d.useMemo(
    () => Ji(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), Ze = d.useMemo(() => {
    if (!y || !o)
      return null;
    const v = F ?? {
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
      const A = ps(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: A.nodeGraphs.find((ce) => ce.id === o.id) ?? A.nodeGraphs[0] ?? o,
        luts: ga(A.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Je,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, F, a, Je]);
  d.useEffect(() => {
    let v = !1;
    const A = cn(), ne = cn();
    return St.current = A, $t.current = ne, Promise.all([
      A.initialize(yt.current),
      ne.initialize(Ce.current)
    ]).then(() => {
      v || rt(!0);
    }), () => {
      v = !0, A.dispose(), ne.dispose(), St.current = null, $t.current = null;
    };
  }, []), d.useEffect(() => {
    const v = a.nodeGraphs.find((ne) => ne.id === ae?.nodeGraphId) ?? o;
    !it || !v || !ut || !on(v)?.ok || (ln({
      graph: v,
      luts: Je,
      activeClip: ae ?? null,
      width: Xe,
      height: qe,
      renderer: St.current ?? void 0,
      transitionBlend: we,
      decodedFrames: We
    }), y && Ze && Ce.current && ($t.current?.attachFallbackCanvas(Ce.current), on(Ze.graph)?.ok && ln({
      graph: Ze.graph,
      luts: Ze.luts,
      activeClip: ae ?? null,
      width: Xe,
      height: qe,
      renderer: $t.current ?? void 0,
      transitionBlend: we,
      decodedFrames: We
    })));
  }, [
    it,
    ut,
    o,
    Je,
    ae,
    a.nodeGraphs,
    We,
    u,
    y,
    Ze,
    we
  ]), d.useEffect(() => {
    const v = Ht.current;
    if (!v) return;
    const A = v.getContext("2d");
    if (!A) return;
    if (et) {
      const ce = $s({
        scene: et.scene,
        timeSec: et.localTimeSec,
        width: Xe,
        height: qe
      });
      fa(A, ce);
      return;
    }
    if (Qe) {
      const ce = Es({
        scene: Qe.scene,
        timeSec: Qe.localTimeSec,
        width: Xe,
        height: qe
      });
      fa(A, ce);
      return;
    }
    if (Ee) {
      const ce = Ds({
        templateId: Ee.templateId,
        timeSec: Ee.localTimeSec,
        params: Ee.params,
        width: Xe,
        height: qe
      });
      fa(A, ce);
      return;
    }
    if (!Pe) {
      A.clearRect(0, 0, Xe, qe);
      return;
    }
    const ne = Fs({
      templateId: Pe.templateId,
      timeSec: Pe.localTimeSec,
      params: Pe.params,
      width: Xe,
      height: qe
    });
    fa(A, ne);
  }, [et, Qe, Ee, Pe]);
  const wt = (v) => {
    const A = Jt.current;
    if (!A) return;
    const ne = A.getBoundingClientRect();
    if (ne.width <= 0) return;
    const ce = Math.round(
      Math.max(0, Math.min(100, (v - ne.left) / ne.width * 100))
    );
    Y(ce);
  }, pt = (v) => {
    if (v.stopPropagation(), v.preventDefault(), st.current = v.pointerId, G(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    wt(v.clientX);
  }, It = (v) => {
    z && (st.current !== null && typeof v.pointerId == "number" && v.pointerId !== st.current || (v.stopPropagation(), wt(v.clientX)));
  }, Ue = (v) => {
    if (z && !(st.current !== null && typeof v.pointerId == "number" && v.pointerId !== st.current) && (v.stopPropagation(), st.current = null, G(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, De = (v) => {
    if (!xe || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), Me.current?.(), Me.current = null;
    const A = v.currentTarget, ne = v.pointerId;
    if ($e.current = ne, typeof A.setPointerCapture == "function")
      try {
        A.setPointerCapture(ne);
      } catch {
      }
    const ce = v.clientX, Fe = v.clientY, je = jt.x, Oe = jt.y, Ve = (kt) => {
      const ke = kt;
      if ($e.current !== null && typeof ke.pointerId == "number" && ke.pointerId !== $e.current || !Number.isFinite(ke.clientX) || !Number.isFinite(ke.clientY))
        return;
      const Ut = ke.clientX - ce, Vt = ke.clientY - Fe;
      _e(At(je + Ut, Oe + Vt));
    }, Dt = () => {
      if ($e.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ve), window.removeEventListener("pointerup", Tt), window.removeEventListener("pointercancel", Tt), window.removeEventListener("blur", Tt)), typeof A.releasePointerCapture == "function")
        try {
          A.releasePointerCapture(ne);
        } catch {
        }
    }, Tt = (kt) => {
      kt.type !== "blur" && $e.current !== null && typeof kt.pointerId == "number" && kt.pointerId !== $e.current || (Me.current = null, Dt(), R(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ve), window.addEventListener("pointerup", Tt), window.addEventListener("pointercancel", Tt), window.addEventListener("blur", Tt)), Me.current = Dt, R(!0);
  }, ve = Math.max(0, Math.min(100, T)), Se = Rn(a).length, Wt = Q === "custom" && jn.some((v) => Math.abs(v - ee) < 1e-4), Zt = Q === "fit" ? "fit" : String(ee), Et = {
    ...Be ? {
      width: `${Be.width}px`,
      height: `${Be.height}px`
    } : {},
    ...Q === "custom" ? {
      transform: `translate3d(${jt.x}px, ${jt.y}px, 0) scale(${ot})`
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
                  disabled: Q === "custom" && ee <= Za,
                  onClick: () => Ge(Tn(ot, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Zt,
                  onChange: (v) => {
                    const A = v.target.value;
                    A === "fit" ? Pt() : Ge(Number(A));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    Q === "custom" && !Wt && /* @__PURE__ */ t.jsxs("option", { value: String(ee), children: [
                      Math.round(ee * 100),
                      "%"
                    ] }),
                    jn.map((v) => /* @__PURE__ */ t.jsxs("option", { value: String(v), children: [
                      Math.round(v * 100),
                      "%"
                    ] }, v))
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
                  disabled: Q === "custom" && ee >= Ua,
                  onClick: () => Ge(Tn(ot, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${Q === "fit" ? "aio-btn-active" : ""}`,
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
                onClick: S,
                children: N ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": X,
                title: X ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => q?.(),
                children: X ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Se && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => P?.(),
            children: [
              "含未绑定占位分镜 (",
              Se,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: xt,
              className: `aio-viewport-stage-box ${xe ? "aio-viewport-pannable" : ""} ${vt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Jt,
                  className: `aio-viewport-frame aio-aspect-${V.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": Q,
                  "data-preview-zoom-scale": ot.toFixed(2),
                  "data-preview-pan-x": String(jt.x),
                  "data-preview-pan-y": String(jt.y),
                  style: Et,
                  onDragOver: (v) => {
                    !oe && P && v.dataTransfer.types.includes("Files") && v.preventDefault();
                  },
                  onDrop: (v) => {
                    !oe && P && v.dataTransfer.files.length && (v.preventDefault(), P(Array.from(v.dataTransfer.files)));
                  },
                  onPointerDown: De,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Pt();
                  },
                  children: [
                    !oe && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !P,
                            onClick: () => P?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: D, children: "AI 生成首镜" }),
                        M && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: M, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    oe && !ut && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ae?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: yt,
                        width: Xe,
                        height: qe,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ae?.metadata?.storyboard === !0 ? ae.name : void 0,
                        "data-decoded-media": K ? "true" : void 0,
                        "data-active-transition-preset": ye?.transition.presetId ?? "",
                        hidden: !ut,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Ht,
                        width: Xe,
                        height: qe,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Pe?.templateId ?? "",
                        "data-motion-window-mode": Pe?.mode ?? "",
                        hidden: !oe,
                        "aria-hidden": "true"
                      }
                    ),
                    oe && ye && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${ye.displayNameZh} ${Math.round(ye.progress * 100)}%` : `Transition · ${ye.displayNameEn} ${Math.round(ye.progress * 100)}%`
                      }
                    ),
                    oe && !ye && et && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${et.titleZh}` : `Math Motion · ${et.titleEn}`
                      }
                    ),
                    oe && !ye && !et && Qe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${Qe.titleZh}` : `3D · ${Qe.titleEn}`
                      }
                    ),
                    oe && !ye && !et && !Qe && Ee && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${Ee.titleZh}` : `Motion Canvas · ${Ee.titleEn}`
                      }
                    ),
                    oe && !ye && !et && !Qe && !Ee && Pe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${Pe.nameZh}` : `Motion · ${Pe.nameEn}`
                      }
                    ),
                    oe && Ae.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Nt > 2 ? {
                          WebkitLineClamp: Nt,
                          fontSize: `${10.5 / Nt}cqh`
                        } : void 0, children: Ae.map((v, A) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: v.style && /^#[0-9a-f]{6}$/i.test(v.style.color) ? v.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: [
                              A > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              v.text
                            ]
                          },
                          v.id
                        )) })
                      }
                    ),
                    oe && y && /* @__PURE__ */ t.jsxs(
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
                                  ref: Ce,
                                  width: Xe,
                                  height: qe,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !ut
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
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: pt,
                              onPointerMove: It,
                              onPointerUp: Ue,
                              onPointerCancel: Ue,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), Y(Math.max(0, ve - 5))) : v.key === "ArrowRight" && (v.preventDefault(), Y(Math.min(100, ve + 5)));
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
          oe && y && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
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
                onChange: (v) => Y(Number(v.target.value))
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
                onClick: ie,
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
                onClick: E,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ua(u) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${V === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => H(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
const Yi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function vr({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: h, openSettings: g, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), T = d.useRef(null);
  d.useEffect(() => {
    f && T.current?.focus();
  }, [f]);
  const [F, X] = d.useState(5), [q, P] = d.useState("480p"), [M, D] = d.useState("16:9"), [E, ie] = d.useState(!1), [re, S] = d.useState({}), [_, Y] = d.useState(), [W, V] = d.useState(!1), [H, z] = d.useState(), G = e.modelPoolConfig ?? vs, Q = d.useMemo(() => xs(G.customFalEndpoints).filter((R) => R.modality === "video" && G.enabledModelIds.includes(R.modelId)), [G]), he = n?.id ?? "new-shot", ee = d.useMemo(() => {
    const R = m.filter((ge) => Q.some((xt) => xt.modelId === ge)), U = (ge) => re[ge]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: he,
      prompt: N.trim(),
      endpointIds: (R.length ? R : Q.slice(0, 1).map((ge) => ge.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: F,
      resolution: q,
      aspectRatio: M,
      audio: E,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: U("referenceImageUrls"),
      referenceVideoUrls: U("referenceVideoUrls"),
      referenceAudioUrls: U("referenceAudioUrls")
    };
  }, [N, Q, m, u, he, e.id, F, q, M, E, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !ee.prompt || !ee.endpointIds.length || !ee.durationSec || ee.durationSec < 2 || ee.durationSec > 45) return;
    let R = !0;
    const U = setTimeout(() => {
      i(ee).then((ge) => {
        R && Y({ request: ee, quote: ge });
      }).catch(() => {
        R && Y({ request: ee, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      R = !1, clearTimeout(U);
    };
  }, [a, s, i, ee, e.costLedger, e.budgetGuard]);
  const fe = _?.request === ee ? _.quote : void 0, me = fe?.ok ? fe.reservedCostUsd : fe?.estimatedCostUsd, _e = e.tracks.filter((R) => R.kind === "take-candidates").flatMap((R) => R.clips.flatMap((U) => U.takes.filter((ge) => ge.mediaRef.metadata?.gatewayProviderId === "fal").map((ge) => ({ carrier: U, take: ge })))), vt = async () => {
    if (!(W || !fe?.ok)) {
      V(!0), z(void 0);
      try {
        z(await o({ ...ee, confirmedMaxCostUsd: fe.reservedCostUsd }));
      } catch {
        z({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        V(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: T, value: N, maxLength: 4e3, disabled: W, onChange: (R) => y(R.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: W, children: [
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
            onChange: (R) => b(Array.from(R.target.selectedOptions, (U) => U.value).slice(0, 3)),
            children: [
              !Q.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              Q.map((R) => /* @__PURE__ */ t.jsx("option", { value: R.modelId, children: R.displayName }, R.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: F, onChange: (R) => X(Number(R.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: q, onChange: (R) => P(nn.parse(R.target.value)), children: nn.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: M, onChange: (R) => D(sn.parse(R.target.value)), children: sn.options.map((R) => /* @__PURE__ */ t.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: E, onChange: (R) => ie(R.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Yi.map(([R, U]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          U,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[R] ?? "",
              placeholder: R.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ge) => S({ ...re, [R]: ge.target.value })
            }
          )
        ] }, R))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        me !== void 0 && `预占 $${me.toFixed(2)} · `,
        fe?.ok ? "预算充足" : fe?.messageZh ?? "填写生成参数后显示预算与费用。",
        fe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void vt(), disabled: !fe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (W || H) && /* @__PURE__ */ t.jsx("p", { role: "status", children: W ? "正在生成并下载候选镜头…" : H?.messageZh }),
    H?.lanes?.filter((R) => !R.ok).map((R) => /* @__PURE__ */ t.jsxs("small", { children: [
      R.endpointId,
      "：",
      R.errorMessage ?? "生成失败"
    ] }, R.endpointId)),
    _e.map(({ carrier: R, take: U }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: U.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => h(R.id, U.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(U.id), children: "采用到主轨 V1" })
    ] }, U.id))
  ] });
}
export {
  hr as A,
  dr as B,
  vr as F,
  pr as M,
  Ti as N,
  gr as P,
  ir as S,
  Fi as V,
  rr as a,
  Ia as b,
  As as c,
  lr as d,
  dn as e,
  or as f,
  ga as g,
  ur as h,
  Ls as i,
  On as j,
  br as k,
  mr as l,
  cr as m,
  fr as n,
  Di as o,
  nr as p,
  Ki as q,
  ln as r,
  _n as s,
  sr as u
};
