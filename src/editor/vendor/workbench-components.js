/* Bundled offline from IcestoneTech/video-studio-core@a7c3f19f6676e369045960b2a35085f3d104ea99 (@ovs/workbench-ui) */
import { r as u, j as t } from "./react-vendor.js";
import { Y as Da, B as ce, Z as nn, y as hn, o as di, u as ui, createRationalTime as Nt, D as Is, w as Ha, _ as ea, $ as mi, a0 as hi, createTimeRange as qn, a1 as Wa, a2 as Kn, a3 as Xn, a4 as pi, a5 as fi, a6 as bi, a7 as gi, a8 as Gn, a9 as vi, BROADCAST_MENTION_ALIASES as xi, aa as yi, ab as Ni, ac as ki, isBuiltinDirectorSkillId as Jn, ad as wi, z as _t, E as Yn, ae as Ci, af as Mi, ag as Si, getMathExplainerTemplate as Qn, e as ji, d as Ii, ah as Ti, ai as $i, H as es, i as ts } from "./core-schema.js";
import { A as Ei, s as _i, C as Di, a as Ri, b as Fi, c as Ai, M as Pi } from "./workbench-modals.js";
import { c as Bi, a as Oi, e as Ts, N as Li, r as sn, C as zi, b as rn, W as Hi, p as Wi, d as Zi, g as Ui, f as Vi, h as qi, i as za, j as Ki, k as Xi, l as Gi, m as as, n as Ji } from "./ovs-engines.js";
const Yi = Bi();
function Za(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...Yi])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function ns(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Ts(e) };
  } catch (n) {
    return n instanceof Li ? {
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
function ss() {
  return new Hi();
}
function To(e) {
  return Wi(e);
}
function $s(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function pn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = Oi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const d = n * 0.075, g = n - 2 * d, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(d, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Da(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, d, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const h = m.length - 1, b = m[h] + p;
    if (o.measureText(b).width <= g) m[h] = b;
    else if (h === 0 && m[h] && o.measureText(p).width <= g) m.push(p.trimStart());
    else {
      let y = m[h].trimEnd();
      for (; y.includes(" ") && o.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const x = Array.from(new Intl.Segmenter().segment(y || b.trimEnd()), (w) => w.segment);
      for (; x.length && o.measureText(x.join("") + "…").width > g; ) x.pop();
      m[h] = x.join("") + "…";
      break;
    }
  }
  return m.forEach((p, h) => o.fillText(p, d, a * (0.25 + h * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", d, a * (0.26 + m.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function is(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = $s(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : pn(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: Za(e.luts) };
    return e.renderer?.renderFrame(g) ?? sn(g, e.capability);
  }
  if (!i)
    return {
      frame: rn(n, a, [10, 14, 24, 255]),
      plan: Ts(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? zi,
      renderTimeMs: 0
    };
  const { source: c } = i, d = Za(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : rn(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : rn(n, a, [10, 14, 24, 255]), m = e.graph.nodes.find((h) => h.kind === "output"), p = m ? e.graph.edges.find((h) => h.toNodeId === m.id) : void 0;
    if (m && p) {
      const h = {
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
            position: { x: m.position.x - 120, y: m.position.y },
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
            toNodeId: m.id,
            toPort: p.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: h,
        sourceFrame: g,
        secondarySources: { secondary: f },
        luts: d
      }) : sn(
        {
          graph: h,
          sourceFrame: g,
          secondarySources: { secondary: f },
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
  }) : sn(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: d
    },
    e.capability
  );
}
function Es(e) {
  return hn(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function $o(e, n) {
  const [a, s] = u.useState();
  u.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let d = !0;
    const g = hn(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") f.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        f.add(m.id);
      }
    })).then(() => {
      d && s({ project: e, ids: f });
    }), () => {
      d = !1;
    };
  }, [e, n]);
  const { video: i, all: o } = hn(e.tracks), c = n && a?.project === e ? o.filter((d) => a.ids.has(d.id)) : Es(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Eo = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let yn = null;
function Nn(e, n = {}) {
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
function Qi(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, h) => p + h.clips.length,
    0
  ), d = e.tracks.reduce((p, h) => p + h.clips.length, 0);
  if (n === "otio") {
    const p = rs(e, "otio", a);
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
    const p = rs(e, "fcpxml", a);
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
  const g = Nn(e, a.localRender), f = a.alphaMode ?? "none", m = a.outputDir ?? ".work/renders";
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
        outputDir: m,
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
function on(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : yn;
  if (!s)
    return Qi(e, n, a);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const p = s.serializeProjectToOtio(e, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), h = s.validateOtioDocument(p.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: p.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: p.warnings,
      metrics: [
        { label: "Tracks", value: String(h.summary.trackCount) },
        { label: "Clips", value: String(h.summary.clipCount) },
        { label: "Gaps", value: String(h.summary.gapCount) },
        { label: "Markers", value: String(h.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = s.exportProjectToFcpxml(e, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), h = s.validateFcpxmlDocument(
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
      validationValid: h.valid,
      validationIssues: h.issues.map((b) => `${b.path}: ${b.message}`),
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
  let d = a.overlayAssets;
  if (!d && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(e, o, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (d = p);
  }
  const g = d !== void 0 && Object.keys(d).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: d } : {},
    ...a.overlayFpsMap && Object.keys(a.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: a.overlayFpsMap } : {}
  }), m = [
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
    content: m.join(`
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
async function _o(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return on(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : yn, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : Nn(e, a.localRender), o = a.outputDir ?? ".work/renders", d = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return on(e, n, {
      ...a,
      overlayAssets: d
    });
  }
  return on(e, n, a);
}
function rs(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return nn.parse({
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
    return nn.parse({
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
  const o = a.provider !== void 0 ? a.provider : yn, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : Nn(e, a.localRender);
  return nn.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const ma = 0.25, ha = 8, cn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function er(e, n) {
  const a = Ha(e), s = Ha(n);
  return a.num === s.num && a.den === s.den;
}
function fn(e, n) {
  return er(e.rate, n) ? { value: e.value, rate: n } : Is(e, n, "nearest");
}
function Do(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Wt(e, n) {
  return fn(e.sourceRange.duration, n).value;
}
function tr(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const d = c.timelineStart.value + Wt(c, a);
      d > i && (i = d);
    }
  return Math.max(s, i);
}
function os(e, n) {
  if (n === "in")
    return cn.find((s) => s > e + 1e-6) ?? ha;
  for (let a = cn.length - 1; a >= 0; a--) {
    const s = cn[a];
    if (s < e - 1e-6)
      return s;
  }
  return ma;
}
function ar(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = fn(i.time, n);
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
        const o = fn(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || di(c.time, o) > 0) continue;
          const d = ui(i.timelineStart, c.time, n);
          d.value >= 0 && a.push({
            id: c.id,
            frame: d.value,
            time: d,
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
function nr(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (h) => d >= h && d % h === 0
  ), f = g ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let p = -1;
  for (let h = 0; h <= s; h += d) {
    h !== p && (m.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: Da(Nt(h, n)),
      isMajor: !0
    }), p = h);
    for (let b = 1; b < f; b += 1) {
      const y = g ? h + d / g * b : h + Math.round(d * b / f);
      y <= p || y >= h + d || y > s || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), p = y);
    }
  }
  return m;
}
function sr(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * d);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const ir = 220, cs = 750, ls = 864e5, ds = 9e4, us = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], pa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], ln = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function kn(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function rr(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function _s(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Ds(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function or(e, n) {
  if (Ds(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : us[kn(e) % us.length];
}
function ms(e) {
  return Ds(e) ? ea[e].colorHex : pa[kn(e) % pa.length];
}
const cr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, lr = {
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
}, dr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), ur = /* @__PURE__ */ new Set([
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
function mr(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || ur.has(a))
    return null;
  const s = n ? cr.exec(n) : null, i = s ? s[1] : null, o = lr[a];
  if (o)
    return i ?? o;
  if (!dr.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function bn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function hr(e, n, a) {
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
    return bn(o, 16);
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
function pr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => _s(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = kn(o.botId) % pa.length;
    let d = o.colorHex;
    for (let g = 0; g < pa.length; g++) {
      const f = pa[(c + g) % pa.length];
      if (!a.has(f)) {
        d = f;
        break;
      }
    }
    a.add(d), s.set(o.botId, d);
  }
  return e.map((o) => {
    const c = s.get(o.botId) ?? o.colorHex;
    return c === o.colorHex ? o : { ...o, colorHex: c };
  });
}
function fr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function br(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${fr(a.botId)}`
  });
}
function Ea(e) {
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
      (o, c) => _s(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let d = o + 1; d < s.length; d++) {
        const g = e[s[d]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const d = ln[c % ln.length], g = Math.floor(c / ln.length), f = Math.min(0.92, Math.max(0.08, d.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return br(pr(a));
}
const gr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function gn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function vr(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return gn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const d = gr[e] ?? { x: 480 + n * 90, y: 260 };
  return gn(d.x + (o - 0.5) * 90, d.y + (c - 0.5) * 40, a, s);
}
function xr(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const d = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, p = g.left - d.left + g.width * f, h = g.top - d.top + g.height * m;
        return gn(p, h, s, i);
      }
    }
  }
  return vr(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function Rs(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function yr(e, n, a) {
  const s = Ea(
    e.filter((f) => Rs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, d = Math.max(24, c - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const m = s[f];
    let { x: p, y: h } = xr(n, m, f, o, c);
    for (let b = 0; b < 6 && g.some(
      (w) => Math.abs(w.point.x - p) < 156 && Math.abs(w.point.y - h) < 42
    ); b++) {
      const x = p + 164;
      x <= Math.max(40, o - 200) ? p = x : (p = Math.max(12, p - 164), h = Math.min(d, Math.max(12, h + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: p, y: h } });
  }
  return g;
}
function Ro(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Ea(a);
  if (a.length === 0) return Ea(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Ea(Array.from(i.values()));
}
function Nr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Fo(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const h of p.clips)
      c.set(h.id, h);
  const d = Nr(n.tracks);
  for (const p of n.tracks) {
    const h = o.get(p.id), b = d.get(p.id) ?? "V1", y = `track:${b}`;
    h || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: y,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const x of p.clips) {
      const w = c.get(x.id);
      if (p.kind === "subtitle") {
        const E = new Map(
          (w?.subtitleCues ?? []).map((S) => [S.id, S])
        );
        for (const S of x.subtitleCues) {
          const z = E.get(S.id);
          (!w || !z || S.text !== z.text || JSON.stringify(S.range) !== JSON.stringify(z.range)) && (s[S.id] = i++, a.push({
            targetId: S.id,
            targetAnchor: `clip:${S.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!w) {
        s[x.id] = i++;
        const E = bn(x.name, 10);
        p.kind === "audio" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${E}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${E}`
        }) : a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${E}`
        });
        continue;
      }
      const _ = JSON.stringify(x.transitionIn) !== JSON.stringify(w.transitionIn) || JSON.stringify(x.transitionOut) !== JSON.stringify(w.transitionOut), D = JSON.stringify(x.motion3D) !== JSON.stringify(w.motion3D) || JSON.stringify(x.metadata?.commercialMotion) !== JSON.stringify(w.metadata?.commercialMotion), H = JSON.stringify(x.timelineStart) !== JSON.stringify(w.timelineStart) || JSON.stringify(x.sourceRange) !== JSON.stringify(w.sourceRange);
      (_ || D || H) && (s[x.id] = i++, a.push({
        targetId: x.id,
        targetAnchor: `clip:${x.id}`,
        role: _ || D ? "edit-export-bot" : "director-bot",
        actionBubbleZh: _ ? "添加转场动效" : D ? "应用动效参数" : `调整 ${bn(x.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const p of e.nodeGraphs)
    for (const h of p.nodes)
      (h.kind === "color_grade" || h.kind === "lut_3d") && g.set(`${p.id}:${h.id}`, h.params);
  let f = !1, m = "更新调色";
  for (const p of n.nodeGraphs)
    for (const h of p.nodes) {
      if (h.kind !== "color_grade" && h.kind !== "lut_3d") continue;
      const b = g.get(`${p.id}:${h.id}`);
      if (JSON.stringify(b) !== JSON.stringify(h.params) && (f = !0, h.kind === "color_grade")) {
        const y = Number(h.params.temperature ?? 0), x = Number(b?.temperature ?? 0);
        y > x ? m = "应用暖色调" : y < x ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return f && (s["zone:pro_inspector"] = i++, a.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: m
  })), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && a.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), a.length === 0 ? null : { steps: a, enteringTargets: s };
}
function hs(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : ea[n].displayNameZh;
}
class Ao {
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
    const a = n.phase === "stepping" ? ir : cs;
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
    for (const [c, d] of a.entries()) {
      const g = s.get(c);
      if (g && g.state !== "working") continue;
      const f = d.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], p = d.turnTrace?.toolCalls ?? [], h = [...m].reverse().find((se) => se.kind === "tool" && se.state === "running"), b = [...p].reverse().find((se) => se.status === "running");
      if (!h && !b) continue;
      const y = h?.toolName ?? b?.toolName, x = h?.label ?? h?.detail ?? b?.outputSummary ?? b?.argsPreview, w = mr(y, x);
      if (!w) continue;
      const _ = rr(d);
      if (_ === void 0) continue;
      const D = Math.min(_, n);
      if (!g && n - D > ds) continue;
      const H = i.get(c), E = H ? `${H.role ?? ""} ${H.displayName}` : void 0, S = or(c, E), z = g?.state === "working";
      o.push({
        botId: c,
        role: S,
        displayNameZh: hs(
          c,
          S,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: ms(c),
        status: "working",
        targetAnchor: w,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: hr(x, S, y),
        updatedAtIso: z ? new Date(n).toISOString() : new Date(D).toISOString(),
        ttlMs: z ? ls : ds
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, d = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const h = a.steps[p];
      f.set(h.role, h);
    }
    const m = [];
    for (const [p, h] of f.entries()) {
      const b = !!c && c !== "bot" && (p === g || f.size === 1), y = b ? c : p, x = hs(
        y,
        p,
        b ? a.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: y,
        role: p,
        displayNameZh: x,
        colorHex: ms(y),
        status: "working",
        targetAnchor: h.targetAnchor,
        relativeOffset: h.role === s.role && h.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: h.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? cs : ls
      });
    }
    return m;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = Ea(Array.from(o.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = c, this.cachedEnteringTargets = d, a && g && this.onChange();
  }
}
const Fs = "ovs.workbench.layout.v1", As = 356, Yt = 304, kr = 580, Ps = 312, Qt = 240, wr = 540, Bs = 260, dn = 168, Cr = 52, _a = 8, Os = 42, Mr = 360, Sr = 260, jr = 300, Ls = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ot(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function zs(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Ir(e, n, a) {
  const s = (n ? _a : 0) + (a ? _a : 0), c = (n ? Yt : 0) + (a ? Qt : Os) + s, d = Math.min(
    Mr,
    Math.max(Sr, e - c)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function un(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, d = s?.rightDrawerOpen ?? !0, g = (c ? _a : 0) + (d ? _a : 0), f = Ir(
    i,
    c,
    d
  ), m = Math.max(
    180,
    Math.min(kr, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(wr, Math.floor(i * 0.4))
  );
  let h, b, y, x, w, _;
  if (c && d) {
    const O = Math.max(
      0,
      Math.floor(i - g - f)
    ), te = Math.min(Yt, m), F = Math.min(Qt, p);
    h = ot(a.leftHubWidth, te, m), b = ot(
      a.rightDrawerWidth,
      F,
      p
    );
    let V = h + b - O;
    if (V > 0) {
      const R = Math.max(0, b - F), L = Math.min(V, R);
      b -= L, V -= L;
    }
    if (V > 0) {
      const R = Math.max(0, h - te), L = Math.min(V, R);
      h -= L, V -= L;
    }
    if (V > 0) {
      const R = Math.min(V, Math.max(0, b - 160));
      b -= R, V -= R;
    }
    if (V > 0) {
      const R = Math.min(V, Math.max(0, h - 180));
      h -= R, V -= R;
    }
    if (V > 0) {
      const R = Math.min(V, b);
      b -= R, V -= R, h = Math.max(0, h - V);
    }
    const X = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), k = Math.max(
      0,
      Math.floor(i - h - g - f)
    );
    x = Math.max(h, Math.min(m, X)), y = Math.min(Yt, x), _ = Math.max(b, Math.min(p, k)), w = Math.min(Qt, _);
  } else if (c) {
    const O = Math.max(
      0,
      Math.floor(
        i - Os - g - f
      )
    );
    x = Math.max(
      Math.min(Yt, O),
      Math.min(m, O)
    ), y = Math.min(Yt, x), h = ot(a.leftHubWidth, y, x), _ = p, w = Math.min(Qt, _), b = ot(a.rightDrawerWidth, w, _);
  } else if (d) {
    const O = Math.max(
      0,
      Math.floor(i - g - f)
    );
    _ = Math.max(
      Math.min(Qt, O),
      Math.min(p, O)
    ), w = Math.min(Qt, _), b = ot(a.rightDrawerWidth, w, _), x = m, y = Math.min(Yt, x), h = ot(a.leftHubWidth, y, x);
  } else
    x = m, y = Math.min(Yt, x), h = ot(a.leftHubWidth, y, x), _ = p, w = Math.min(Qt, _), b = ot(a.rightDrawerWidth, w, _);
  const D = Cr + _a, H = Math.max(
    0,
    Math.floor(o - D - dn)
  ), E = Math.min(
    jr,
    H
  ), S = Math.max(
    dn,
    Math.floor(o - D - E)
  ), z = Math.min(dn, S), se = ot(
    a.timelineHeight,
    z,
    S
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: b,
    timelineHeight: se,
    bounds: {
      leftMin: y,
      leftMax: x,
      rightMin: w,
      rightMax: _,
      timelineMin: z,
      timelineMax: S
    }
  };
}
function Tr() {
  const e = {
    leftHubWidth: As,
    rightDrawerWidth: Ps,
    timelineHeight: Bs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(Fs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, d = zs(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: d
    };
  } catch {
    return e;
  }
}
function $r(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Fs,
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
function ps() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Po(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = u.useState(
    () => Tr()
  ), [c, d] = u.useState(() => ps()), [g, f] = u.useState("none"), [m, p] = u.useState(!1);
  u.useEffect(() => {
    if (typeof window > "u") return;
    const L = () => {
      const J = e.current?.getBoundingClientRect(), ue = ps(), oe = J && Number.isFinite(J.width) && J.width > 0 ? Math.round(J.width) : ue.width, ve = J && Number.isFinite(J.height) && J.height > 0 ? Math.round(J.height) : ue.height;
      d(
        (me) => me.width === oe && me.height === ve ? me : { width: oe, height: ve }
      );
    };
    L(), window.addEventListener("resize", L);
    let A = null;
    return typeof ResizeObserver < "u" && e.current && (A = new ResizeObserver((G) => {
      const J = G[0];
      if (!J) return;
      const { width: ue, height: oe } = J.contentRect;
      if (ue > 0 && oe > 0) {
        const ve = Math.round(ue), me = Math.round(oe);
        d(
          (Fe) => Fe.width === ve && Fe.height === me ? Fe : { width: ve, height: me }
        );
      }
    }), A.observe(e.current)), () => {
      window.removeEventListener("resize", L), A?.disconnect();
    };
  }, [e]);
  const h = u.useMemo(
    () => un(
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
  ), { bounds: b, leftHubWidth: y, rightDrawerWidth: x, timelineHeight: w } = h, _ = i.trackDensity, D = Ls[_], H = u.useCallback(
    (L) => {
      o((A) => {
        const G = L(A);
        return $r(G), G;
      });
    },
    []
  ), E = u.useCallback(
    (L) => {
      Number.isFinite(L) && H((A) => {
        const G = un(
          c.width,
          c.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), J = ot(
          L,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), ue = a && s && A.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : A.rightDrawerWidth;
        return A.leftHubWidth === J && A.rightDrawerWidth === ue ? A : { ...A, leftHubWidth: J, rightDrawerWidth: ue };
      });
    },
    [c.width, c.height, a, s, H]
  ), S = u.useCallback(() => {
    E(As);
  }, [E]), z = u.useCallback(
    (L) => {
      Number.isFinite(L) && H((A) => {
        const G = un(
          c.width,
          c.height,
          {
            leftHubWidth: A.leftHubWidth,
            rightDrawerWidth: A.rightDrawerWidth,
            timelineHeight: A.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), J = ot(
          L,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), ue = a && s && A.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : A.leftHubWidth;
        return A.rightDrawerWidth === J && A.leftHubWidth === ue ? A : { ...A, leftHubWidth: ue, rightDrawerWidth: J };
      });
    },
    [c.width, c.height, a, s, H]
  ), se = u.useCallback(() => {
    z(Ps);
  }, [z]), O = u.useCallback(
    (L) => {
      if (!Number.isFinite(L)) return;
      const A = ot(
        L,
        b.timelineMin,
        b.timelineMax
      );
      H(
        (G) => G.timelineHeight === A ? G : { ...G, timelineHeight: A }
      );
    },
    [b.timelineMin, b.timelineMax, H]
  ), te = u.useCallback(() => {
    const L = ot(
      Bs,
      b.timelineMin,
      b.timelineMax
    );
    H((A) => ({ ...A, timelineHeight: L }));
  }, [b.timelineMin, b.timelineMax, H]), F = u.useCallback(
    (L) => {
      zs(L) && H(
        (A) => A.trackDensity === L ? A : { ...A, trackDensity: L }
      );
    },
    [H]
  ), V = u.useCallback(() => {
    f((L) => L === "preview" ? "none" : "preview");
  }, []), X = u.useCallback(() => {
    f((L) => L === "timeline" ? "none" : "timeline");
  }, []), k = u.useCallback(() => {
    f("none");
  }, []), R = u.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${x}px`,
      "--aio-timeline-height": `${w}px`,
      "--aio-track-row-height": `${D}px`
    }),
    [y, x, w, D]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: x,
    timelineHeight: w,
    trackDensity: _,
    trackRowHeight: D,
    bounds: b,
    expandedZone: g,
    isResizing: m,
    layoutStyle: R,
    setLeftHubWidth: E,
    resetLeftHubWidth: S,
    setRightDrawerWidth: z,
    resetRightDrawerWidth: se,
    setTimelineHeight: O,
    resetTimelineHeight: te,
    setTrackDensity: F,
    toggleExpandPreview: V,
    toggleExpandTimeline: X,
    restoreExpandedZone: k,
    setIsResizing: p
  };
}
const Er = 16;
function Bo({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: d = Er,
  title: g,
  onResizeStart: f,
  onResize: m,
  onResizeEnd: p,
  onReset: h
}) {
  const [b, y] = u.useState(!1), x = u.useRef(null), w = u.useRef(null), _ = u.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  });
  _.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  };
  const D = u.useCallback(() => {
    const S = x.current;
    if (S) {
      if (x.current = null, w.current = null, S.cleanup(), S.captureElement && typeof S.captureElement.releasePointerCapture == "function")
        try {
          S.captureElement.releasePointerCapture(S.pointerId);
        } catch {
        }
      y(!1), _.current.onResizeEnd?.();
    }
  }, []);
  u.useEffect(() => () => {
    D();
  }, [D]);
  const H = (S) => {
    if (typeof S.button == "number" && S.button !== 0) return;
    S.preventDefault(), S.stopPropagation(), D();
    const z = S.currentTarget, se = S.pointerId;
    if (w.current = se, typeof z.setPointerCapture == "function")
      try {
        z.setPointerCapture(se);
      } catch {
      }
    const O = n === "vertical" ? S.clientX : S.clientY, te = s, F = (X) => {
      const k = X;
      if (w.current !== null && typeof k.pointerId == "number" && k.pointerId !== w.current)
        return;
      const R = _.current, L = R.orientation === "vertical" ? k.clientX : k.clientY;
      if (!Number.isFinite(L)) return;
      const A = L - O, G = R.reverseDelta ? -A : A, J = Math.max(
        R.min,
        Math.min(Math.max(R.min, R.max), Math.round(te + G))
      );
      R.onResize(J);
    }, V = (X) => {
      X.type !== "blur" && w.current !== null && typeof X.pointerId == "number" && X.pointerId !== w.current || D();
    };
    typeof window < "u" && (window.addEventListener("pointermove", F), window.addEventListener("pointerup", V), window.addEventListener("pointercancel", V), window.addEventListener("blur", V)), x.current = {
      startPos: O,
      startValue: te,
      pointerId: S.pointerId,
      captureElement: z,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", F), window.removeEventListener("pointerup", V), window.removeEventListener("pointercancel", V), window.removeEventListener("blur", V));
      }
    }, y(!0), f?.();
  }, E = (S) => {
    let z = 0;
    if (n === "vertical" ? S.key === "ArrowRight" ? z = 1 : S.key === "ArrowLeft" && (z = -1) : S.key === "ArrowDown" ? z = 1 : S.key === "ArrowUp" && (z = -1), z === 0) return;
    S.preventDefault();
    const se = (c ? -z : z) * d, O = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + se))
    );
    m(O);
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
      onPointerDown: H,
      onKeyDown: E,
      onDoubleClick: (S) => {
        S.preventDefault(), S.stopPropagation(), h();
      }
    }
  );
}
function _r(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Dr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Rr(e, n) {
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
function Oo({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: d,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: m,
  pendingNeedsMeCount: p = 0,
  githubBinding: h,
  orcaPopoverOpen: b,
  githubPopoverOpen: y,
  systemPopoverOpen: x,
  onRenameProject: w,
  onToggleOrcaPopover: _,
  onToggleGitHubPopover: D,
  onToggleSplitCompare: H,
  onTogglePluginProposals: E,
  onOpenExportModal: S,
  onToggleLocale: z,
  onToggleSystemPopover: se
}) {
  const [O, te] = u.useState(!1), [F, V] = u.useState(e), X = () => {
    te(!1);
    const G = F.trim();
    G && G !== e ? w(G) : V(e);
  }, k = _r(g, d), R = Dr(
    n,
    g,
    d,
    f,
    m,
    p
  ), L = Rr(n, h), A = m + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          O ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: F,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => V(G.target.value),
              onBlur: X,
              onKeyDown: (G) => {
                G.key === "Enter" && X(), G.key === "Escape" && (V(e), te(!1));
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
                V(e), te(!0);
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${k}`, "aria-hidden": "true" }),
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
              onClick: E,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${A})` : `Proposals / Needs Me (${A})` })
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
              onClick: H,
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
              onClick: S,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${x ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": x,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: se,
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
              onClick: _,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${k}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: R })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: D,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${L.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: L.label })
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
              onClick: S,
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
              onClick: z,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${x ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": x,
              "aria-haspopup": "dialog",
              title: n === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: se,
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
function Lo({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = u.useState(
    () => s ?? Date.now()
  ), [d, g] = u.useState(0), f = s ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  u.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const h = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [s, a, e]), u.useEffect(() => {
    if (typeof window > "u" || a) return;
    const h = () => g((y) => y + 1);
    window.addEventListener("resize", h);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : null;
    return () => {
      window.removeEventListener("resize", h), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [e, a]);
  const p = u.useMemo(
    () => a ? [] : yr(e, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, f, n, d, a]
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
      children: p.map(({ bot: h, point: b }) => /* @__PURE__ */ t.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${h.status}`,
          "data-testid": `bot-cursor-${h.botId}`,
          "data-bot-role": h.role,
          "data-target-anchor": h.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${b.x}px, ${b.y}px, 0)`,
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
                    fill: h.colorHex,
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
                  background: h.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: h.displayNameZh }),
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: h.actionBubbleZh })
                ]
              }
            )
          ]
        },
        h.botId
      ))
    }
  );
}
const Fr = 8, Ta = 0.05, Ar = 184;
function fs(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, o();
      try {
        e.onAbort();
      } finally {
        s();
      }
    }
  }, d = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Pr() {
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
function Br(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Or(e, n) {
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
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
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
function Lr(e) {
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
function zr(e, n) {
  const a = Math.max(1, Wt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Hr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function bs(e) {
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
function zo({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: d,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: m = !1,
  canRedo: p = !1,
  lastTimelineError: h = null,
  nowMs: b,
  onSelectClip: y,
  onScrubPlayhead: x,
  onSplitAtPlayhead: w,
  onSplitClipAtFrame: _,
  onMoveClip: D,
  onTrimClip: H,
  onRippleDeleteClip: E,
  onCloseTrackGaps: S,
  onSnapCutsToBeats: z,
  onToggleTrackSolo: se,
  onToggleTrackMute: O,
  onToggleTrackLock: te,
  onAddVideoTrack: F,
  onAddAudioTrack: V,
  onInsertMediaClip: X,
  onUpsertSubtitleCue: k,
  onUndo: R,
  onRedo: L,
  onBeginTimelineTransaction: A,
  onEndTimelineTransaction: G,
  trackDensity: J,
  onChangeTrackDensity: ue,
  isExpanded: oe = !1,
  onToggleExpand: ve
}) {
  const [me, Fe] = u.useState("select"), [ht, W] = u.useState(!0), [Q, fe] = u.useState(1), [It, Zt] = u.useState("standard"), Tt = J ?? It, ta = u.useCallback(
    (l) => {
      ue ? ue(l) : Zt(l);
    },
    [ue]
  ), pt = u.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max(ma, Math.min(ha, l)), C = Math.round(M / Ta) * Ta, I = Math.max(ma, Math.min(ha, C));
    return Number(I.toFixed(2));
  }, []), [ct, Dt] = u.useState(!1), [Ve, Le] = u.useState(null), [je, Ie] = u.useState(
    null
  ), [ze, kt] = u.useState(null), [He, We] = u.useState(null), [ft, bt] = u.useState(null), [Ut, lt] = u.useState(
    () => b ?? Date.now()
  ), qe = u.useRef(null), dt = u.useRef(null), gt = u.useRef(null), Rt = u.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ce = u.useRef(null), Ke = u.useRef(null), nt = u.useRef(null);
  nt.current = ze;
  const Ae = u.useRef(null);
  Ae.current = He;
  const st = u.useRef(
    Pr()
  ), Xe = u.useRef(null), Ze = u.useRef(null), aa = b ?? Ut;
  u.useEffect(() => {
    if (b !== void 0 || d.length === 0) return;
    lt(Date.now());
    const l = setInterval(() => {
      lt(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, d]), u.useEffect(() => () => {
    Xe.current?.dispose(), Xe.current = null, Ce.current && clearTimeout(Ce.current), Ke.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ke.current);
  }, []);
  const ee = u.useCallback((l) => {
    bt(l), Ce.current && clearTimeout(Ce.current), Ce.current = setTimeout(() => {
      bt(null);
    }, 3200);
  }, []);
  u.useEffect(() => {
    if (!h) {
      Ze.current = null;
      return;
    }
    h !== Ze.current && (Ze.current = h, ee(h));
  }, [h, ee]);
  const K = s.settings.fps, ut = tr(s, 15), de = Q < 1 ? Math.max(ut, Math.round(ut / Q)) : ut, Pe = u.useMemo(
    () => i.reduce((l, M) => l + M.clips.length, 0),
    [i]
  ) === 0, wt = u.useMemo(
    () => Or(i, a),
    [i, a]
  ), Ft = u.useMemo(() => ar(s), [s]), Vt = u.useMemo(
    () => Ft.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Ft]
  ), ba = u.useMemo(
    () => mi(s),
    [s]
  ), ga = u.useMemo(
    () => nr(de, K, Q),
    [de, K, Q]
  ), At = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, de) * 100)
  );
  Rt.current = { zoom: Q, displayTotalFrames: de, playheadPct: At };
  const mt = u.useCallback(
    (l, M) => {
      const C = l.getBoundingClientRect(), I = qe.current?.getBoundingClientRect() ?? null, Z = l.scrollLeft, q = l.clientWidth > 0 ? l.clientWidth : C.width, U = I && I.width > 0 ? Math.max(0, I.left - C.left + Z) : Ar, $ = I && I.width > 0 ? I.width : l.scrollWidth > U ? l.scrollWidth - U : q > U ? Math.max(
        1,
        (M > 1 ? q * M : q) - U
      ) : 0, re = l.scrollWidth > q ? l.scrollWidth - q : M > 1 && q > 0 ? Math.max(0, Math.round(q * M) - q) : 0;
      return {
        scrollRect: C,
        rulerRect: I,
        oldScrollLeft: Z,
        viewportWidth: q,
        gutterWidth: U,
        trackWidth: $,
        maxScrollLeft: re
      };
    },
    []
  ), Ct = u.useCallback(
    (l) => {
      const M = dt.current;
      if (!M) return;
      const C = Rt.current, I = mt(M, C.zoom);
      if (I.trackWidth <= 0) return;
      let Z;
      if (typeof l == "number" && Number.isFinite(l))
        Z = l;
      else {
        const re = I.scrollRect.left + I.gutterWidth - I.oldScrollLeft + C.playheadPct / 100 * I.trackWidth, ye = I.scrollRect.left + I.gutterWidth, Me = I.scrollRect.left + I.viewportWidth;
        re >= ye && re <= Me ? Z = re : Z = ye + Math.max(0, Me - ye) / 2;
      }
      const q = Z - I.scrollRect.left - I.gutterWidth, $ = (I.oldScrollLeft + q) / I.trackWidth * Math.max(1, C.displayTotalFrames);
      gt.current = {
        anchorFrame: $,
        anchorViewportOffset: q,
        gutterWidth: I.gutterWidth
      };
    },
    [mt]
  ), Te = u.useCallback(
    (l, M) => {
      gt.current || Ct(M), fe((C) => {
        const I = typeof l == "function" ? l(C) : l;
        return pt(I);
      });
    },
    [Ct, pt]
  );
  u.useLayoutEffect(() => {
    const l = gt.current;
    if (!l) return;
    gt.current = null;
    const M = dt.current;
    if (!M) return;
    const C = mt(M, Q);
    if (C.trackWidth <= 0) return;
    const Z = l.anchorFrame / Math.max(1, de) * C.trackWidth - l.anchorViewportOffset, q = Math.max(
      0,
      Math.min(C.maxScrollLeft, Math.round(Z))
    );
    M.scrollLeft = q;
  }, [Q, de, mt]), u.useEffect(() => {
    const l = dt.current;
    if (!l) return;
    const M = (C) => {
      if (!(C.ctrlKey || C.metaKey)) return;
      C.preventDefault();
      const I = C.deltaY < 0, Z = I ? 1.2 : 1 / 1.2;
      Te((q) => {
        let U = pt(q * Z);
        return I && U <= q && q < ha ? U = pt(q + Ta) : !I && U >= q && q > ma && (U = pt(q - Ta)), U;
      }, C.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [pt, Te]);
  const tt = u.useCallback(
    (l) => {
      const M = l && l > 0 ? l : qe.current?.getBoundingClientRect().width || 960, C = Math.max(1, de / Math.max(1, K));
      return Math.max(10, M / C);
    },
    [de, K]
  ), $e = u.useCallback(
    (l) => {
      const M = [];
      for (const C of i)
        for (const I of C.clips) {
          if (l && I.id === l) continue;
          const Z = I.timelineStart.value, q = Z + Wt(I, K);
          M.push(Z, q);
        }
      return M;
    },
    [i, K]
  ), be = u.useCallback(
    (l, M) => hi({
      rawFrame: l,
      snappingEnabled: ht,
      snapTolerancePx: Fr,
      zoomPxPerSec: tt(M?.laneWidthPx),
      fps: K,
      playheadFrame: M?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: $e(M?.excludeClipId),
      downbeatFrames: Vt
    }),
    [
      ht,
      tt,
      K,
      o.value,
      $e,
      Vt
    ]
  ), Ue = u.useCallback(
    (l) => l ? i.find((M) => M.clips.some((C) => C.id === l)) ?? null : null,
    [i]
  ), he = u.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const C = wt.get(l.id)?.shortLabel ?? l.name;
      return ee(
        a === "zh-CN" ? `「${C}」轨道已锁定，请先解锁后再编辑` : `Track "${C}" is locked. Unlock it before editing.`
      ), !0;
    },
    [wt, ee, a]
  ), Pt = u.useCallback(() => {
    if (!c) return;
    const l = Ue(c);
    he(l) || w(c);
  }, [c, Ue, he, w]), qt = u.useCallback(() => {
    if (!c || !E) return;
    const l = Ue(c);
    he(l) || (E(c), ee(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    E,
    Ue,
    he,
    ee,
    a
  ]), na = u.useCallback(() => {
    const l = Ue(c), M = l && l.kind === "video" ? l : i.find((C) => C.kind === "video") ?? i[0];
    M && (he(M) || S(M.id));
  }, [c, Ue, i, he, S]);
  u.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (Br(M.target)) return;
      const C = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && C === "b") {
        M.preventDefault(), Pt();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && C === "z") {
          M.preventDefault(), fe(1);
          return;
        }
        if (C === "a" || C === "v") {
          M.preventDefault(), Fe("select"), Le(null);
          return;
        }
        if (C === "b") {
          M.preventDefault(), Fe("blade");
          return;
        }
        if (C === "n") {
          M.preventDefault(), W((I) => !I);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && c && E && (M.preventDefault(), qt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    Pt,
    qt,
    c,
    E
  ]);
  const Kt = u.useCallback(
    (l, M) => {
      const C = Math.max(1, M.width), I = Math.min(1, Math.max(0, (l - M.left) / C)), Z = Math.min(ut, Math.round(I * de)), q = be(Z, {
        excludePlayhead: !0,
        laneWidthPx: C
      });
      Ie(q.guideFrame), x(Nt(q.frame, K));
    },
    [ut, de, be, x, K]
  ), vt = (l) => {
    if (l.button !== 0) return;
    const M = qe.current;
    if (!M) return;
    l.preventDefault(), Xe.current?.dispose(), Xe.current = null;
    let C = null;
    const I = () => {
      Ke.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ke.current), Ke.current = null), C = null;
    }, Z = () => {
      Ke.current = null, !(C === null || !qe.current) && (Kt(C, qe.current.getBoundingClientRect()), C = null);
    }, q = fs({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        Xe.current = null, G?.();
      },
      onMove: (U) => {
        C = U.clientX, typeof requestAnimationFrame == "function" ? Ke.current === null && (Ke.current = requestAnimationFrame(Z)) : Z();
      },
      onCommit: () => {
        const U = C;
        I(), U !== null && qe.current && Kt(U, qe.current.getBoundingClientRect()), Ie(null);
      },
      onAbort: () => {
        I(), Ie(null);
      },
      onCommitError: (U) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", U);
      }
    });
    Xe.current = q;
    try {
      const U = M.getBoundingClientRect();
      Kt(l.clientX, U);
    } catch (U) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", U), q.dispose();
    }
  }, $t = (l, M, C, I) => {
    if (l.button !== 0 || me === "blade" && M === "move" || (l.stopPropagation(), he(C))) return;
    Xe.current?.dispose(), Xe.current = null;
    const q = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), U = Math.max(1, q?.width ?? 960), $ = I.timelineStart.value, re = Math.max(1, Wt(I, K)), ye = $ + re, Me = Math.max(0, I.sourceRange.startTime.value), Ot = zr(I, K);
    let Mt = 0, De;
    if (C.kind === "video" || C.kind === "subtitle")
      for (const T of C.clips) {
        if (T.id === I.id) continue;
        const B = T.timelineStart.value, we = B + Wt(T, K);
        we <= $ && we > Mt && (Mt = we), B >= ye && (De === void 0 || B < De) && (De = B);
      }
    y(I.id);
    const Je = {
      kind: M,
      clipId: I.id,
      sourceTrackId: C.id,
      sourceTrackKind: C.kind,
      startClientX: l.clientX,
      origStartFrame: $,
      origDurationFrames: re,
      origSourceInFrame: Me,
      mediaDurationFrames: Ot,
      minNeighborStartFrame: Mt,
      maxNeighborEndFrame: De,
      laneWidthPx: U,
      currentStartFrame: $,
      currentDurationFrames: re,
      targetTrackId: C.id,
      targetTrackKind: C.kind,
      deltaFrames: 0
    };
    kt(Je), nt.current = Je;
    const at = (T) => {
      const B = nt.current;
      if (!B) return;
      const we = T.clientX - B.startClientX, Re = Math.round(we / B.laneWidthPx * de);
      if (B.kind === "move") {
        const St = Math.max(0, B.origStartFrame + Re), Ye = be(St, {
          excludeClipId: B.clipId,
          laneWidthPx: B.laneWidthPx
        });
        Ie(Ye.guideFrame);
        let Se = B.targetTrackId, Be = B.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const jt = document.elementsFromPoint(
            T.clientX,
            T.clientY
          );
          for (const Lt of jt) {
            const Ra = Lt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Ra) {
              const xa = i.find((Xt) => Xt.id === Ra);
              xa && (Se = xa.id, Be = xa.kind);
              break;
            }
          }
        }
        const Qe = {
          ...B,
          currentStartFrame: Ye.frame,
          targetTrackId: Se,
          targetTrackKind: Be,
          deltaFrames: Ye.frame - B.origStartFrame
        };
        nt.current = Qe, kt(Qe);
      } else if (B.kind === "trim-in") {
        const St = B.origStartFrame + Re, Ye = be(St, {
          excludeClipId: B.clipId,
          laneWidthPx: B.laneWidthPx
        }), Se = Xn({
          edge: "in",
          currentStartFrame: B.origStartFrame,
          currentEndFrame: B.origStartFrame + B.origDurationFrames,
          currentSourceInFrame: B.origSourceInFrame,
          currentSourceOutFrame: B.origSourceInFrame + B.origDurationFrames,
          mediaDurationFrames: B.mediaDurationFrames,
          requestedFrame: Ye.frame,
          fps: K,
          minStartFrame: B.minNeighborStartFrame
        });
        Ie(Ye.snapped ? Se.clampedFrame : null);
        const Be = {
          ...B,
          currentStartFrame: Se.nextStartFrame,
          currentDurationFrames: Se.nextEndFrame - Se.nextStartFrame,
          deltaFrames: Se.nextStartFrame - B.origStartFrame
        };
        nt.current = Be, kt(Be);
      } else {
        const St = B.origStartFrame + B.origDurationFrames, Ye = St + Re, Se = be(Ye, {
          excludeClipId: B.clipId,
          laneWidthPx: B.laneWidthPx
        }), Be = Xn({
          edge: "out",
          currentStartFrame: B.origStartFrame,
          currentEndFrame: St,
          currentSourceInFrame: B.origSourceInFrame,
          currentSourceOutFrame: B.origSourceInFrame + B.origDurationFrames,
          mediaDurationFrames: B.mediaDurationFrames,
          requestedFrame: Se.frame,
          fps: K,
          maxEndFrame: B.maxNeighborEndFrame
        });
        Ie(Se.snapped ? Be.clampedFrame : null);
        const Qe = {
          ...B,
          currentDurationFrames: Be.nextEndFrame - Be.nextStartFrame,
          deltaFrames: Be.nextEndFrame - St
        };
        nt.current = Qe, kt(Qe);
      }
    }, it = fs({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: A,
      onEndTransaction: () => {
        Xe.current = null, G?.();
      },
      onMove: at,
      onAbort: () => {
        nt.current = null, kt(null), Ie(null);
      },
      onCommit: () => {
        const T = nt.current;
        if (nt.current = null, kt(null), Ie(null), !!T)
          if (T.kind === "move") {
            const B = i.find(
              (we) => we.id === T.targetTrackId
            );
            B && B.kind !== T.sourceTrackKind ? ee(
              a === "zh-CN" ? `「${bs(T.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${T.sourceTrackKind} clip onto ${B.kind} track`
            ) : B && B.locked ? he(B) : D && (T.currentStartFrame !== T.origStartFrame || T.targetTrackId !== T.sourceTrackId) && D(
              T.clipId,
              T.targetTrackId,
              Nt(T.currentStartFrame, K)
            );
          } else T.kind === "trim-in" && H ? T.deltaFrames !== 0 && H(
            T.clipId,
            "in",
            Nt(T.deltaFrames, K)
          ) : T.kind === "trim-out" && H && T.deltaFrames !== 0 && H(
            T.clipId,
            "out",
            Nt(T.deltaFrames, K)
          );
      },
      onCommitError: (T) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", T), ee(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Xe.current = it;
  }, sa = (l, M) => {
    const C = M.timelineStart.value, I = Math.max(1, Wt(M, K)), Z = C + I, U = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let $;
    if (U && U.width > 0) {
      const Me = Math.min(
        1,
        Math.max(0, (l.clientX - U.left) / U.width)
      );
      $ = Math.round(Me * de);
    } else
      $ = Math.round(C + I / 2);
    const re = be($, {
      excludeClipId: M.id,
      laneWidthPx: U?.width
    }), ye = Kn(K);
    return I >= ye * 2 ? Math.min(Z - ye, Math.max(C + ye, re.frame)) : Math.min(Z - 1, Math.max(C + 1, re.frame));
  }, va = (l, M, C) => {
    if (me === "blade") {
      if (l.stopPropagation(), he(M)) return;
      const I = C.timelineStart.value, Z = Math.max(1, Wt(C, K)), q = I + Z, U = Kn(K), $ = Ve && Ve.clipId === C.id ? Ve.frame : sa(l, C);
      if (Z < U * 2 || $ - I < U || q - $ < U) {
        ee(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${U} 帧` : `Cannot split: both resulting segments must be at least ${U} frames`
        ), Le(null);
        return;
      }
      _ ? _(C.id, $) : (x(Nt($, K)), w(C.id)), Le(null);
      return;
    }
    y(C.id);
  }, Bt = (l, M, C) => {
    if (!X) return;
    const I = l.kind === "audio" ? "audio" : "video", Z = M ? i.find((U) => U.id === M) : (() => {
      const U = i.filter((re) => re.kind === I);
      return U.find((re) => !re.locked) ?? U[0];
    })();
    if (!Z) return;
    if (Z.kind !== I) {
      ee(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${bs(Z.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (he(Z)) return;
    X(Z.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: C ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(K * 4)),
      mode: "insert"
    });
    const q = wt.get(Z.id);
    ee(
      a === "zh-CN" ? `已将素材插入到 ${q?.shortLabel ?? Z.name}` : `Inserted media onto ${q?.shortLabel ?? Z.name}`
    );
  }, N = (l, M) => {
    l.preventDefault();
    const C = l.dataTransfer?.getData("application/x-ovs-media");
    if (C)
      try {
        const I = JSON.parse(C), Z = l.currentTarget.getBoundingClientRect(), q = Z.width > 0 ? Math.min(1, Math.max(0, (l.clientX - Z.left) / Z.width)) : 0, U = Math.round(q * de);
        Bt(I, M.id, U);
      } catch {
      }
  }, P = u.useCallback(() => {
    const l = Ae.current;
    if (!l || !k) {
      Ae.current = null, We(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      Ae.current = null, We(null);
      return;
    }
    const C = Math.max(0, Math.round(l.startFrame)), I = Math.max(C + 1, Math.round(l.endFrame));
    Ae.current = null, We(null), k(l.trackId, l.clipId, {
      id: l.cueId,
      range: qn(
        Nt(C, K),
        Nt(I - C, K)
      ),
      text: M
    });
  }, [k, K]), ae = u.useCallback(() => {
    Ae.current = null, We(null);
  }, []), ie = (l) => {
    if (he(l) || !k) return;
    const M = l.clips[0];
    if (!M) return;
    const C = Math.max(0, o.value), I = Math.max(12, Math.round(K * 2)), Z = `cue_custom_${Date.now().toString(36).slice(-5)}`, q = {
      id: Z,
      range: qn(
        Nt(C, K),
        Nt(I, K)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    k(l.id, M.id, q), st.current.open();
    const U = {
      trackId: l.id,
      clipId: M.id,
      cueId: Z,
      text: q.text,
      startFrame: C,
      endFrame: C + I
    };
    Ae.current = U, We(U);
  }, ge = d.filter(
    (l) => Rs(l, aa)
  ), xe = g.slice(-3).reverse(), Ee = xe.length > 0 ? xe.map((l) => ({
    id: l.id,
    name: ea[l.role].displayNameZh,
    color: ea[l.role].colorHex,
    text: l.summaryZh
  })) : ge.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), _e = (l) => ge.find((M) => M.targetAnchor === l) ?? null, Et = (l) => {
    const M = sr(l.id, 36), C = M.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${C} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((I, Z) => {
          const q = Math.max(2, I * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: Z * 4 + 0.5,
              y: (14 - q) / 2,
              width: 2.5,
              height: q,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            Z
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
      "data-snapping-enabled": ht ? "true" : "false",
      "data-track-density": Tt,
      style: {
        "--aio-track-row-height": `${Ls[Tt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ee.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ee.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
                  className: `aio-tool-btn ${me === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": me === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Fe("select"), Le(null);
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
                  onClick: () => Fe("blade"),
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
                onClick: () => W((l) => !l),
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
                disabled: Pe || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Pt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Pe || !c || !E,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: qt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Pe,
                onClick: na,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Pe,
                onClick: z,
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
                disabled: !m || !R,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => R?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !p || !L,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => L?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ct ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ct,
                onClick: () => Dt((l) => !l),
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
                children: Da(o)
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
                max: ut,
                step: 1,
                value: o.value,
                onChange: (l) => x(Nt(Number(l.target.value), K))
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
                    className: `aio-density-btn ${Tt === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": Tt === l.id,
                    title: `${a === "zh-CN" ? l.zh : l.en} (${l.px}px)`,
                    onClick: () => ta(l.id),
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
                  disabled: Q <= ma,
                  onClick: () => Te((l) => os(l, "out")),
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
                  min: ma,
                  max: ha,
                  step: Ta,
                  value: Q,
                  onChange: (l) => Te(Number(l.target.value))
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
                  disabled: Q >= ha,
                  onClick: () => Te((l) => os(l, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Q * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => fe(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${oe ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": oe,
                title: oe ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ve?.(),
                children: oe ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        ct && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ba.map((l) => {
            const M = Wa(l.label), C = (l.durationFrames / Math.max(1, K)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (I) => {
                  I.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(l)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: M }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    C,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${l.mediaAssetId}`,
                      onClick: () => Bt(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        Pe && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: dt, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Q > 1 ? `${Math.round(Q * 100)}%` : "100%" },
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
                      disabled: !F,
                      onClick: () => F?.(),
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
                      disabled: !V,
                      onClick: () => V?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: qe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ut,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: vt,
                    children: [
                      ga.map((l) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      je !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, je / Math.max(1, de) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${At}%` },
                          title: Da(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const M = wt.get(l.id), C = M?.anchor ?? `track:${l.id}`, I = M?.shortLabel ?? l.name, Z = _e(C), q = ze !== null && ze.kind === "move" && ze.targetTrackId === l.id && ze.sourceTrackId !== l.id, U = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${q ? "aio-track-drop-target" : ""} ${U !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": C,
                    "data-ovs-choreo-entering": U !== void 0 ? "true" : void 0,
                    style: Z || U !== void 0 ? {
                      ...Z ? {
                        boxShadow: `inset 0 0 0 1.5px ${Z.colorHex}`,
                        background: `${Z.colorHex}12`
                      } : {},
                      ...U !== void 0 ? { "--stagger-index": U } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: I }),
                          Z && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${C}`,
                              style: { background: Z.colorHex },
                              children: Z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && k && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ie(l),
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
                              onClick: () => se?.(l.id),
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
                              onClick: () => O(l.id),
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
                              onClick: () => te(l.id),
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
                          onDragOver: ($) => $.preventDefault(),
                          onDrop: ($) => N($, l),
                          onMouseLeave: () => {
                            Ve?.trackId === l.id && Le(null);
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
                            Ft.filter(($) => $.isDownbeat).map(($) => {
                              const re = Math.min(
                                100,
                                $.frame / Math.max(1, de) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${re}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${$.id}`
                              );
                            }),
                            je !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, je / Math.max(1, de) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ve && Ve.trackId === l.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ve.frame / Math.max(1, de) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${At}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              ($) => $.subtitleCues.map((re) => {
                                const ye = re.range.startTime.value, Me = Math.max(1, re.range.duration.value), Ot = ye / Math.max(1, de) * 100, Mt = Math.max(
                                  8,
                                  Me / Math.max(1, de) * 100
                                ), De = He !== null && He.cueId === re.id, Je = f?.[re.id], at = `clip:${re.id}`, it = _e(at);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${De ? "aio-subtitle-editing" : ""} ${Je !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${re.id}`,
                                    "data-ovs-target": at,
                                    "data-ovs-choreo-entering": Je !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Ot}%`,
                                      width: `${Mt}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ...it ? {
                                        borderColor: it.colorHex,
                                        boxShadow: `0 0 0 1.5px ${it.colorHex}`
                                      } : {},
                                      ...Je !== void 0 ? { "--stagger-index": Je } : {}
                                    },
                                    onClick: () => y($.id),
                                    onDoubleClick: (T) => {
                                      if (T.stopPropagation(), he(l)) return;
                                      st.current.open();
                                      const B = {
                                        trackId: l.id,
                                        clipId: $.id,
                                        cueId: re.id,
                                        text: re.text,
                                        startFrame: ye,
                                        endFrame: ye + Me
                                      };
                                      Ae.current = B, We(B);
                                    },
                                    children: De ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (T) => T.stopPropagation(),
                                        onPointerDown: (T) => T.stopPropagation(),
                                        onBlur: (T) => {
                                          const B = T.relatedTarget, we = !!(B && T.currentTarget.contains(B));
                                          st.current.handleBlur(
                                            we,
                                            P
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
                                              value: He.text,
                                              onChange: (T) => {
                                                const B = T.target.value;
                                                We((we) => {
                                                  const Re = we ? { ...we, text: B } : null;
                                                  return Ae.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), st.current.handleKeyDown(
                                                  T.key,
                                                  P,
                                                  ae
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
                                              value: He.startFrame,
                                              onChange: (T) => {
                                                const B = Number(T.target.value);
                                                We((we) => {
                                                  const Re = we ? { ...we, startFrame: B } : null;
                                                  return Ae.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), st.current.handleKeyDown(
                                                  T.key,
                                                  P,
                                                  ae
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
                                              value: He.endFrame,
                                              onChange: (T) => {
                                                const B = Number(T.target.value);
                                                We((we) => {
                                                  const Re = we ? { ...we, endFrame: B } : null;
                                                  return Ae.current = Re, Re;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), st.current.handleKeyDown(
                                                  T.key,
                                                  P,
                                                  ae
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
                                                st.current.handleExplicitSave(
                                                  P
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
                                        children: re.text
                                      }
                                    )
                                  },
                                  re.id
                                );
                              })
                            ) : l.clips.map(($) => {
                              const re = ze?.clipId === $.id, ye = re ? ze.currentStartFrame : $.timelineStart.value, Me = re ? ze.currentDurationFrames : Math.max(1, Wt($, K)), Ot = ye / Math.max(1, de) * 100, Mt = Math.max(
                                4,
                                Me / Math.max(1, de) * 100
                              ), De = $.id === c, Je = `clip:${$.id}`, at = _e(Je), it = f?.[$.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": De,
                                  "data-testid": `timeline-clip-${$.id}`,
                                  "data-clip-start-frame": ye,
                                  "data-clip-duration-frames": Me,
                                  "data-ovs-target": Je,
                                  "data-ovs-choreo-entering": it !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Lr(l.kind)} ${De ? "clip-selected" : ""} ${re ? "clip-dragging" : ""} ${it !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Ot}%`,
                                    width: `${Mt}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...at ? {
                                      borderColor: at.colorHex,
                                      boxShadow: `0 0 0 1.5px ${at.colorHex}`
                                    } : {},
                                    ...it !== void 0 ? { "--stagger-index": it } : {}
                                  },
                                  onPointerDown: (T) => $t(T, "move", l, $),
                                  onMouseMove: (T) => {
                                    if (me !== "blade" || l.locked) return;
                                    const B = sa(T, $);
                                    Le({
                                      trackId: l.id,
                                      clipId: $.id,
                                      frame: B
                                    });
                                  },
                                  onClick: (T) => va(T, l, $),
                                  onKeyDown: (T) => {
                                    (T.key === "Enter" || T.key === " ") && (T.preventDefault(), y($.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${$.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (T) => $t(T, "trim-in", l, $)
                                      }
                                    ),
                                    $.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${$.id}`,
                                        title: `入场转场 · ${$.transitionIn.presetId} (${$.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          $.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: $.name }),
                                      $.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${$.id}`,
                                          title: `公式与架构动效 · ${$.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      $.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${$.id}`,
                                          title: `3D 动效 · ${$.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!$.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${$.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      at && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${$.id}`,
                                          style: { background: at.colorHex },
                                          children: at.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && Et($),
                                    $.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${$.id}`,
                                        title: `出场转场 · ${$.transitionOut.presetId} (${$.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          $.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    re && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Hr(ze.deltaFrames, K)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${$.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (T) => $t(T, "trim-out", l, $)
                                      }
                                    )
                                  ]
                                },
                                $.id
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
const Wr = [0.5, 1, 1.5];
function Zr({
  locale: e,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = e === "zh-CN", o = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(a) && a > 0 ? a : o, [d, g] = u.useState(() => c.toFixed(2)), [f, m] = u.useState(!1);
  return u.useEffect(() => {
    f || g(c.toFixed(2));
  }, [c, f]), /* @__PURE__ */ t.jsxs(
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
                  const h = p.target.value;
                  g(h);
                  const b = Number.parseFloat(h);
                  Number.isFinite(b) && b > 0 && s(b);
                },
                onBlur: () => {
                  m(!1);
                  const p = Number.parseFloat(d);
                  if (Number.isFinite(p) && p > 0) {
                    const h = Math.min(1e3, Math.max(0.01, p));
                    s(h), g(h.toFixed(2));
                  } else
                    g(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Wr.map((p) => {
            const h = Math.abs(c - p) < 1e-3, b = Math.abs(p - o) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${h ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${p.toFixed(2)}`,
                onClick: () => {
                  m(!1), g(p.toFixed(2)), s(p);
                },
                children: [
                  "$",
                  p.toFixed(2),
                  b ? i ? "（推荐）" : " (Rec)" : ""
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
const Ur = {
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
function Vr(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function qr({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: d,
  errorMessage: g,
  onSelectOption: f,
  onFreeformReply: m,
  onToggleSplitComparePatch: p,
  onToggleAutoApprovePolicy: h,
  onRollbackConflictAudit: b
}) {
  const [y, x] = u.useState(""), [w, _] = u.useState({}), [D, H] = u.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), E = Ur[n.triggerKind], S = i ?? pi, z = [...n.options].sort((k, R) => k.recommended && !R.recommended ? -1 : !k.recommended && R.recommended ? 1 : 0), se = a ? Math.round(
    a.steps.reduce((k, R) => {
      const L = w[R.stepId], A = L?.enabledByUser ?? R.enabledByUser, G = !!L?.downgradeToLocal;
      return !A || G || R.routeTier !== "external_paid_hero" ? k : k + R.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, O = (k) => {
    k.preventDefault();
    const R = y.trim();
    R && (m(n, R), x(""));
  }, te = s?.candidates[0] ?? null, F = Wa(n.pausedNodeId), V = new Set(c), X = (o ?? []).filter(
    (k) => !V.has(k.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${E.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": E.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? E.badgeZh : E.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${F}` : `Paused: ${F}` })
        ] }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        !n.providerBudgetRequest && n.triggerKind === "pre_generation_cost_approval" && a && /* @__PURE__ */ t.jsxs(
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
                    (se ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((k) => {
                const R = w[k.stepId], L = R?.enabledByUser ?? k.enabledByUser, A = !!R?.downgradeToLocal, G = Vr(k, A);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${L ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${k.stepId}`,
                    "data-route-tier": A ? "local_zero_cost" : k.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: L,
                            onChange: (J) => _((ue) => ({
                              ...ue,
                              [k.stepId]: {
                                ...ue[k.stepId],
                                enabledByUser: J.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: k.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${G.cls}`, children: G.label }),
                        k.routeTier === "external_paid_hero" && !A && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${k.stepId}`,
                            onClick: () => _((J) => ({
                              ...J,
                              [k.stepId]: {
                                ...J[k.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  k.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Zr,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: D,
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((k) => /* @__PURE__ */ t.jsx("li", { children: k }, k)) })
              ] }),
              te && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    te.score.weightedTotal,
                    " 分"
                  ] }),
                  p && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === te.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => p(
                        te.candidateId,
                        te.patchPayload
                      ),
                      children: d === te.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: te.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: te.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: te.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: te.score.narrativeIntegrityScore
                  }
                ].map((k) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: k.label }),
                    /* @__PURE__ */ t.jsx("span", { children: k.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${k.val}%` }
                    }
                  ) })
                ] }, k.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((k, R) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${k.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      R + 1,
                      " ",
                      k.origin === "hybrid_merged" ? "融合最优" : k.authorBotIds.map((L) => Wa(L)).join(" + "),
                      " · ",
                      k.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      k.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                k.candidateId
              )) }),
              h && /* @__PURE__ */ t.jsx(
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
                        checked: S.mode === "authorized_bot_auto",
                        onChange: (k) => h(k.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      S.mode === "authorized_bot_auto" ? `开启 · >=${S.minOutcomeScore}分且领先+${S.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              X.length > 0 && b && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: X.slice(-2).map((k, R) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  R + 1,
                  " · ",
                  k.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${k.auditId}`,
                    onClick: () => b(k.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, k.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        g && /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: g
          }
        ),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: z.map((k) => {
          const R = n.providerBudgetRequest, A = !!R && k.actionType === "approve_plan" ? R?.pricingUnknown ? `允许并预留 $${D.toFixed(2)} 上限${k.recommended ? "（推荐）" : ""}` : Math.abs(D - (R?.recommendedCeilingUsd ?? 0)) < 1e-3 ? k.labelZh : `确认生成（上限 $${D.toFixed(2)}）${k.recommended ? "（推荐）" : ""}` : k.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${k.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${k.optionId}`,
              "data-action-type": k.actionType,
              onClick: () => {
                const G = n.providerBudgetRequest && k.actionType === "approve_plan" ? {
                  ...k,
                  payload: {
                    ...k.payload,
                    maxBudgetCeilingUsd: D
                  }
                } : k;
                f(n, G, w);
              },
              children: A
            },
            k.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: O, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: y,
              onChange: (k) => x(k.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Kr(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function fa(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (s[i.pop()] = m);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], c[m] = !a[m] && e[m] === "*" ? m : c[m + 1], d[m] = !a[m] && e[m] === "]" ? m : d[m + 1];
  const g = [];
  let f = 0;
  for (let m = 0; m < e.length; m++) {
    let p, h;
    if (a[m + 1])
      h = m + 1, p = e[h];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      h = o[m + 1], p = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, h) }, m);
    else if (e[m] === "[") {
      const b = d[m + 1];
      if (b <= m + 1 || e[b + 1] !== "(" || (h = s[b + 1], h <= b + 2)) continue;
      const y = Kr(e.slice(b + 2, h)), x = fa(e.slice(m + 1, b), n + 1);
      p = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: x }, m) : /* @__PURE__ */ t.jsx(u.Fragment, { children: x }, m);
    } else if (e[m] === "*") {
      const b = e[m + 1] === "*", y = m + (b ? 2 : 1), x = c[y] ?? 0;
      if (x <= y || b && e[x + 1] !== "*") continue;
      const w = fa(e.slice(y, x), n + 1);
      h = x + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: w }, m) : /* @__PURE__ */ t.jsx("em", { children: w }, m);
    } else continue;
    g.push(e.slice(f, m), p), f = h + 1, m = h;
  }
  return g.push(e.slice(f)), g;
}
const Hs = /^\s*```/, Ws = /^\s*(#{1,6})\s+(.+)$/, vn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, $a = /^\s*>\s?/, gs = (e) => Hs.test(e) || Ws.test(e) || vn.test(e) || $a.test(e);
function xn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function Xr(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = xn(e), s = xn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const vs = (e) => fa(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function xs(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(u.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    fa(n)
  ] }, a));
}
function Gr({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(Ws), d = o.match(vn), g = Xr(o, n[s]);
    if (Hs.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: fa(c[2]) }, i));
    } else if (d) {
      const f = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const h = n[s]?.match(vn);
        if (!h || f !== (h[2] !== void 0)) break;
        m.push(h[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(d[2]) : void 0, children: m.map((h, b) => /* @__PURE__ */ t.jsx("li", { children: fa(h) }, b)) }, i));
    } else if ($a.test(o)) {
      const f = [o.replace($a, "")];
      for (; s < n.length && $a.test(n[s]); ) f.push(n[s++].replace($a, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: xs(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !gs(n[s]); )
        f.push(xn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: vs(m) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((m, p) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((h, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[b] }, children: vs(m[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !gs(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: xs(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Jr({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, d] = u.useState(!1), [g, f] = u.useState(!1), [m, p] = u.useState(
    e.contactSheetPreviewDataUrl
  ), [h, b] = u.useState(!1), [y, x] = u.useState(null), w = m ?? e.contactSheetPreviewDataUrl, _ = async () => {
    const S = !c;
    if (d(S), x(null), S && !w && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const z = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        z && z.startsWith("data:image/png;base64,") && p(z);
      } catch (z) {
        x(
          z instanceof Error ? z.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, D = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", H = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", E = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${D}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: H })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: fi.map((S) => {
          const z = bi[S], se = o.dimensions[S];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${se.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: z.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  se.earnedPoints,
                  "/",
                  se.maxPoints
                ] })
              ]
            },
            S
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((S, z) => /* @__PURE__ */ t.jsx("li", { children: S }, z)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void _(),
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
              onClick: () => f((S) => !S),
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
              h && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              y && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: y }),
              w ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: w,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !h && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: E ? `已生成本地 1920x1080 接触表（${E}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          Ei,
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
function Yr({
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
            const d = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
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
function Qr(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function eo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function to({ messageId: e, steps: n, live: a }) {
  const s = u.useRef(null);
  return u.useEffect(() => {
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
function ao(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const no = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ys = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, so = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function io(e) {
  return ea[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function ro(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function Ho({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: d,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = Ni,
  costLedger: m = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: h = [],
  conflictSessions: b = [],
  autoApprovePolicy: y,
  conflictAuditLog: x = [],
  rolledBackAuditIds: w = [],
  initialCostLedgerOpen: _ = !1,
  roomTitle: D = null,
  roomMode: H = "local_builtin_studio",
  orcaGroupTitle: E,
  orcaConnected: S = !1,
  discoveredBots: z,
  defaultResponderBotId: se = "director-bot",
  roomMessages: O = [],
  harnessManifest: te,
  continueInOrcaNote: F = null,
  orcaDispatchFeedback: V,
  projectName: X = "未命名工程",
  environments: k = [],
  activeEnvironmentId: R = "local",
  onSelectEnvironment: L,
  installedEngines: A = [],
  loadingEngines: G = !1,
  engineModels: J = [],
  loadingModels: ue = !1,
  selectedAgentId: oe = null,
  selectedModelId: ve = null,
  selectedEffort: me = null,
  onSelectEngine: Fe,
  onSelectModel: ht,
  onSelectEffort: W,
  memberSessions: Q = [],
  activeSessionId: fe = null,
  loadingSessions: It = !1,
  onOpenSessionsPopover: Zt,
  onSelectSession: Tt,
  onCreateNewSession: ta,
  onRenameSession: pt,
  mentionOnlyMode: ct = !1,
  onToggleMentionOnlyMode: Dt,
  onSteerNowMessage: Ve,
  onResolveRuntimeApproval: Le,
  onRecoverFailedMessage: je,
  onOpenRoleSoulEditor: Ie,
  queuedFollowUps: ze = [],
  nativeFollowUp: kt = !1,
  canRetryOrcaReply: He,
  onRetryOrcaReply: We,
  canUndoChatActions: ft,
  onUndoChatActions: bt,
  onAdoptChatActions: Ut,
  onConfirmChatMedia: lt,
  onConfirmAllChatMedia: qe,
  teamLiveStatus: dt = [],
  initialTeamMenuOpen: gt = !1,
  initialMoreMenuOpen: Rt = !1,
  initialMembersPopoverOpen: Ce = !1,
  onSetDefaultResponderBotId: Ke,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: Ae,
  onOpenCreateTeamTemplateWizard: st,
  onRetryOrcaDispatch: Xe,
  onPickAttachments: Ze,
  onDropAttachments: aa,
  onSendRoomMessage: ee,
  onInterruptTurn: K,
  onQueueFollowUp: ut,
  onRunFourBotDemo: de,
  onSendInstruction: Ge,
  onAcceptPatch: Pe,
  onRetryPatch: wt,
  onRejectPatch: Ft,
  onToggleComparePatch: Vt,
  onPromoteTakeProposal: ba,
  onChangePermissionMode: ga,
  onUpdateBudgetCap: At,
  onSelectNeedsMeOption: mt,
  onFreeformNeedsMeReply: Ct,
  onToggleSplitCompareCandidate: Te,
  onToggleAutoApprovePolicy: tt,
  onRollbackConflictAudit: $e,
  shotRoutingPreview: be = null,
  onOpenModelSettings: Ue,
  virtualGroupRelayStatus: he = null,
  onStopTeamCollaboration: Pt,
  defaultAestheticScopeTag: qt,
  onLoadContactSheetPreview: na,
  onSubmitTasteCorrection: Kt,
  onDirectExportFromAesthetic: vt,
  hostAdapter: $t,
  onProviderNeedsMeCard: sa,
  onApproveUniversalProviderBudget: va,
  onUpsertNeedsMeCard: Bt,
  onDismissNeedsMeCard: N,
  onResumeApprovedProviderTurn: P
}) {
  const [ae, ie] = u.useState(""), [ge, xe] = u.useState(gt), [Ee, _e] = u.useState(Rt), [Et, l] = u.useState(
    Ce
  ), [M, C] = u.useState(_), [I, Z] = u.useState(!1), [q, U] = u.useState(!1), [$, re] = u.useState(!1), [ye, Me] = u.useState(!1), [Ot, Mt] = u.useState({}), [De, Je] = u.useState([]), [at, it] = u.useState(null), [T, B] = u.useState(!1), [we, Re] = u.useState(!1), [St, Ye] = u.useState(!1), [Se, Be] = u.useState(null), [Qe, jt] = u.useState(), [Lt, Va] = u.useState(-1), [Ra, xa] = u.useState([]), Xt = u.useRef(), [Vs, qs] = u.useState({}), [Mn, qa] = u.useState([]), [Ks, Ka] = u.useState(null), [Sn, Xs] = u.useState({}), Xa = $t?.onProviderNeedsMeCard ?? sa;
  u.useEffect(() => {
    if (!Xa) return;
    const r = Xa((v) => {
      if (Bt) {
        Bt(v);
        return;
      }
      qa((j) => {
        const Y = j.findIndex((le) => le.decisionId === v.decisionId);
        return Y >= 0 ? j.map((le, pe) => pe === Y ? v : le) : [...j, v];
      });
    });
    return () => {
      r?.();
    };
  }, [Xa, Bt]);
  const ia = u.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const v of h)
      r.set(v.decisionId, v);
    for (const v of Mn)
      r.has(v.decisionId) || r.set(v.decisionId, v);
    return Array.from(r.values());
  }, [h, Mn]), Gs = async (r, v, j) => {
    if (Ka(null), mt) {
      mt(r, v, j);
      return;
    }
    if (!r.providerBudgetRequest) return;
    const Y = r.providerBudgetRequest;
    if (v.actionType === "cancel") {
      qa((le) => le.filter((pe) => pe.decisionId !== r.decisionId)), N?.(r.decisionId);
      return;
    }
    if (v.actionType === "approve_plan" || v.actionType === "raise_cap") {
      const le = $t?.approveUniversalProviderBudget ?? va;
      if (!le) {
        Ka(
          e === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const pe = v.payload?.maxBudgetCeilingUsd, rt = typeof pe == "number" && Number.isFinite(pe) && pe > 0 ? pe : Y.recommendedCeilingUsd, yt = await le({
        projectId: Y.projectId,
        providerId: Y.providerId,
        modelId: Y.modelId,
        inputSha256: Y.inputSha256,
        maxBudgetCeilingUsd: rt,
        decisionId: r.decisionId
      });
      if (!yt.ok) {
        Ka(yt.messageZh);
        return;
      }
      qa((La) => La.filter((Ia) => Ia.decisionId !== r.decisionId)), N?.(r.decisionId), P?.({
        card: r,
        approvalToken: yt.approvalToken,
        maxBudgetCeilingUsd: yt.maxBudgetCeilingUsd
      }), ee?.({
        content: `已批准 ${Y.modelId} 单次预算上限 $${yt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${yt.approvalToken} 继续执行。`
      });
    }
  }, jn = u.useRef(null), In = u.useRef(null), Tn = u.useRef(null), Ga = u.useRef(null), Fa = u.useRef(!0), $n = u.useRef(0), En = O.some((r) => r.turnTrace?.state === "working"), [Js, _n] = u.useState(Date.now), xt = u.useRef(null), Dn = u.useRef(null), Rn = gi(m);
  u.useEffect(() => {
    const r = Ga.current;
    r && Fa.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [O]), u.useEffect(() => {
    const r = Ga.current;
    if (!r || typeof ResizeObserver > "u") return;
    const v = new ResizeObserver(() => {
      Fa.current && (r.scrollTop = r.scrollHeight);
    });
    return v.observe(r), () => v.disconnect();
  }, []), u.useEffect(() => {
    if (!En) return;
    _n(Date.now());
    const r = setInterval(() => _n(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [En]);
  const Ja = z?.filter((r) => r.origin === "orca_real_bot") ?? [], ra = H === "orca_linked_group" ? Ja.filter(Gn) : [], oa = ra.length > 0 ? ra : vi(se), Fn = Qe?.query ?? "", An = ra.filter(({ displayName: r }) => r.toLowerCase().includes(Fn)), Pn = /* @__PURE__ */ new Set([...Ra, ...[...O].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Bn = [
    ...xi.some((r) => r.includes(Fn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Pn).flatMap((r) => An.filter(({ botId: v }) => v === r))
  ], On = An.filter(({ botId: r }) => !Pn.has(r)), ca = [...Bn, ...On], ya = !!(Qe && ca.length);
  u.useEffect(() => {
    if (Xt.current === void 0 || !xt.current) return;
    const r = Xt.current;
    Xt.current = void 0, xt.current.focus(), xt.current.setSelectionRange(r, r);
  }, [ae]);
  const Na = ra.filter((r) => !r.paused).length, la = ra.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ln = la === "local_builtin_studio" && Ja.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ja.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Ae, children: "导入已有团队" })
  ] }), ka = oa.find((r) => r.botId === se) ?? oa[0] ?? null, wa = te ?? yi({
    roomMode: la,
    orcaConnected: S,
    linkedBotCount: Na
  }), da = [...O].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Gt = () => {
    xe(!1), _e(!1), l(!1);
  }, Oe = () => {
    jt(void 0), Re(!1), Ye(!1), C(!1), Z(!1), U(!1), re(!1), Me(!1);
  }, zn = ge || Ee || Et || ya || we || St || M || I || q || $ || ye;
  u.useEffect(() => {
    if (!zn) return;
    const r = (j) => {
      j.key === "Escape" && (Gt(), Oe());
    }, v = (j) => {
      const Y = j.target;
      if (Y instanceof Node) {
        if (!jn.current?.contains(Y)) {
          Gt(), Oe();
          return;
        }
        In.current?.contains(Y) || Gt(), Tn.current?.contains(Y) || Oe();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", v), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", v);
    };
  }, [zn]);
  const Ys = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, Ya = (r, v) => {
    const j = r.slice(0, v), Y = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(j), le = Y?.[1]?.toLowerCase();
    if (le === void 0 || le.includes(" ") && !ra.some(({ displayName: yt }) => yt.toLowerCase().startsWith(le))) {
      jt(void 0);
      return;
    }
    const pe = v - (Y?.[1]?.length ?? 0) - 1, rt = r[pe - 1];
    if (rt && /[._%+@-]/.test(rt)) {
      jt(void 0);
      return;
    }
    Qe?.start === pe && Qe.end === v && Qe.query === le || (jt({ start: pe, end: v, query: le }), Va(-1), Ye(!1), C(!1));
  }, Qs = (r, v) => {
    ie(r), r.startsWith("/") ? (Re(!0), jt(void 0), Ye(!1), C(!1)) : (Re(!1), Ya(r, v));
  }, Qa = async (r) => {
    it(null);
    try {
      const v = await r();
      Je((j) => [...new Map(
        [...j, ...v].map((Y) => [Y.filePath, Y])
      ).values()].slice(0, 16));
    } catch (v) {
      it(v instanceof Error ? v.message : String(v));
    }
  }, Hn = (r) => Qa(
    async () => r.map((v) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: wi(v.name),
      filePath: v.name,
      displayName: v.name,
      ...v.type ? { mimeType: v.type } : {},
      sizeBytes: v.size
    }))
  ), ei = (r) => {
    r.preventDefault(), B(!1);
    const v = Array.from(r.dataTransfer.files);
    v.length && (aa ? Qa(() => aa(v)) : Hn(v));
  }, Aa = (r = "idle") => {
    const v = ae.trim();
    if (!(!v && De.length === 0)) {
      if (r === "steer_now" && Ve) {
        Ve({
          content: v,
          ...De.length > 0 ? { attachments: De } : {},
          ...Se ? { selectedSkillId: Se } : {}
        }), ie(""), Je([]), Be(null), Oe(), xt.current && (xt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !kt && ut) {
        ut(v), ie(""), Be(null), xt.current && (xt.current.style.height = "auto");
        return;
      }
      ee ? ee({
        content: v,
        ...De.length > 0 ? { attachments: De } : {},
        ...Se ? { selectedSkillId: Se } : {}
      }) : Ge(v), ie(""), Je([]), Be(null), Oe(), xt.current && (xt.current.style.height = "auto");
    }
  }, ti = (r) => {
    r.preventDefault(), Aa(da ? "queue" : "idle");
  }, ai = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (ya) {
        if (r.key === "Escape") {
          r.preventDefault(), jt(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const v = ca.length, j = Lt < 0 ? r.key === "ArrowDown" ? 0 : v - 1 : (Lt + (r.key === "ArrowDown" ? 1 : -1) + v) % v;
          Va(j), document.getElementById(`mention-option-${ca[j]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const v = ca[Math.max(Lt, 0)];
          v && Wn(v);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Aa(da ? "queue" : "idle"));
    }
  }, Wn = (r) => {
    if (!Qe) return;
    const v = `@${r.displayName} `, j = ae.slice(Qe.end).replace(/^ +/, "");
    Xt.current = Qe.start + v.length, ie(ae.slice(0, Qe.start) + v + j), r.botId !== "everyone" && xa((Y) => [r.botId, ...Y.filter((le) => le !== r.botId)]), jt(void 0);
  }, ni = (r) => {
    qs((v) => ({
      ...v,
      [r]: !v[r]
    }));
  }, zt = ka ? ka.displayName : "分镜导演", en = A.find((r) => r.agentId === oe) ?? A.find((r) => r.isDefault) ?? A[0] ?? null, Jt = J.find((r) => r.modelId === ve) ?? J.find((r) => r.isDefault) ?? J[0] ?? null, si = k.find((r) => r.id === R) ?? k[0] ?? { label: "本机" }, Pa = Q.find((r) => r.sessionId === fe) ?? null, Ba = S && A.length > 0, Zn = Ba ? [
    en?.displayName ?? en?.agentId,
    Jt?.label ?? Jt?.modelId,
    Jt && Jt.effortsKnown !== !1 && Jt.efforts.length > 0 ? me ?? Jt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Un = new Map(dt.map((r) => [r.botId, r])), ii = dt.filter(({ state: r }) => r === "working").length, Ca = wa.mcpServers[0], tn = D?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ma = la === "orca_linked_group" ? `${Na} 位真实 Bot 已连接 · ${ii} 位工作中 · 默认负责人：${zt}` : `本地协作模式 · 默认负责人：${zt}（连接 Orca 后可切换真实团队）`, ri = new Set(w), Sa = [...x].reverse().find((r) => !ri.has(r.auditId)), oi = s.length > 0 || i.length > 0, Vn = O.length > 0 || ia.length > 0 || !!(be && be.length > 0) || !!(Sa && $e), Oa = f.projectCostCapUsd <= 0 || f.runCostCapUsd <= 0, ja = Oa ? e === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Rn.toFixed(2)}/$${ro(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: jn,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": la,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: In,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Na > 0 && S ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Na > 0 && S ? "green" : "muted",
                    title: E ? `${E} · ${Ma}` : Ma,
                    "aria-label": E ? `${E} · ${Ma}` : Ma
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": E ? !0 : void 0, title: E ?? tn, children: E ? `Orca Group · ${E}` : tn }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Et,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${zt}）`,
                    onClick: () => {
                      const r = !Et;
                      Gt(), l(r);
                    },
                    children: [
                      la === "local_builtin_studio" ? "内置预览 · " : "",
                      oa.length,
                      " 人"
                    ]
                  }
                ),
                ia.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      ia.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${ge ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ge,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ge;
                      Gt(), xe(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ee ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ee,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Ee;
                      Gt(), _e(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              Et && /* @__PURE__ */ t.jsxs(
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
                        zt,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: la === "orca_linked_group" ? `${Na} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    oa.map((r) => {
                      const v = r.botId === ka?.botId, j = S && r.origin === "orca_real_bot" && Gn(r) && !r.paused, Y = Un.get(r.botId), le = Y?.state === "waiting" ? "dot-warn" : Y?.state === "offline" ? "dot-muted" : j ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${v ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(v),
                          "data-online-dot": j ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${le}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : Y ? ys[Y.state] : j ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${v ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${r.botId}`,
                                title: v ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${r.displayName}）`,
                                "aria-label": `设 ${r.displayName} 为默认负责人`,
                                "aria-pressed": v,
                                onClick: () => {
                                  Ke?.(r.botId), l(!1);
                                },
                                children: v ? "★ 默认" : "☆ 设为默认"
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
              ge && /* @__PURE__ */ t.jsxs(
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
                          xe(!1), Ae?.();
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
                          xe(!1), st?.();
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
                          xe(!1), nt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Ie && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          xe(!1), Ie(ka?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Ca && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ca.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Ca.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ee && /* @__PURE__ */ t.jsxs(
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
                          _e(!1), de("brand-15s-flagship");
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
                          _e(!1), de("tech-unboxing-15s");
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
                          _e(!1), de("mood-color-demo");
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
                          _e(!1), Oe(), C((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          ja,
                          "）"
                        ]
                      }
                    ),
                    Ue && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          _e(!1), Ue();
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
        dt.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: oa.map(({ botId: r, displayName: v }) => {
          const j = Un.get(r);
          return j && /* @__PURE__ */ t.jsxs("div", { "data-state": j.state, "data-active-chat-id": j.activeChatId, title: j.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              v,
              " · ",
              ys[j.state]
            ] }),
            j.activeSummary && /* @__PURE__ */ t.jsx("small", { children: j.activeSummary })
          ] }, r);
        }) }),
        Ln,
        he && !he.cancelled && (he.activeRelays.length > 0 || he.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, he.hopCount)}/${he.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, he.hopCount)}/${he.maxHops})`,
                he.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${he.queuedTargets.length} 项` : ` · ${he.queuedTargets.length} queued`)
              ] }),
              Pt && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Pt,
                  children: e === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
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
            ref: Ga,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Fa.current = !0 : r.scrollTop < $n.current && (Fa.current = !1), $n.current = r.scrollTop;
            },
            onClick: Gt,
            children: [
              E && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${E}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${E}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              F && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: F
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
              d && !ia.some(
                (r) => !!r.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: d
                }
              ),
              !Vn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ln,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: no.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      ee ? ee({ content: r }) : Ge(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              O.map((r) => {
                const v = r.turnTrace, j = v?.actionExecution, Y = V?.[r.messageId], le = !!Vs[r.messageId], pe = v?.state === "working", rt = v?.activitySteps?.length ? v.activitySteps : v ? Qr(v) : [], yt = [...rt].reverse().find((ne) => ne.kind === "tool" && ne.state === "running"), La = [...rt].reverse().find((ne) => ne.kind === "assistant_note"), Ia = pe && v.agentStatusDetail === "waiting_approval", an = eo(v?.startedAtMs, pe ? Math.max(Js, v.startedAtMs ?? 0) : v?.completedAtMs), ci = Ia ? "等待确认中" : yt ? `正在执行：${yt.label}` : "思考中", li = !pe || r.content !== La?.label && r.content !== La?.detail && !(v.orcaChatId && rt.length && r.content.startsWith("已发送给「"));
                return /* @__PURE__ */ t.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${r.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${r.messageId}`,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: r.senderName }),
                        v && /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${v.state}`,
                            "data-testid": `turn-state-pill-${r.messageId}`,
                            children: so[v.state]
                          }
                        )
                      ] }),
                      pe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: v.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        ci,
                        rt.length > 0 && ` · ${rt.length} 步`,
                        an !== void 0 && ` · ${an}s`
                      ] }),
                      rt.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !pe && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": le,
                            onClick: () => ni(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: le ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: ao(rt, an) })
                            ]
                          }
                        ),
                        (pe || le) && /* @__PURE__ */ t.jsx(to, { messageId: r.messageId, steps: rt, live: pe })
                      ] }),
                      li && (r.senderType === "bot" && (v?.state === "done" || !v) ? _i(r.content).map((ne, et) => {
                        if (ne.kind === "treatment") {
                          const Ht = (ua) => {
                            ee ? ee({ content: ua }) : Ge(ua);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Yr,
                            {
                              data: ne.data,
                              onStartShoot: (ua) => Ht(`按视觉方案「${ua.title}」立即按此开拍执行`),
                              onSwitchLook: (ua) => Ht(`保留「${ua.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${et}`
                          );
                        }
                        return ne.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Jr,
                          {
                            data: ne.data,
                            defaultScopeTag: qt,
                            onLoadContactSheetPreview: na,
                            onSubmitTasteCorrection: Kt,
                            onDirectExport: vt
                          },
                          `${r.messageId}_r_${et}`
                        ) : /* @__PURE__ */ t.jsx(Gr, { text: ne.text }, `${r.messageId}_m_${et}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      j && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: j.summaryZh }),
                        j.status === "applied" && ft?.(j.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => bt?.(r.messageId), children: "撤销" }),
                        j.pendingActions?.some((ne) => ne.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ut?.(r.messageId), children: "采纳到时间轴" }),
                        j.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          j.skippedCount,
                          " 项：",
                          j.warnings?.at(-1)
                        ] }),
                        j.pendingMediaAuthorizations && j.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!Sn[r.messageId],
                                onChange: (ne) => {
                                  const et = ne.currentTarget.checked;
                                  Xs((Ht) => ({ ...Ht, [r.messageId]: et }));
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
                              disabled: !qe,
                              onClick: () => qe?.(r.messageId, !!Sn[r.messageId]),
                              children: `全部上轨（共 ${j.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        j.pendingMediaAuthorizations?.map((ne) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (et) => {
                              et.preventDefault(), lt?.(r.messageId, ne.requestId, new FormData(et.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: ne.title ?? ne.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: ne.filePath, children: ne.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[ne.mediaKind],
                                " · ",
                                ne.sizeBytes.toLocaleString(),
                                " B · ",
                                ne.targetTrack ?? (ne.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                ne.startFrame !== void 0 ? `${ne.startFrame} 帧` : ne.startSec !== void 0 ? `${ne.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !lt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ne.requestId
                        )),
                        j.pendingActions?.map((ne, et) => ne.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ne.prompt
                        ] }, et))
                      ] }),
                      r.senderType === "system" && r.content === ki && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Ae,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? v?.orcaChatId) && (Ia || v?.state === "blocked" && He?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Ia && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: Ot[r.messageId] ?? "",
                                onChange: (ne) => {
                                  const et = ne.target.value;
                                  Mt((Ht) => ({ ...Ht, [r.messageId]: et }));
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
                                  const ne = r.orcaChatId ?? v?.orcaChatId ?? "", et = (Ot[r.messageId] ?? "").trim() || "同意继续";
                                  Le && ne ? Le({
                                    kind: "chat_waiting_reply",
                                    environmentId: v?.orcaChatEnvironment ?? R,
                                    sessionId: ne,
                                    replyText: et
                                  }) : ee && ee({ content: et }), Mt((Ht) => ({ ...Ht, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        v?.state === "blocked" && He?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => We?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      Y && /* @__PURE__ */ t.jsxs("div", { role: "error" in Y ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in Y ? `未能投递至执行引擎：${Y.error}` : `已投递 · 回执：${Y.messageId}`,
                        "error" in Y && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                je ? je(r, { kind: "retry", labelZh: "一键重试投递" }) : Xe?.(r);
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
                                je ? je(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Xe?.(r);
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
                                je ? je(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Oe(), re(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((ne) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        ne.displayName
                      ] }, ne.attachmentId)) }),
                      v?.thinkingSummary && !pe && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${r.messageId}`,
                          children: [
                            "💭 ",
                            v.thinkingSummary
                          ]
                        }
                      ),
                      v?.artifactLinks && v.artifactLinks.length > 0 && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${r.messageId}`,
                          children: v.artifactLinks.map((ne) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            ne.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            ne.labelZh
                          ] }, ne.artifactId))
                        }
                      ),
                      v && !v.orcaChatId && (v.state === "working" || v.state === "thinking" || v.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => K?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              be && be.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        be.reduce((r, v) => r + v.estimatedCostUsd, 0).toFixed(2),
                        be.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: be.map((r, v) => {
                      const j = r.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${v + 1}`,
                          "data-channel": r.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              v + 1,
                              " 镜 ·",
                              " ",
                              r.shotSemanticClass === "title_typography" ? "标题字卡" : r.shotSemanticClass === "infographic_motion" ? "数据动效" : r.shotSemanticClass === "brand_endcard" ? "品牌落版" : r.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: j ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: j ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((Y) => Wa(Y)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
              ia.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: ia.map((r) => {
                const v = r.conflictId ? b.find(
                  (Y) => Y.conflictId === r.conflictId
                ) ?? null : null, j = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ t.jsx(
                  qr,
                  {
                    locale: e,
                    card: r,
                    activePlan: j,
                    conflictSession: v,
                    autoApprovePolicy: y,
                    conflictAuditLog: x,
                    rolledBackAuditIds: w,
                    activeCompareCandidateId: c,
                    errorMessage: r.providerBudgetRequest ? Ks ?? d : null,
                    onSelectOption: (Y, le, pe) => {
                      Gs(Y, le, pe);
                    },
                    onFreeformReply: (Y, le) => Ct?.(Y, le),
                    onToggleSplitComparePatch: Te,
                    onToggleAutoApprovePolicy: tt,
                    onRollbackConflictAudit: $e
                  },
                  r.decisionId
                );
              }) }),
              Sa && $e && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Sa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Sa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => $e(Sa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Vn && oi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const v = io(r.authorBotId), j = o === r.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${r.patchId}`,
                        style: { borderLeftColor: v.colorHex },
                        children: [
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${v.colorHex}26`,
                                  color: v.colorHex,
                                  borderColor: `${v.colorHex}66`
                                },
                                children: v.displayNameZh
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
                                onClick: () => Pe(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${j ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => Vt(r.patchId),
                                children: j ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => wt(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => Ft(r.patchId),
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
                            onClick: () => ba(r.clipId, r.takeId),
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
            ref: Tn,
            className: `ovs-composer-dock${T ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: ti,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), B(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && B(!1);
            },
            onDrop: ei,
            children: [
              /* @__PURE__ */ t.jsx(
                Di,
                {
                  open: M,
                  locale: e,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: Rn,
                  costLedger: m,
                  onChangePermissionMode: ga,
                  onUpdateBudgetCap: At,
                  onOpenModelSettings: Ue
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ri,
                {
                  open: I,
                  locale: e,
                  onPickAttachment: () => {
                    Oe(), Ze ? Qa(Ze) : Dn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = xt.current;
                    if (Oe(), !r) return;
                    r.focus();
                    const { selectionStart: v, selectionEnd: j } = r, Y = ae.slice(0, v), le = Y + (Y && !/[\s\p{P}]$/u.test(Y) ? " @" : "@"), pe = le + ae.slice(j);
                    Xt.current = le.length, ie(pe), Ya(pe, le.length);
                  },
                  onTriggerSlash: () => {
                    Oe(), Re(!0);
                  },
                  onTriggerSkills: () => {
                    Oe(), Ye(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Fi,
                {
                  open: q,
                  locale: e,
                  members: oa,
                  defaultResponderBotId: ka?.botId ?? null,
                  mentionOnly: ct,
                  onSelectResponder: (r) => {
                    Dt?.(!1), Ke?.(r), U(!1);
                  },
                  onSelectMentionOnly: () => {
                    Dt?.(!0), U(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ai,
                {
                  open: $,
                  locale: e,
                  orcaConnected: S,
                  loadingEngines: G,
                  loadingModels: ue,
                  engines: A,
                  models: J,
                  selectedAgentId: en?.agentId ?? null,
                  selectedModelId: Jt?.modelId ?? null,
                  selectedEffort: me,
                  hasActiveSession: !!(fe || O.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => Fe?.(r),
                  onSelectModel: (r, v) => {
                    ht?.(r, v), re(!1);
                  },
                  onSelectEffort: (r) => {
                    W?.(r), re(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Pi,
                {
                  open: ye,
                  locale: e,
                  memberName: zt,
                  environments: k,
                  activeEnvironmentId: R,
                  sessions: Q,
                  activeSessionId: fe,
                  loading: It,
                  onClose: () => Me(!1),
                  onSelectEnvironment: L,
                  onSelectSession: (r) => {
                    Tt?.(r), Me(!1);
                  },
                  onCreateNewSession: () => {
                    ta?.(), Me(!1);
                  },
                  onRenameSession: (r, v) => pt?.(r, v)
                }
              ),
              !Ze && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Dn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Hn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              at && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                at
              ] }),
              ya && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Bn], ["BOTS", On]].map(([r, v]) => v.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    v.map((j, Y) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${j.botId}`,
                        "data-testid": `mention-option-${j.botId}`,
                        "aria-selected": ca[Math.max(Lt, 0)]?.botId === j.botId,
                        onMouseDown: (le) => le.preventDefault(),
                        onClick: () => Wn(j),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${Y % 3}`, children: j.botId === "everyone" ? "👥" : j.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: j.displayName }),
                          j.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      j.botId
                    ))
                  ] }, r))
                }
              ),
              we && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: wa.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        ie(`${r.command} `), Re(!1);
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
              St && (() => {
                const r = wa.installedSkills.filter(
                  (j) => j.category !== "director" && !Jn(j.skillId)
                ), v = wa.installedSkills.filter(
                  (j) => j.category === "director" || Jn(j.skillId)
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      r.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            r.map((j) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${j.skillId}`,
                                onClick: () => {
                                  ie(j.triggerPromptZh), Be(null), Ye(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: j.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: j.descriptionZh })
                                ]
                              },
                              j.skillId
                            ))
                          ]
                        }
                      ),
                      v.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            v.map((j) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${j.skillId}`,
                                onClick: () => {
                                  ie(j.triggerPromptZh), Be(j.skillId), Ye(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: j.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: j.descriptionZh })
                                ]
                              },
                              j.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                Se && (() => {
                  const r = wa.installedSkills.find(
                    (v) => v.skillId === Se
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
                              r?.labelZh ?? Se
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Be(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                De.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: De.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => Je(
                                (v) => v.filter(
                                  (j) => j.attachmentId !== r.attachmentId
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
                ze.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      ze.length,
                      "）：",
                      ze[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: xt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${zt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ae,
                    "aria-autocomplete": "list",
                    "aria-controls": ya ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ya && Lt >= 0 ? `mention-option-${ca[Lt]?.botId}` : void 0,
                    onChange: (r) => {
                      Qs(r.target.value, r.target.selectionStart), Ys(r.target);
                    },
                    onSelect: (r) => {
                      const v = r.currentTarget;
                      v.selectionStart === v.selectionEnd && !v.value.startsWith("/") ? Ya(v.value, v.selectionStart) : jt(void 0);
                    },
                    onKeyDown: ai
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
                            className: `ovs-composer-icon-btn ${I ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": I,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !I;
                              Oe(), Z(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${q ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": q,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !q;
                              Oe(), U(r);
                            },
                            children: e === "zh-CN" ? `回复：${ct ? "仅 @" : zt} ▾` : `Replies: ${ct ? "Mentions" : zt} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Oa ? "ovs-composer-budget-local" : ""} ${M ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Oa ? "true" : "false",
                            "aria-label": e === "zh-CN" ? `执行护栏与预算：${ja}` : `Guardrail & budget: ${ja}`,
                            "aria-expanded": M,
                            title: Oa ? e === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${f.runCostCapUsd.toFixed(2)} · 工程 ${ja}）`,
                            onClick: () => {
                              const r = !M;
                              Oe(), C(r);
                            },
                            children: [
                              "🛡 ",
                              ja
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${$ ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ba,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": $,
                            title: Zn,
                            onClick: () => {
                              if (!Ba) return;
                              const r = !$;
                              Oe(), re(r);
                            },
                            children: [
                              Zn,
                              Ba ? " ▾" : ""
                            ]
                          }
                        ),
                        da ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!da.turnTrace?.workerLinks?.length || !da.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => K?.(da.messageId),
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
                              onClick: () => Aa("queue"),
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
                              onClick: () => Aa("steer_now"),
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
                        "aria-expanded": ye,
                        onClick: () => {
                          const r = !ye;
                          Oe(), r && Zt?.(), Me(r);
                        },
                        children: [
                          "🖥 ",
                          si.label,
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
                        "aria-expanded": ye,
                        onClick: () => {
                          const r = !ye;
                          Oe(), r && Zt?.(), Me(r);
                        },
                        children: [
                          "👥 ",
                          E || X || tn,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Pa ? Pa.title : Ma,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Ca?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Pa ? Pa.title : Ca?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Zs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function Us(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const a = e.mediaRef.uri;
  return n?.[a] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(a) ? a : void 0;
}
function Ns(e, n, a, s, i, o, c, d, g, f = !1) {
  const m = Zs(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", h = m ? c?.[m] : void 0, [b, y] = u.useState(), x = h ?? (b?.uri === m && b?.projectFilePath === g ? b?.url : void 0), [w, _] = u.useState(), D = u.useRef(null), H = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, E = u.useRef({ sourceTime: H, playing: a, muted: s });
  return E.current = { sourceTime: H, playing: a, muted: s }, u.useEffect(() => {
    if (!m || h || !d) return;
    let S = !0;
    return d(m).then((z) => {
      S && y({ uri: m, url: z, projectFilePath: g });
    }).catch(() => {
    }), () => {
      S = !1;
    };
  }, [m, h, d, g]), u.useEffect(() => {
    if (!x || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(x)) return;
    const S = document.createElement("canvas");
    S.width = i, S.height = o;
    const z = S.getContext("2d", { willReadFrequently: !0 });
    if (!z) return;
    const se = (X, k, R) => {
      if (!k || !R) return;
      const L = Math.min(i / k, o / R);
      f ? z.clearRect(0, 0, i, o) : (z.fillStyle = "#000", z.fillRect(0, 0, i, o)), z.drawImage(X, (i - k * L) / 2, (o - R * L) / 2, k * L, R * L), _({ url: x, frame: z.getImageData(0, 0, i, o) });
    };
    if (p) {
      const X = new Image();
      return X.crossOrigin = "anonymous", X.onload = () => se(X, X.naturalWidth, X.naturalHeight), X.src = x, () => {
        X.onload = null, X.removeAttribute("src");
      };
    }
    const O = document.createElement("video");
    D.current = O, O.playsInline = !0, O.crossOrigin = "anonymous", O.preload = "auto";
    let te;
    const F = () => {
      !O.seeking && O.readyState >= 2 && se(O, O.videoWidth, O.videoHeight);
    }, V = () => {
      D.current === O && (F(), te = O.requestVideoFrameCallback(V));
    };
    return O.onloadedmetadata = () => Ua(O, E.current, !0), O.onloadeddata = F, O.onseeked = F, O.requestVideoFrameCallback ? te = O.requestVideoFrameCallback(V) : O.ontimeupdate = F, O.src = x, () => {
      D.current = null, te !== void 0 && O.cancelVideoFrameCallback(te), O.pause(), O.onloadedmetadata = O.onloadeddata = O.onseeked = O.ontimeupdate = null, O.removeAttribute("src"), O.load();
    };
  }, [x, p, i, o, f]), u.useEffect(() => {
    D.current && Ua(D.current, E.current);
  }, [x, e?.id, H, a, s]), w?.url === x ? w?.frame : void 0;
}
function oo(e, n, a, s, i, o, c) {
  const [d, g] = u.useState({}), [f, m] = u.useState({}), p = u.useRef(/* @__PURE__ */ new Map()), h = u.useRef({ playing: n, width: a, height: s });
  h.current = { playing: n, width: a, height: s };
  const b = e.map((w) => {
    const _ = Zs(w.clip) ? w.clip.mediaRef.uri : Us(w.clip, i), D = `${c ?? ""}::${_ ?? ""}`, H = _ ? i?.[_] ?? d[D] : void 0, E = ce(w.clip.sourceRange.startTime) + Math.min(
      Math.max(0, ce(w.clip.sourceRange.duration) - 1e-3),
      Math.max(0, w.sourceOffset)
    );
    return { clip: w.clip, uri: _, cacheKey: D, url: H, sourceTime: E };
  }), y = b.filter((w) => w.uri && !w.url).map((w) => w.cacheKey).join("|");
  u.useEffect(() => {
    if (!o || !y) return;
    let w = !0;
    for (const _ of b) {
      if (!_.uri || _.url) continue;
      const { uri: D, cacheKey: H } = _;
      o(D).then((E) => {
        !w || !E || g((S) => S[H] === E ? S : { ...S, [H]: E });
      }).catch(() => {
      });
    }
    return () => {
      w = !1;
    };
  }, [o, y]);
  const x = b.map((w) => `${w.clip.id}:${w.url ?? ""}:${w.clip.mediaRef.kind}`).join("|");
  return u.useEffect(() => {
    const w = p.current, _ = /* @__PURE__ */ new Set();
    for (const D of b) {
      if (!D.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(D.url)) continue;
      _.add(D.clip.id);
      const H = w.get(D.clip.id);
      if (H && H.url === D.url) {
        H.sync(D.sourceTime, h.current.playing);
        continue;
      }
      H && (H.cleanup(), w.delete(D.clip.id));
      const { url: E, clip: S } = D, z = S.mediaRef.kind === "image", se = document.createElement("canvas");
      se.width = a, se.height = s;
      const O = se.getContext("2d", { willReadFrequently: !0 });
      if (!O) continue;
      const te = (F, V, X) => {
        if (!V || !X) return;
        const k = Math.min(a / V, s / X);
        O.clearRect(0, 0, a, s), O.drawImage(F, (a - V * k) / 2, (s - X * k) / 2, V * k, X * k);
        const R = O.getImageData(0, 0, a, s);
        m((L) => ({ ...L, [S.id]: R }));
      };
      if (z) {
        const F = new Image();
        F.crossOrigin = "anonymous", F.onload = () => te(F, F.naturalWidth, F.naturalHeight), F.src = E, w.set(S.id, {
          url: E,
          sync: () => {
          },
          cleanup: () => {
            F.onload = null, F.removeAttribute("src");
          }
        });
      } else {
        const F = document.createElement("video");
        F.playsInline = !0, F.crossOrigin = "anonymous", F.preload = "auto", F.muted = !0;
        let V = { sourceTime: D.sourceTime, playing: h.current.playing, muted: !0 }, X;
        const k = () => {
          !F.seeking && F.readyState >= 2 && te(F, F.videoWidth, F.videoHeight);
        }, R = () => {
          w.has(S.id) && (k(), X = F.requestVideoFrameCallback(R));
        };
        F.onloadedmetadata = () => Ua(F, V, !0), F.onloadeddata = k, F.onseeked = k, F.requestVideoFrameCallback ? X = F.requestVideoFrameCallback(R) : F.ontimeupdate = k, F.src = E, w.set(S.id, {
          url: E,
          sync: (L, A) => {
            V = { sourceTime: L, playing: A, muted: !0 }, Ua(F, V);
          },
          cleanup: () => {
            X !== void 0 && F.cancelVideoFrameCallback(X), F.pause(), F.onloadedmetadata = F.onloadeddata = F.onseeked = F.ontimeupdate = null, F.removeAttribute("src"), F.load();
          }
        });
      }
    }
    for (const [D, H] of w.entries())
      _.has(D) || (H.cleanup(), w.delete(D), m((E) => {
        if (!(D in E)) return E;
        const S = { ...E };
        return delete S[D], S;
      }));
  }, [x, a, s]), u.useEffect(() => {
    for (const w of b)
      p.current.get(w.clip.id)?.sync(w.sourceTime, n);
  }, [n, e, x]), u.useEffect(() => () => {
    for (const w of p.current.values())
      w.cleanup();
    p.current.clear();
  }, []), f;
}
function co(e, n, a, s, i) {
  const [o, c] = u.useState({}), d = u.useRef(/* @__PURE__ */ new Map()), g = u.useRef({ clips: [], playing: n }), f = e.map((h) => {
    const b = Us(h.clip, a), y = `${i ?? ""}::${b ?? ""}`, x = b ? a?.[b] ?? o[y] : void 0;
    return {
      clipId: h.clip.id,
      uri: b,
      cacheKey: y,
      url: x,
      sourceTimeSec: h.sourceTimeSec,
      elementVolume: h.elementVolume
    };
  });
  g.current = { clips: f, playing: n };
  const m = f.filter((h) => h.uri && !h.url).map((h) => h.cacheKey).join("|");
  u.useEffect(() => {
    if (!s || !m) return;
    let h = !0;
    for (const b of f) {
      if (!b.uri || b.url) continue;
      const { uri: y, cacheKey: x } = b;
      s(y).then((w) => {
        !h || !w || c((_) => _[x] === w ? _ : { ..._, [x]: w });
      }).catch(() => {
      });
    }
    return () => {
      h = !1;
    };
  }, [s, m]);
  const p = f.map((h) => `${h.clipId}:${h.url ?? ""}`).join("|");
  u.useEffect(() => {
    const h = d.current, b = /* @__PURE__ */ new Set();
    for (const y of f) {
      if (!y.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(y.url)) continue;
      b.add(y.clipId);
      let x = h.get(y.clipId);
      if (x && x.url !== y.url && (x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y.clipId), x = void 0), !x) {
        const w = document.createElement("audio");
        w.preload = "auto", w.crossOrigin = "anonymous";
        const _ = y.clipId;
        w.onloadedmetadata = () => {
          const D = g.current.clips.find((H) => H.clipId === _);
          D && ks(w, D.sourceTimeSec, D.elementVolume, g.current.playing, !0);
        }, w.src = y.url, x = { url: y.url, element: w }, h.set(y.clipId, x);
      }
      ks(x.element, y.sourceTimeSec, y.elementVolume, n);
    }
    for (const [y, x] of h.entries())
      b.has(y) || (x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y));
  }, [p, n, e]), u.useEffect(() => () => {
    for (const h of d.current.values())
      h.element.pause(), h.element.removeAttribute("src"), h.element.load();
    d.current.clear();
  }, []);
}
function ks(e, n, a, s, i = !1) {
  if (e.muted = !1, e.volume = Math.max(0, Math.min(1, a)), s || e.pause(), e.readyState >= 1) {
    const o = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, c = Math.min(Math.max(0, n), o);
    Number.isFinite(c) && Math.abs(e.currentTime - c) > (s && !i ? 0.15 : 2e-3) && (e.currentTime = c);
  }
  s && e.paused && e.play().catch(() => {
  });
}
function Ua(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const wn = 0.25, Cn = 4, mn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ws = [0.5, 1, 1.5, 2, 3], Ne = 480, ke = 270;
function Cs(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(wn, Math.min(Cn, e));
  return Math.round(n * 100) / 100;
}
function Ms(e, n) {
  if (n === "in")
    return mn.find((s) => s > e + 1e-4) ?? Cn;
  for (let a = mn.length - 1; a >= 0; a -= 1) {
    const s = mn[a];
    if (s < e - 1e-4)
      return s;
  }
  return wn;
}
function lo(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function uo(e, n) {
  const a = Ha(e.rate), s = Ha(n);
  return a.num === s.num && a.den === s.den ? e.value : Is(e, n, "nearest").value;
}
function mo(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, uo(n, s));
  return Si(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function ho(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function po(e, n) {
  const a = Math.max(0, ce(n)), s = e.tracks.filter(
    (d) => d.kind === "video" && _t(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !i || d.solo), c = [];
  for (const d of o) {
    const g = d.clips.find((f) => {
      if (!f.enabled || ho(f)) return !1;
      const m = a - ce(f.timelineStart);
      return m >= 0 && m < ce(f.sourceRange.duration);
    });
    g && c.push({
      track: d,
      clip: g,
      sourceOffset: a - ce(g.timelineStart)
    });
  }
  return c;
}
function fo(e, n, a) {
  const s = a.filter((o) => !!(o && o.width === e && o.height === n));
  if (s.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const o of s) {
    const c = o.data;
    for (let d = 0; d < i.length; d += 4) {
      const g = c[d + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        i[d] = c[d], i[d + 1] = c[d + 1], i[d + 2] = c[d + 2], i[d + 3] = 255;
        continue;
      }
      const f = g / 255, m = (i[d + 3] ?? 0) / 255, p = f + m * (1 - f);
      p <= 0 || (i[d] = Math.round((c[d] * f + i[d] * m * (1 - f)) / p), i[d + 1] = Math.round((c[d + 1] * f + i[d + 1] * m * (1 - f)) / p), i[d + 2] = Math.round((c[d + 2] * f + i[d + 2] * m * (1 - f)) / p), i[d + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function bo(e) {
  return e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function go(e, n) {
  const a = Math.max(0, ce(n)), s = e.filter(
    (d) => d.kind === "audio" && _t(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !d.muted && (!i || d.solo)), c = [];
  for (const d of o) {
    const g = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, f = bo(g), m = Math.max(0, Math.min(1, f));
    for (const p of d.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const h = ce(p.timelineStart), b = ce(p.sourceRange.duration), y = a - h;
      if (y < 0 || y >= b) continue;
      const x = ce(p.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, y));
      c.push({
        track: d,
        clip: p,
        sourceTimeSec: x,
        gain: f,
        elementVolume: m
      });
    }
  }
  return c;
}
function vo(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !_t(b))) {
      for (const y of b.clips) {
        if (!y.enabled) continue;
        const x = ce(y.timelineStart), w = x + Math.max(0.04, ce(y.sourceRange.duration));
        if (s >= x - 1e-4 && s <= w + 1e-4) {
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
  const o = ce(i.timelineStart), c = Math.max(0.04, ce(i.sourceRange.duration)), d = o + c;
  if (s < o - 1e-4 || s > d + 1e-4)
    return null;
  const g = e.tracks.find(
    (b) => b.clips.some((y) => y.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, y) => ce(b.timelineStart) - ce(y.timelineStart)
  ) : [], m = f.findIndex((b) => b.id === i.id), p = m > 0 ? f[m - 1] ?? null : null, h = m >= 0 && m < f.length - 1 ? f[m + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = s - o;
    if (x >= -1e-4 && x <= y + 1e-4) {
      const w = Math.max(0.02, Math.min(0.98, x / y)), _ = Yn(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: w,
        displayNameZh: _.displayNameZh,
        displayNameEn: _.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: w,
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
    const b = i.transitionOut, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = d - y;
    if (s >= x - 1e-4 && s <= d + 1e-4) {
      const w = Math.max(0.02, Math.min(0.98, (s - x) / y)), _ = Yn(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: w,
        displayNameZh: _.displayNameZh,
        displayNameEn: _.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: w,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: h?.id,
          fadeToBlack: h === null
        }
      };
    }
  }
  return null;
}
function Ss(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Zi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ui(s.data), o = Vi.safeParse({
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
function xo(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !_t(f))) {
      for (const m of f.clips) {
        if (!m.enabled) continue;
        const p = ce(m.timelineStart), h = Math.max(0.04, ce(m.sourceRange.duration)), b = p + h;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const y = Ss(m);
          if (y) {
            o = m, c = y;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const f = ce(o.timelineStart), m = Math.max(0, i - f), p = Math.min(c.params.durationSec, m);
    return {
      ...c,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: p
    };
  }
  if (s)
    return null;
  const d = Ss(n);
  if (!n || !d)
    return null;
  const g = Math.min(
    d.params.durationSec,
    Math.max(0.35, d.params.durationSec * 0.35)
  );
  return {
    ...d,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function js(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = ji.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ji(s.data), o = Ii.safeParse({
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
function yo(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !_t(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const g = ce(d.timelineStart), f = Math.max(0.04, ce(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = Qn(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = Qn(n.mathExplainer.templateId);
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
function No(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !_t(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const g = ce(d.timelineStart), f = Math.max(0.04, ce(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = as(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = as(n.motion3D.presetId);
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
function ko(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !_t(c)))
      for (const d of c.clips) {
        if (!d.enabled) continue;
        const g = ce(d.timelineStart), f = Math.max(0.04, ce(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = js(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = js(n);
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
function Wo({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: d,
  projectFilePath: g,
  luts: f,
  playhead: m,
  isPlaying: p,
  canUndo: h,
  canRedo: b,
  cursorsHidden: y,
  splitCompareOpen: x,
  splitPositionPct: w,
  comparePatch: _,
  isExpanded: D = !1,
  onToggleExpand: H,
  onImportMedia: E,
  onOpenProject: S,
  onGenerateFirstShot: z,
  onTogglePlay: se,
  onUndo: O,
  onRedo: te,
  onToggleCursorsHidden: F,
  onToggleSplitCompare: V,
  onChangeSplitPosition: X
}) {
  const k = s?.enabled && !a.tracks.some((N) => !_t(N) && N.clips.some((P) => P.id === s.id)) ? s : null, [R, L] = u.useState("16:9"), [A, G] = u.useState(!1), [J, ue] = u.useState("fit"), [oe, ve] = u.useState(1), [me, Fe] = u.useState({
    x: 0,
    y: 0
  }), [ht, W] = u.useState(!1), [Q, fe] = u.useState({ width: 0, height: 0 }), It = u.useRef(null), Zt = u.useRef(null), Tt = u.useRef(null), ta = u.useRef(null), pt = u.useRef(null), ct = u.useRef(null), Dt = u.useRef(null), Ve = u.useRef(null), Le = u.useRef(null), je = u.useRef(null), Ie = u.useRef(null), [ze, kt] = u.useState(!1);
  u.useEffect(() => {
    const N = It.current;
    if (!N) return;
    (() => {
      const ie = N.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const ge = Math.floor(ie.width), xe = Math.floor(ie.height);
        fe(
          (Ee) => Ee.width === ge && Ee.height === xe ? Ee : { width: ge, height: xe }
        );
      }
    })();
    let ae = null;
    return typeof ResizeObserver < "u" && (ae = new ResizeObserver((ie) => {
      const ge = ie[0];
      if (!ge) return;
      const xe = Math.floor(ge.contentRect.width), Ee = Math.floor(ge.contentRect.height);
      xe > 0 && Ee > 0 && fe(
        (_e) => _e.width === xe && _e.height === Ee ? _e : { width: xe, height: Ee }
      );
    }), ae.observe(N)), () => {
      ae?.disconnect();
    };
  }, []);
  const He = u.useMemo(() => {
    if (Q.width <= 0 || Q.height <= 0) return null;
    const N = lo(R), P = Math.max(1, Q.width - 4), ae = Math.max(1, Q.height - 4), ie = Math.max(1, Math.floor(Math.min(P, ae * N))), ge = Math.max(1, Math.floor(ie / N));
    return { width: ie, height: ge };
  }, [Q.width, Q.height, R]), We = J === "fit" ? 1 : oe, ft = J === "custom" && oe > 1, bt = u.useMemo(() => {
    if (!ft) return { maxX: 0, maxY: 0 };
    const N = He?.width ?? Ne, P = He?.height ?? ke, ae = Q.width > 0 ? Q.width : N, ie = Q.height > 0 ? Q.height : P;
    return {
      maxX: Math.max(0, Math.round((N * oe - ae) / 2)),
      maxY: Math.max(0, Math.round((P * oe - ie) / 2))
    };
  }, [ft, He, Q.width, Q.height, oe]), Ut = u.useCallback(
    (N, P) => ({
      x: Math.max(-bt.maxX, Math.min(bt.maxX, Math.round(N))),
      y: Math.max(-bt.maxY, Math.min(bt.maxY, Math.round(P)))
    }),
    [bt.maxX, bt.maxY]
  ), lt = u.useMemo(
    () => ft ? Ut(me.x, me.y) : { x: 0, y: 0 },
    [ft, Ut, me.x, me.y]
  ), qe = u.useCallback(() => {
    ue("fit"), ve(1), Fe({ x: 0, y: 0 });
  }, []), dt = u.useCallback((N) => {
    const P = Cs(N);
    ue("custom"), ve(P), P <= 1 && Fe({ x: 0, y: 0 });
  }, []);
  u.useEffect(() => {
    const N = It.current;
    if (!N) return;
    const P = (ae) => {
      if (!(ae.ctrlKey || ae.metaKey)) return;
      ae.preventDefault();
      const ie = ae.deltaY < 0 ? 1.2 : 1 / 1.2;
      ue("custom"), ve((ge) => {
        const xe = Cs(ge * ie);
        return xe <= 1 && Fe({ x: 0, y: 0 }), xe;
      });
    };
    return N.addEventListener("wheel", P, { passive: !1 }), () => {
      N.removeEventListener("wheel", P);
    };
  }, []), u.useEffect(() => () => {
    Le.current?.(), Le.current = null;
  }, []);
  const gt = u.useMemo(() => Za(f), [f]), Rt = u.useMemo(
    () => mo(
      a.tracks,
      m,
      a.settings.fps
    ),
    [a.tracks, m, a.settings.fps]
  ), Ce = u.useMemo(
    () => vo(a, k, m),
    [a, k, m]
  ), Ke = Math.max(2, Rt.reduce((N, P) => N + P.text.split(/\r?\n/).length, 0)), nt = ce(m), Ae = (N) => N ? a.tracks.filter(_t).flatMap((P) => P.clips).find((P) => P.id === N && P.enabled) : void 0, st = u.useMemo(
    () => po(a, m),
    [a, m]
  ), Xe = st[0]?.clip, Ze = u.useMemo(
    () => i && !p ? [] : st.slice(1),
    [i, p, st]
  ), aa = u.useMemo(
    () => i && !p ? [] : go(a.tracks, m),
    [i, p, a.tracks, m]
  );
  co(
    aa,
    p,
    c,
    d,
    g
  );
  const ee = i && !p ? k : Xe, K = !!ee, ut = !!(ee && !Ci(ee) && Ze.length === 0), de = Ce?.blendOptions, Ge = ee && (ee.id === de?.fromSeed || ee.id === de?.toSeed) ? de : void 0, Pe = Ge ? Ae(ee?.id === Ge.fromSeed ? Ge.toSeed : Ge.fromSeed) : void 0, wt = Ns(
    ee,
    ee ? nt - ce(ee.timelineStart) : 0,
    p,
    !1,
    Ne,
    ke,
    c,
    d,
    g,
    ut
  ), Ft = oo(
    Ze,
    p,
    Ne,
    ke,
    c,
    d,
    g
  ), Vt = Ce?.transition.durationSec ?? 0, ba = Pe ? ce(Pe.sourceRange.duration) : 0, ga = (Pe?.id === Ge?.fromSeed ? ba - Vt : 0) + Vt * (Ge?.progress ?? 0), At = Ns(
    Pe?.id !== ee?.id ? Pe : null,
    ga,
    !1,
    !0,
    Ne,
    ke,
    c,
    d,
    g
  ), mt = u.useMemo(() => ({
    ...ee ? { [ee.id]: wt ?? pn(ee, Ne, ke) } : {},
    ...Pe ? { [Pe.id]: At ?? pn(Pe, Ne, ke) } : {}
  }), [ee, wt, Pe, At]), Ct = !!($s(ee?.id, mt, Ge) || ee?.metadata?.storyboard === !0), Te = u.useMemo(
    () => xo(
      a,
      k,
      m,
      p
    ),
    [a, k, m, p]
  ), tt = u.useMemo(
    () => No(a, k, m, p),
    [a, k, m, p]
  ), $e = u.useMemo(
    () => yo(
      a,
      k,
      m,
      p
    ),
    [a, k, m, p]
  ), be = u.useMemo(
    () => ko(
      a,
      k,
      m,
      p
    ),
    [a, k, m, p]
  ), Ue = u.useMemo(() => {
    if (!x || !o)
      return null;
    const N = _ ?? {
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
      const P = Mi(a, {
        ...N,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: P.nodeGraphs.find((ie) => ie.id === o.id) ?? P.nodeGraphs[0] ?? o,
        luts: Za(P.luts),
        label: N.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: gt,
        label: N.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, o, _, a, gt]);
  u.useEffect(() => {
    let N = !1;
    const P = ss(), ae = ss();
    return Dt.current = P, Ve.current = ae, Promise.all([
      P.initialize(Tt.current),
      ae.initialize(ct.current)
    ]).then(() => {
      N || kt(!0);
    }), () => {
      N = !0, P.dispose(), ae.dispose(), Dt.current = null, Ve.current = null;
    };
  }, []), u.useEffect(() => {
    const N = a.nodeGraphs.find((ae) => ae.id === ee?.nodeGraphId) ?? o;
    !ze || !N || !Ct || !ns(N)?.ok || (is({
      graph: N,
      luts: gt,
      activeClip: ee ?? null,
      width: Ne,
      height: ke,
      renderer: Dt.current ?? void 0,
      transitionBlend: Ge,
      decodedFrames: mt
    }), x && Ue && ct.current && (Ve.current?.attachFallbackCanvas(ct.current), ns(Ue.graph)?.ok && is({
      graph: Ue.graph,
      luts: Ue.luts,
      activeClip: ee ?? null,
      width: Ne,
      height: ke,
      renderer: Ve.current ?? void 0,
      transitionBlend: Ge,
      decodedFrames: mt
    })));
  }, [
    ze,
    Ct,
    o,
    gt,
    ee,
    a.nodeGraphs,
    mt,
    m,
    x,
    Ue,
    Ge
  ]), u.useEffect(() => {
    const N = ta.current;
    if (!N) return;
    const P = N.getContext("2d");
    if (!P) return;
    if (Ze.length === 0) {
      P.clearRect(0, 0, Ne, ke);
      return;
    }
    const ae = Ze.map((xe) => Ft[xe.clip.id]), ie = fo(Ne, ke, ae);
    if (P.clearRect(0, 0, Ne, ke), !ie) return;
    const ge = typeof P.createImageData == "function" ? P.createImageData(Ne, ke) : new ImageData(Ne, ke);
    ge.data.set(ie.data), P.putImageData(ge, 0, 0);
  }, [Ze, Ft]), u.useEffect(() => {
    const N = pt.current;
    if (!N) return;
    const P = N.getContext("2d");
    if (!P) return;
    if ($e) {
      const ie = qi({
        scene: $e.scene,
        timeSec: $e.localTimeSec,
        width: Ne,
        height: ke
      });
      za(P, ie);
      return;
    }
    if (tt) {
      const ie = Ki({
        scene: tt.scene,
        timeSec: tt.localTimeSec,
        width: Ne,
        height: ke
      });
      za(P, ie);
      return;
    }
    if (be) {
      const ie = Xi({
        templateId: be.templateId,
        timeSec: be.localTimeSec,
        params: be.params,
        width: Ne,
        height: ke
      });
      za(P, ie);
      return;
    }
    if (!Te) {
      P.clearRect(0, 0, Ne, ke);
      return;
    }
    const ae = Gi({
      templateId: Te.templateId,
      timeSec: Te.localTimeSec,
      params: Te.params,
      width: Ne,
      height: ke
    });
    za(P, ae);
  }, [$e, tt, be, Te]);
  const he = (N) => {
    const P = Zt.current;
    if (!P) return;
    const ae = P.getBoundingClientRect();
    if (ae.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (N - ae.left) / ae.width * 100))
    );
    X(ie);
  }, Pt = (N) => {
    if (N.stopPropagation(), N.preventDefault(), Ie.current = N.pointerId, G(!0), typeof N.currentTarget.setPointerCapture == "function")
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    he(N.clientX);
  }, qt = (N) => {
    A && (Ie.current !== null && typeof N.pointerId == "number" && N.pointerId !== Ie.current || (N.stopPropagation(), he(N.clientX)));
  }, na = (N) => {
    if (A && !(Ie.current !== null && typeof N.pointerId == "number" && N.pointerId !== Ie.current) && (N.stopPropagation(), Ie.current = null, G(!1), typeof N.currentTarget.releasePointerCapture == "function"))
      try {
        N.currentTarget.releasePointerCapture(N.pointerId);
      } catch {
      }
  }, Kt = (N) => {
    if (!ft || typeof N.button == "number" && N.button !== 0 || N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]'))
      return;
    N.preventDefault(), Le.current?.(), Le.current = null;
    const P = N.currentTarget, ae = N.pointerId;
    if (je.current = ae, typeof P.setPointerCapture == "function")
      try {
        P.setPointerCapture(ae);
      } catch {
      }
    const ie = N.clientX, ge = N.clientY, xe = lt.x, Ee = lt.y, _e = (M) => {
      const C = M;
      if (je.current !== null && typeof C.pointerId == "number" && C.pointerId !== je.current || !Number.isFinite(C.clientX) || !Number.isFinite(C.clientY))
        return;
      const I = C.clientX - ie, Z = C.clientY - ge;
      Fe(Ut(xe + I, Ee + Z));
    }, Et = () => {
      if (je.current = null, typeof window < "u" && (window.removeEventListener("pointermove", _e), window.removeEventListener("pointerup", l), window.removeEventListener("pointercancel", l), window.removeEventListener("blur", l)), typeof P.releasePointerCapture == "function")
        try {
          P.releasePointerCapture(ae);
        } catch {
        }
    }, l = (M) => {
      M.type !== "blur" && je.current !== null && typeof M.pointerId == "number" && M.pointerId !== je.current || (Le.current = null, Et(), W(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", _e), window.addEventListener("pointerup", l), window.addEventListener("pointercancel", l), window.addEventListener("blur", l)), Le.current = Et, W(!0);
  }, vt = Math.max(0, Math.min(100, w)), $t = Es(a).length, sa = J === "custom" && ws.some((N) => Math.abs(N - oe) < 1e-4), va = J === "fit" ? "fit" : String(oe), Bt = {
    ...He ? {
      width: `${He.width}px`,
      height: `${He.height}px`
    } : {},
    ...J === "custom" ? {
      transform: `translate3d(${lt.x}px, ${lt.y}px, 0) scale(${We})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: k?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: J === "custom" && oe <= wn,
                  onClick: () => dt(Ms(We, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: va,
                  onChange: (N) => {
                    const P = N.target.value;
                    P === "fit" ? qe() : dt(Number(P));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    J === "custom" && !sa && /* @__PURE__ */ t.jsxs("option", { value: String(oe), children: [
                      Math.round(oe * 100),
                      "%"
                    ] }),
                    ws.map((N) => /* @__PURE__ */ t.jsxs("option", { value: String(N), children: [
                      Math.round(N * 100),
                      "%"
                    ] }, N))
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
                  disabled: J === "custom" && oe >= Cn,
                  onClick: () => dt(Ms(We, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${J === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: qe,
                  children: e === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${x ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": x,
                onClick: V,
                children: e === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !y,
                onClick: F,
                children: y ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${D ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": D,
                title: D ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => H?.(),
                children: D ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!$t && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => E?.(),
            children: [
              "含未绑定占位分镜 (",
              $t,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: It,
              className: `aio-viewport-stage-box ${ft ? "aio-viewport-pannable" : ""} ${ht ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Zt,
                  className: `aio-viewport-frame aio-aspect-${R.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": J,
                  "data-preview-zoom-scale": We.toFixed(2),
                  "data-preview-pan-x": String(lt.x),
                  "data-preview-pan-y": String(lt.y),
                  style: Bt,
                  onDragOver: (N) => {
                    !K && E && N.dataTransfer.types.includes("Files") && N.preventDefault();
                  },
                  onDrop: (N) => {
                    !K && E && N.dataTransfer.files.length && (N.preventDefault(), E(Array.from(N.dataTransfer.files)));
                  },
                  onPointerDown: Kt,
                  onDoubleClick: (N) => {
                    N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]') || qe();
                  },
                  children: [
                    !K && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: z, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    K && !Ct && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ee?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Tt,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ee?.metadata?.storyboard === !0 ? ee.name : void 0,
                        "data-decoded-media": wt ? "true" : void 0,
                        "data-active-transition-preset": Ce?.transition.presetId ?? "",
                        hidden: !Ct,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: ta,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": Ze.length,
                        "data-overlay-clip-ids": Ze.map((N) => N.clip.id).join(","),
                        hidden: !K || Ze.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: pt,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Te?.templateId ?? "",
                        "data-motion-window-mode": Te?.mode ?? "",
                        hidden: !K,
                        "aria-hidden": "true"
                      }
                    ),
                    K && Ce && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Ce.displayNameZh} ${Math.round(Ce.progress * 100)}%` : `Transition · ${Ce.displayNameEn} ${Math.round(Ce.progress * 100)}%`
                      }
                    ),
                    K && !Ce && $e && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${$e.titleZh}` : `Math Motion · ${$e.titleEn}`
                      }
                    ),
                    K && !Ce && !$e && tt && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${tt.titleZh}` : `3D · ${tt.titleEn}`
                      }
                    ),
                    K && !Ce && !$e && !tt && be && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${be.titleZh}` : `Motion Canvas · ${be.titleEn}`
                      }
                    ),
                    K && !Ce && !$e && !tt && !be && Te && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${Te.nameZh}` : `Motion · ${Te.nameEn}`
                      }
                    ),
                    K && Rt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Ke > 2 ? {
                          WebkitLineClamp: Ke,
                          fontSize: `${10.5 / Ke}cqh`
                        } : void 0, children: Rt.map((N, P) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: N.style && /^#[0-9a-f]{6}$/i.test(N.style.color) ? N.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${N.id}`,
                            children: [
                              P > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              N.text
                            ]
                          },
                          N.id
                        )) })
                      }
                    ),
                    K && x && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${vt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: ct,
                                  width: Ne,
                                  height: ke,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Ct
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
                              "aria-valuenow": vt,
                              tabIndex: 0,
                              style: { left: `${vt}%` },
                              onMouseDown: (N) => N.stopPropagation(),
                              onDoubleClick: (N) => N.stopPropagation(),
                              onPointerDown: Pt,
                              onPointerMove: qt,
                              onPointerUp: na,
                              onPointerCancel: na,
                              onKeyDown: (N) => {
                                N.key === "ArrowLeft" ? (N.preventDefault(), X(Math.max(0, vt - 5))) : N.key === "ArrowRight" && (N.preventDefault(), X(Math.min(100, vt + 5)));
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
          K && x && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: vt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (N) => X(Number(N.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              vt,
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
                disabled: !h,
                title: "撤销 (Cmd+Z)",
                onClick: O,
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
                onClick: te,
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
                onClick: se,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Da(m) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((N) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${R === N ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${N}`,
              onClick: () => L(N),
              children: N
            },
            N
          )) })
        ] })
      ]
    }
  );
}
const wo = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Zo({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: d, openSettings: g, focusPrompt: f }) {
  const [m, p] = u.useState(!1), [h, b] = u.useState([]), [y, x] = u.useState(""), w = u.useRef(null);
  u.useEffect(() => {
    f && w.current?.focus();
  }, [f]);
  const [_, D] = u.useState(5), [H, E] = u.useState("480p"), [S, z] = u.useState("16:9"), [se, O] = u.useState(!1), [te, F] = u.useState({}), [V, X] = u.useState(), [k, R] = u.useState(!1), [L, A] = u.useState(), G = e.modelPoolConfig ?? Ti, J = u.useMemo(() => $i(G.customFalEndpoints).filter((W) => W.modality === "video" && G.enabledModelIds.includes(W.modelId)), [G]), ue = n?.id ?? "new-shot", oe = u.useMemo(() => {
    const W = h.filter((fe) => J.some((It) => It.modelId === fe)), Q = (fe) => te[fe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ue,
      prompt: y.trim(),
      endpointIds: (W.length ? W : J.slice(0, 1).map((fe) => fe.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: _,
      resolution: H,
      aspectRatio: S,
      audio: se,
      startImageUrl: te.startImageUrl?.trim() || void 0,
      endImageUrl: te.endImageUrl?.trim() || void 0,
      videoUrl: te.videoUrl?.trim() || void 0,
      referenceImageUrls: Q("referenceImageUrls"),
      referenceVideoUrls: Q("referenceVideoUrls"),
      referenceAudioUrls: Q("referenceAudioUrls")
    };
  }, [y, J, h, m, ue, e.id, _, H, S, se, te]);
  u.useEffect(() => {
    if (!a || !s || !i || !oe.prompt || !oe.endpointIds.length || !oe.durationSec || oe.durationSec < 2 || oe.durationSec > 45) return;
    let W = !0;
    const Q = setTimeout(() => {
      i(oe).then((fe) => {
        W && X({ request: oe, quote: fe });
      }).catch(() => {
        W && X({ request: oe, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      W = !1, clearTimeout(Q);
    };
  }, [a, s, i, oe, e.costLedger, e.budgetGuard]);
  const ve = V?.request === oe ? V.quote : void 0, me = ve?.ok ? ve.reservedCostUsd : ve?.estimatedCostUsd, Fe = e.tracks.filter((W) => W.kind === "take-candidates").flatMap((W) => W.clips.flatMap((Q) => Q.takes.filter((fe) => fe.mediaRef.metadata?.gatewayProviderId === "fal").map((fe) => ({ carrier: Q, take: fe })))), ht = async () => {
    if (!(k || !ve?.ok)) {
      R(!0), A(void 0);
      try {
        A(await o({ ...oe, confirmedMaxCostUsd: ve.reservedCostUsd }));
      } catch {
        A({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        R(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: w, value: y, maxLength: 4e3, disabled: k, onChange: (W) => x(W.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: k, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (W) => p(W.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...oe.endpointIds] : oe.endpointIds[0] ?? "",
            onChange: (W) => b(Array.from(W.target.selectedOptions, (Q) => Q.value).slice(0, 3)),
            children: [
              !J.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              J.map((W) => /* @__PURE__ */ t.jsx("option", { value: W.modelId, children: W.displayName }, W.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: _, onChange: (W) => D(Number(W.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: H, onChange: (W) => E(es.parse(W.target.value)), children: es.options.map((W) => /* @__PURE__ */ t.jsx("option", { children: W }, W)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: S, onChange: (W) => z(ts.parse(W.target.value)), children: ts.options.map((W) => /* @__PURE__ */ t.jsx("option", { children: W }, W)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: se, onChange: (W) => O(W.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        wo.map(([W, Q]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          Q,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: te[W] ?? "",
              placeholder: W.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (fe) => F({ ...te, [W]: fe.target.value })
            }
          )
        ] }, W))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        me !== void 0 && `预占 $${me.toFixed(2)} · `,
        ve?.ok ? "预算充足" : ve?.messageZh ?? "填写生成参数后显示预算与费用。",
        ve?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void ht(), disabled: !ve?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (k || L) && /* @__PURE__ */ t.jsx("p", { role: "status", children: k ? "正在生成并下载候选镜头…" : L?.messageZh }),
    L?.lanes?.filter((W) => !W.ok).map((W) => /* @__PURE__ */ t.jsxs("small", { children: [
      W.endpointId,
      "：",
      W.errorMessage ?? "生成失败"
    ] }, W.endpointId)),
    Fe.map(({ carrier: W, take: Q }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: Q.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(W.id, Q.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(Q.id), children: "采用到主轨 V1" })
    ] }, Q.id))
  ] });
}
export {
  Oo as A,
  Ao as B,
  Zo as F,
  Lo as M,
  qr as N,
  Wo as P,
  Eo as S,
  Yr as V,
  _o as a,
  on as b,
  Yi as c,
  Fo as d,
  rs as e,
  Do as f,
  Za as g,
  Po as h,
  tr as i,
  Rs as j,
  Ho as k,
  Bo as l,
  Ro as m,
  zo as n,
  Jr as o,
  To as p,
  vo as q,
  is as r,
  Ss as s,
  $o as u
};
