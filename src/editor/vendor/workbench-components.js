/* Bundled offline from IcestoneTech/video-studio-core@4611eaff8287f9e44083ac586769f0a9b02ee555 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { a1 as Ma, J as le, a2 as Ka, E as an, u as zs, z as Hs, i as kt, K as us, B as Aa, a3 as Qt, a4 as Ws, a5 as Zs, h as $n, a6 as Pa, a7 as En, a8 as Dn, a9 as Us, aa as Vs, ab as Ks, ac as qs, ad as Fn, ae as Xs, BROADCAST_MENTION_ALIASES as Gs, af as Js, ag as Ys, ah as Qs, ai as ei, I as Ht, N as Rn, aj as ti, ak as ai, al as ni, getMathExplainerTemplate as An, e as si, d as ii, am as ri, an as oi, H as Pn, k as On } from "./core-schema.js";
import { A as ci, s as li, C as di, a as ui, b as mi, c as hi, M as pi } from "./workbench-modals.js";
import { c as fi, a as bi, e as ms, N as gi, r as qa, C as vi, b as Xa, W as xi, p as yi, d as Ni, g as wi, f as ki, h as Ci, i as Ra, j as Mi, k as Si, l as ji, m as Ln, n as Ii } from "./ovs-engines.js";
const Ti = fi();
function Oa(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...Ti])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function Bn(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: ms(e) };
  } catch (n) {
    return n instanceof gi ? {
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
function zn() {
  return new xi();
}
function Jr(e) {
  return yi(e);
}
function hs(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function nn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = bi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const h = n * 0.075, g = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Ma(e.timelineStart)} · ${le(e.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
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
function Hn(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = hs(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : nn(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: Oa(e.luts) };
    return e.renderer?.renderFrame(g) ?? qa(g, e.capability);
  }
  if (!i)
    return {
      frame: Xa(n, a, [10, 14, 24, 255]),
      plan: ms(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? vi,
      renderTimeMs: 0
    };
  const { source: c } = i, h = Oa(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : Xa(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : Xa(n, a, [10, 14, 24, 255]), u = e.graph.nodes.find((m) => m.kind === "output"), p = u ? e.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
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
      }) : qa(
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
  }) : qa(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: h
    },
    e.capability
  );
}
function ps(e) {
  return an(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Yr(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const g = an(e.tracks).all, f = /* @__PURE__ */ new Set();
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
  const { video: i, all: o } = an(e.tracks), c = n && a?.project === e ? o.filter((h) => a.ids.has(h.id)) : ps(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Qr = [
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
function _i(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = e.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Wn(e, "otio", a);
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
    const p = Wn(e, "fcpxml", a);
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
  const g = un(e, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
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
function Ga(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : dn;
  if (!s)
    return _i(e, n, a);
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
async function eo(e, n, a = {}) {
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
function Wn(e, n, a = {}) {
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
  const o = a.provider !== void 0 ? a.provider : dn, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : un(e, a.localRender);
  return Ka.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const da = 0.25, ua = 8, Ja = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function $i(e, n) {
  const a = Aa(e), s = Aa(n);
  return a.num === s.num && a.den === s.den;
}
function sn(e, n) {
  return $i(e.rate, n) ? { value: e.value, rate: n } : us(e, n, "nearest");
}
function to(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function zt(e, n) {
  return sn(e.sourceRange.duration, n).value;
}
function Ei(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const h = c.timelineStart.value + zt(c, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function Zn(e, n) {
  if (n === "in")
    return Ja.find((s) => s > e + 1e-6) ?? ua;
  for (let a = Ja.length - 1; a >= 0; a--) {
    const s = Ja[a];
    if (s < e - 1e-6)
      return s;
  }
  return da;
}
function Di(e) {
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
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || zs(c.time, o) > 0) continue;
          const h = Hs(i.timelineStart, c.time, n);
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
function Fi(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = g ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: Ma(kt(m, n)),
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
function Ri(e, n = 48) {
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
const Ai = 220, Un = 750, Vn = 864e5, Kn = 9e4, qn = [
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
function Pi(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function fs(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function bs(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Oi(e, n) {
  if (bs(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : qn[mn(e) % qn.length];
}
function Xn(e) {
  return bs(e) ? Qt[e].colorHex : ma[mn(e) % ma.length];
}
const Li = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Bi = {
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
}, zi = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Hi = /* @__PURE__ */ new Set([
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
function Wi(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || Hi.has(a))
    return null;
  const s = n ? Li.exec(n) : null, i = s ? s[1] : null, o = Bi[a];
  if (o)
    return i ?? o;
  if (!zi.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function rn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Zi(e, n, a) {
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
function Ui(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => fs(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = mn(o.botId) % ma.length;
    let h = o.colorHex;
    for (let g = 0; g < ma.length; g++) {
      const f = ma[(c + g) % ma.length];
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
function Vi(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Ki(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Vi(a.botId)}`
  });
}
function ka(e) {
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
      (o, c) => fs(e[o].botId, e[c].botId)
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
      const h = Ya[c % Ya.length], g = Math.floor(c / Ya.length), f = Math.min(0.92, Math.max(0.08, h.x + g * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ki(Ui(a));
}
const qi = {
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
function Xi(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return on(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const h = qi[e] ?? { x: 480 + n * 90, y: 260 };
  return on(h.x + (o - 0.5) * 90, h.y + (c - 0.5) * 40, a, s);
}
function Gi(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const h = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = g.left - h.left + g.width * f, m = g.top - h.top + g.height * u;
        return on(p, m, s, i);
      }
    }
  }
  return Xi(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function gs(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Ji(e, n, a) {
  const s = ka(
    e.filter((f) => gs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, h = Math.max(24, c - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Gi(n, u, f, o, c);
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
function ao(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return ka(a);
  if (a.length === 0) return ka(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return ka(Array.from(i.values()));
}
function Yi(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function no(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const m of p.clips)
      c.set(m.id, m);
  const h = Yi(n.tracks);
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
        const O = new Map(
          (T?.subtitleCues ?? []).map((C) => [C.id, C])
        );
        for (const C of y.subtitleCues) {
          const R = O.get(C.id);
          (!T || !R || C.text !== R.text || JSON.stringify(C.range) !== JSON.stringify(R.range)) && (s[C.id] = i++, a.push({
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
      const A = JSON.stringify(y.transitionIn) !== JSON.stringify(T.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify(T.transitionOut), K = JSON.stringify(y.motion3D) !== JSON.stringify(T.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify(T.metadata?.commercialMotion), q = JSON.stringify(y.timelineStart) !== JSON.stringify(T.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify(T.sourceRange);
      (A || K || q) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: A || K ? "edit-export-bot" : "director-bot",
        actionBubbleZh: A ? "添加转场动效" : K ? "应用动效参数" : `调整 ${rn(y.name, 10)}`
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
function Gn(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : Qt[n].displayNameZh;
}
class so {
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
    const a = n.phase === "stepping" ? Ai : Un;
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
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((D) => D.kind === "tool" && D.state === "running"), b = [...p].reverse().find((D) => D.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, T = Wi(N, y);
      if (!T) continue;
      const A = Pi(h);
      if (A === void 0) continue;
      const K = Math.min(A, n);
      if (!g && n - K > Kn) continue;
      const q = i.get(c), O = q ? `${q.role ?? ""} ${q.displayName}` : void 0, C = Oi(c, O), R = g?.state === "working";
      o.push({
        botId: c,
        role: C,
        displayNameZh: Gn(
          c,
          C,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Xn(c),
        status: "working",
        targetAnchor: T,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Zi(y, C, N),
        updatedAtIso: R ? new Date(n).toISOString() : new Date(K).toISOString(),
        ttlMs: R ? Vn : Kn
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
      const b = !!c && c !== "bot" && (p === g || f.size === 1), N = b ? c : p, y = Gn(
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
        ttlMs: o ? Un : Vn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = ka(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = c, this.cachedEnteringTargets = h, a && g && this.onChange();
  }
}
const vs = "ovs.workbench.layout.v1", xs = 356, Jt = 304, Qi = 580, ys = 312, Yt = 240, er = 540, Ns = 260, Qa = 168, tr = 52, Ca = 8, ws = 42, ar = 360, nr = 260, sr = 300, ks = {
  compact: 38,
  standard: 52,
  wide: 74
};
function lt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function Cs(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function ir(e, n, a) {
  const s = (n ? Ca : 0) + (a ? Ca : 0), c = (n ? Jt : 0) + (a ? Yt : ws) + s, h = Math.min(
    ar,
    Math.max(nr, e - c)
  );
  return e < 480 ? Math.min(h, Math.max(180, Math.floor(e * 0.45))) : h;
}
function en(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, g = (c ? Ca : 0) + (h ? Ca : 0), f = ir(
    i,
    c,
    h
  ), u = Math.max(
    180,
    Math.min(Qi, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(er, Math.floor(i * 0.4))
  );
  let m, b, N, y, T, A;
  if (c && h) {
    const ne = Math.max(
      0,
      Math.floor(i - g - f)
    ), re = Math.min(Jt, u), j = Math.min(Yt, p);
    m = lt(a.leftHubWidth, re, u), b = lt(
      a.rightDrawerWidth,
      j,
      p
    );
    let _ = m + b - ne;
    if (_ > 0) {
      const U = Math.max(0, b - j), W = Math.min(_, U);
      b -= W, _ -= W;
    }
    if (_ > 0) {
      const U = Math.max(0, m - re), W = Math.min(_, U);
      m -= W, _ -= W;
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
      Math.floor(i - b - g - f)
    ), H = Math.max(
      0,
      Math.floor(i - m - g - f)
    );
    y = Math.max(m, Math.min(u, ee)), N = Math.min(Jt, y), A = Math.max(b, Math.min(p, H)), T = Math.min(Yt, A);
  } else if (c) {
    const ne = Math.max(
      0,
      Math.floor(
        i - ws - g - f
      )
    );
    y = Math.max(
      Math.min(Jt, ne),
      Math.min(u, ne)
    ), N = Math.min(Jt, y), m = lt(a.leftHubWidth, N, y), A = p, T = Math.min(Yt, A), b = lt(a.rightDrawerWidth, T, A);
  } else if (h) {
    const ne = Math.max(
      0,
      Math.floor(i - g - f)
    );
    A = Math.max(
      Math.min(Yt, ne),
      Math.min(p, ne)
    ), T = Math.min(Yt, A), b = lt(a.rightDrawerWidth, T, A), y = u, N = Math.min(Jt, y), m = lt(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Jt, y), m = lt(a.leftHubWidth, N, y), A = p, T = Math.min(Yt, A), b = lt(a.rightDrawerWidth, T, A);
  const K = tr + Ca, q = Math.max(
    0,
    Math.floor(o - K - Qa)
  ), O = Math.min(
    sr,
    q
  ), C = Math.max(
    Qa,
    Math.floor(o - K - O)
  ), R = Math.min(Qa, C), D = lt(
    a.timelineHeight,
    R,
    C
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: D,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: T,
      rightMax: A,
      timelineMin: R,
      timelineMax: C
    }
  };
}
function rr() {
  const e = {
    leftHubWidth: xs,
    rightDrawerWidth: ys,
    timelineHeight: Ns,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(vs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, h = Cs(s.trackDensity) ? s.trackDensity : e.trackDensity;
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
function or(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        vs,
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
function Jn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function io(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => rr()
  ), [c, h] = d.useState(() => Jn()), [g, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const X = e.current?.getBoundingClientRect(), he = Jn(), te = X && Number.isFinite(X.width) && X.width > 0 ? Math.round(X.width) : he.width, be = X && Number.isFinite(X.height) && X.height > 0 ? Math.round(X.height) : he.height;
      h(
        (de) => de.width === te && de.height === be ? de : { width: te, height: be }
      );
    };
    W(), window.addEventListener("resize", W);
    let P = null;
    return typeof ResizeObserver < "u" && e.current && (P = new ResizeObserver((J) => {
      const X = J[0];
      if (!X) return;
      const { width: he, height: te } = X.contentRect;
      if (he > 0 && te > 0) {
        const be = Math.round(he), de = Math.round(te);
        h(
          (Ie) => Ie.width === be && Ie.height === de ? Ie : { width: be, height: de }
        );
      }
    }), P.observe(e.current)), () => {
      window.removeEventListener("resize", W), P?.disconnect();
    };
  }, [e]);
  const m = d.useMemo(
    () => en(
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: T } = m, A = i.trackDensity, K = ks[A], q = d.useCallback(
    (W) => {
      o((P) => {
        const J = W(P);
        return or(J), J;
      });
    },
    []
  ), O = d.useCallback(
    (W) => {
      Number.isFinite(W) && q((P) => {
        const J = en(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), X = lt(
          W,
          J.bounds.leftMin,
          J.bounds.leftMax
        ), he = a && s && P.rightDrawerWidth > J.rightDrawerWidth ? J.rightDrawerWidth : P.rightDrawerWidth;
        return P.leftHubWidth === X && P.rightDrawerWidth === he ? P : { ...P, leftHubWidth: X, rightDrawerWidth: he };
      });
    },
    [c.width, c.height, a, s, q]
  ), C = d.useCallback(() => {
    O(xs);
  }, [O]), R = d.useCallback(
    (W) => {
      Number.isFinite(W) && q((P) => {
        const J = en(
          c.width,
          c.height,
          {
            leftHubWidth: P.leftHubWidth,
            rightDrawerWidth: P.rightDrawerWidth,
            timelineHeight: P.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), X = lt(
          W,
          J.bounds.rightMin,
          J.bounds.rightMax
        ), he = a && s && P.leftHubWidth > J.leftHubWidth ? J.leftHubWidth : P.leftHubWidth;
        return P.rightDrawerWidth === X && P.leftHubWidth === he ? P : { ...P, leftHubWidth: he, rightDrawerWidth: X };
      });
    },
    [c.width, c.height, a, s, q]
  ), D = d.useCallback(() => {
    R(ys);
  }, [R]), ne = d.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const P = lt(
        W,
        b.timelineMin,
        b.timelineMax
      );
      q(
        (J) => J.timelineHeight === P ? J : { ...J, timelineHeight: P }
      );
    },
    [b.timelineMin, b.timelineMax, q]
  ), re = d.useCallback(() => {
    const W = lt(
      Ns,
      b.timelineMin,
      b.timelineMax
    );
    q((P) => ({ ...P, timelineHeight: W }));
  }, [b.timelineMin, b.timelineMax, q]), j = d.useCallback(
    (W) => {
      Cs(W) && q(
        (P) => P.trackDensity === W ? P : { ...P, trackDensity: W }
      );
    },
    [q]
  ), _ = d.useCallback(() => {
    f((W) => W === "preview" ? "none" : "preview");
  }, []), ee = d.useCallback(() => {
    f((W) => W === "timeline" ? "none" : "timeline");
  }, []), H = d.useCallback(() => {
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
    expandedZone: g,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: O,
    resetLeftHubWidth: C,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: D,
    setTimelineHeight: ne,
    resetTimelineHeight: re,
    setTrackDensity: j,
    toggleExpandPreview: _,
    toggleExpandTimeline: ee,
    restoreExpandedZone: H,
    setIsResizing: p
  };
}
const cr = 16;
function ro({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: h = cr,
  title: g,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), T = d.useRef(null), A = d.useRef({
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
  const q = (C) => {
    if (typeof C.button == "number" && C.button !== 0) return;
    C.preventDefault(), C.stopPropagation(), K();
    const R = C.currentTarget, D = C.pointerId;
    if (T.current = D, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(D);
      } catch {
      }
    const ne = n === "vertical" ? C.clientX : C.clientY, re = s, j = (ee) => {
      const H = ee;
      if (T.current !== null && typeof H.pointerId == "number" && H.pointerId !== T.current)
        return;
      const U = A.current, W = U.orientation === "vertical" ? H.clientX : H.clientY;
      if (!Number.isFinite(W)) return;
      const P = W - ne, J = U.reverseDelta ? -P : P, X = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + J))
      );
      U.onResize(X);
    }, _ = (ee) => {
      ee.type !== "blur" && T.current !== null && typeof ee.pointerId == "number" && ee.pointerId !== T.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", j), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _), window.addEventListener("blur", _)), y.current = {
      startPos: ne,
      startValue: re,
      pointerId: C.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("blur", _));
      }
    }, N(!0), f?.();
  }, O = (C) => {
    let R = 0;
    if (n === "vertical" ? C.key === "ArrowRight" ? R = 1 : C.key === "ArrowLeft" && (R = -1) : C.key === "ArrowDown" ? R = 1 : C.key === "ArrowUp" && (R = -1), R === 0) return;
    C.preventDefault();
    const D = (c ? -R : R) * h, ne = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + D))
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
      title: g ?? a,
      "data-testid": e,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: q,
      onKeyDown: O,
      onDoubleClick: (C) => {
        C.preventDefault(), C.stopPropagation(), m();
      }
    }
  );
}
function lr(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function dr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function ur(e, n) {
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
function oo({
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
  onToggleOrcaPopover: A,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: q,
  onTogglePluginProposals: O,
  onOpenExportModal: C,
  onToggleLocale: R,
  onToggleSystemPopover: D
}) {
  const [ne, re] = d.useState(!1), [j, _] = d.useState(e), ee = () => {
    re(!1);
    const J = j.trim();
    J && J !== e ? T(J) : _(e);
  }, H = lr(g, h), U = dr(
    n,
    g,
    h,
    f,
    u,
    p
  ), W = ur(n, m), P = u + p;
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
              value: j,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (J) => _(J.target.value),
              onBlur: ee,
              onKeyDown: (J) => {
                J.key === "Enter" && ee(), J.key === "Escape" && (_(e), re(!1));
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${W.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: W.label })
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
              onClick: R,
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
function co({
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
    () => a ? [] : Ji(e, n?.current, f),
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
const mr = 8, Na = 0.05, hr = 184;
function Yn(e) {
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
function pr() {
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
function fr(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function br(e, n) {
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
function gr(e) {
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
function vr(e, n) {
  const a = Math.max(1, zt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function xr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Qn(e) {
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
function lo({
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
  onSplitClipAtFrame: A,
  onMoveClip: K,
  onTrimClip: q,
  onRippleDeleteClip: O,
  onCloseTrackGaps: C,
  onSnapCutsToBeats: R,
  onToggleTrackSolo: D,
  onToggleTrackMute: ne,
  onToggleTrackLock: re,
  onAddVideoTrack: j,
  onAddAudioTrack: _,
  onInsertMediaClip: ee,
  onUpsertSubtitleCue: H,
  onUndo: U,
  onRedo: W,
  onBeginTimelineTransaction: P,
  onEndTimelineTransaction: J,
  trackDensity: X,
  onChangeTrackDensity: he,
  isExpanded: te = !1,
  onToggleExpand: be
}) {
  const [de, Ie] = d.useState("select"), [pt, L] = d.useState(!0), [V, pe] = d.useState(1), [_t, Wt] = d.useState("standard"), $t = X ?? _t, ea = d.useCallback(
    (l) => {
      he ? he(l) : Wt(l);
    },
    [he]
  ), at = d.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const k = Math.max(da, Math.min(ua, l)), w = Math.round(k / Na) * Na, S = Math.max(da, Math.min(ua, w));
    return Number(S.toFixed(2));
  }, []), [ft, Et] = d.useState(!1), [Te, Re] = d.useState(null), [Me, Ke] = d.useState(
    null
  ), [Oe, Le] = d.useState(null), [qe, Se] = d.useState(null), [bt, Ot] = d.useState(null), [Ct, Dt] = d.useState(
    () => b ?? Date.now()
  ), Ae = d.useRef(null), gt = d.useRef(null), Mt = d.useRef(null), _e = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), dt = d.useRef(null), nt = d.useRef(null), Be = d.useRef(null);
  Be.current = Oe;
  const ze = d.useRef(null);
  ze.current = qe;
  const oe = d.useRef(
    pr()
  ), ce = d.useRef(null), St = d.useRef(null), ve = b ?? Ct;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Dt(Date.now());
    const l = setInterval(() => {
      Dt(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, h]), d.useEffect(() => () => {
    ce.current?.dispose(), ce.current = null, dt.current && clearTimeout(dt.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
  }, []);
  const fe = d.useCallback((l) => {
    Ot(l), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      Ot(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      St.current = null;
      return;
    }
    m !== St.current && (St.current = m, fe(m));
  }, [m, fe]);
  const Q = s.settings.fps, Xe = Ei(s, 15), ue = V < 1 ? Math.max(Xe, Math.round(Xe / V)) : Xe, jt = d.useMemo(
    () => i.reduce((l, k) => l + k.clips.length, 0),
    [i]
  ) === 0, vt = d.useMemo(
    () => br(i, a),
    [i, a]
  ), xt = d.useMemo(() => Di(s), [s]), He = d.useMemo(
    () => xt.filter((l) => l.isDownbeat).map((l) => l.frame),
    [xt]
  ), st = d.useMemo(
    () => Ws(s),
    [s]
  ), Ge = d.useMemo(
    () => Fi(ue, Q, V),
    [ue, Q, V]
  ), We = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  _e.current = { zoom: V, displayTotalFrames: ue, playheadPct: We };
  const ut = d.useCallback(
    (l, k) => {
      const w = l.getBoundingClientRect(), S = Ae.current?.getBoundingClientRect() ?? null, z = l.scrollLeft, Z = l.clientWidth > 0 ? l.clientWidth : w.width, F = S && S.width > 0 ? Math.max(0, S.left - w.left + z) : hr, I = S && S.width > 0 ? S.width : l.scrollWidth > F ? l.scrollWidth - F : Z > F ? Math.max(
        1,
        (k > 1 ? Z * k : Z) - F
      ) : 0, se = l.scrollWidth > Z ? l.scrollWidth - Z : k > 1 && Z > 0 ? Math.max(0, Math.round(Z * k) - Z) : 0;
      return {
        scrollRect: w,
        rulerRect: S,
        oldScrollLeft: z,
        viewportWidth: Z,
        gutterWidth: F,
        trackWidth: I,
        maxScrollLeft: se
      };
    },
    []
  ), Zt = d.useCallback(
    (l) => {
      const k = gt.current;
      if (!k) return;
      const w = _e.current, S = ut(k, w.zoom);
      if (S.trackWidth <= 0) return;
      let z;
      if (typeof l == "number" && Number.isFinite(l))
        z = l;
      else {
        const se = S.scrollRect.left + S.gutterWidth - S.oldScrollLeft + w.playheadPct / 100 * S.trackWidth, Ce = S.scrollRect.left + S.gutterWidth, Qe = S.scrollRect.left + S.viewportWidth;
        se >= Ce && se <= Qe ? z = se : z = Ce + Math.max(0, Qe - Ce) / 2;
      }
      const Z = z - S.scrollRect.left - S.gutterWidth, I = (S.oldScrollLeft + Z) / S.trackWidth * Math.max(1, w.displayTotalFrames);
      Mt.current = {
        anchorFrame: I,
        anchorViewportOffset: Z,
        gutterWidth: S.gutterWidth
      };
    },
    [ut]
  ), Ft = d.useCallback(
    (l, k) => {
      Mt.current || Zt(k), pe((w) => {
        const S = typeof l == "function" ? l(w) : l;
        return at(S);
      });
    },
    [Zt, at]
  );
  d.useLayoutEffect(() => {
    const l = Mt.current;
    if (!l) return;
    Mt.current = null;
    const k = gt.current;
    if (!k) return;
    const w = ut(k, V);
    if (w.trackWidth <= 0) return;
    const z = l.anchorFrame / Math.max(1, ue) * w.trackWidth - l.anchorViewportOffset, Z = Math.max(
      0,
      Math.min(w.maxScrollLeft, Math.round(z))
    );
    k.scrollLeft = Z;
  }, [V, ue, ut]), d.useEffect(() => {
    const l = gt.current;
    if (!l) return;
    const k = (w) => {
      if (!(w.ctrlKey || w.metaKey)) return;
      w.preventDefault();
      const S = w.deltaY < 0, z = S ? 1.2 : 1 / 1.2;
      Ft((Z) => {
        let F = at(Z * z);
        return S && F <= Z && Z < ua ? F = at(Z + Na) : !S && F >= Z && Z > da && (F = at(Z - Na)), F;
      }, w.clientX);
    };
    return l.addEventListener("wheel", k, { passive: !1 }), () => {
      l.removeEventListener("wheel", k);
    };
  }, [at, Ft]);
  const Rt = d.useCallback(
    (l) => {
      const k = l && l > 0 ? l : Ae.current?.getBoundingClientRect().width || 960, w = Math.max(1, ue / Math.max(1, Q));
      return Math.max(10, k / w);
    },
    [ue, Q]
  ), it = d.useCallback(
    (l) => {
      const k = [];
      for (const w of i)
        for (const S of w.clips) {
          if (l && S.id === l) continue;
          const z = S.timelineStart.value, Z = z + zt(S, Q);
          k.push(z, Z);
        }
      return k;
    },
    [i, Q]
  ), mt = d.useCallback(
    (l, k) => Zs({
      rawFrame: l,
      snappingEnabled: pt,
      snapTolerancePx: mr,
      zoomPxPerSec: Rt(k?.laneWidthPx),
      fps: Q,
      playheadFrame: k?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(k?.excludeClipId),
      downbeatFrames: He
    }),
    [
      pt,
      Rt,
      Q,
      o.value,
      it,
      He
    ]
  ), me = d.useCallback(
    (l) => l ? i.find((k) => k.clips.some((w) => w.id === l)) ?? null : null,
    [i]
  ), je = d.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const w = vt.get(l.id)?.shortLabel ?? l.name;
      return fe(
        a === "zh-CN" ? `「${w}」轨道已锁定，请先解锁后再编辑` : `Track "${w}" is locked. Unlock it before editing.`
      ), !0;
    },
    [vt, fe, a]
  ), Ut = d.useCallback(() => {
    if (!c) return;
    const l = me(c);
    je(l) || T(c);
  }, [c, me, je, T]), Vt = d.useCallback(() => {
    if (!c || !O) return;
    const l = me(c);
    je(l) || (O(c), fe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    O,
    me,
    je,
    fe,
    a
  ]), pa = d.useCallback(() => {
    const l = me(c), k = l && l.kind === "video" ? l : i.find((w) => w.kind === "video") ?? i[0];
    k && (je(k) || C(k.id));
  }, [c, me, i, je, C]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const l = (k) => {
      if (fr(k.target)) return;
      const w = k.key.toLowerCase();
      if ((k.metaKey || k.ctrlKey) && w === "b") {
        k.preventDefault(), Ut();
        return;
      }
      if (!(k.metaKey || k.ctrlKey || k.altKey)) {
        if (k.shiftKey && w === "z") {
          k.preventDefault(), pe(1);
          return;
        }
        if (w === "a" || w === "v") {
          k.preventDefault(), Ie("select"), Re(null);
          return;
        }
        if (w === "b") {
          k.preventDefault(), Ie("blade");
          return;
        }
        if (w === "n") {
          k.preventDefault(), L((S) => !S);
          return;
        }
        (k.key === "Delete" || k.key === "Backspace") && c && O && (k.preventDefault(), Vt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    Ut,
    Vt,
    c,
    O
  ]);
  const v = d.useCallback(
    (l, k) => {
      const w = Math.max(1, k.width), S = Math.min(1, Math.max(0, (l - k.left) / w)), z = Math.min(Xe, Math.round(S * ue)), Z = mt(z, {
        excludePlayhead: !0,
        laneWidthPx: w
      });
      Ke(Z.guideFrame), y(kt(Z.frame, Q));
    },
    [Xe, ue, mt, y, Q]
  ), E = (l) => {
    if (l.button !== 0) return;
    const k = Ae.current;
    if (!k) return;
    l.preventDefault(), ce.current?.dispose(), ce.current = null;
    let w = null;
    const S = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), w = null;
    }, z = () => {
      nt.current = null, !(w === null || !Ae.current) && (v(w, Ae.current.getBoundingClientRect()), w = null);
    }, Z = Yn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: P,
      onEndTransaction: () => {
        ce.current = null, J?.();
      },
      onMove: (F) => {
        w = F.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(z)) : z();
      },
      onCommit: () => {
        const F = w;
        S(), F !== null && Ae.current && v(F, Ae.current.getBoundingClientRect()), Ke(null);
      },
      onAbort: () => {
        S(), Ke(null);
      },
      onCommitError: (F) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", F);
      }
    });
    ce.current = Z;
    try {
      const F = k.getBoundingClientRect();
      v(l.clientX, F);
    } catch (F) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", F), Z.dispose();
    }
  }, G = (l, k, w, S) => {
    if (l.button !== 0 || de === "blade" && k === "move" || (l.stopPropagation(), je(w))) return;
    ce.current?.dispose(), ce.current = null;
    const Z = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), F = Math.max(1, Z?.width ?? 960), I = S.timelineStart.value, se = Math.max(1, zt(S, Q)), Ce = I + se, Qe = Math.max(0, S.sourceRange.startTime.value), At = vr(S, Q);
    let Tt = 0, Pe;
    if (w.kind === "video" || w.kind === "subtitle")
      for (const M of w.clips) {
        if (M.id === S.id) continue;
        const $ = M.timelineStart.value, ye = $ + zt(M, Q);
        ye <= I && ye > Tt && (Tt = ye), $ >= Ce && (Pe === void 0 || $ < Pe) && (Pe = $);
      }
    N(S.id);
    const rt = {
      kind: k,
      clipId: S.id,
      sourceTrackId: w.id,
      sourceTrackKind: w.kind,
      startClientX: l.clientX,
      origStartFrame: I,
      origDurationFrames: se,
      origSourceInFrame: Qe,
      mediaDurationFrames: At,
      minNeighborStartFrame: Tt,
      maxNeighborEndFrame: Pe,
      laneWidthPx: F,
      currentStartFrame: I,
      currentDurationFrames: se,
      targetTrackId: w.id,
      targetTrackKind: w.kind,
      deltaFrames: 0
    };
    Le(rt), Be.current = rt;
    const Ee = (M) => {
      const $ = Be.current;
      if (!$) return;
      const ye = M.clientX - $.startClientX, et = Math.round(ye / $.laneWidthPx * ue);
      if ($.kind === "move") {
        const Pt = Math.max(0, $.origStartFrame + et), tt = mt(Pt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        });
        Ke(tt.guideFrame);
        let ot = $.targetTrackId, ht = $.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ja = document.elementsFromPoint(
            M.clientX,
            M.clientY
          );
          for (const Ia of ja) {
            const qt = Ia.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (qt) {
              const aa = i.find((_a) => _a.id === qt);
              aa && (ot = aa.id, ht = aa.kind);
              break;
            }
          }
        }
        const Lt = {
          ...$,
          currentStartFrame: tt.frame,
          targetTrackId: ot,
          targetTrackKind: ht,
          deltaFrames: tt.frame - $.origStartFrame
        };
        Be.current = Lt, Le(Lt);
      } else if ($.kind === "trim-in") {
        const Pt = $.origStartFrame + et, tt = mt(Pt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), ot = Dn({
          edge: "in",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: $.origStartFrame + $.origDurationFrames,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: tt.frame,
          fps: Q,
          minStartFrame: $.minNeighborStartFrame
        });
        Ke(tt.snapped ? ot.clampedFrame : null);
        const ht = {
          ...$,
          currentStartFrame: ot.nextStartFrame,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextStartFrame - $.origStartFrame
        };
        Be.current = ht, Le(ht);
      } else {
        const Pt = $.origStartFrame + $.origDurationFrames, tt = Pt + et, ot = mt(tt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), ht = Dn({
          edge: "out",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: Pt,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: ot.frame,
          fps: Q,
          maxEndFrame: $.maxNeighborEndFrame
        });
        Ke(ot.snapped ? ht.clampedFrame : null);
        const Lt = {
          ...$,
          currentDurationFrames: ht.nextEndFrame - ht.nextStartFrame,
          deltaFrames: ht.nextEndFrame - Pt
        };
        Be.current = Lt, Le(Lt);
      }
    }, we = Yn({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: P,
      onEndTransaction: () => {
        ce.current = null, J?.();
      },
      onMove: Ee,
      onAbort: () => {
        Be.current = null, Le(null), Ke(null);
      },
      onCommit: () => {
        const M = Be.current;
        if (Be.current = null, Le(null), Ke(null), !!M)
          if (M.kind === "move") {
            const $ = i.find(
              (ye) => ye.id === M.targetTrackId
            );
            $ && $.kind !== M.sourceTrackKind ? fe(
              a === "zh-CN" ? `「${Qn(M.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${M.sourceTrackKind} clip onto ${$.kind} track`
            ) : $ && $.locked ? je($) : K && (M.currentStartFrame !== M.origStartFrame || M.targetTrackId !== M.sourceTrackId) && K(
              M.clipId,
              M.targetTrackId,
              kt(M.currentStartFrame, Q)
            );
          } else M.kind === "trim-in" && q ? M.deltaFrames !== 0 && q(
            M.clipId,
            "in",
            kt(M.deltaFrames, Q)
          ) : M.kind === "trim-out" && q && M.deltaFrames !== 0 && q(
            M.clipId,
            "out",
            kt(M.deltaFrames, Q)
          );
      },
      onCommitError: (M) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", M), fe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ce.current = we;
  }, ie = (l, k) => {
    const w = k.timelineStart.value, S = Math.max(1, zt(k, Q)), z = w + S, F = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let I;
    if (F && F.width > 0) {
      const Qe = Math.min(
        1,
        Math.max(0, (l.clientX - F.left) / F.width)
      );
      I = Math.round(Qe * ue);
    } else
      I = Math.round(w + S / 2);
    const se = mt(I, {
      excludeClipId: k.id,
      laneWidthPx: F?.width
    }), Ce = En(Q);
    return S >= Ce * 2 ? Math.min(z - Ce, Math.max(w + Ce, se.frame)) : Math.min(z - 1, Math.max(w + 1, se.frame));
  }, xe = (l, k, w) => {
    if (de === "blade") {
      if (l.stopPropagation(), je(k)) return;
      const S = w.timelineStart.value, z = Math.max(1, zt(w, Q)), Z = S + z, F = En(Q), I = Te && Te.clipId === w.id ? Te.frame : ie(l, w);
      if (z < F * 2 || I - S < F || Z - I < F) {
        fe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${F} 帧` : `Cannot split: both resulting segments must be at least ${F} frames`
        ), Re(null);
        return;
      }
      A ? A(w.id, I) : (y(kt(I, Q)), T(w.id)), Re(null);
      return;
    }
    N(w.id);
  }, Ne = (l, k, w) => {
    if (!ee) return;
    const S = l.kind === "audio" ? "audio" : "video", z = k ? i.find((F) => F.id === k) : (() => {
      const F = i.filter((se) => se.kind === S);
      return F.find((se) => !se.locked) ?? F[0];
    })();
    if (!z) return;
    if (z.kind !== S) {
      fe(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Qn(z.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (je(z)) return;
    ee(z.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: w ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(Q * 4)),
      mode: "insert"
    });
    const Z = vt.get(z.id);
    fe(
      a === "zh-CN" ? `已将素材插入到 ${Z?.shortLabel ?? z.name}` : `Inserted media onto ${Z?.shortLabel ?? z.name}`
    );
  }, ke = (l, k) => {
    l.preventDefault();
    const w = l.dataTransfer?.getData("application/x-ovs-media");
    if (w)
      try {
        const S = JSON.parse(w), z = l.currentTarget.getBoundingClientRect(), Z = z.width > 0 ? Math.min(1, Math.max(0, (l.clientX - z.left) / z.width)) : 0, F = Math.round(Z * ue);
        Ne(S, k.id, F);
      } catch {
      }
  }, $e = d.useCallback(() => {
    const l = ze.current;
    if (!l || !H) {
      ze.current = null, Se(null);
      return;
    }
    const k = l.text.trim();
    if (!k) {
      ze.current = null, Se(null);
      return;
    }
    const w = Math.max(0, Math.round(l.startFrame)), S = Math.max(w + 1, Math.round(l.endFrame));
    ze.current = null, Se(null), H(l.trackId, l.clipId, {
      id: l.cueId,
      range: $n(
        kt(w, Q),
        kt(S - w, Q)
      ),
      text: k
    });
  }, [H, Q]), It = d.useCallback(() => {
    ze.current = null, Se(null);
  }, []), Je = (l) => {
    if (je(l) || !H) return;
    const k = l.clips[0];
    if (!k) return;
    const w = Math.max(0, o.value), S = Math.max(12, Math.round(Q * 2)), z = `cue_custom_${Date.now().toString(36).slice(-5)}`, Z = {
      id: z,
      range: $n(
        kt(w, Q),
        kt(S, Q)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    H(l.id, k.id, Z), oe.current.open();
    const F = {
      trackId: l.id,
      clipId: k.id,
      cueId: z,
      text: Z.text,
      startFrame: w,
      endFrame: w + S
    };
    ze.current = F, Se(F);
  }, Ye = h.filter(
    (l) => gs(l, ve)
  ), Ze = g.slice(-3).reverse(), Kt = Ze.length > 0 ? Ze.map((l) => ({
    id: l.id,
    name: Qt[l.role].displayNameZh,
    color: Qt[l.role].colorHex,
    text: l.summaryZh
  })) : Ye.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), yt = (l) => Ye.find((k) => k.targetAnchor === l) ?? null, ta = (l) => {
    const k = Ri(l.id, 36), w = k.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${w} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: k.map((S, z) => {
          const Z = Math.max(2, S * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: z * 4 + 0.5,
              y: (14 - Z) / 2,
              width: 2.5,
              height: Z,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            z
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
      "data-snapping-enabled": pt ? "true" : "false",
      "data-track-density": $t,
      style: {
        "--aio-track-row-height": `${ks[$t]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Kt.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Kt.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              bt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: bt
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
                    Ie("select"), Re(null);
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
                className: `aio-tool-btn ${pt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": pt,
                title: "磁吸对齐开关 (N)",
                onClick: () => L((l) => !l),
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
                disabled: jt || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Ut,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: jt || !c || !O,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Vt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: jt,
                onClick: pa,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: jt,
                onClick: R,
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
                disabled: !p || !W,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => W?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ft ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ft,
                onClick: () => Et((l) => !l),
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
                children: Ma(o)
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
                max: Xe,
                step: 1,
                value: o.value,
                onChange: (l) => y(kt(Number(l.target.value), Q))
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
                    className: `aio-density-btn ${$t === l.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${l.id}`,
                    "aria-pressed": $t === l.id,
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
                  disabled: V <= da,
                  onClick: () => Ft((l) => Zn(l, "out")),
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
                  step: Na,
                  value: V,
                  onChange: (l) => Ft(Number(l.target.value))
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
                  onClick: () => Ft((l) => Zn(l, "in")),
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
                className: `btn btn-secondary btn-compact ${te ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": te,
                title: te ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => be?.(),
                children: te ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        ft && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: st.map((l) => {
            const k = Pa(l.label), w = (l.durationFrames / Math.max(1, Q)).toFixed(1);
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
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: k }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    w,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${l.mediaAssetId}`,
                      onClick: () => Ne(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        jt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: gt, children: /* @__PURE__ */ t.jsxs(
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
                      disabled: !j,
                      onClick: () => j?.(),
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
                    "aria-valuemax": Xe,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: E,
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
                          title: Ma(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const k = vt.get(l.id), w = k?.anchor ?? `track:${l.id}`, S = k?.shortLabel ?? l.name, z = yt(w), Z = Oe !== null && Oe.kind === "move" && Oe.targetTrackId === l.id && Oe.sourceTrackId !== l.id, F = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${Z ? "aio-track-drop-target" : ""} ${F !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": w,
                    "data-ovs-choreo-entering": F !== void 0 ? "true" : void 0,
                    style: z || F !== void 0 ? {
                      ...z ? {
                        boxShadow: `inset 0 0 0 1.5px ${z.colorHex}`,
                        background: `${z.colorHex}12`
                      } : {},
                      ...F !== void 0 ? { "--stagger-index": F } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: S }),
                          z && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${w}`,
                              style: { background: z.colorHex },
                              children: z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && H && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Je(l),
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
                              onClick: () => ne(l.id),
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
                          onDrop: (I) => ke(I, l),
                          onMouseLeave: () => {
                            Te?.trackId === l.id && Re(null);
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
                            xt.filter((I) => I.isDownbeat).map((I) => {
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
                              (I) => I.subtitleCues.map((se) => {
                                const Ce = se.range.startTime.value, Qe = Math.max(1, se.range.duration.value), At = Ce / Math.max(1, ue) * 100, Tt = Math.max(
                                  8,
                                  Qe / Math.max(1, ue) * 100
                                ), Pe = qe !== null && qe.cueId === se.id, rt = f?.[se.id], Ee = `clip:${se.id}`, we = yt(Ee);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Pe ? "aio-subtitle-editing" : ""} ${rt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${se.id}`,
                                    "data-ovs-target": Ee,
                                    "data-ovs-choreo-entering": rt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${At}%`,
                                      width: `${Tt}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ...we ? {
                                        borderColor: we.colorHex,
                                        boxShadow: `0 0 0 1.5px ${we.colorHex}`
                                      } : {},
                                      ...rt !== void 0 ? { "--stagger-index": rt } : {}
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (M) => {
                                      if (M.stopPropagation(), je(l)) return;
                                      oe.current.open();
                                      const $ = {
                                        trackId: l.id,
                                        clipId: I.id,
                                        cueId: se.id,
                                        text: se.text,
                                        startFrame: Ce,
                                        endFrame: Ce + Qe
                                      };
                                      ze.current = $, Se($);
                                    },
                                    children: Pe ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (M) => M.stopPropagation(),
                                        onPointerDown: (M) => M.stopPropagation(),
                                        onBlur: (M) => {
                                          const $ = M.relatedTarget, ye = !!($ && M.currentTarget.contains($));
                                          oe.current.handleBlur(
                                            ye,
                                            $e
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
                                              value: qe.text,
                                              onChange: (M) => {
                                                const $ = M.target.value;
                                                Se((ye) => {
                                                  const et = ye ? { ...ye, text: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  $e,
                                                  It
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
                                              value: qe.startFrame,
                                              onChange: (M) => {
                                                const $ = Number(M.target.value);
                                                Se((ye) => {
                                                  const et = ye ? { ...ye, startFrame: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  $e,
                                                  It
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
                                              value: qe.endFrame,
                                              onChange: (M) => {
                                                const $ = Number(M.target.value);
                                                Se((ye) => {
                                                  const et = ye ? { ...ye, endFrame: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  $e,
                                                  It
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
                                                  $e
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
                            ) : l.clips.map((I) => {
                              const se = Oe?.clipId === I.id, Ce = se ? Oe.currentStartFrame : I.timelineStart.value, Qe = se ? Oe.currentDurationFrames : Math.max(1, zt(I, Q)), At = Ce / Math.max(1, ue) * 100, Tt = Math.max(
                                4,
                                Qe / Math.max(1, ue) * 100
                              ), Pe = I.id === c, rt = `clip:${I.id}`, Ee = yt(rt), we = f?.[I.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Pe,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Ce,
                                  "data-clip-duration-frames": Qe,
                                  "data-ovs-target": rt,
                                  "data-ovs-choreo-entering": we !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${gr(l.kind)} ${Pe ? "clip-selected" : ""} ${se ? "clip-dragging" : ""} ${we !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${At}%`,
                                    width: `${Tt}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...Ee ? {
                                      borderColor: Ee.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ee.colorHex}`
                                    } : {},
                                    ...we !== void 0 ? { "--stagger-index": we } : {}
                                  },
                                  onPointerDown: (M) => G(M, "move", l, I),
                                  onMouseMove: (M) => {
                                    if (de !== "blade" || l.locked) return;
                                    const $ = ie(M, I);
                                    Re({
                                      trackId: l.id,
                                      clipId: I.id,
                                      frame: $
                                    });
                                  },
                                  onClick: (M) => xe(M, l, I),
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
                                        onPointerDown: (M) => G(M, "trim-in", l, I)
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
                                      Ee && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Ee.colorHex },
                                          children: Ee.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && ta(I),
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
                                        children: xr(Oe.deltaFrames, Q)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (M) => G(M, "trim-out", l, I)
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
const yr = {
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
function Nr(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function wr({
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
  const [b, N] = d.useState(""), [y, T] = d.useState({}), A = yr[n.triggerKind], K = i ?? Us, q = [...n.options].sort((j, _) => j.recommended && !_.recommended ? -1 : !j.recommended && _.recommended ? 1 : 0), O = a ? Math.round(
    a.steps.reduce((j, _) => {
      const ee = y[_.stepId], H = ee?.enabledByUser ?? _.enabledByUser, U = !!ee?.downgradeToLocal;
      return !H || U || _.routeTier !== "external_paid_hero" ? j : j + _.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (j) => {
    j.preventDefault();
    const _ = b.trim();
    _ && (f(n, _), N(""));
  }, R = s?.candidates[0] ?? null, D = Pa(n.pausedNodeId), ne = new Set(c), re = (o ?? []).filter(
    (j) => !ne.has(j.auditId)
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
                    (O ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((j) => {
                const _ = y[j.stepId], ee = _?.enabledByUser ?? j.enabledByUser, H = !!_?.downgradeToLocal, U = Nr(j, H);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ee ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${j.stepId}`,
                    "data-route-tier": H ? "local_zero_cost" : j.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: (W) => T((P) => ({
                              ...P,
                              [j.stepId]: {
                                ...P[j.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: j.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        j.routeTier === "external_paid_hero" && !H && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${j.stepId}`,
                            onClick: () => T((W) => ({
                              ...W,
                              [j.stepId]: {
                                ...W[j.stepId],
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((j) => /* @__PURE__ */ t.jsx("li", { children: j }, j)) })
              ] }),
              R && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: h === R.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: R.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: R.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: R.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: R.score.narrativeIntegrityScore
                  }
                ].map((j) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: j.label }),
                    /* @__PURE__ */ t.jsx("span", { children: j.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${j.val}%` }
                    }
                  ) })
                ] }, j.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((j, _) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${j.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      _ + 1,
                      " ",
                      j.origin === "hybrid_merged" ? "融合最优" : j.authorBotIds.map((ee) => Pa(ee)).join(" + "),
                      " · ",
                      j.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      j.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                j.candidateId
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
                        onChange: (j) => p(j.target.checked)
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
              re.length > 0 && m && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((j, _) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  _ + 1,
                  " · ",
                  j.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${j.auditId}`,
                    onClick: () => m(j.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, j.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: q.map((j) => /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${j.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${j.optionId}`,
            "data-action-type": j.actionType,
            onClick: () => g(n, j, y),
            children: j.labelZh
          },
          j.optionId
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
              onChange: (j) => N(j.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function kr(e) {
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
      const N = kr(e.slice(b + 2, m)), y = ha(e.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ t.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ t.jsx(d.Fragment, { children: y }, u);
    } else if (e[u] === "*") {
      const b = e[u + 1] === "*", N = u + (b ? 2 : 1), y = c[N] ?? 0;
      if (y <= N || b && e[y + 1] !== "*") continue;
      const T = ha(e.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: T }, u) : /* @__PURE__ */ t.jsx("em", { children: T }, u);
    } else continue;
    g.push(e.slice(f, u), p), f = m + 1, u = m;
  }
  return g.push(e.slice(f)), g;
}
const Ms = /^\s*```/, Ss = /^\s*(#{1,6})\s+(.+)$/, cn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, wa = /^\s*>\s?/, es = (e) => Ms.test(e) || Ss.test(e) || cn.test(e) || wa.test(e);
function ln(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function Cr(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = ln(e), s = ln(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const ts = (e) => ha(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function as(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    ha(n)
  ] }, a));
}
function Mr({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(Ss), h = o.match(cn), g = Cr(o, n[s]);
    if (Ms.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: ha(c[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(cn);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ t.jsx("li", { children: ha(m) }, b)) }, i));
    } else if (wa.test(o)) {
      const f = [o.replace(wa, "")];
      for (; s < n.length && wa.test(n[s]); ) f.push(n[s++].replace(wa, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: as(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !es(n[s]); )
        f.push(ln(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((u, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: ts(u) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[b] }, children: ts(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !es(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: as(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Sr({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, h] = d.useState(!1), [g, f] = d.useState(!1), [u, p] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [N, y] = d.useState(null), T = u ?? e.contactSheetPreviewDataUrl, A = async () => {
    const C = !c;
    if (h(C), y(null), C && !T && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const R = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        R && R.startsWith("data:image/png;base64,") && p(R);
      } catch (R) {
        y(
          R instanceof Error ? R.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, K = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", O = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Vs.map((C) => {
          const R = Ks[C], D = o.dimensions[C];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${D.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: R.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  D.earnedPoints,
                  "/",
                  D.maxPoints
                ] })
              ]
            },
            C
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((C, R) => /* @__PURE__ */ t.jsx("li", { children: C }, R)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void A(),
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
              ) : !m && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: O ? `已生成本地 1920x1080 接触表（${O}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          ci,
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
function jr({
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
function Ir(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Tr(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function _r({ messageId: e, steps: n, live: a }) {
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
function $r(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const Er = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ns = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Dr = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Fr(e) {
  return Qt[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Rr(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function uo({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: h,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = Ys,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: T = [],
  initialCostLedgerOpen: A = !1,
  roomTitle: K = null,
  roomMode: q = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: C = !1,
  discoveredBots: R,
  defaultResponderBotId: D = "director-bot",
  roomMessages: ne = [],
  harnessManifest: re,
  continueInOrcaNote: j = null,
  orcaDispatchFeedback: _,
  projectName: ee = "未命名工程",
  environments: H = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: W,
  installedEngines: P = [],
  loadingEngines: J = !1,
  engineModels: X = [],
  loadingModels: he = !1,
  selectedAgentId: te = null,
  selectedModelId: be = null,
  selectedEffort: de = null,
  onSelectEngine: Ie,
  onSelectModel: pt,
  onSelectEffort: L,
  memberSessions: V = [],
  activeSessionId: pe = null,
  loadingSessions: _t = !1,
  onOpenSessionsPopover: Wt,
  onSelectSession: $t,
  onCreateNewSession: ea,
  onRenameSession: at,
  mentionOnlyMode: ft = !1,
  onToggleMentionOnlyMode: Et,
  onSteerNowMessage: Te,
  onResolveRuntimeApproval: Re,
  onRecoverFailedMessage: Me,
  onOpenRoleSoulEditor: Ke,
  queuedFollowUps: Oe = [],
  nativeFollowUp: Le = !1,
  canRetryOrcaReply: qe,
  onRetryOrcaReply: Se,
  canUndoChatActions: bt,
  onUndoChatActions: Ot,
  onAdoptChatActions: Ct,
  onConfirmChatMedia: Dt,
  teamLiveStatus: Ae = [],
  initialTeamMenuOpen: gt = !1,
  initialMoreMenuOpen: Mt = !1,
  initialMembersPopoverOpen: _e = !1,
  onSetDefaultResponderBotId: dt,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: Be,
  onOpenCreateTeamTemplateWizard: ze,
  onRetryOrcaDispatch: oe,
  onPickAttachments: ce,
  onDropAttachments: St,
  onSendRoomMessage: ve,
  onInterruptTurn: fe,
  onQueueFollowUp: Q,
  onRunFourBotDemo: Xe,
  onSendInstruction: ue,
  onAcceptPatch: Sa,
  onRetryPatch: jt,
  onRejectPatch: vt,
  onToggleComparePatch: xt,
  onPromoteTakeProposal: He,
  onChangePermissionMode: st,
  onUpdateBudgetCap: Ge,
  onSelectNeedsMeOption: We,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: Zt,
  onToggleAutoApprovePolicy: Ft,
  onRollbackConflictAudit: Rt,
  shotRoutingPreview: it = null,
  onOpenModelSettings: mt,
  virtualGroupRelayStatus: me = null,
  onStopTeamCollaboration: je,
  defaultAestheticScopeTag: Ut,
  onLoadContactSheetPreview: Vt,
  onSubmitTasteCorrection: pa,
  onDirectExportFromAesthetic: v
}) {
  const [E, G] = d.useState(""), [ie, xe] = d.useState(gt), [Ne, ke] = d.useState(Mt), [$e, It] = d.useState(
    _e
  ), [Je, Ye] = d.useState(A), [Ze, Kt] = d.useState(!1), [yt, ta] = d.useState(!1), [l, k] = d.useState(!1), [w, S] = d.useState(!1), [z, Z] = d.useState({}), [F, I] = d.useState([]), [se, Ce] = d.useState(null), [Qe, At] = d.useState(!1), [Tt, Pe] = d.useState(!1), [rt, Ee] = d.useState(!1), [we, M] = d.useState(), [$, ye] = d.useState(-1), [et, Pt] = d.useState([]), tt = d.useRef(), [ot, ht] = d.useState({}), Lt = d.useRef(null), ja = d.useRef(null), Ia = d.useRef(null), Ta = d.useRef(null), qt = d.useRef(!0), aa = d.useRef(0), _a = ne.some((r) => r.turnTrace?.state === "working"), [js, fn] = d.useState(Date.now), Nt = d.useRef(null), bn = d.useRef(null), gn = qs(u);
  d.useEffect(() => {
    const r = Ta.current;
    r && qt.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ne]), d.useEffect(() => {
    const r = Ta.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      qt.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!_a) return;
    fn(Date.now());
    const r = setInterval(() => fn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [_a]);
  const La = R?.filter((r) => r.origin === "orca_real_bot") ?? [], na = q === "orca_linked_group" ? La.filter(Fn) : [], sa = na.length > 0 ? na : Xs(D), vn = we?.query ?? "", xn = na.filter(({ displayName: r }) => r.toLowerCase().includes(vn)), yn = /* @__PURE__ */ new Set([...et, ...[...ne].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Nn = [
    ...Gs.some((r) => r.includes(vn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(yn).flatMap((r) => xn.filter(({ botId: x }) => x === r))
  ], wn = xn.filter(({ botId: r }) => !yn.has(r)), ia = [...Nn, ...wn], fa = !!(we && ia.length);
  d.useEffect(() => {
    if (tt.current === void 0 || !Nt.current) return;
    const r = tt.current;
    tt.current = void 0, Nt.current.focus(), Nt.current.setSelectionRange(r, r);
  }, [E]);
  const ba = na.filter((r) => !r.paused).length, ra = na.length > 0 ? "orca_linked_group" : "local_builtin_studio", kn = ra === "local_builtin_studio" && La.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    La.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Be, children: "导入已有团队" })
  ] }), ga = sa.find((r) => r.botId === D) ?? sa[0] ?? null, Ba = re ?? Js({
    roomMode: ra,
    orcaConnected: C,
    linkedBotCount: ba
  }), oa = [...ne].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Xt = () => {
    xe(!1), ke(!1), It(!1);
  }, De = () => {
    M(void 0), Pe(!1), Ee(!1), Ye(!1), Kt(!1), ta(!1), k(!1), S(!1);
  }, Cn = ie || Ne || $e || fa || Tt || rt || Je || Ze || yt || l || w;
  d.useEffect(() => {
    if (!Cn) return;
    const r = (B) => {
      B.key === "Escape" && (Xt(), De());
    }, x = (B) => {
      const ae = B.target;
      if (ae instanceof Node) {
        if (!Lt.current?.contains(ae)) {
          Xt(), De();
          return;
        }
        ja.current?.contains(ae) || Xt(), Ia.current?.contains(ae) || De();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [Cn]);
  const Is = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, za = (r, x) => {
    const B = r.slice(0, x), ae = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(B), ge = ae?.[1]?.toLowerCase();
    if (ge === void 0 || ge.includes(" ") && !na.some(({ displayName: Fa }) => Fa.toLowerCase().startsWith(ge))) {
      M(void 0);
      return;
    }
    const Fe = x - (ae?.[1]?.length ?? 0) - 1, wt = r[Fe - 1];
    if (wt && /[._%+@-]/.test(wt)) {
      M(void 0);
      return;
    }
    we?.start === Fe && we.end === x && we.query === ge || (M({ start: Fe, end: x, query: ge }), ye(-1), Ee(!1), Ye(!1));
  }, Ts = (r, x) => {
    G(r), r.startsWith("/") ? (Pe(!0), M(void 0), Ee(!1), Ye(!1)) : (Pe(!1), za(r, x));
  }, Ha = async (r) => {
    Ce(null);
    try {
      const x = await r();
      I((B) => [...new Map(
        [...B, ...x].map((ae) => [ae.filePath, ae])
      ).values()].slice(0, 16));
    } catch (x) {
      Ce(x instanceof Error ? x.message : String(x));
    }
  }, Mn = (r) => Ha(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ei(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), _s = (r) => {
    r.preventDefault(), At(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (St ? Ha(() => St(x)) : Mn(x));
  }, $a = (r = "idle") => {
    const x = E.trim();
    if (!(!x && F.length === 0)) {
      if (r === "steer_now" && Te) {
        Te({
          content: x,
          ...F.length > 0 ? { attachments: F } : {}
        }), G(""), I([]), De(), Nt.current && (Nt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !Le && Q) {
        Q(x), G(""), Nt.current && (Nt.current.style.height = "auto");
        return;
      }
      ve ? ve({
        content: x,
        ...F.length > 0 ? { attachments: F } : {}
      }) : ue(x), G(""), I([]), De(), Nt.current && (Nt.current.style.height = "auto");
    }
  }, $s = (r) => {
    r.preventDefault(), $a(oa ? "queue" : "idle");
  }, Es = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (fa) {
        if (r.key === "Escape") {
          r.preventDefault(), M(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ia.length, B = $ < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : ($ + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          ye(B), document.getElementById(`mention-option-${ia[B]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ia[Math.max($, 0)];
          x && Sn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), $a(oa ? "queue" : "idle"));
    }
  }, Sn = (r) => {
    if (!we) return;
    const x = `@${r.displayName} `, B = E.slice(we.end).replace(/^ +/, "");
    tt.current = we.start + x.length, G(E.slice(0, we.start) + x + B), r.botId !== "everyone" && Pt((ae) => [r.botId, ...ae.filter((ge) => ge !== r.botId)]), M(void 0);
  }, Ds = (r) => {
    ht((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Bt = ga ? ga.displayName : "分镜导演", Wa = P.find((r) => r.agentId === te) ?? P.find((r) => r.isDefault) ?? P[0] ?? null, Gt = X.find((r) => r.modelId === be) ?? X.find((r) => r.isDefault) ?? X[0] ?? null, Fs = H.find((r) => r.id === U) ?? H[0] ?? { label: "本机" }, Ea = V.find((r) => r.sessionId === pe) ?? null, Da = C && P.length > 0, jn = Da ? [
    Wa?.displayName ?? Wa?.agentId,
    Gt?.label ?? Gt?.modelId,
    Gt && Gt.effortsKnown !== !1 && Gt.efforts.length > 0 ? de ?? Gt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", In = new Map(Ae.map((r) => [r.botId, r])), Rs = Ae.filter(({ state: r }) => r === "working").length, va = Ba.mcpServers[0], Za = K?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), xa = ra === "orca_linked_group" ? `${ba} 位真实 Bot 已连接 · ${Rs} 位工作中 · 默认负责人：${Bt}` : `本地协作模式 · 默认负责人：${Bt}（连接 Orca 后可切换真实团队）`, As = new Set(T), ya = [...y].reverse().find((r) => !As.has(r.auditId)), Ps = s.length > 0 || i.length > 0, Tn = ne.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(ya && Rt), Os = `$${gn.toFixed(2)}/$${Rr(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: Lt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ra,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: ja,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ba > 0 && C ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ba > 0 && C ? "green" : "muted",
                    title: O ? `${O} · ${xa}` : xa,
                    "aria-label": O ? `${O} · ${xa}` : xa
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? Za, children: O ? `Orca Group · ${O}` : Za }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": $e,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Bt}）`,
                    onClick: () => {
                      const r = !$e;
                      Xt(), It(r);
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
                    className: `ovs-header-icon-btn ${ie ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ie,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ie;
                      Xt(), xe(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ne ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ne,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Ne;
                      Xt(), ke(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              $e && /* @__PURE__ */ t.jsxs(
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
                        Bt,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ra === "orca_linked_group" ? `${ba} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    sa.map((r) => {
                      const x = r.botId === ga?.botId, B = C && r.origin === "orca_real_bot" && Fn(r) && !r.paused, ae = In.get(r.botId), ge = ae?.state === "waiting" ? "dot-warn" : ae?.state === "offline" ? "dot-muted" : B ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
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
                                  className: `aio-status-dot ${ge}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : ae ? ns[ae.state] : B ? "在线" : "待命"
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
                                  dt?.(r.botId), It(!1);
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
              ie && /* @__PURE__ */ t.jsxs(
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
                          xe(!1), Be?.();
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
                          xe(!1), ze?.();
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
                    Ke && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          xe(!1), Ke(ga?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    va && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${va.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: va.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ne && /* @__PURE__ */ t.jsxs(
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
                          ke(!1), Xe("brand-15s-flagship");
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
                          ke(!1), Xe("tech-unboxing-15s");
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
                          ke(!1), Xe("mood-color-demo");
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
                          ke(!1), De(), Ye((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          Os,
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
                          ke(!1), mt();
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
          const B = In.get(r);
          return B && /* @__PURE__ */ t.jsxs("div", { "data-state": B.state, "data-active-chat-id": B.activeChatId, title: B.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              ns[B.state]
            ] }),
            B.activeSummary && /* @__PURE__ */ t.jsx("small", { children: B.activeSummary })
          ] }, r);
        }) }),
        kn,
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
              je && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: je,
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
            ref: Ta,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? qt.current = !0 : r.scrollTop < aa.current && (qt.current = !1), aa.current = r.scrollTop;
            },
            onClick: Xt,
            children: [
              O && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${O}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${O}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              j && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: j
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
              !Tn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                kn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Er.map((r) => /* @__PURE__ */ t.jsx(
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
                const x = r.turnTrace, B = x?.actionExecution, ae = _?.[r.messageId], ge = !!ot[r.messageId], Fe = x?.state === "working", wt = x?.activitySteps?.length ? x.activitySteps : x ? Ir(x) : [], Fa = [...wt].reverse().find((Y) => Y.kind === "tool" && Y.state === "running"), _n = [...wt].reverse().find((Y) => Y.kind === "assistant_note"), Ua = Fe && x.agentStatusDetail === "waiting_approval", Va = Tr(x?.startedAtMs, Fe ? Math.max(js, x.startedAtMs ?? 0) : x?.completedAtMs), Ls = Ua ? "等待确认中" : Fa ? `正在执行：${Fa.label}` : "思考中", Bs = !Fe || r.content !== _n?.label && r.content !== _n?.detail && !(x.orcaChatId && wt.length && r.content.startsWith("已发送给「"));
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
                            children: Dr[x.state]
                          }
                        )
                      ] }),
                      Fe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Ls,
                        wt.length > 0 && ` · ${wt.length} 步`,
                        Va !== void 0 && ` · ${Va}s`
                      ] }),
                      wt.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Fe && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ge,
                            onClick: () => Ds(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ge ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: $r(wt, Va) })
                            ]
                          }
                        ),
                        (Fe || ge) && /* @__PURE__ */ t.jsx(_r, { messageId: r.messageId, steps: wt, live: Fe })
                      ] }),
                      Bs && (r.senderType === "bot" && (x?.state === "done" || !x) ? li(r.content).map((Y, ct) => {
                        if (Y.kind === "treatment") {
                          const ca = (la) => {
                            ve ? ve({ content: la }) : ue(la);
                          };
                          return /* @__PURE__ */ t.jsx(
                            jr,
                            {
                              data: Y.data,
                              onStartShoot: (la) => ca(`按视觉方案「${la.title}」立即按此开拍执行`),
                              onSwitchLook: (la) => ca(`保留「${la.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${ct}`
                          );
                        }
                        return Y.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Sr,
                          {
                            data: Y.data,
                            defaultScopeTag: Ut,
                            onLoadContactSheetPreview: Vt,
                            onSubmitTasteCorrection: pa,
                            onDirectExport: v
                          },
                          `${r.messageId}_r_${ct}`
                        ) : /* @__PURE__ */ t.jsx(Mr, { text: Y.text }, `${r.messageId}_m_${ct}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      B && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: B.summaryZh }),
                        B.status === "applied" && bt?.(B.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ot?.(r.messageId), children: "撤销" }),
                        B.pendingActions?.some((Y) => Y.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Ct?.(r.messageId), children: "采纳到时间轴" }),
                        B.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          B.skippedCount,
                          " 项：",
                          B.warnings?.at(-1)
                        ] }),
                        B.pendingMediaAuthorizations?.map((Y) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ct) => {
                              ct.preventDefault(), Dt?.(r.messageId, Y.requestId, new FormData(ct.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: Y.title ?? Y.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: Y.filePath, children: Y.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[Y.mediaKind],
                                " · ",
                                Y.sizeBytes.toLocaleString(),
                                " B · ",
                                Y.targetTrack ?? (Y.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                Y.startFrame !== void 0 ? `${Y.startFrame} 帧` : Y.startSec !== void 0 ? `${Y.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Dt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          Y.requestId
                        )),
                        B.pendingActions?.map((Y, ct) => Y.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          Y.prompt
                        ] }, ct))
                      ] }),
                      r.senderType === "system" && r.content === Qs && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Be,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (Ua || x?.state === "blocked" && qe?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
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
                                value: z[r.messageId] ?? "",
                                onChange: (Y) => {
                                  const ct = Y.target.value;
                                  Z((ca) => ({ ...ca, [r.messageId]: ct }));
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
                                  const Y = r.orcaChatId ?? x?.orcaChatId ?? "", ct = (z[r.messageId] ?? "").trim() || "同意继续";
                                  Re && Y ? Re({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: Y,
                                    replyText: ct
                                  }) : ve && ve({ content: ct }), Z((ca) => ({ ...ca, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && qe?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Se?.(r.messageId),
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
                                Me ? Me(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (De(), k(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((Y) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Y.displayName
                      ] }, Y.attachmentId)) }),
                      x?.thinkingSummary && !Fe && /* @__PURE__ */ t.jsxs(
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
                          children: x.artifactLinks.map((Y) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Y.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Y.labelZh
                          ] }, Y.artifactId))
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
                                children: B ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((ae) => Pa(ae)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                  wr,
                  {
                    locale: e,
                    card: r,
                    activePlan: B,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: T,
                    activeCompareCandidateId: c,
                    onSelectOption: (ae, ge, Fe) => We?.(ae, ge, Fe),
                    onFreeformReply: (ae, ge) => ut?.(ae, ge),
                    onToggleSplitComparePatch: Zt,
                    onToggleAutoApprovePolicy: Ft,
                    onRollbackConflictAudit: Rt
                  },
                  r.decisionId
                );
              }) }),
              ya && Rt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ya.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ya.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Rt(ya.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Tn && Ps && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = Fr(r.authorBotId), B = o === r.patchId;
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
                                onClick: () => Sa(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${B ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => xt(r.patchId),
                                children: B ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => jt(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => vt(r.patchId),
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
            ref: Ia,
            className: `ovs-composer-dock${Qe ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: $s,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), At(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && At(!1);
            },
            onDrop: _s,
            children: [
              /* @__PURE__ */ t.jsx(
                di,
                {
                  open: Je,
                  locale: e,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: gn,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Ge,
                  onOpenModelSettings: mt
                }
              ),
              /* @__PURE__ */ t.jsx(
                ui,
                {
                  open: Ze,
                  locale: e,
                  onPickAttachment: () => {
                    De(), ce ? Ha(ce) : bn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = Nt.current;
                    if (De(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: B } = r, ae = E.slice(0, x), ge = ae + (ae && !/[\s\p{P}]$/u.test(ae) ? " @" : "@"), Fe = ge + E.slice(B);
                    tt.current = ge.length, G(Fe), za(Fe, ge.length);
                  },
                  onTriggerSlash: () => {
                    De(), Pe(!0);
                  },
                  onTriggerSkills: () => {
                    De(), Ee(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                mi,
                {
                  open: yt,
                  locale: e,
                  members: sa,
                  defaultResponderBotId: ga?.botId ?? null,
                  mentionOnly: ft,
                  onSelectResponder: (r) => {
                    Et?.(!1), dt?.(r), ta(!1);
                  },
                  onSelectMentionOnly: () => {
                    Et?.(!0), ta(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                hi,
                {
                  open: l,
                  locale: e,
                  orcaConnected: C,
                  loadingEngines: J,
                  loadingModels: he,
                  engines: P,
                  models: X,
                  selectedAgentId: Wa?.agentId ?? null,
                  selectedModelId: Gt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(pe || ne.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => Ie?.(r),
                  onSelectModel: (r, x) => {
                    pt?.(r, x), k(!1);
                  },
                  onSelectEffort: (r) => {
                    L?.(r), k(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                pi,
                {
                  open: w,
                  locale: e,
                  memberName: Bt,
                  environments: H,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: pe,
                  loading: _t,
                  onClose: () => S(!1),
                  onSelectEnvironment: W,
                  onSelectSession: (r) => {
                    $t?.(r), S(!1);
                  },
                  onCreateNewSession: () => {
                    ea?.(), S(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !ce && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: bn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Mn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              se && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                se
              ] }),
              fa && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Nn], ["BOTS", wn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((B, ae) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${B.botId}`,
                        "data-testid": `mention-option-${B.botId}`,
                        "aria-selected": ia[Math.max($, 0)]?.botId === B.botId,
                        onMouseDown: (ge) => ge.preventDefault(),
                        onClick: () => Sn(B),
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
              Tt && /* @__PURE__ */ t.jsx(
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
                        G(`${r.command} `), Pe(!1);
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
              rt && /* @__PURE__ */ t.jsx(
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
                        G(r.triggerPromptZh), Ee(!1);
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
                F.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: F.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => I(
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
                    ref: Nt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Bt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: E,
                    "aria-autocomplete": "list",
                    "aria-controls": fa ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": fa && $ >= 0 ? `mention-option-${ia[$]?.botId}` : void 0,
                    onChange: (r) => {
                      Ts(r.target.value, r.target.selectionStart), Is(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? za(x.value, x.selectionStart) : M(void 0);
                    },
                    onKeyDown: Es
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
                            className: `ovs-composer-icon-btn ${Ze ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Ze,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !Ze;
                              De(), Kt(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${yt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": yt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !yt;
                              De(), ta(r);
                            },
                            children: e === "zh-CN" ? `回复：${ft ? "仅 @" : Bt} ▾` : `Replies: ${ft ? "Mentions" : Bt} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Je ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": Je,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !Je;
                              De(), Ye(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${l ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Da,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": l,
                            title: jn,
                            onClick: () => {
                              if (!Da) return;
                              const r = !l;
                              De(), k(r);
                            },
                            children: [
                              jn,
                              Da ? " ▾" : ""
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
                              onClick: () => fe?.(oa.messageId),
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
                              onClick: () => $a("queue"),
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
                              onClick: () => $a("steer_now"),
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
                        "aria-expanded": w,
                        onClick: () => {
                          const r = !w;
                          De(), r && Wt?.(), S(r);
                        },
                        children: [
                          "🖥 ",
                          Fs.label,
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
                        "aria-expanded": w,
                        onClick: () => {
                          const r = !w;
                          De(), r && Wt?.(), S(r);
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
                        title: Ea ? Ea.title : xa,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${va?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Ea ? Ea.title : va?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Ar(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function ss(e, n, a, s, i, o, c, h, g) {
  const f = Ar(e) ? e.mediaRef.uri : void 0, u = e?.mediaRef.kind === "image", p = f ? c?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === g ? m?.url : void 0), [y, T] = d.useState(), A = d.useRef(null), K = e ? le(e.sourceRange.startTime) + Math.min(Math.max(0, le(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, q = d.useRef({ sourceTime: K, playing: a, muted: s });
  return q.current = { sourceTime: K, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let O = !0;
    return h(f).then((C) => {
      O && b({ uri: f, url: C, projectFilePath: g });
    }).catch(() => {
    }), () => {
      O = !1;
    };
  }, [f, p, h, g]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const O = document.createElement("canvas");
    O.width = i, O.height = o;
    const C = O.getContext("2d", { willReadFrequently: !0 });
    if (!C) return;
    const R = (_, ee, H) => {
      if (!ee || !H) return;
      const U = Math.min(i / ee, o / H);
      C.fillStyle = "#000", C.fillRect(0, 0, i, o), C.drawImage(_, (i - ee * U) / 2, (o - H * U) / 2, ee * U, H * U), T({ url: N, frame: C.getImageData(0, 0, i, o) });
    };
    if (u) {
      const _ = new Image();
      return _.crossOrigin = "anonymous", _.onload = () => R(_, _.naturalWidth, _.naturalHeight), _.src = N, () => {
        _.onload = null, _.removeAttribute("src");
      };
    }
    const D = document.createElement("video");
    A.current = D, D.playsInline = !0, D.crossOrigin = "anonymous", D.preload = "auto";
    let ne;
    const re = () => {
      !D.seeking && D.readyState >= 2 && R(D, D.videoWidth, D.videoHeight);
    }, j = () => {
      A.current === D && (re(), ne = D.requestVideoFrameCallback(j));
    };
    return D.onloadedmetadata = () => is(D, q.current, !0), D.onloadeddata = re, D.onseeked = re, D.requestVideoFrameCallback ? ne = D.requestVideoFrameCallback(j) : D.ontimeupdate = re, D.src = N, () => {
      A.current = null, ne !== void 0 && D.cancelVideoFrameCallback(ne), D.pause(), D.onloadedmetadata = D.onloadeddata = D.onseeked = D.ontimeupdate = null, D.removeAttribute("src"), D.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    A.current && is(A.current, q.current);
  }, [N, e?.id, K, a, s]), y?.url === N ? y?.frame : void 0;
}
function is(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const hn = 0.25, pn = 4, tn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], rs = [0.5, 1, 1.5, 2, 3], Ue = 480, Ve = 270;
function os(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(hn, Math.min(pn, e));
  return Math.round(n * 100) / 100;
}
function cs(e, n) {
  if (n === "in")
    return tn.find((s) => s > e + 1e-4) ?? pn;
  for (let a = tn.length - 1; a >= 0; a -= 1) {
    const s = tn[a];
    if (s < e - 1e-4)
      return s;
  }
  return hn;
}
function Pr(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Or(e, n) {
  const a = Aa(e.rate), s = Aa(n);
  return a.num === s.num && a.den === s.den ? e.value : us(e, n, "nearest").value;
}
function Lr(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Or(n, s));
  return ni(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Br(e, n, a) {
  const s = Math.max(0, le(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Ht(b))) {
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
    const b = i.transitionOut, N = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), y = h - N;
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
  const a = n, s = Ni.safeParse(a.templateId);
  if (!s.success) return null;
  const i = wi(s.data), o = ki.safeParse({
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
function zr(e, n, a, s) {
  const i = Math.max(0, le(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Ht(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = le(u.timelineStart), m = Math.max(0.04, le(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = ls(u);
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
  const h = ls(n);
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
function ds(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = si.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ii(s.data), o = ii.safeParse({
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
function Hr(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ht(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = An(h.mathExplainer.templateId);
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
  const o = An(n.mathExplainer.templateId);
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
function Wr(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ht(c)))
      for (const h of c.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = Ln(h.motion3D.presetId);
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
  const o = Ln(n.motion3D.presetId);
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
function Zr(e, n, a, s) {
  const i = Math.max(0, le(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Ht(c)))
      for (const h of c.clips) {
        if (!h.enabled) continue;
        const g = le(h.timelineStart), f = Math.max(0.04, le(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = ds(h);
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
  const o = ds(n);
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
function mo({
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
  comparePatch: A,
  isExpanded: K = !1,
  onToggleExpand: q,
  onImportMedia: O,
  onOpenProject: C,
  onGenerateFirstShot: R,
  onTogglePlay: D,
  onUndo: ne,
  onRedo: re,
  onToggleCursorsHidden: j,
  onToggleSplitCompare: _,
  onChangeSplitPosition: ee
}) {
  const H = s?.enabled && !a.tracks.some((v) => !Ht(v) && v.clips.some((E) => E.id === s.id)) ? s : null, [U, W] = d.useState("16:9"), [P, J] = d.useState(!1), [X, he] = d.useState("fit"), [te, be] = d.useState(1), [de, Ie] = d.useState({
    x: 0,
    y: 0
  }), [pt, L] = d.useState(!1), [V, pe] = d.useState({ width: 0, height: 0 }), _t = d.useRef(null), Wt = d.useRef(null), $t = d.useRef(null), ea = d.useRef(null), at = d.useRef(null), ft = d.useRef(null), Et = d.useRef(null), Te = d.useRef(null), Re = d.useRef(null), Me = d.useRef(null), [Ke, Oe] = d.useState(!1);
  d.useEffect(() => {
    const v = _t.current;
    if (!v) return;
    (() => {
      const ie = v.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const xe = Math.floor(ie.width), Ne = Math.floor(ie.height);
        pe(
          (ke) => ke.width === xe && ke.height === Ne ? ke : { width: xe, height: Ne }
        );
      }
    })();
    let G = null;
    return typeof ResizeObserver < "u" && (G = new ResizeObserver((ie) => {
      const xe = ie[0];
      if (!xe) return;
      const Ne = Math.floor(xe.contentRect.width), ke = Math.floor(xe.contentRect.height);
      Ne > 0 && ke > 0 && pe(
        ($e) => $e.width === Ne && $e.height === ke ? $e : { width: Ne, height: ke }
      );
    }), G.observe(v)), () => {
      G?.disconnect();
    };
  }, []);
  const Le = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const v = Pr(U), E = Math.max(1, V.width - 4), G = Math.max(1, V.height - 4), ie = Math.max(1, Math.floor(Math.min(E, G * v))), xe = Math.max(1, Math.floor(ie / v));
    return { width: ie, height: xe };
  }, [V.width, V.height, U]), qe = X === "fit" ? 1 : te, Se = X === "custom" && te > 1, bt = d.useMemo(() => {
    if (!Se) return { maxX: 0, maxY: 0 };
    const v = Le?.width ?? Ue, E = Le?.height ?? Ve, G = V.width > 0 ? V.width : v, ie = V.height > 0 ? V.height : E;
    return {
      maxX: Math.max(0, Math.round((v * te - G) / 2)),
      maxY: Math.max(0, Math.round((E * te - ie) / 2))
    };
  }, [Se, Le, V.width, V.height, te]), Ot = d.useCallback(
    (v, E) => ({
      x: Math.max(-bt.maxX, Math.min(bt.maxX, Math.round(v))),
      y: Math.max(-bt.maxY, Math.min(bt.maxY, Math.round(E)))
    }),
    [bt.maxX, bt.maxY]
  ), Ct = d.useMemo(
    () => Se ? Ot(de.x, de.y) : { x: 0, y: 0 },
    [Se, Ot, de.x, de.y]
  ), Dt = d.useCallback(() => {
    he("fit"), be(1), Ie({ x: 0, y: 0 });
  }, []), Ae = d.useCallback((v) => {
    const E = os(v);
    he("custom"), be(E), E <= 1 && Ie({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const v = _t.current;
    if (!v) return;
    const E = (G) => {
      if (!(G.ctrlKey || G.metaKey)) return;
      G.preventDefault();
      const ie = G.deltaY < 0 ? 1.2 : 1 / 1.2;
      he("custom"), be((xe) => {
        const Ne = os(xe * ie);
        return Ne <= 1 && Ie({ x: 0, y: 0 }), Ne;
      });
    };
    return v.addEventListener("wheel", E, { passive: !1 }), () => {
      v.removeEventListener("wheel", E);
    };
  }, []), d.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const gt = d.useMemo(() => Oa(f), [f]), Mt = d.useMemo(
    () => Lr(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), _e = d.useMemo(
    () => Br(a, H, u),
    [a, H, u]
  ), dt = Math.max(2, Mt.reduce((v, E) => v + E.text.split(/\r?\n/).length, 0)), nt = le(u), Be = (v) => v ? a.tracks.filter(Ht).flatMap((E) => E.clips).find((E) => E.id === v && E.enabled) : void 0, ze = a.tracks.filter((v) => v.kind === "video" && Ht(v)).reverse().flatMap((v) => v.clips).find((v) => {
    const E = nt - le(v.timelineStart);
    return ti(v) && E >= 0 && E < le(v.sourceRange.duration);
  }), oe = i && !p ? H : ze, ce = !!oe, St = _e?.blendOptions, ve = oe && (oe.id === St?.fromSeed || oe.id === St?.toSeed) ? St : void 0, fe = ve ? Be(oe?.id === ve.fromSeed ? ve.toSeed : ve.fromSeed) : void 0, Q = ss(
    oe,
    oe ? nt - le(oe.timelineStart) : 0,
    p,
    !1,
    Ue,
    Ve,
    c,
    h,
    g
  ), Xe = _e?.transition.durationSec ?? 0, ue = fe ? le(fe.sourceRange.duration) : 0, Sa = (fe?.id === ve?.fromSeed ? ue - Xe : 0) + Xe * (ve?.progress ?? 0), jt = ss(
    fe?.id !== oe?.id ? fe : null,
    Sa,
    !1,
    !0,
    Ue,
    Ve,
    c,
    h,
    g
  ), vt = d.useMemo(() => ({
    ...oe ? { [oe.id]: Q ?? nn(oe, Ue, Ve) } : {},
    ...fe ? { [fe.id]: jt ?? nn(fe, Ue, Ve) } : {}
  }), [oe, Q, fe, jt]), xt = !!(hs(oe?.id, vt, ve) || oe?.metadata?.storyboard === !0), He = d.useMemo(
    () => zr(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), st = d.useMemo(
    () => Wr(a, H, u, p),
    [a, H, u, p]
  ), Ge = d.useMemo(
    () => Hr(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), We = d.useMemo(
    () => Zr(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), ut = d.useMemo(() => {
    if (!y || !o)
      return null;
    const v = A ?? {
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
      const E = ai(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: E.nodeGraphs.find((ie) => ie.id === o.id) ?? E.nodeGraphs[0] ?? o,
        luts: Oa(E.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: gt,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, A, a, gt]);
  d.useEffect(() => {
    let v = !1;
    const E = zn(), G = zn();
    return ft.current = E, Et.current = G, Promise.all([
      E.initialize($t.current),
      G.initialize(at.current)
    ]).then(() => {
      v || Oe(!0);
    }), () => {
      v = !0, E.dispose(), G.dispose(), ft.current = null, Et.current = null;
    };
  }, []), d.useEffect(() => {
    const v = a.nodeGraphs.find((G) => G.id === oe?.nodeGraphId) ?? o;
    !Ke || !v || !xt || !Bn(v)?.ok || (Hn({
      graph: v,
      luts: gt,
      activeClip: oe ?? null,
      width: Ue,
      height: Ve,
      renderer: ft.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: vt
    }), y && ut && at.current && (Et.current?.attachFallbackCanvas(at.current), Bn(ut.graph)?.ok && Hn({
      graph: ut.graph,
      luts: ut.luts,
      activeClip: oe ?? null,
      width: Ue,
      height: Ve,
      renderer: Et.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: vt
    })));
  }, [
    Ke,
    xt,
    o,
    gt,
    oe,
    a.nodeGraphs,
    vt,
    u,
    y,
    ut,
    ve
  ]), d.useEffect(() => {
    const v = ea.current;
    if (!v) return;
    const E = v.getContext("2d");
    if (!E) return;
    if (Ge) {
      const ie = Ci({
        scene: Ge.scene,
        timeSec: Ge.localTimeSec,
        width: Ue,
        height: Ve
      });
      Ra(E, ie);
      return;
    }
    if (st) {
      const ie = Mi({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: Ue,
        height: Ve
      });
      Ra(E, ie);
      return;
    }
    if (We) {
      const ie = Si({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: Ue,
        height: Ve
      });
      Ra(E, ie);
      return;
    }
    if (!He) {
      E.clearRect(0, 0, Ue, Ve);
      return;
    }
    const G = ji({
      templateId: He.templateId,
      timeSec: He.localTimeSec,
      params: He.params,
      width: Ue,
      height: Ve
    });
    Ra(E, G);
  }, [Ge, st, We, He]);
  const Zt = (v) => {
    const E = Wt.current;
    if (!E) return;
    const G = E.getBoundingClientRect();
    if (G.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (v - G.left) / G.width * 100))
    );
    ee(ie);
  }, Ft = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Me.current = v.pointerId, J(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Zt(v.clientX);
  }, Rt = (v) => {
    P && (Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current || (v.stopPropagation(), Zt(v.clientX)));
  }, it = (v) => {
    if (P && !(Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current) && (v.stopPropagation(), Me.current = null, J(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, mt = (v) => {
    if (!Se || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), Te.current?.(), Te.current = null;
    const E = v.currentTarget, G = v.pointerId;
    if (Re.current = G, typeof E.setPointerCapture == "function")
      try {
        E.setPointerCapture(G);
      } catch {
      }
    const ie = v.clientX, xe = v.clientY, Ne = Ct.x, ke = Ct.y, $e = (Ye) => {
      const Ze = Ye;
      if (Re.current !== null && typeof Ze.pointerId == "number" && Ze.pointerId !== Re.current || !Number.isFinite(Ze.clientX) || !Number.isFinite(Ze.clientY))
        return;
      const Kt = Ze.clientX - ie, yt = Ze.clientY - xe;
      Ie(Ot(Ne + Kt, ke + yt));
    }, It = () => {
      if (Re.current = null, typeof window < "u" && (window.removeEventListener("pointermove", $e), window.removeEventListener("pointerup", Je), window.removeEventListener("pointercancel", Je), window.removeEventListener("blur", Je)), typeof E.releasePointerCapture == "function")
        try {
          E.releasePointerCapture(G);
        } catch {
        }
    }, Je = (Ye) => {
      Ye.type !== "blur" && Re.current !== null && typeof Ye.pointerId == "number" && Ye.pointerId !== Re.current || (Te.current = null, It(), L(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", $e), window.addEventListener("pointerup", Je), window.addEventListener("pointercancel", Je), window.addEventListener("blur", Je)), Te.current = It, L(!0);
  }, me = Math.max(0, Math.min(100, T)), je = ps(a).length, Ut = X === "custom" && rs.some((v) => Math.abs(v - te) < 1e-4), Vt = X === "fit" ? "fit" : String(te), pa = {
    ...Le ? {
      width: `${Le.width}px`,
      height: `${Le.height}px`
    } : {},
    ...X === "custom" ? {
      transform: `translate3d(${Ct.x}px, ${Ct.y}px, 0) scale(${qe})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: H?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: X === "custom" && te <= hn,
                  onClick: () => Ae(cs(qe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Vt,
                  onChange: (v) => {
                    const E = v.target.value;
                    E === "fit" ? Dt() : Ae(Number(E));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    X === "custom" && !Ut && /* @__PURE__ */ t.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    rs.map((v) => /* @__PURE__ */ t.jsxs("option", { value: String(v), children: [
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
                  disabled: X === "custom" && te >= pn,
                  onClick: () => Ae(cs(qe, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${X === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Dt,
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
                onClick: j,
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
                onClick: () => q?.(),
                children: K ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!je && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => O?.(),
            children: [
              "含未绑定占位分镜 (",
              je,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: _t,
              className: `aio-viewport-stage-box ${Se ? "aio-viewport-pannable" : ""} ${pt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: Wt,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": X,
                  "data-preview-zoom-scale": qe.toFixed(2),
                  "data-preview-pan-x": String(Ct.x),
                  "data-preview-pan-y": String(Ct.y),
                  style: pa,
                  onDragOver: (v) => {
                    !ce && O && v.dataTransfer.types.includes("Files") && v.preventDefault();
                  },
                  onDrop: (v) => {
                    !ce && O && v.dataTransfer.files.length && (v.preventDefault(), O(Array.from(v.dataTransfer.files)));
                  },
                  onPointerDown: mt,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Dt();
                  },
                  children: [
                    !ce && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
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
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: R, children: "AI 生成首镜" }),
                        C && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: C, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    ce && !xt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: oe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: $t,
                        width: Ue,
                        height: Ve,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": oe?.metadata?.storyboard === !0 ? oe.name : void 0,
                        "data-decoded-media": Q ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !xt,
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
                        hidden: !ce,
                        "aria-hidden": "true"
                      }
                    ),
                    ce && _e && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    ce && !_e && Ge && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${Ge.titleZh}` : `Math Motion · ${Ge.titleEn}`
                      }
                    ),
                    ce && !_e && !Ge && st && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    ce && !_e && !Ge && !st && We && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    ce && !_e && !Ge && !st && !We && He && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${He.nameZh}` : `Motion · ${He.nameEn}`
                      }
                    ),
                    ce && Mt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: dt > 2 ? {
                          WebkitLineClamp: dt,
                          fontSize: `${10.5 / dt}cqh`
                        } : void 0, children: Mt.map((v, E) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: v.style && /^#[0-9a-f]{6}$/i.test(v.style.color) ? v.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: [
                              E > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              v.text
                            ]
                          },
                          v.id
                        )) })
                      }
                    ),
                    ce && y && /* @__PURE__ */ t.jsxs(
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
                                  ref: at,
                                  width: Ue,
                                  height: Ve,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !xt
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
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Ft,
                              onPointerMove: Rt,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), ee(Math.max(0, me - 5))) : v.key === "ArrowRight" && (v.preventDefault(), ee(Math.min(100, me + 5)));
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
          ce && y && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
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
                onChange: (v) => ee(Number(v.target.value))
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
                onClick: D,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ma(u) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${U === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => W(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
const Ur = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function ho({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: h, openSettings: g, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), T = d.useRef(null);
  d.useEffect(() => {
    f && T.current?.focus();
  }, [f]);
  const [A, K] = d.useState(5), [q, O] = d.useState("480p"), [C, R] = d.useState("16:9"), [D, ne] = d.useState(!1), [re, j] = d.useState({}), [_, ee] = d.useState(), [H, U] = d.useState(!1), [W, P] = d.useState(), J = e.modelPoolConfig ?? ri, X = d.useMemo(() => oi(J.customFalEndpoints).filter((L) => L.modality === "video" && J.enabledModelIds.includes(L.modelId)), [J]), he = n?.id ?? "new-shot", te = d.useMemo(() => {
    const L = m.filter((pe) => X.some((_t) => _t.modelId === pe)), V = (pe) => re[pe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: he,
      prompt: N.trim(),
      endpointIds: (L.length ? L : X.slice(0, 1).map((pe) => pe.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: A,
      resolution: q,
      aspectRatio: C,
      audio: D,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: V("referenceImageUrls"),
      referenceVideoUrls: V("referenceVideoUrls"),
      referenceAudioUrls: V("referenceAudioUrls")
    };
  }, [N, X, m, u, he, e.id, A, q, C, D, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !te.prompt || !te.endpointIds.length || !te.durationSec || te.durationSec < 2 || te.durationSec > 45) return;
    let L = !0;
    const V = setTimeout(() => {
      i(te).then((pe) => {
        L && ee({ request: te, quote: pe });
      }).catch(() => {
        L && ee({ request: te, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      L = !1, clearTimeout(V);
    };
  }, [a, s, i, te, e.costLedger, e.budgetGuard]);
  const be = _?.request === te ? _.quote : void 0, de = be?.ok ? be.reservedCostUsd : be?.estimatedCostUsd, Ie = e.tracks.filter((L) => L.kind === "take-candidates").flatMap((L) => L.clips.flatMap((V) => V.takes.filter((pe) => pe.mediaRef.metadata?.gatewayProviderId === "fal").map((pe) => ({ carrier: V, take: pe })))), pt = async () => {
    if (!(H || !be?.ok)) {
      U(!0), P(void 0);
      try {
        P(await o({ ...te, confirmedMaxCostUsd: be.reservedCostUsd }));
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
      /* @__PURE__ */ t.jsx("textarea", { ref: T, value: N, maxLength: 4e3, disabled: H, onChange: (L) => y(L.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: H, children: [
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
              !X.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              X.map((L) => /* @__PURE__ */ t.jsx("option", { value: L.modelId, children: L.displayName }, L.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: A, onChange: (L) => K(Number(L.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: q, onChange: (L) => O(Pn.parse(L.target.value)), children: Pn.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: C, onChange: (L) => R(On.parse(L.target.value)), children: On.options.map((L) => /* @__PURE__ */ t.jsx("option", { children: L }, L)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: D, onChange: (L) => ne(L.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ur.map(([L, V]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[L] ?? "",
              placeholder: L.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (pe) => j({ ...re, [L]: pe.target.value })
            }
          )
        ] }, L))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        be?.ok ? "预算充足" : be?.messageZh ?? "填写生成参数后显示预算与费用。",
        be?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pt(), disabled: !be?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (H || W) && /* @__PURE__ */ t.jsx("p", { role: "status", children: H ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((L) => !L.ok).map((L) => /* @__PURE__ */ t.jsxs("small", { children: [
      L.endpointId,
      "：",
      L.errorMessage ?? "生成失败"
    ] }, L.endpointId)),
    Ie.map(({ carrier: L, take: V }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: V.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => h(L.id, V.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  oo as A,
  so as B,
  ho as F,
  co as M,
  wr as N,
  mo as P,
  Qr as S,
  jr as V,
  eo as a,
  Ga as b,
  Ti as c,
  no as d,
  Wn as e,
  to as f,
  Oa as g,
  io as h,
  Ei as i,
  gs as j,
  uo as k,
  ro as l,
  ao as m,
  lo as n,
  Sr as o,
  Jr as p,
  Br as q,
  Hn as r,
  ls as s,
  Yr as u
};
