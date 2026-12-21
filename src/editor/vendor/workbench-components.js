/* Bundled offline from IcestoneTech/video-studio-core@974c734a9b88a88f5f5737f66548a8c5a9fb4c23 (@ovs/workbench-ui) */
import { r as d, j as t } from "./react-vendor.js";
import { Y as Pa, B as ce, Z as cn, y as gn, o as gi, u as vi, createRationalTime as It, D as _s, w as qa, _ as aa, $ as xi, a0 as yi, createTimeRange as Jn, a1 as Ka, a2 as Yn, a3 as Qn, a4 as Ni, a5 as ki, a6 as wi, a7 as Ci, a8 as es, a9 as Mi, BROADCAST_MENTION_ALIASES as Si, aa as Ii, ab as ji, ac as Ti, isBuiltinDirectorSkillId as ts, ad as $i, z as Pt, E as as, ae as Ei, af as _i, ag as Di, getMathExplainerTemplate as ns, e as Ri, d as Fi, ah as Ai, ai as Pi, H as ss, i as is } from "./core-schema.js";
import { A as Bi, s as Oi, C as Li, a as zi, b as Hi, c as Wi, M as Zi } from "./workbench-modals.js";
import { c as Ui, a as Vi, e as Ds, N as qi, r as ln, C as Ki, b as dn, W as Xi, p as Gi, d as Ji, g as Yi, f as Qi, h as er, i as Va, j as tr, k as ar, l as nr, m as rs, n as sr } from "./ovs-engines.js";
const ir = Ui();
function Xa(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...ir])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function os(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Ds(e) };
  } catch (n) {
    return n instanceof qi ? {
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
function cs() {
  return new Xi();
}
function Ao(e) {
  return Gi(e);
}
function Rs(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function vn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = Vi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const u = n * 0.075, g = n - 2 * u, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(u, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Pa(e.timelineStart)} · ${ce(e.sourceRange.duration).toFixed(2)}s`, u, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const h = m.length - 1, b = m[h] + p;
    if (o.measureText(b).width <= g) m[h] = b;
    else if (h === 0 && m[h] && o.measureText(p).width <= g) m.push(p.trimStart());
    else {
      let y = m[h].trimEnd();
      for (; y.includes(" ") && o.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const x = Array.from(new Intl.Segmenter().segment(y || b.trimEnd()), (k) => k.segment);
      for (; x.length && o.measureText(x.join("") + "…").width > g; ) x.pop();
      m[h] = x.join("") + "…";
      break;
    }
  }
  return m.forEach((p, h) => o.fillText(p, u, a * (0.25 + h * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", u, a * (0.26 + m.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function ls(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = Rs(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : vn(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: Xa(e.luts) };
    return e.renderer?.renderFrame(g) ?? ln(g, e.capability);
  }
  if (!i)
    return {
      frame: dn(n, a, [10, 14, 24, 255]),
      plan: Ds(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Ki,
      renderTimeMs: 0
    };
  const { source: c } = i, u = Xa(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : dn(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : dn(n, a, [10, 14, 24, 255]), m = e.graph.nodes.find((h) => h.kind === "output"), p = m ? e.graph.edges.find((h) => h.toNodeId === m.id) : void 0;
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
        luts: u
      }) : ln(
        {
          graph: h,
          sourceFrame: g,
          secondarySources: { secondary: f },
          luts: u
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: c,
    luts: u
  }) : ln(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: u
    },
    e.capability
  );
}
function Fs(e) {
  return gn(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Po(e, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let u = !0;
    const g = gn(e.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") f.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        f.add(m.id);
      }
    })).then(() => {
      u && s({ project: e, ids: f });
    }), () => {
      u = !1;
    };
  }, [e, n]);
  const { video: i, all: o } = gn(e.tracks), c = n && a?.project === e ? o.filter((u) => a.ids.has(u.id)) : Fs(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Bo = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Cn = null;
function Mn(e, n = {}) {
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
function rr(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (p, h) => p + h.clips.length,
    0
  ), u = e.tracks.reduce((p, h) => p + h.clips.length, 0);
  if (n === "otio") {
    const p = ds(e, "otio", a);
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
            clips: u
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
        { label: "Clips", value: String(u) },
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = ds(e, "fcpxml", a);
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
  const g = Mn(e, a.localRender), f = a.alphaMode ?? "none", m = a.outputDir ?? ".work/renders";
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
function un(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : Cn;
  if (!s)
    return rr(e, n, a);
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
  let u = a.overlayAssets;
  if (!u && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(e, o, { outputDir: c });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (u = p);
  }
  const g = u !== void 0 && Object.keys(u).length > 0, f = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: u } : {},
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
async function Oo(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return un(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : Cn, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : Mn(e, a.localRender), o = a.outputDir ?? ".work/renders", u = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return un(e, n, {
      ...a,
      overlayAssets: u
    });
  }
  return un(e, n, a);
}
function ds(e, n, a = {}) {
  const s = a.id ?? `exp_${n}_${e.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return cn.parse({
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
    return cn.parse({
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
  const o = a.provider !== void 0 ? a.provider : Cn, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : Mn(e, a.localRender);
  return cn.parse({
    id: s,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const ba = 0.25, ga = 8, mn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function or(e, n) {
  const a = qa(e), s = qa(n);
  return a.num === s.num && a.den === s.den;
}
function xn(e, n) {
  return or(e.rate, n) ? { value: e.value, rate: n } : _s(e, n, "nearest");
}
function Lo(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Vt(e, n) {
  return xn(e.sourceRange.duration, n).value;
}
function cr(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const u = c.timelineStart.value + Vt(c, a);
      u > i && (i = u);
    }
  return Math.max(s, i);
}
function us(e, n) {
  if (n === "in")
    return mn.find((s) => s > e + 1e-6) ?? ga;
  for (let a = mn.length - 1; a >= 0; a--) {
    const s = mn[a];
    if (s < e - 1e-6)
      return s;
  }
  return ba;
}
function lr(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = xn(i.time, n);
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
        const o = xn(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || gi(c.time, o) > 0) continue;
          const u = vi(i.timelineStart, c.time, n);
          u.value >= 0 && a.push({
            id: c.id,
            frame: u.value,
            time: u,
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
function dr(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, u = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (h) => u >= h && u % h === 0
  ), f = g ?? (u >= 4 ? 4 : Math.max(1, u)), m = [];
  let p = -1;
  for (let h = 0; h <= s; h += u) {
    h !== p && (m.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: Pa(It(h, n)),
      isMajor: !0
    }), p = h);
    for (let b = 1; b < f; b += 1) {
      const y = g ? h + u / g * b : h + Math.round(u * b / f);
      y <= p || y >= h + u || y > s || (m.push({
        frame: y,
        pct: Math.min(100, y / i * 100),
        label: "",
        isMajor: !1
      }), p = y);
    }
  }
  return m;
}
function ur(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, u = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * u);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const mr = 220, ms = 750, hs = 864e5, ps = 9e4, fs = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], va = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], hn = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Sn(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function hr(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function As(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Ps(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function pr(e, n) {
  if (Ps(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : fs[Sn(e) % fs.length];
}
function bs(e) {
  return Ps(e) ? aa[e].colorHex : va[Sn(e) % va.length];
}
const fr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, br = {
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
}, gr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), vr = /* @__PURE__ */ new Set([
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
function xr(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || vr.has(a))
    return null;
  const s = n ? fr.exec(n) : null, i = s ? s[1] : null, o = br[a];
  if (o)
    return i ?? o;
  if (!gr.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function yn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function yr(e, n, a) {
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
    return yn(o, 16);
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
function Nr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => As(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = Sn(o.botId) % va.length;
    let u = o.colorHex;
    for (let g = 0; g < va.length; g++) {
      const f = va[(c + g) % va.length];
      if (!a.has(f)) {
        u = f;
        break;
      }
    }
    a.add(u), s.set(o.botId, u);
  }
  return e.map((o) => {
    const c = s.get(o.botId) ?? o.colorHex;
    return c === o.colorHex ? o : { ...o, colorHex: c };
  });
}
function kr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function wr(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${kr(a.botId)}`
  });
}
function Fa(e) {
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
      (o, c) => As(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let u = o + 1; u < s.length; u++) {
        const g = e[s[u]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const u = hn[c % hn.length], g = Math.floor(c / hn.length), f = Math.min(0.92, Math.max(0.08, u.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, u.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return wr(Nr(a));
}
const Cr = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Nn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Mr(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Nn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const u = Cr[e] ?? { x: 480 + n * 90, y: 260 };
  return Nn(u.x + (o - 0.5) * 90, u.y + (c - 0.5) * 40, a, s);
}
function Sr(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const u = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, p = g.left - u.left + g.width * f, h = g.top - u.top + g.height * m;
        return Nn(p, h, s, i);
      }
    }
  }
  return Mr(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function Bs(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Ir(e, n, a) {
  const s = Fa(
    e.filter((f) => Bs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, u = Math.max(24, c - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const m = s[f];
    let { x: p, y: h } = Sr(n, m, f, o, c);
    for (let b = 0; b < 6 && g.some(
      (k) => Math.abs(k.point.x - p) < 156 && Math.abs(k.point.y - h) < 42
    ); b++) {
      const x = p + 164;
      x <= Math.max(40, o - 200) ? p = x : (p = Math.max(12, p - 164), h = Math.min(u, Math.max(12, h + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: p, y: h } });
  }
  return g;
}
function zo(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Fa(a);
  if (a.length === 0) return Fa(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Fa(Array.from(i.values()));
}
function jr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Ho(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((p) => [p.id, p])), c = /* @__PURE__ */ new Map();
  for (const p of e.tracks)
    for (const h of p.clips)
      c.set(h.id, h);
  const u = jr(n.tracks);
  for (const p of n.tracks) {
    const h = o.get(p.id), b = u.get(p.id) ?? "V1", y = `track:${b}`;
    h || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: y,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const x of p.clips) {
      const k = c.get(x.id);
      if (p.kind === "subtitle") {
        const _ = new Map(
          (k?.subtitleCues ?? []).map((S) => [S.id, S])
        );
        for (const S of x.subtitleCues) {
          const O = _.get(S.id);
          (!k || !O || S.text !== O.text || JSON.stringify(S.range) !== JSON.stringify(O.range)) && (s[S.id] = i++, a.push({
            targetId: S.id,
            targetAnchor: `clip:${S.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!k) {
        s[x.id] = i++;
        const _ = yn(x.name, 10);
        p.kind === "audio" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${_}`
        }) : p.kind === "take-candidates" ? a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${_}`
        }) : a.push({
          targetId: x.id,
          targetAnchor: `clip:${x.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${_}`
        });
        continue;
      }
      const E = JSON.stringify(x.transitionIn) !== JSON.stringify(k.transitionIn) || JSON.stringify(x.transitionOut) !== JSON.stringify(k.transitionOut), R = JSON.stringify(x.motion3D) !== JSON.stringify(k.motion3D) || JSON.stringify(x.metadata?.commercialMotion) !== JSON.stringify(k.metadata?.commercialMotion), B = JSON.stringify(x.timelineStart) !== JSON.stringify(k.timelineStart) || JSON.stringify(x.sourceRange) !== JSON.stringify(k.sourceRange);
      (E || R || B) && (s[x.id] = i++, a.push({
        targetId: x.id,
        targetAnchor: `clip:${x.id}`,
        role: E || R ? "edit-export-bot" : "director-bot",
        actionBubbleZh: E ? "添加转场动效" : R ? "应用动效参数" : `调整 ${yn(x.name, 10)}`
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
function gs(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : aa[n].displayNameZh;
}
class Wo {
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
    const a = n.phase === "stepping" ? mr : ms;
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
    for (const [c, u] of a.entries()) {
      const g = s.get(c);
      if (g && g.state !== "working") continue;
      const f = u.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const m = u.turnTrace?.activitySteps ?? [], p = u.turnTrace?.toolCalls ?? [], h = [...m].reverse().find((se) => se.kind === "tool" && se.state === "running"), b = [...p].reverse().find((se) => se.status === "running");
      if (!h && !b) continue;
      const y = h?.toolName ?? b?.toolName, x = h?.label ?? h?.detail ?? b?.outputSummary ?? b?.argsPreview, k = xr(y, x);
      if (!k) continue;
      const E = hr(u);
      if (E === void 0) continue;
      const R = Math.min(E, n);
      if (!g && n - R > ps) continue;
      const B = i.get(c), _ = B ? `${B.role ?? ""} ${B.displayName}` : void 0, S = pr(c, _), O = g?.state === "working";
      o.push({
        botId: c,
        role: S,
        displayNameZh: gs(
          c,
          S,
          u.senderName,
          this.discoveredBots
        ),
        colorHex: bs(c),
        status: "working",
        targetAnchor: k,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: yr(x, S, y),
        updatedAtIso: O ? new Date(n).toISOString() : new Date(R).toISOString(),
        ttlMs: O ? hs : ps
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, u = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const h = a.steps[p];
      f.set(h.role, h);
    }
    const m = [];
    for (const [p, h] of f.entries()) {
      const b = !!c && c !== "bot" && (p === g || f.size === 1), y = b ? c : p, x = gs(
        y,
        p,
        b ? a.actor?.displayName : void 0,
        u
      );
      m.push({
        botId: y,
        role: p,
        displayNameZh: x,
        colorHex: bs(y),
        status: "working",
        targetAnchor: h.targetAnchor,
        relativeOffset: h.role === s.role && h.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: h.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? ms : hs
      });
    }
    return m;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const c = Fa(Array.from(o.values())), u = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(u);
    this.cachedPresence = c, this.cachedEnteringTargets = u, a && g && this.onChange();
  }
}
const Os = "ovs.workbench.layout.v1", Ls = 356, ea = 304, Tr = 580, zs = 312, ta = 240, $r = 540, Hs = 260, pn = 168, Er = 52, Aa = 8, Ws = 42, _r = 360, Dr = 260, Rr = 300, Zs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function lt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function Us(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Fr(e, n, a) {
  const s = (n ? Aa : 0) + (a ? Aa : 0), c = (n ? ea : 0) + (a ? ta : Ws) + s, u = Math.min(
    _r,
    Math.max(Dr, e - c)
  );
  return e < 480 ? Math.min(u, Math.max(180, Math.floor(e * 0.45))) : u;
}
function fn(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, u = s?.rightDrawerOpen ?? !0, g = (c ? Aa : 0) + (u ? Aa : 0), f = Fr(
    i,
    c,
    u
  ), m = Math.max(
    180,
    Math.min(Tr, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min($r, Math.floor(i * 0.4))
  );
  let h, b, y, x, k, E;
  if (c && u) {
    const A = Math.max(
      0,
      Math.floor(i - g - f)
    ), re = Math.min(ea, m), D = Math.min(ta, p);
    h = lt(a.leftHubWidth, re, m), b = lt(
      a.rightDrawerWidth,
      D,
      p
    );
    let q = h + b - A;
    if (q > 0) {
      const H = Math.max(0, b - D), W = Math.min(q, H);
      b -= W, q -= W;
    }
    if (q > 0) {
      const H = Math.max(0, h - re), W = Math.min(q, H);
      h -= W, q -= W;
    }
    if (q > 0) {
      const H = Math.min(q, Math.max(0, b - 160));
      b -= H, q -= H;
    }
    if (q > 0) {
      const H = Math.min(q, Math.max(0, h - 180));
      h -= H, q -= H;
    }
    if (q > 0) {
      const H = Math.min(q, b);
      b -= H, q -= H, h = Math.max(0, h - q);
    }
    const G = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), U = Math.max(
      0,
      Math.floor(i - h - g - f)
    );
    x = Math.max(h, Math.min(m, G)), y = Math.min(ea, x), E = Math.max(b, Math.min(p, U)), k = Math.min(ta, E);
  } else if (c) {
    const A = Math.max(
      0,
      Math.floor(
        i - Ws - g - f
      )
    );
    x = Math.max(
      Math.min(ea, A),
      Math.min(m, A)
    ), y = Math.min(ea, x), h = lt(a.leftHubWidth, y, x), E = p, k = Math.min(ta, E), b = lt(a.rightDrawerWidth, k, E);
  } else if (u) {
    const A = Math.max(
      0,
      Math.floor(i - g - f)
    );
    E = Math.max(
      Math.min(ta, A),
      Math.min(p, A)
    ), k = Math.min(ta, E), b = lt(a.rightDrawerWidth, k, E), x = m, y = Math.min(ea, x), h = lt(a.leftHubWidth, y, x);
  } else
    x = m, y = Math.min(ea, x), h = lt(a.leftHubWidth, y, x), E = p, k = Math.min(ta, E), b = lt(a.rightDrawerWidth, k, E);
  const R = Er + Aa, B = Math.max(
    0,
    Math.floor(o - R - pn)
  ), _ = Math.min(
    Rr,
    B
  ), S = Math.max(
    pn,
    Math.floor(o - R - _)
  ), O = Math.min(pn, S), se = lt(
    a.timelineHeight,
    O,
    S
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: b,
    timelineHeight: se,
    bounds: {
      leftMin: y,
      leftMax: x,
      rightMin: k,
      rightMax: E,
      timelineMin: O,
      timelineMax: S
    }
  };
}
function Ar() {
  const e = {
    leftHubWidth: Ls,
    rightDrawerWidth: zs,
    timelineHeight: Hs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(Os);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, u = Us(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: u
    };
  } catch {
    return e;
  }
}
function Pr(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Os,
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
function vs() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Zo(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => Ar()
  ), [c, u] = d.useState(() => vs()), [g, f] = d.useState("none"), [m, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const w = e.current?.getBoundingClientRect(), ee = vs(), Y = w && Number.isFinite(w.width) && w.width > 0 ? Math.round(w.width) : ee.width, me = w && Number.isFinite(w.height) && w.height > 0 ? Math.round(w.height) : ee.height;
      u(
        (le) => le.width === Y && le.height === me ? le : { width: Y, height: me }
      );
    };
    W(), window.addEventListener("resize", W);
    let z = null;
    return typeof ResizeObserver < "u" && e.current && (z = new ResizeObserver((ae) => {
      const w = ae[0];
      if (!w) return;
      const { width: ee, height: Y } = w.contentRect;
      if (ee > 0 && Y > 0) {
        const me = Math.round(ee), le = Math.round(Y);
        u(
          (fe) => fe.width === me && fe.height === le ? fe : { width: me, height: le }
        );
      }
    }), z.observe(e.current)), () => {
      window.removeEventListener("resize", W), z?.disconnect();
    };
  }, [e]);
  const h = d.useMemo(
    () => fn(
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
  ), { bounds: b, leftHubWidth: y, rightDrawerWidth: x, timelineHeight: k } = h, E = i.trackDensity, R = Zs[E], B = d.useCallback(
    (W) => {
      o((z) => {
        const ae = W(z);
        return Pr(ae), ae;
      });
    },
    []
  ), _ = d.useCallback(
    (W) => {
      Number.isFinite(W) && B((z) => {
        const ae = fn(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), w = lt(
          W,
          ae.bounds.leftMin,
          ae.bounds.leftMax
        ), ee = a && s && z.rightDrawerWidth > ae.rightDrawerWidth ? ae.rightDrawerWidth : z.rightDrawerWidth;
        return z.leftHubWidth === w && z.rightDrawerWidth === ee ? z : { ...z, leftHubWidth: w, rightDrawerWidth: ee };
      });
    },
    [c.width, c.height, a, s, B]
  ), S = d.useCallback(() => {
    _(Ls);
  }, [_]), O = d.useCallback(
    (W) => {
      Number.isFinite(W) && B((z) => {
        const ae = fn(
          c.width,
          c.height,
          {
            leftHubWidth: z.leftHubWidth,
            rightDrawerWidth: z.rightDrawerWidth,
            timelineHeight: z.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), w = lt(
          W,
          ae.bounds.rightMin,
          ae.bounds.rightMax
        ), ee = a && s && z.leftHubWidth > ae.leftHubWidth ? ae.leftHubWidth : z.leftHubWidth;
        return z.rightDrawerWidth === w && z.leftHubWidth === ee ? z : { ...z, leftHubWidth: ee, rightDrawerWidth: w };
      });
    },
    [c.width, c.height, a, s, B]
  ), se = d.useCallback(() => {
    O(zs);
  }, [O]), A = d.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const z = lt(
        W,
        b.timelineMin,
        b.timelineMax
      );
      B(
        (ae) => ae.timelineHeight === z ? ae : { ...ae, timelineHeight: z }
      );
    },
    [b.timelineMin, b.timelineMax, B]
  ), re = d.useCallback(() => {
    const W = lt(
      Hs,
      b.timelineMin,
      b.timelineMax
    );
    B((z) => ({ ...z, timelineHeight: W }));
  }, [b.timelineMin, b.timelineMax, B]), D = d.useCallback(
    (W) => {
      Us(W) && B(
        (z) => z.trackDensity === W ? z : { ...z, trackDensity: W }
      );
    },
    [B]
  ), q = d.useCallback(() => {
    f((W) => W === "preview" ? "none" : "preview");
  }, []), G = d.useCallback(() => {
    f((W) => W === "timeline" ? "none" : "timeline");
  }, []), U = d.useCallback(() => {
    f("none");
  }, []), H = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${x}px`,
      "--aio-timeline-height": `${k}px`,
      "--aio-track-row-height": `${R}px`
    }),
    [y, x, k, R]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: x,
    timelineHeight: k,
    trackDensity: E,
    trackRowHeight: R,
    bounds: b,
    expandedZone: g,
    isResizing: m,
    layoutStyle: H,
    setLeftHubWidth: _,
    resetLeftHubWidth: S,
    setRightDrawerWidth: O,
    resetRightDrawerWidth: se,
    setTimelineHeight: A,
    resetTimelineHeight: re,
    setTrackDensity: D,
    toggleExpandPreview: q,
    toggleExpandTimeline: G,
    restoreExpandedZone: U,
    setIsResizing: p
  };
}
const Br = 16;
function Uo({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: u = Br,
  title: g,
  onResizeStart: f,
  onResize: m,
  onResizeEnd: p,
  onReset: h
}) {
  const [b, y] = d.useState(!1), x = d.useRef(null), k = d.useRef(null), E = d.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  });
  E.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: p
  };
  const R = d.useCallback(() => {
    const S = x.current;
    if (S) {
      if (x.current = null, k.current = null, S.cleanup(), S.captureElement && typeof S.captureElement.releasePointerCapture == "function")
        try {
          S.captureElement.releasePointerCapture(S.pointerId);
        } catch {
        }
      y(!1), E.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    R();
  }, [R]);
  const B = (S) => {
    if (typeof S.button == "number" && S.button !== 0) return;
    S.preventDefault(), S.stopPropagation(), R();
    const O = S.currentTarget, se = S.pointerId;
    if (k.current = se, typeof O.setPointerCapture == "function")
      try {
        O.setPointerCapture(se);
      } catch {
      }
    const A = n === "vertical" ? S.clientX : S.clientY, re = s, D = (G) => {
      const U = G;
      if (k.current !== null && typeof U.pointerId == "number" && U.pointerId !== k.current)
        return;
      const H = E.current, W = H.orientation === "vertical" ? U.clientX : U.clientY;
      if (!Number.isFinite(W)) return;
      const z = W - A, ae = H.reverseDelta ? -z : z, w = Math.max(
        H.min,
        Math.min(Math.max(H.min, H.max), Math.round(re + ae))
      );
      H.onResize(w);
    }, q = (G) => {
      G.type !== "blur" && k.current !== null && typeof G.pointerId == "number" && G.pointerId !== k.current || R();
    };
    typeof window < "u" && (window.addEventListener("pointermove", D), window.addEventListener("pointerup", q), window.addEventListener("pointercancel", q), window.addEventListener("blur", q)), x.current = {
      startPos: A,
      startValue: re,
      pointerId: S.pointerId,
      captureElement: O,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", D), window.removeEventListener("pointerup", q), window.removeEventListener("pointercancel", q), window.removeEventListener("blur", q));
      }
    }, y(!0), f?.();
  }, _ = (S) => {
    let O = 0;
    if (n === "vertical" ? S.key === "ArrowRight" ? O = 1 : S.key === "ArrowLeft" && (O = -1) : S.key === "ArrowDown" ? O = 1 : S.key === "ArrowUp" && (O = -1), O === 0) return;
    S.preventDefault();
    const se = (c ? -O : O) * u, A = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + se))
    );
    m(A);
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
      onPointerDown: B,
      onKeyDown: _,
      onDoubleClick: (S) => {
        S.preventDefault(), S.stopPropagation(), h();
      }
    }
  );
}
function Or(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Lr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function zr(e, n) {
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
function Vo({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: u,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: m,
  pendingNeedsMeCount: p = 0,
  githubBinding: h,
  orcaPopoverOpen: b,
  githubPopoverOpen: y,
  systemPopoverOpen: x,
  onRenameProject: k,
  onToggleOrcaPopover: E,
  onToggleGitHubPopover: R,
  onToggleSplitCompare: B,
  onTogglePluginProposals: _,
  onOpenExportModal: S,
  onToggleLocale: O,
  onToggleSystemPopover: se
}) {
  const [A, re] = d.useState(!1), [D, q] = d.useState(e), G = () => {
    re(!1);
    const ae = D.trim();
    ae && ae !== e ? k(ae) : q(e);
  }, U = Or(g, u), H = Lr(
    n,
    g,
    u,
    f,
    m,
    p
  ), W = zr(n, h), z = m + p;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          A ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: D,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ae) => q(ae.target.value),
              onBlur: G,
              onKeyDown: (ae) => {
                ae.key === "Enter" && G(), ae.key === "Escape" && (q(e), re(!1));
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
                q(e), re(!0);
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${U}`, "aria-hidden": "true" }),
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
              onClick: _,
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
              onClick: B,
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
              onClick: E,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${U}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: H })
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
              onClick: R,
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
              onClick: O,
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
function qo({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = d.useState(
    () => s ?? Date.now()
  ), [u, g] = d.useState(0), f = s ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const h = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [s, a, e]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const h = () => g((y) => y + 1);
    window.addEventListener("resize", h);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : null;
    return () => {
      window.removeEventListener("resize", h), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [e, a]);
  const p = d.useMemo(
    () => a ? [] : Ir(e, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, f, n, u, a]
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
const Hr = 8, Da = 0.05, Wr = 184;
function xs(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", u), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, o();
      try {
        e.onAbort();
      } finally {
        s();
      }
    }
  }, u = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", u), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Zr() {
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
function Ur(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Vr(e, n) {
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
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((u) => u.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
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
function qr(e) {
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
function Kr(e, n) {
  const a = Math.max(1, Vt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Xr(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function ys(e) {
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
function Ko({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: u,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: m = !1,
  canRedo: p = !1,
  lastTimelineError: h = null,
  nowMs: b,
  onSelectClip: y,
  onScrubPlayhead: x,
  onSplitAtPlayhead: k,
  onSplitClipAtFrame: E,
  onMoveClip: R,
  onTrimClip: B,
  onRippleDeleteClip: _,
  onCloseTrackGaps: S,
  onSnapCutsToBeats: O,
  onToggleTrackSolo: se,
  onToggleTrackMute: A,
  onToggleTrackLock: re,
  onAddVideoTrack: D,
  onAddAudioTrack: q,
  onInsertMediaClip: G,
  onUpsertSubtitleCue: U,
  onUndo: H,
  onRedo: W,
  onBeginTimelineTransaction: z,
  onEndTimelineTransaction: ae,
  trackDensity: w,
  onChangeTrackDensity: ee,
  isExpanded: Y = !1,
  onToggleExpand: me
}) {
  const [le, fe] = d.useState("select"), [Ye, V] = d.useState(!0), [Q, ge] = d.useState(1), [Rt, qt] = d.useState("standard"), Ft = w ?? Rt, na = d.useCallback(
    (l) => {
      ee ? ee(l) : qt(l);
    },
    [ee]
  ), bt = d.useCallback((l) => {
    if (!Number.isFinite(l)) return 1;
    const M = Math.max(ba, Math.min(ga, l)), C = Math.round(M / Da) * Da, T = Math.max(ba, Math.min(ga, C));
    return Number(T.toFixed(2));
  }, []), [dt, Bt] = d.useState(!1), [Ue, Be] = d.useState(null), [Ie, je] = d.useState(
    null
  ), [Oe, jt] = d.useState(null), [Le, ze] = d.useState(null), [gt, vt] = d.useState(null), [Kt, ut] = d.useState(
    () => b ?? Date.now()
  ), Ve = d.useRef(null), mt = d.useRef(null), xt = d.useRef(null), Ot = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Me = d.useRef(null), qe = d.useRef(null), st = d.useRef(null);
  st.current = Oe;
  const De = d.useRef(null);
  De.current = Le;
  const it = d.useRef(
    Zr()
  ), Ke = d.useRef(null), He = d.useRef(null), sa = b ?? Kt;
  d.useEffect(() => {
    if (b !== void 0 || u.length === 0) return;
    ut(Date.now());
    const l = setInterval(() => {
      ut(Date.now());
    }, 1e3);
    return () => clearInterval(l);
  }, [b, u]), d.useEffect(() => () => {
    Ke.current?.dispose(), Ke.current = null, Me.current && clearTimeout(Me.current), qe.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(qe.current);
  }, []);
  const te = d.useCallback((l) => {
    vt(l), Me.current && clearTimeout(Me.current), Me.current = setTimeout(() => {
      vt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!h) {
      He.current = null;
      return;
    }
    h !== He.current && (He.current = h, te(h));
  }, [h, te]);
  const X = s.settings.fps, ht = cr(s, 15), he = Q < 1 ? Math.max(ht, Math.round(ht / Q)) : ht, Re = d.useMemo(
    () => i.reduce((l, M) => l + M.clips.length, 0),
    [i]
  ) === 0, Tt = d.useMemo(
    () => Vr(i, a),
    [i, a]
  ), Lt = d.useMemo(() => lr(s), [s]), Xt = d.useMemo(
    () => Lt.filter((l) => l.isDownbeat).map((l) => l.frame),
    [Lt]
  ), ya = d.useMemo(
    () => xi(s),
    [s]
  ), Na = d.useMemo(
    () => dr(he, X, Q),
    [he, X, Q]
  ), zt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, he) * 100)
  );
  Ot.current = { zoom: Q, displayTotalFrames: he, playheadPct: zt };
  const pt = d.useCallback(
    (l, M) => {
      const C = l.getBoundingClientRect(), T = Ve.current?.getBoundingClientRect() ?? null, L = l.scrollLeft, K = l.clientWidth > 0 ? l.clientWidth : C.width, Z = T && T.width > 0 ? Math.max(0, T.left - C.left + L) : Wr, $ = T && T.width > 0 ? T.width : l.scrollWidth > Z ? l.scrollWidth - Z : K > Z ? Math.max(
        1,
        (M > 1 ? K * M : K) - Z
      ) : 0, ie = l.scrollWidth > K ? l.scrollWidth - K : M > 1 && K > 0 ? Math.max(0, Math.round(K * M) - K) : 0;
      return {
        scrollRect: C,
        rulerRect: T,
        oldScrollLeft: L,
        viewportWidth: K,
        gutterWidth: Z,
        trackWidth: $,
        maxScrollLeft: ie
      };
    },
    []
  ), $t = d.useCallback(
    (l) => {
      const M = mt.current;
      if (!M) return;
      const C = Ot.current, T = pt(M, C.zoom);
      if (T.trackWidth <= 0) return;
      let L;
      if (typeof l == "number" && Number.isFinite(l))
        L = l;
      else {
        const ie = T.scrollRect.left + T.gutterWidth - T.oldScrollLeft + C.playheadPct / 100 * T.trackWidth, we = T.scrollRect.left + T.gutterWidth, Ee = T.scrollRect.left + T.viewportWidth;
        ie >= we && ie <= Ee ? L = ie : L = we + Math.max(0, Ee - we) / 2;
      }
      const K = L - T.scrollRect.left - T.gutterWidth, $ = (T.oldScrollLeft + K) / T.trackWidth * Math.max(1, C.displayTotalFrames);
      xt.current = {
        anchorFrame: $,
        anchorViewportOffset: K,
        gutterWidth: T.gutterWidth
      };
    },
    [pt]
  ), Te = d.useCallback(
    (l, M) => {
      xt.current || $t(M), ge((C) => {
        const T = typeof l == "function" ? l(C) : l;
        return bt(T);
      });
    },
    [$t, bt]
  );
  d.useLayoutEffect(() => {
    const l = xt.current;
    if (!l) return;
    xt.current = null;
    const M = mt.current;
    if (!M) return;
    const C = pt(M, Q);
    if (C.trackWidth <= 0) return;
    const L = l.anchorFrame / Math.max(1, he) * C.trackWidth - l.anchorViewportOffset, K = Math.max(
      0,
      Math.min(C.maxScrollLeft, Math.round(L))
    );
    M.scrollLeft = K;
  }, [Q, he, pt]), d.useEffect(() => {
    const l = mt.current;
    if (!l) return;
    const M = (C) => {
      if (!(C.ctrlKey || C.metaKey)) return;
      C.preventDefault();
      const T = C.deltaY < 0, L = T ? 1.2 : 1 / 1.2;
      Te((K) => {
        let Z = bt(K * L);
        return T && Z <= K && K < ga ? Z = bt(K + Da) : !T && Z >= K && K > ba && (Z = bt(K - Da)), Z;
      }, C.clientX);
    };
    return l.addEventListener("wheel", M, { passive: !1 }), () => {
      l.removeEventListener("wheel", M);
    };
  }, [bt, Te]);
  const Qe = d.useCallback(
    (l) => {
      const M = l && l > 0 ? l : Ve.current?.getBoundingClientRect().width || 960, C = Math.max(1, he / Math.max(1, X));
      return Math.max(10, M / C);
    },
    [he, X]
  ), $e = d.useCallback(
    (l) => {
      const M = [];
      for (const C of i)
        for (const T of C.clips) {
          if (l && T.id === l) continue;
          const L = T.timelineStart.value, K = L + Vt(T, X);
          M.push(L, K);
        }
      return M;
    },
    [i, X]
  ), ve = d.useCallback(
    (l, M) => yi({
      rawFrame: l,
      snappingEnabled: Ye,
      snapTolerancePx: Hr,
      zoomPxPerSec: Qe(M?.laneWidthPx),
      fps: X,
      playheadFrame: M?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: $e(M?.excludeClipId),
      downbeatFrames: Xt
    }),
    [
      Ye,
      Qe,
      X,
      o.value,
      $e,
      Xt
    ]
  ), We = d.useCallback(
    (l) => l ? i.find((M) => M.clips.some((C) => C.id === l)) ?? null : null,
    [i]
  ), pe = d.useCallback(
    (l) => {
      if (!l || !l.locked) return !1;
      const C = Tt.get(l.id)?.shortLabel ?? l.name;
      return te(
        a === "zh-CN" ? `「${C}」轨道已锁定，请先解锁后再编辑` : `Track "${C}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Tt, te, a]
  ), Ht = d.useCallback(() => {
    if (!c) return;
    const l = We(c);
    pe(l) || k(c);
  }, [c, We, pe, k]), Gt = d.useCallback(() => {
    if (!c || !_) return;
    const l = We(c);
    pe(l) || (_(c), te(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    _,
    We,
    pe,
    te,
    a
  ]), ia = d.useCallback(() => {
    const l = We(c), M = l && l.kind === "video" ? l : i.find((C) => C.kind === "video") ?? i[0];
    M && (pe(M) || S(M.id));
  }, [c, We, i, pe, S]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const l = (M) => {
      if (Ur(M.target)) return;
      const C = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && C === "b") {
        M.preventDefault(), Ht();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && C === "z") {
          M.preventDefault(), ge(1);
          return;
        }
        if (C === "a" || C === "v") {
          M.preventDefault(), fe("select"), Be(null);
          return;
        }
        if (C === "b") {
          M.preventDefault(), fe("blade");
          return;
        }
        if (C === "n") {
          M.preventDefault(), V((T) => !T);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && c && _ && (M.preventDefault(), Gt());
      }
    };
    return window.addEventListener("keydown", l), () => window.removeEventListener("keydown", l);
  }, [
    Ht,
    Gt,
    c,
    _
  ]);
  const Jt = d.useCallback(
    (l, M) => {
      const C = Math.max(1, M.width), T = Math.min(1, Math.max(0, (l - M.left) / C)), L = Math.min(ht, Math.round(T * he)), K = ve(L, {
        excludePlayhead: !0,
        laneWidthPx: C
      });
      je(K.guideFrame), x(It(K.frame, X));
    },
    [ht, he, ve, x, X]
  ), yt = (l) => {
    if (l.button !== 0) return;
    const M = Ve.current;
    if (!M) return;
    l.preventDefault(), Ke.current?.dispose(), Ke.current = null;
    let C = null;
    const T = () => {
      qe.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(qe.current), qe.current = null), C = null;
    }, L = () => {
      qe.current = null, !(C === null || !Ve.current) && (Jt(C, Ve.current.getBoundingClientRect()), C = null);
    }, K = xs({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        Ke.current = null, ae?.();
      },
      onMove: (Z) => {
        C = Z.clientX, typeof requestAnimationFrame == "function" ? qe.current === null && (qe.current = requestAnimationFrame(L)) : L();
      },
      onCommit: () => {
        const Z = C;
        T(), Z !== null && Ve.current && Jt(Z, Ve.current.getBoundingClientRect()), je(null);
      },
      onAbort: () => {
        T(), je(null);
      },
      onCommitError: (Z) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", Z);
      }
    });
    Ke.current = K;
    try {
      const Z = M.getBoundingClientRect();
      Jt(l.clientX, Z);
    } catch (Z) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", Z), K.dispose();
    }
  }, Et = (l, M, C, T) => {
    if (l.button !== 0 || le === "blade" && M === "move" || (l.stopPropagation(), pe(C))) return;
    Ke.current?.dispose(), Ke.current = null;
    const K = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), Z = Math.max(1, K?.width ?? 960), $ = T.timelineStart.value, ie = Math.max(1, Vt(T, X)), we = $ + ie, Ee = Math.max(0, T.sourceRange.startTime.value), kt = Kr(T, X);
    let et = 0, Fe;
    if (C.kind === "video" || C.kind === "subtitle")
      for (const j of C.clips) {
        if (j.id === T.id) continue;
        const P = j.timelineStart.value, Ce = P + Vt(j, X);
        Ce <= $ && Ce > et && (et = Ce), P >= we && (Fe === void 0 || P < Fe) && (Fe = P);
      }
    y(T.id);
    const rt = {
      kind: M,
      clipId: T.id,
      sourceTrackId: C.id,
      sourceTrackKind: C.kind,
      startClientX: l.clientX,
      origStartFrame: $,
      origDurationFrames: ie,
      origSourceInFrame: Ee,
      mediaDurationFrames: kt,
      minNeighborStartFrame: et,
      maxNeighborEndFrame: Fe,
      laneWidthPx: Z,
      currentStartFrame: $,
      currentDurationFrames: ie,
      targetTrackId: C.id,
      targetTrackKind: C.kind,
      deltaFrames: 0
    };
    jt(rt), st.current = rt;
    const tt = (j) => {
      const P = st.current;
      if (!P) return;
      const Ce = j.clientX - P.startClientX, at = Math.round(Ce / P.laneWidthPx * he);
      if (P.kind === "move") {
        const wt = Math.max(0, P.origStartFrame + at), Ct = ve(wt, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        });
        je(Ct.guideFrame);
        let Ae = P.targetTrackId, ot = P.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const At = document.elementsFromPoint(
            j.clientX,
            j.clientY
          );
          for (const Wt of At) {
            const Mt = Wt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Mt) {
              const Dt = i.find((Ba) => Ba.id === Mt);
              Dt && (Ae = Dt.id, ot = Dt.kind);
              break;
            }
          }
        }
        const ft = {
          ...P,
          currentStartFrame: Ct.frame,
          targetTrackId: Ae,
          targetTrackKind: ot,
          deltaFrames: Ct.frame - P.origStartFrame
        };
        st.current = ft, jt(ft);
      } else if (P.kind === "trim-in") {
        const wt = P.origStartFrame + at, Ct = ve(wt, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        }), Ae = Qn({
          edge: "in",
          currentStartFrame: P.origStartFrame,
          currentEndFrame: P.origStartFrame + P.origDurationFrames,
          currentSourceInFrame: P.origSourceInFrame,
          currentSourceOutFrame: P.origSourceInFrame + P.origDurationFrames,
          mediaDurationFrames: P.mediaDurationFrames,
          requestedFrame: Ct.frame,
          fps: X,
          minStartFrame: P.minNeighborStartFrame
        });
        je(Ct.snapped ? Ae.clampedFrame : null);
        const ot = {
          ...P,
          currentStartFrame: Ae.nextStartFrame,
          currentDurationFrames: Ae.nextEndFrame - Ae.nextStartFrame,
          deltaFrames: Ae.nextStartFrame - P.origStartFrame
        };
        st.current = ot, jt(ot);
      } else {
        const wt = P.origStartFrame + P.origDurationFrames, Ct = wt + at, Ae = ve(Ct, {
          excludeClipId: P.clipId,
          laneWidthPx: P.laneWidthPx
        }), ot = Qn({
          edge: "out",
          currentStartFrame: P.origStartFrame,
          currentEndFrame: wt,
          currentSourceInFrame: P.origSourceInFrame,
          currentSourceOutFrame: P.origSourceInFrame + P.origDurationFrames,
          mediaDurationFrames: P.mediaDurationFrames,
          requestedFrame: Ae.frame,
          fps: X,
          maxEndFrame: P.maxNeighborEndFrame
        });
        je(Ae.snapped ? ot.clampedFrame : null);
        const ft = {
          ...P,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextEndFrame - wt
        };
        st.current = ft, jt(ft);
      }
    }, _e = xs({
      windowTarget: window,
      captureTarget: l.currentTarget,
      onBeginTransaction: z,
      onEndTransaction: () => {
        Ke.current = null, ae?.();
      },
      onMove: tt,
      onAbort: () => {
        st.current = null, jt(null), je(null);
      },
      onCommit: () => {
        const j = st.current;
        if (st.current = null, jt(null), je(null), !!j)
          if (j.kind === "move") {
            const P = i.find(
              (Ce) => Ce.id === j.targetTrackId
            );
            P && P.kind !== j.sourceTrackKind ? te(
              a === "zh-CN" ? `「${ys(j.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${j.sourceTrackKind} clip onto ${P.kind} track`
            ) : P && P.locked ? pe(P) : R && (j.currentStartFrame !== j.origStartFrame || j.targetTrackId !== j.sourceTrackId) && R(
              j.clipId,
              j.targetTrackId,
              It(j.currentStartFrame, X)
            );
          } else j.kind === "trim-in" && B ? j.deltaFrames !== 0 && B(
            j.clipId,
            "in",
            It(j.deltaFrames, X)
          ) : j.kind === "trim-out" && B && j.deltaFrames !== 0 && B(
            j.clipId,
            "out",
            It(j.deltaFrames, X)
          );
      },
      onCommitError: (j) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", j), te(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Ke.current = _e;
  }, ra = (l, M) => {
    const C = M.timelineStart.value, T = Math.max(1, Vt(M, X)), L = C + T, Z = l.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let $;
    if (Z && Z.width > 0) {
      const Ee = Math.min(
        1,
        Math.max(0, (l.clientX - Z.left) / Z.width)
      );
      $ = Math.round(Ee * he);
    } else
      $ = Math.round(C + T / 2);
    const ie = ve($, {
      excludeClipId: M.id,
      laneWidthPx: Z?.width
    }), we = Yn(X);
    return T >= we * 2 ? Math.min(L - we, Math.max(C + we, ie.frame)) : Math.min(L - 1, Math.max(C + 1, ie.frame));
  }, ka = (l, M, C) => {
    if (le === "blade") {
      if (l.stopPropagation(), pe(M)) return;
      const T = C.timelineStart.value, L = Math.max(1, Vt(C, X)), K = T + L, Z = Yn(X), $ = Ue && Ue.clipId === C.id ? Ue.frame : ra(l, C);
      if (L < Z * 2 || $ - T < Z || K - $ < Z) {
        te(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${Z} 帧` : `Cannot split: both resulting segments must be at least ${Z} frames`
        ), Be(null);
        return;
      }
      E ? E(C.id, $) : (x(It($, X)), k(C.id)), Be(null);
      return;
    }
    y(C.id);
  }, oa = (l, M, C) => {
    if (!G) return;
    const T = l.kind === "audio" ? "audio" : "video", L = M ? i.find((Z) => Z.id === M) : (() => {
      const Z = i.filter((ie) => ie.kind === T);
      return Z.find((ie) => !ie.locked) ?? Z[0];
    })();
    if (!L) return;
    if (L.kind !== T) {
      te(
        a === "zh-CN" ? `「${l.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ys(L.kind)}」轨道` : `Incompatible track kind for ${l.label}`
      );
      return;
    }
    if (pe(L)) return;
    G(L.id, {
      mediaAssetId: l.mediaAssetId,
      label: l.label,
      kind: l.kind,
      atFrame: C ?? o.value,
      durationFrames: Math.min(l.durationFrames, Math.round(X * 4)),
      mode: "insert"
    });
    const K = Tt.get(L.id);
    te(
      a === "zh-CN" ? `已将素材插入到 ${K?.shortLabel ?? L.name}` : `Inserted media onto ${K?.shortLabel ?? L.name}`
    );
  }, N = (l, M) => {
    l.preventDefault();
    const C = l.dataTransfer?.getData("application/x-ovs-media");
    if (C)
      try {
        const T = JSON.parse(C), L = l.currentTarget.getBoundingClientRect(), K = L.width > 0 ? Math.min(1, Math.max(0, (l.clientX - L.left) / L.width)) : 0, Z = Math.round(K * he);
        oa(T, M.id, Z);
      } catch {
      }
  }, F = d.useCallback(() => {
    const l = De.current;
    if (!l || !U) {
      De.current = null, ze(null);
      return;
    }
    const M = l.text.trim();
    if (!M) {
      De.current = null, ze(null);
      return;
    }
    const C = Math.max(0, Math.round(l.startFrame)), T = Math.max(C + 1, Math.round(l.endFrame));
    De.current = null, ze(null), U(l.trackId, l.clipId, {
      id: l.cueId,
      range: Jn(
        It(C, X),
        It(T - C, X)
      ),
      text: M
    });
  }, [U, X]), oe = d.useCallback(() => {
    De.current = null, ze(null);
  }, []), ue = (l) => {
    if (pe(l) || !U) return;
    const M = l.clips[0];
    if (!M) return;
    const C = Math.max(0, o.value), T = Math.max(12, Math.round(X * 2)), L = `cue_custom_${Date.now().toString(36).slice(-5)}`, K = {
      id: L,
      range: Jn(
        It(C, X),
        It(T, X)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    U(l.id, M.id, K), it.current.open();
    const Z = {
      trackId: l.id,
      clipId: M.id,
      cueId: L,
      text: K.text,
      startFrame: C,
      endFrame: C + T
    };
    De.current = Z, ze(Z);
  }, Se = u.filter(
    (l) => Bs(l, sa)
  ), xe = g.slice(-3).reverse(), ye = xe.length > 0 ? xe.map((l) => ({
    id: l.id,
    name: aa[l.role].displayNameZh,
    color: aa[l.role].colorHex,
    text: l.summaryZh
  })) : Se.map((l) => ({
    id: l.botId,
    name: l.displayNameZh,
    color: l.colorHex,
    text: l.actionBubbleZh
  })), Ze = (l) => Se.find((M) => M.targetAnchor === l) ?? null, Nt = (l) => {
    const M = ur(l.id, 36), C = M.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${C} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((T, L) => {
          const K = Math.max(2, T * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: L * 4 + 0.5,
              y: (14 - K) / 2,
              width: 2.5,
              height: K,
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
      className: `aio-timeline-dock ${le === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": le,
      "data-snapping-enabled": Ye ? "true" : "false",
      "data-track-density": Ft,
      style: {
        "--aio-track-row-height": `${Zs[Ft]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: ye.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : ye.map((l) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              gt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: gt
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
                  className: `aio-tool-btn ${le === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": le === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    fe("select"), Be(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${le === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": le === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => fe("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Ye ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Ye,
                title: "磁吸对齐开关 (N)",
                onClick: () => V((l) => !l),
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
                disabled: Re || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Ht,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Re || !c || !_,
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
                disabled: Re,
                onClick: ia,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Re,
                onClick: O,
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
                disabled: !m || !H,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => H?.(),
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
                className: `btn btn-secondary btn-compact ${dt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": dt,
                onClick: () => Bt((l) => !l),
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
                children: Pa(o)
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
                max: ht,
                step: 1,
                value: o.value,
                onChange: (l) => x(It(Number(l.target.value), X))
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
                    onClick: () => na(l.id),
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
                  disabled: Q <= ba,
                  onClick: () => Te((l) => us(l, "out")),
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
                  min: ba,
                  max: ga,
                  step: Da,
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
                  disabled: Q >= ga,
                  onClick: () => Te((l) => us(l, "in")),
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
                  onClick: () => ge(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Y ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Y,
                title: Y ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => me?.(),
                children: Y ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        dt && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: ya.map((l) => {
            const M = Ka(l.label), C = (l.durationFrames / Math.max(1, X)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (T) => {
                  T.dataTransfer?.setData(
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
                      onClick: () => oa(l),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              l.mediaAssetId
            );
          }) })
        ] }),
        Re && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: mt, children: /* @__PURE__ */ t.jsxs(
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
                      disabled: !D,
                      onClick: () => D?.(),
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
                      disabled: !q,
                      onClick: () => q?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Ve,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": ht,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: yt,
                    children: [
                      Na.map((l) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${l.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${l.pct}%` },
                          children: l.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: l.label })
                        },
                        l.frame
                      )),
                      Ie !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ie / Math.max(1, he) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${zt}%` },
                          title: Pa(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((l) => {
                const M = Tt.get(l.id), C = M?.anchor ?? `track:${l.id}`, T = M?.shortLabel ?? l.name, L = Ze(C), K = Oe !== null && Oe.kind === "move" && Oe.targetTrackId === l.id && Oe.sourceTrackId !== l.id, Z = f?.[l.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${l.locked ? "aio-track-locked" : ""} ${K ? "aio-track-drop-target" : ""} ${Z !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${l.id}`,
                    "data-track-id": l.id,
                    "data-track-kind": l.kind,
                    "data-track-locked": l.locked ? "true" : "false",
                    "data-ovs-target": C,
                    "data-ovs-choreo-entering": Z !== void 0 ? "true" : void 0,
                    style: L || Z !== void 0 ? {
                      ...L ? {
                        boxShadow: `inset 0 0 0 1.5px ${L.colorHex}`,
                        background: `${L.colorHex}12`
                      } : {},
                      ...Z !== void 0 ? { "--stagger-index": Z } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: T }),
                          L && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${C}`,
                              style: { background: L.colorHex },
                              children: L.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          l.kind === "subtitle" && U && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => ue(l),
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
                              onClick: () => A(l.id),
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
                          onDragOver: ($) => $.preventDefault(),
                          onDrop: ($) => N($, l),
                          onMouseLeave: () => {
                            Ue?.trackId === l.id && Be(null);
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
                            Lt.filter(($) => $.isDownbeat).map(($) => {
                              const ie = Math.min(
                                100,
                                $.frame / Math.max(1, he) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ie}%` },
                                  "aria-hidden": "true"
                                },
                                `${l.id}-${$.id}`
                              );
                            }),
                            Ie !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ie / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ue && Ue.trackId === l.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ue.frame / Math.max(1, he) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${zt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            l.kind === "subtitle" ? l.clips.flatMap(
                              ($) => $.subtitleCues.map((ie) => {
                                const we = ie.range.startTime.value, Ee = Math.max(1, ie.range.duration.value), kt = we / Math.max(1, he) * 100, et = Math.max(
                                  8,
                                  Ee / Math.max(1, he) * 100
                                ), Fe = Le !== null && Le.cueId === ie.id, rt = f?.[ie.id], tt = `clip:${ie.id}`, _e = Ze(tt);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Fe ? "aio-subtitle-editing" : ""} ${rt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${ie.id}`,
                                    "data-ovs-target": tt,
                                    "data-ovs-choreo-entering": rt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${kt}%`,
                                      width: `${et}%`,
                                      opacity: l.muted ? 0.45 : 1,
                                      ..._e ? {
                                        borderColor: _e.colorHex,
                                        boxShadow: `0 0 0 1.5px ${_e.colorHex}`
                                      } : {},
                                      ...rt !== void 0 ? { "--stagger-index": rt } : {}
                                    },
                                    onClick: () => y($.id),
                                    onDoubleClick: (j) => {
                                      if (j.stopPropagation(), pe(l)) return;
                                      it.current.open();
                                      const P = {
                                        trackId: l.id,
                                        clipId: $.id,
                                        cueId: ie.id,
                                        text: ie.text,
                                        startFrame: we,
                                        endFrame: we + Ee
                                      };
                                      De.current = P, ze(P);
                                    },
                                    children: Fe ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (j) => j.stopPropagation(),
                                        onPointerDown: (j) => j.stopPropagation(),
                                        onBlur: (j) => {
                                          const P = j.relatedTarget, Ce = !!(P && j.currentTarget.contains(P));
                                          it.current.handleBlur(
                                            Ce,
                                            F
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
                                              value: Le.text,
                                              onChange: (j) => {
                                                const P = j.target.value;
                                                ze((Ce) => {
                                                  const at = Ce ? { ...Ce, text: P } : null;
                                                  return De.current = at, at;
                                                });
                                              },
                                              onKeyDown: (j) => {
                                                (j.key === "Enter" || j.key === "Escape") && (j.preventDefault(), it.current.handleKeyDown(
                                                  j.key,
                                                  F,
                                                  oe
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
                                              value: Le.startFrame,
                                              onChange: (j) => {
                                                const P = Number(j.target.value);
                                                ze((Ce) => {
                                                  const at = Ce ? { ...Ce, startFrame: P } : null;
                                                  return De.current = at, at;
                                                });
                                              },
                                              onKeyDown: (j) => {
                                                (j.key === "Enter" || j.key === "Escape") && (j.preventDefault(), it.current.handleKeyDown(
                                                  j.key,
                                                  F,
                                                  oe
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
                                              value: Le.endFrame,
                                              onChange: (j) => {
                                                const P = Number(j.target.value);
                                                ze((Ce) => {
                                                  const at = Ce ? { ...Ce, endFrame: P } : null;
                                                  return De.current = at, at;
                                                });
                                              },
                                              onKeyDown: (j) => {
                                                (j.key === "Enter" || j.key === "Escape") && (j.preventDefault(), it.current.handleKeyDown(
                                                  j.key,
                                                  F,
                                                  oe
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
                                                it.current.handleExplicitSave(
                                                  F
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
                                        children: ie.text
                                      }
                                    )
                                  },
                                  ie.id
                                );
                              })
                            ) : l.clips.map(($) => {
                              const ie = Oe?.clipId === $.id, we = ie ? Oe.currentStartFrame : $.timelineStart.value, Ee = ie ? Oe.currentDurationFrames : Math.max(1, Vt($, X)), kt = we / Math.max(1, he) * 100, et = Math.max(
                                4,
                                Ee / Math.max(1, he) * 100
                              ), Fe = $.id === c, rt = `clip:${$.id}`, tt = Ze(rt), _e = f?.[$.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Fe,
                                  "data-testid": `timeline-clip-${$.id}`,
                                  "data-clip-start-frame": we,
                                  "data-clip-duration-frames": Ee,
                                  "data-ovs-target": rt,
                                  "data-ovs-choreo-entering": _e !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${qr(l.kind)} ${Fe ? "clip-selected" : ""} ${ie ? "clip-dragging" : ""} ${_e !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${kt}%`,
                                    width: `${et}%`,
                                    opacity: l.muted ? 0.45 : 1,
                                    ...tt ? {
                                      borderColor: tt.colorHex,
                                      boxShadow: `0 0 0 1.5px ${tt.colorHex}`
                                    } : {},
                                    ..._e !== void 0 ? { "--stagger-index": _e } : {}
                                  },
                                  onPointerDown: (j) => Et(j, "move", l, $),
                                  onMouseMove: (j) => {
                                    if (le !== "blade" || l.locked) return;
                                    const P = ra(j, $);
                                    Be({
                                      trackId: l.id,
                                      clipId: $.id,
                                      frame: P
                                    });
                                  },
                                  onClick: (j) => ka(j, l, $),
                                  onKeyDown: (j) => {
                                    (j.key === "Enter" || j.key === " ") && (j.preventDefault(), y($.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${$.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (j) => Et(j, "trim-in", l, $)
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
                                      tt && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${$.id}`,
                                          style: { background: tt.colorHex },
                                          children: tt.displayNameZh
                                        }
                                      )
                                    ] }),
                                    l.kind === "audio" && Nt($),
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
                                    ie && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Xr(Oe.deltaFrames, X)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${$.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (j) => Et(j, "trim-out", l, $)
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
const Gr = [0.5, 1, 1.5];
function Jr({
  locale: e,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = e === "zh-CN", o = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(a) && a > 0 ? a : o, [u, g] = d.useState(() => c.toFixed(2)), [f, m] = d.useState(!1);
  return d.useEffect(() => {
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
                value: u,
                onFocus: () => m(!0),
                onChange: (p) => {
                  const h = p.target.value;
                  g(h);
                  const b = Number.parseFloat(h);
                  Number.isFinite(b) && b > 0 && s(b);
                },
                onBlur: () => {
                  m(!1);
                  const p = Number.parseFloat(u);
                  if (Number.isFinite(p) && p > 0) {
                    const h = Math.min(1e3, Math.max(0.01, p));
                    s(h), g(h.toFixed(2));
                  } else
                    g(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Gr.map((p) => {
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
const Yr = {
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
function Qr(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function eo({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: u,
  errorMessage: g,
  actionPending: f = !1,
  onSelectOption: m,
  onFreeformReply: p,
  onToggleSplitComparePatch: h,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: y
}) {
  const [x, k] = d.useState(""), [E, R] = d.useState({}), [B, _] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), S = d.useRef(!0), O = d.useRef(!1), [se, A] = d.useState(!1);
  d.useEffect(() => (S.current = !0, () => {
    S.current = !1;
  }), []);
  const re = Yr[n.triggerKind], D = i ?? Ni, q = [...n.options].sort((w, ee) => w.recommended && !ee.recommended ? -1 : !w.recommended && ee.recommended ? 1 : 0), G = a ? Math.round(
    a.steps.reduce((w, ee) => {
      const Y = E[ee.stepId], me = Y?.enabledByUser ?? ee.enabledByUser, le = !!Y?.downgradeToLocal;
      return !me || le || ee.routeTier !== "external_paid_hero" ? w : w + ee.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, U = (w) => {
    w.preventDefault();
    const ee = x.trim();
    ee && (p(n, ee), k(""));
  }, H = s?.candidates[0] ?? null, W = Ka(n.pausedNodeId), z = new Set(c), ae = (o ?? []).filter(
    (w) => !z.has(w.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${re.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": re.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? re.badgeZh : re.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${W}` : `Paused: ${W}` })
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
                    (G ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((w) => {
                const ee = E[w.stepId], Y = ee?.enabledByUser ?? w.enabledByUser, me = !!ee?.downgradeToLocal, le = Qr(w, me);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": me ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (fe) => R((Ye) => ({
                              ...Ye,
                              [w.stepId]: {
                                ...Ye[w.stepId],
                                enabledByUser: fe.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${le.cls}`, children: le.label }),
                        w.routeTier === "external_paid_hero" && !me && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => R((fe) => ({
                              ...fe,
                              [w.stepId]: {
                                ...fe[w.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  w.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          Jr,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: B,
            onChangeCeilingUsd: _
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((w) => /* @__PURE__ */ t.jsx("li", { children: w }, w)) })
              ] }),
              H && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    H.score.weightedTotal,
                    " 分"
                  ] }),
                  h && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${u === H.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => h(
                        H.candidateId,
                        H.patchPayload
                      ),
                      children: u === H.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: H.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: H.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: H.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: H.score.narrativeIntegrityScore
                  }
                ].map((w) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: w.label }),
                    /* @__PURE__ */ t.jsx("span", { children: w.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${w.val}%` }
                    }
                  ) })
                ] }, w.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((w, ee) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      ee + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((Y) => Ka(Y)).join(" + "),
                      " · ",
                      w.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      w.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                w.candidateId
              )) }),
              b && /* @__PURE__ */ t.jsx(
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
                        checked: D.mode === "authorized_bot_auto",
                        onChange: (w) => b(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      D.mode === "authorized_bot_auto" ? `开启 · >=${D.minOutcomeScore}分且领先+${D.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              ae.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: ae.slice(-2).map((w, ee) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  ee + 1,
                  " · ",
                  w.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${w.auditId}`,
                    onClick: () => y(w.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, w.auditId)) })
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
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: q.map((w) => {
          const ee = n.providerBudgetRequest, me = !!ee && w.actionType === "approve_plan" ? ee?.pricingUnknown ? `允许并预留 $${B.toFixed(2)} 上限${w.recommended ? "（推荐）" : ""}` : Math.abs(B - (ee?.recommendedCeilingUsd ?? 0)) < 1e-3 ? w.labelZh : `确认生成（上限 $${B.toFixed(2)}）${w.recommended ? "（推荐）" : ""}` : w.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${w.optionId}`,
              "data-action-type": w.actionType,
              disabled: !!(f || se),
              "aria-busy": !!(f || se),
              onClick: () => {
                if (f || O.current) return;
                const le = n.providerBudgetRequest && w.actionType === "approve_plan" ? {
                  ...w,
                  payload: {
                    ...w.payload,
                    maxBudgetCeilingUsd: B
                  }
                } : w;
                O.current = !0;
                const fe = m(
                  n,
                  le,
                  E
                );
                fe && typeof fe.then == "function" ? (A(!0), fe.finally(() => {
                  O.current = !1, S.current && A(!1);
                }).catch(() => {
                })) : O.current = !1;
              },
              children: me
            },
            w.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: U, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: x,
              onChange: (w) => k(w.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function to(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function xa(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const a = new Uint8Array(e.length), s = new Int32Array(e.length), i = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? a[++m] = 1 : e[m] === "(" ? i.push(m) : e[m] === ")" && i.length && (s[i.pop()] = m);
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), u = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], c[m] = !a[m] && e[m] === "*" ? m : c[m + 1], u[m] = !a[m] && e[m] === "]" ? m : u[m + 1];
  const g = [];
  let f = 0;
  for (let m = 0; m < e.length; m++) {
    let p, h;
    if (a[m + 1])
      h = m + 1, p = e[h];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      h = o[m + 1], p = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, h) }, m);
    else if (e[m] === "[") {
      const b = u[m + 1];
      if (b <= m + 1 || e[b + 1] !== "(" || (h = s[b + 1], h <= b + 2)) continue;
      const y = to(e.slice(b + 2, h)), x = xa(e.slice(m + 1, b), n + 1);
      p = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: x }, m) : /* @__PURE__ */ t.jsx(d.Fragment, { children: x }, m);
    } else if (e[m] === "*") {
      const b = e[m + 1] === "*", y = m + (b ? 2 : 1), x = c[y] ?? 0;
      if (x <= y || b && e[x + 1] !== "*") continue;
      const k = xa(e.slice(y, x), n + 1);
      h = x + (b ? 1 : 0), p = b ? /* @__PURE__ */ t.jsx("strong", { children: k }, m) : /* @__PURE__ */ t.jsx("em", { children: k }, m);
    } else continue;
    g.push(e.slice(f, m), p), f = h + 1, m = h;
  }
  return g.push(e.slice(f)), g;
}
const Vs = /^\s*```/, qs = /^\s*(#{1,6})\s+(.+)$/, kn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ra = /^\s*>\s?/, Ns = (e) => Vs.test(e) || qs.test(e) || kn.test(e) || Ra.test(e);
function wn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function ao(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = wn(e), s = wn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const ks = (e) => xa(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function ws(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    xa(n)
  ] }, a));
}
function no({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(qs), u = o.match(kn), g = ao(o, n[s]);
    if (Vs.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (c) {
      const f = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(f, { children: xa(c[2]) }, i));
    } else if (u) {
      const f = u[2] !== void 0, m = [u[3]];
      for (; ; ) {
        const h = n[s]?.match(kn);
        if (!h || f !== (h[2] !== void 0)) break;
        m.push(h[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(p, { start: f ? Number(u[2]) : void 0, children: m.map((h, b) => /* @__PURE__ */ t.jsx("li", { children: xa(h) }, b)) }, i));
    } else if (Ra.test(o)) {
      const f = [o.replace(Ra, "")];
      for (; s < n.length && Ra.test(n[s]); ) f.push(n[s++].replace(Ra, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: ws(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !Ns(n[s]); )
        f.push(wn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, p) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: ks(m) }, p)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: f.map((m, p) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((h, b) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[b] }, children: ks(m[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !Ns(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: ws(f) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function so({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, u] = d.useState(!1), [g, f] = d.useState(!1), [m, p] = d.useState(
    e.contactSheetPreviewDataUrl
  ), [h, b] = d.useState(!1), [y, x] = d.useState(null), k = m ?? e.contactSheetPreviewDataUrl, E = async () => {
    const S = !c;
    if (u(S), x(null), S && !k && a && (e.videoPath || e.contactSheetPngPath)) {
      b(!0);
      try {
        const O = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        O && O.startsWith("data:image/png;base64,") && p(O);
      } catch (O) {
        x(
          O instanceof Error ? O.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, R = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", B = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", _ = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${R}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: B })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: ki.map((S) => {
          const O = wi[S], se = o.dimensions[S];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${se.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: O.labelZh }),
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
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((S, O) => /* @__PURE__ */ t.jsx("li", { children: S }, O)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void E(),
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
              k ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: k,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !h && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: _ ? `已生成本地 1920x1080 接触表（${_}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          Bi,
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
function io({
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
            const u = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ t.jsx("li", { children: u }, c);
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
function ro(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function oo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function co({ messageId: e, steps: n, live: a }) {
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
function lo(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const uo = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Cs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, mo = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ho(e) {
  return aa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function po(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function Xo({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: u,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = ji,
  costLedger: m = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: h = [],
  conflictSessions: b = [],
  autoApprovePolicy: y,
  conflictAuditLog: x = [],
  rolledBackAuditIds: k = [],
  initialCostLedgerOpen: E = !1,
  roomTitle: R = null,
  roomMode: B = "local_builtin_studio",
  orcaGroupTitle: _,
  orcaConnected: S = !1,
  discoveredBots: O,
  defaultResponderBotId: se = "director-bot",
  roomMessages: A = [],
  harnessManifest: re,
  continueInOrcaNote: D = null,
  orcaDispatchFeedback: q,
  projectName: G = "未命名工程",
  environments: U = [],
  activeEnvironmentId: H = "local",
  onSelectEnvironment: W,
  installedEngines: z = [],
  loadingEngines: ae = !1,
  engineModels: w = [],
  loadingModels: ee = !1,
  selectedAgentId: Y = null,
  selectedModelId: me = null,
  selectedEffort: le = null,
  onSelectEngine: fe,
  onSelectModel: Ye,
  onSelectEffort: V,
  memberSessions: Q = [],
  activeSessionId: ge = null,
  loadingSessions: Rt = !1,
  onOpenSessionsPopover: qt,
  onSelectSession: Ft,
  onCreateNewSession: na,
  onRenameSession: bt,
  mentionOnlyMode: dt = !1,
  onToggleMentionOnlyMode: Bt,
  onSteerNowMessage: Ue,
  onResolveRuntimeApproval: Be,
  onRecoverFailedMessage: Ie,
  onOpenRoleSoulEditor: je,
  queuedFollowUps: Oe = [],
  nativeFollowUp: jt = !1,
  canRetryOrcaReply: Le,
  onRetryOrcaReply: ze,
  canUndoChatActions: gt,
  onUndoChatActions: vt,
  onAdoptChatActions: Kt,
  onConfirmChatMedia: ut,
  onConfirmAllChatMedia: Ve,
  teamLiveStatus: mt = [],
  initialTeamMenuOpen: xt = !1,
  initialMoreMenuOpen: Ot = !1,
  initialMembersPopoverOpen: Me = !1,
  onSetDefaultResponderBotId: qe,
  onOpenManageBotsDrawer: st,
  onOpenImportOrcaGroupWizard: De,
  onOpenCreateTeamTemplateWizard: it,
  onRetryOrcaDispatch: Ke,
  onPickAttachments: He,
  onDropAttachments: sa,
  onSendRoomMessage: te,
  onInterruptTurn: X,
  onQueueFollowUp: ht,
  onRunFourBotDemo: he,
  onSendInstruction: Xe,
  onAcceptPatch: Re,
  onRetryPatch: Tt,
  onRejectPatch: Lt,
  onToggleComparePatch: Xt,
  onPromoteTakeProposal: ya,
  onChangePermissionMode: Na,
  onUpdateBudgetCap: zt,
  onSelectNeedsMeOption: pt,
  onFreeformNeedsMeReply: $t,
  onToggleSplitCompareCandidate: Te,
  onToggleAutoApprovePolicy: Qe,
  onRollbackConflictAudit: $e,
  shotRoutingPreview: ve = null,
  onOpenModelSettings: We,
  virtualGroupRelayStatus: pe = null,
  onStopTeamCollaboration: Ht,
  defaultAestheticScopeTag: Gt,
  onLoadContactSheetPreview: ia,
  onSubmitTasteCorrection: Jt,
  onDirectExportFromAesthetic: yt,
  hostAdapter: Et,
  onProviderNeedsMeCard: ra,
  onApproveUniversalProviderBudget: ka,
  onRejectUniversalProviderBudget: oa,
  onUpsertNeedsMeCard: N,
  onDismissNeedsMeCard: F,
  disableProviderNeedsMeSubscription: oe = !1,
  pendingNeedsMeDecisionIds: ue,
  onResumeApprovedProviderTurn: Se
}) {
  const [xe, ye] = d.useState(""), [Ze, Nt] = d.useState(xt), [l, M] = d.useState(Ot), [C, T] = d.useState(
    Me
  ), [L, K] = d.useState(E), [Z, $] = d.useState(!1), [ie, we] = d.useState(!1), [Ee, kt] = d.useState(!1), [et, Fe] = d.useState(!1), [rt, tt] = d.useState({}), [_e, j] = d.useState([]), [P, Ce] = d.useState(null), [at, wt] = d.useState(!1), [Ct, Ae] = d.useState(!1), [ot, ft] = d.useState(!1), [At, Wt] = d.useState(null), [_t, Mt] = d.useState(), [Dt, Ba] = d.useState(-1), [Gs, Js] = d.useState([]), wa = d.useRef(), [Ys, Qs] = d.useState({}), [Tn, Ja] = d.useState([]), [ei, Oa] = d.useState(null), [$n, ti] = d.useState({}), ct = d.useRef(/* @__PURE__ */ new Set()), [ai, ca] = d.useState(() => /* @__PURE__ */ new Set()), Ya = d.useRef(N);
  Ya.current = N;
  const Qa = oe ? void 0 : Et?.onProviderNeedsMeCard ?? ra;
  d.useEffect(() => {
    if (!Qa) return;
    const r = Qa((v) => {
      if (Ya.current) {
        Ya.current(v);
        return;
      }
      Ja((I) => {
        const J = I.findIndex((de) => de.decisionId === v.decisionId);
        return J >= 0 ? I.map((de, be) => be === J ? v : de) : [...I, v];
      });
    });
    return () => {
      r?.();
    };
  }, [Qa]);
  const la = d.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const v of h)
      r.set(v.decisionId, v);
    for (const v of Tn)
      r.has(v.decisionId) || r.set(v.decisionId, v);
    return Array.from(r.values());
  }, [h, Tn]), ni = async (r, v, I) => {
    if (ct.current.has(r.decisionId))
      return;
    if (Oa(null), pt) {
      ct.current.add(r.decisionId), ca(new Set(ct.current));
      try {
        await pt(r, v, I);
      } finally {
        ct.current.delete(r.decisionId), ca(new Set(ct.current));
      }
      return;
    }
    if (!r.providerBudgetRequest) return;
    const J = r.providerBudgetRequest;
    if (v.actionType === "cancel") {
      const de = Et?.rejectUniversalProviderBudget ?? oa;
      ct.current.add(r.decisionId), ca(new Set(ct.current));
      try {
        de && await Promise.resolve(de({ decisionId: r.decisionId })).catch(
          () => {
          }
        );
      } finally {
        ct.current.delete(r.decisionId), ca(new Set(ct.current)), Ja(
          (be) => be.filter((Ge) => Ge.decisionId !== r.decisionId)
        ), F?.(r.decisionId);
      }
      return;
    }
    if (v.actionType === "approve_plan" || v.actionType === "raise_cap") {
      const de = Et?.approveUniversalProviderBudget ?? ka;
      if (!de) {
        Oa(
          e === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const be = v.payload?.maxBudgetCeilingUsd, Ge = typeof be == "number" && Number.isFinite(be) && be > 0 ? be : J.recommendedCeilingUsd;
      ct.current.add(r.decisionId), ca(new Set(ct.current));
      try {
        const nt = await de({
          projectId: J.projectId,
          providerId: J.providerId,
          modelId: J.modelId,
          inputSha256: J.inputSha256,
          maxBudgetCeilingUsd: Ge,
          decisionId: r.decisionId
        });
        if (!nt.ok) {
          Oa(nt.messageZh);
          return;
        }
        Ja((Ua) => Ua.filter((_a) => _a.decisionId !== r.decisionId)), F?.(r.decisionId), Se?.({
          card: r,
          approvalToken: nt.approvalToken,
          maxBudgetCeilingUsd: nt.maxBudgetCeilingUsd
        }), te?.({
          content: `已批准 ${J.modelId} 单次预算上限 $${nt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${nt.approvalToken} 继续执行。`
        });
      } catch (nt) {
        Oa(
          nt instanceof Error ? nt.message : e === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        ct.current.delete(r.decisionId), ca(new Set(ct.current));
      }
    }
  }, En = d.useRef(null), _n = d.useRef(null), Dn = d.useRef(null), en = d.useRef(null), La = d.useRef(!0), Rn = d.useRef(0), Fn = A.some((r) => r.turnTrace?.state === "working"), [si, An] = d.useState(Date.now), St = d.useRef(null), Pn = d.useRef(null), Bn = Ci(m);
  d.useEffect(() => {
    const r = en.current;
    r && La.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [A]), d.useEffect(() => {
    const r = en.current;
    if (!r || typeof ResizeObserver > "u") return;
    const v = new ResizeObserver(() => {
      La.current && (r.scrollTop = r.scrollHeight);
    });
    return v.observe(r), () => v.disconnect();
  }, []), d.useEffect(() => {
    if (!Fn) return;
    An(Date.now());
    const r = setInterval(() => An(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Fn]);
  const tn = O?.filter((r) => r.origin === "orca_real_bot") ?? [], da = B === "orca_linked_group" ? tn.filter(es) : [], ua = da.length > 0 ? da : Mi(se), On = _t?.query ?? "", Ln = da.filter(({ displayName: r }) => r.toLowerCase().includes(On)), zn = /* @__PURE__ */ new Set([...Gs, ...[...A].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Hn = [
    ...Si.some((r) => r.includes(On)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(zn).flatMap((r) => Ln.filter(({ botId: v }) => v === r))
  ], Wn = Ln.filter(({ botId: r }) => !zn.has(r)), ma = [...Hn, ...Wn], Ca = !!(_t && ma.length);
  d.useEffect(() => {
    if (wa.current === void 0 || !St.current) return;
    const r = wa.current;
    wa.current = void 0, St.current.focus(), St.current.setSelectionRange(r, r);
  }, [xe]);
  const Ma = da.filter((r) => !r.paused).length, ha = da.length > 0 ? "orca_linked_group" : "local_builtin_studio", Zn = ha === "local_builtin_studio" && tn.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    tn.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: De, children: "导入已有团队" })
  ] }), Sa = ua.find((r) => r.botId === se) ?? ua[0] ?? null, Ia = re ?? Ii({
    roomMode: ha,
    orcaConnected: S,
    linkedBotCount: Ma
  }), pa = [...A].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Yt = () => {
    Nt(!1), M(!1), T(!1);
  }, Pe = () => {
    Mt(void 0), Ae(!1), ft(!1), K(!1), $(!1), we(!1), kt(!1), Fe(!1);
  }, Un = Ze || l || C || Ca || Ct || ot || L || Z || ie || Ee || et;
  d.useEffect(() => {
    if (!Un) return;
    const r = (I) => {
      I.key === "Escape" && (Yt(), Pe());
    }, v = (I) => {
      const J = I.target;
      if (J instanceof Node) {
        if (!En.current?.contains(J)) {
          Yt(), Pe();
          return;
        }
        _n.current?.contains(J) || Yt(), Dn.current?.contains(J) || Pe();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", v), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", v);
    };
  }, [Un]);
  const ii = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, an = (r, v) => {
    const I = r.slice(0, v), J = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(I), de = J?.[1]?.toLowerCase();
    if (de === void 0 || de.includes(" ") && !da.some(({ displayName: nt }) => nt.toLowerCase().startsWith(de))) {
      Mt(void 0);
      return;
    }
    const be = v - (J?.[1]?.length ?? 0) - 1, Ge = r[be - 1];
    if (Ge && /[._%+@-]/.test(Ge)) {
      Mt(void 0);
      return;
    }
    _t?.start === be && _t.end === v && _t.query === de || (Mt({ start: be, end: v, query: de }), Ba(-1), ft(!1), K(!1));
  }, ri = (r, v) => {
    ye(r), r.startsWith("/") ? (Ae(!0), Mt(void 0), ft(!1), K(!1)) : (Ae(!1), an(r, v));
  }, nn = async (r) => {
    Ce(null);
    try {
      const v = await r();
      j((I) => [...new Map(
        [...I, ...v].map((J) => [J.filePath, J])
      ).values()].slice(0, 16));
    } catch (v) {
      Ce(v instanceof Error ? v.message : String(v));
    }
  }, Vn = (r) => nn(
    async () => r.map((v) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: $i(v.name),
      filePath: v.name,
      displayName: v.name,
      ...v.type ? { mimeType: v.type } : {},
      sizeBytes: v.size
    }))
  ), oi = (r) => {
    r.preventDefault(), wt(!1);
    const v = Array.from(r.dataTransfer.files);
    v.length && (sa ? nn(() => sa(v)) : Vn(v));
  }, za = (r = "idle") => {
    const v = xe.trim();
    if (!(!v && _e.length === 0)) {
      if (r === "steer_now" && Ue) {
        Ue({
          content: v,
          ..._e.length > 0 ? { attachments: _e } : {},
          ...At ? { selectedSkillId: At } : {}
        }), ye(""), j([]), Wt(null), Pe(), St.current && (St.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !jt && ht) {
        ht(v), ye(""), Wt(null), St.current && (St.current.style.height = "auto");
        return;
      }
      te ? te({
        content: v,
        ..._e.length > 0 ? { attachments: _e } : {},
        ...At ? { selectedSkillId: At } : {}
      }) : Xe(v), ye(""), j([]), Wt(null), Pe(), St.current && (St.current.style.height = "auto");
    }
  }, ci = (r) => {
    r.preventDefault(), za(pa ? "queue" : "idle");
  }, li = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (Ca) {
        if (r.key === "Escape") {
          r.preventDefault(), Mt(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const v = ma.length, I = Dt < 0 ? r.key === "ArrowDown" ? 0 : v - 1 : (Dt + (r.key === "ArrowDown" ? 1 : -1) + v) % v;
          Ba(I), document.getElementById(`mention-option-${ma[I]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const v = ma[Math.max(Dt, 0)];
          v && qn(v);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), za(pa ? "queue" : "idle"));
    }
  }, qn = (r) => {
    if (!_t) return;
    const v = `@${r.displayName} `, I = xe.slice(_t.end).replace(/^ +/, "");
    wa.current = _t.start + v.length, ye(xe.slice(0, _t.start) + v + I), r.botId !== "everyone" && Js((J) => [r.botId, ...J.filter((de) => de !== r.botId)]), Mt(void 0);
  }, di = (r) => {
    Qs((v) => ({
      ...v,
      [r]: !v[r]
    }));
  }, Zt = Sa ? Sa.displayName : "分镜导演", sn = z.find((r) => r.agentId === Y) ?? z.find((r) => r.isDefault) ?? z[0] ?? null, Qt = w.find((r) => r.modelId === me) ?? w.find((r) => r.isDefault) ?? w[0] ?? null, ui = U.find((r) => r.id === H) ?? U[0] ?? { label: "本机" }, Ha = Q.find((r) => r.sessionId === ge) ?? null, Wa = S && z.length > 0, Kn = Wa ? [
    sn?.displayName ?? sn?.agentId,
    Qt?.label ?? Qt?.modelId,
    Qt && Qt.effortsKnown !== !1 && Qt.efforts.length > 0 ? le ?? Qt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", Xn = new Map(mt.map((r) => [r.botId, r])), mi = mt.filter(({ state: r }) => r === "working").length, ja = Ia.mcpServers[0], rn = R?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ta = ha === "orca_linked_group" ? `${Ma} 位真实 Bot 已连接 · ${mi} 位工作中 · 默认负责人：${Zt}` : `本地协作模式 · 默认负责人：${Zt}（连接 Orca 后可切换真实团队）`, hi = new Set(k), $a = [...x].reverse().find((r) => !hi.has(r.auditId)), pi = s.length > 0 || i.length > 0, Gn = A.length > 0 || la.length > 0 || !!(ve && ve.length > 0) || !!($a && $e), Za = f.projectCostCapUsd <= 0 || f.runCostCapUsd <= 0, Ea = Za ? e === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Bn.toFixed(2)}/$${po(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: En,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ha,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: _n,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ma > 0 && S ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ma > 0 && S ? "green" : "muted",
                    title: _ ? `${_} · ${Ta}` : Ta,
                    "aria-label": _ ? `${_} · ${Ta}` : Ta
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": _ ? !0 : void 0, title: _ ?? rn, children: _ ? `Orca Group · ${_}` : rn }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": C,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Zt}）`,
                    onClick: () => {
                      const r = !C;
                      Yt(), T(r);
                    },
                    children: [
                      ha === "local_builtin_studio" ? "内置预览 · " : "",
                      ua.length,
                      " 人"
                    ]
                  }
                ),
                la.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      la.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ze ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ze,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !Ze;
                      Yt(), Nt(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${l ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": l,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !l;
                      Yt(), M(r);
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
                        Zt,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: ha === "orca_linked_group" ? `${Ma} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ua.map((r) => {
                      const v = r.botId === Sa?.botId, I = S && r.origin === "orca_real_bot" && es(r) && !r.paused, J = Xn.get(r.botId), de = J?.state === "waiting" ? "dot-warn" : J?.state === "offline" ? "dot-muted" : I ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${v ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(v),
                          "data-online-dot": I ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${de}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : J ? Cs[J.state] : I ? "在线" : "待命"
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
                                  qe?.(r.botId), T(!1);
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
              Ze && /* @__PURE__ */ t.jsxs(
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
                          Nt(!1), De?.();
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
                          Nt(!1), it?.();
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
                          Nt(!1), st?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    je && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          Nt(!1), je(Sa?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ja && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ja.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: ja.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              l && /* @__PURE__ */ t.jsxs(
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
                          M(!1), he("brand-15s-flagship");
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
                          M(!1), he("tech-unboxing-15s");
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
                          M(!1), he("mood-color-demo");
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
                          M(!1), Pe(), K((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          Ea,
                          "）"
                        ]
                      }
                    ),
                    We && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          M(!1), We();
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
        mt.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ua.map(({ botId: r, displayName: v }) => {
          const I = Xn.get(r);
          return I && /* @__PURE__ */ t.jsxs("div", { "data-state": I.state, "data-active-chat-id": I.activeChatId, title: I.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              v,
              " · ",
              Cs[I.state]
            ] }),
            I.activeSummary && /* @__PURE__ */ t.jsx("small", { children: I.activeSummary })
          ] }, r);
        }) }),
        Zn,
        pe && !pe.cancelled && (pe.activeRelays.length > 0 || pe.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, pe.hopCount)}/${pe.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, pe.hopCount)}/${pe.maxHops})`,
                pe.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${pe.queuedTargets.length} 项` : ` · ${pe.queuedTargets.length} queued`)
              ] }),
              Ht && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Ht,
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
            ref: en,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? La.current = !0 : r.scrollTop < Rn.current && (La.current = !1), Rn.current = r.scrollTop;
            },
            onClick: Yt,
            children: [
              _ && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${_}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${_}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              D && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: D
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
              u && !la.some(
                (r) => !!r.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: u
                }
              ),
              !Gn && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Zn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: uo.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      te ? te({ content: r }) : Xe(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              A.map((r) => {
                const v = r.turnTrace, I = v?.actionExecution, J = q?.[r.messageId], de = !!Ys[r.messageId], be = v?.state === "working", Ge = v?.activitySteps?.length ? v.activitySteps : v ? ro(v) : [], nt = [...Ge].reverse().find((ne) => ne.kind === "tool" && ne.state === "running"), Ua = [...Ge].reverse().find((ne) => ne.kind === "assistant_note"), _a = be && v.agentStatusDetail === "waiting_approval", on = oo(v?.startedAtMs, be ? Math.max(si, v.startedAtMs ?? 0) : v?.completedAtMs), fi = _a ? "等待确认中" : nt ? `正在执行：${nt.label}` : "思考中", bi = !be || r.content !== Ua?.label && r.content !== Ua?.detail && !(v.orcaChatId && Ge.length && r.content.startsWith("已发送给「"));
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
                            children: mo[v.state]
                          }
                        )
                      ] }),
                      be && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: v.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        fi,
                        Ge.length > 0 && ` · ${Ge.length} 步`,
                        on !== void 0 && ` · ${on}s`
                      ] }),
                      Ge.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !be && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": de,
                            onClick: () => di(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: de ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: lo(Ge, on) })
                            ]
                          }
                        ),
                        (be || de) && /* @__PURE__ */ t.jsx(co, { messageId: r.messageId, steps: Ge, live: be })
                      ] }),
                      bi && (r.senderType === "bot" && (v?.state === "done" || !v) ? Oi(r.content).map((ne, Je) => {
                        if (ne.kind === "treatment") {
                          const Ut = (fa) => {
                            te ? te({ content: fa }) : Xe(fa);
                          };
                          return /* @__PURE__ */ t.jsx(
                            io,
                            {
                              data: ne.data,
                              onStartShoot: (fa) => Ut(`按视觉方案「${fa.title}」立即按此开拍执行`),
                              onSwitchLook: (fa) => Ut(`保留「${fa.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${Je}`
                          );
                        }
                        return ne.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          so,
                          {
                            data: ne.data,
                            defaultScopeTag: Gt,
                            onLoadContactSheetPreview: ia,
                            onSubmitTasteCorrection: Jt,
                            onDirectExport: yt
                          },
                          `${r.messageId}_r_${Je}`
                        ) : /* @__PURE__ */ t.jsx(no, { text: ne.text }, `${r.messageId}_m_${Je}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      I && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: I.summaryZh }),
                        I.status === "applied" && gt?.(I.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => vt?.(r.messageId), children: "撤销" }),
                        I.pendingActions?.some((ne) => ne.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Kt?.(r.messageId), children: "采纳到时间轴" }),
                        I.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          I.skippedCount,
                          " 项：",
                          I.warnings?.at(-1)
                        ] }),
                        I.pendingMediaAuthorizations && I.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!$n[r.messageId],
                                onChange: (ne) => {
                                  const Je = ne.currentTarget.checked;
                                  ti((Ut) => ({ ...Ut, [r.messageId]: Je }));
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
                              disabled: !Ve,
                              onClick: () => Ve?.(r.messageId, !!$n[r.messageId]),
                              children: `全部上轨（共 ${I.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        I.pendingMediaAuthorizations?.map((ne) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (Je) => {
                              Je.preventDefault(), ut?.(r.messageId, ne.requestId, new FormData(Je.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ut, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ne.requestId
                        )),
                        I.pendingActions?.map((ne, Je) => ne.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ne.prompt
                        ] }, Je))
                      ] }),
                      r.senderType === "system" && r.content === Ti && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: De,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? v?.orcaChatId) && (_a || v?.state === "blocked" && Le?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        _a && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: rt[r.messageId] ?? "",
                                onChange: (ne) => {
                                  const Je = ne.target.value;
                                  tt((Ut) => ({ ...Ut, [r.messageId]: Je }));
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
                                  const ne = r.orcaChatId ?? v?.orcaChatId ?? "", Je = (rt[r.messageId] ?? "").trim() || "同意继续";
                                  Be && ne ? Be({
                                    kind: "chat_waiting_reply",
                                    environmentId: v?.orcaChatEnvironment ?? H,
                                    sessionId: ne,
                                    replyText: Je
                                  }) : te && te({ content: Je }), tt((Ut) => ({ ...Ut, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        v?.state === "blocked" && Le?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => ze?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      J && /* @__PURE__ */ t.jsxs("div", { role: "error" in J ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in J ? `未能投递至执行引擎：${J.error}` : `已投递 · 回执：${J.messageId}`,
                        "error" in J && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                Ie ? Ie(r, { kind: "retry", labelZh: "一键重试投递" }) : Ke?.(r);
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
                                Ie ? Ie(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Ke?.(r);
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
                                Ie ? Ie(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Pe(), kt(!0));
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
                      v?.thinkingSummary && !be && /* @__PURE__ */ t.jsxs(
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
                          onClick: () => X?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              ve && ve.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ve.reduce((r, v) => r + v.estimatedCostUsd, 0).toFixed(2),
                        ve.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: ve.map((r, v) => {
                      const I = r.chosenChannel === "local_motion_graphic_ae";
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
                                className: I ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: I ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((J) => Ka(J)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
              la.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: la.map((r) => {
                const v = r.conflictId ? b.find(
                  (J) => J.conflictId === r.conflictId
                ) ?? null : null, I = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ t.jsx(
                  eo,
                  {
                    locale: e,
                    card: r,
                    activePlan: I,
                    conflictSession: v,
                    autoApprovePolicy: y,
                    conflictAuditLog: x,
                    rolledBackAuditIds: k,
                    activeCompareCandidateId: c,
                    errorMessage: r.providerBudgetRequest ? ei ?? u : null,
                    actionPending: !!(ue?.has(r.decisionId) || ai.has(r.decisionId)),
                    onSelectOption: (J, de, be) => ni(J, de, be),
                    onFreeformReply: (J, de) => $t?.(J, de),
                    onToggleSplitComparePatch: Te,
                    onToggleAutoApprovePolicy: Qe,
                    onRollbackConflictAudit: $e
                  },
                  r.decisionId
                );
              }) }),
              $a && $e && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      $a.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      $a.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => $e($a.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Gn && pi && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const v = ho(r.authorBotId), I = o === r.patchId;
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
                                onClick: () => Re(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => Xt(r.patchId),
                                children: I ? "退出对比" : "分屏对比"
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
                                onClick: () => Lt(r.patchId),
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
                        borderLeftColor: aa["director-bot"].colorHex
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
                              children: aa["director-bot"].displayNameZh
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
                            onClick: () => ya(r.clipId, r.takeId),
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
            ref: Dn,
            className: `ovs-composer-dock${at ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: ci,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), wt(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && wt(!1);
            },
            onDrop: oi,
            children: [
              /* @__PURE__ */ t.jsx(
                Li,
                {
                  open: L,
                  locale: e,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: Bn,
                  costLedger: m,
                  onChangePermissionMode: Na,
                  onUpdateBudgetCap: zt,
                  onOpenModelSettings: We
                }
              ),
              /* @__PURE__ */ t.jsx(
                zi,
                {
                  open: Z,
                  locale: e,
                  onPickAttachment: () => {
                    Pe(), He ? nn(He) : Pn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = St.current;
                    if (Pe(), !r) return;
                    r.focus();
                    const { selectionStart: v, selectionEnd: I } = r, J = xe.slice(0, v), de = J + (J && !/[\s\p{P}]$/u.test(J) ? " @" : "@"), be = de + xe.slice(I);
                    wa.current = de.length, ye(be), an(be, de.length);
                  },
                  onTriggerSlash: () => {
                    Pe(), Ae(!0);
                  },
                  onTriggerSkills: () => {
                    Pe(), ft(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Hi,
                {
                  open: ie,
                  locale: e,
                  members: ua,
                  defaultResponderBotId: Sa?.botId ?? null,
                  mentionOnly: dt,
                  onSelectResponder: (r) => {
                    Bt?.(!1), qe?.(r), we(!1);
                  },
                  onSelectMentionOnly: () => {
                    Bt?.(!0), we(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Wi,
                {
                  open: Ee,
                  locale: e,
                  orcaConnected: S,
                  loadingEngines: ae,
                  loadingModels: ee,
                  engines: z,
                  models: w,
                  selectedAgentId: sn?.agentId ?? null,
                  selectedModelId: Qt?.modelId ?? null,
                  selectedEffort: le,
                  hasActiveSession: !!(ge || A.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => fe?.(r),
                  onSelectModel: (r, v) => {
                    Ye?.(r, v), kt(!1);
                  },
                  onSelectEffort: (r) => {
                    V?.(r), kt(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Zi,
                {
                  open: et,
                  locale: e,
                  memberName: Zt,
                  environments: U,
                  activeEnvironmentId: H,
                  sessions: Q,
                  activeSessionId: ge,
                  loading: Rt,
                  onClose: () => Fe(!1),
                  onSelectEnvironment: W,
                  onSelectSession: (r) => {
                    Ft?.(r), Fe(!1);
                  },
                  onCreateNewSession: () => {
                    na?.(), Fe(!1);
                  },
                  onRenameSession: (r, v) => bt?.(r, v)
                }
              ),
              !He && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Pn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Vn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              P && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                P
              ] }),
              Ca && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Hn], ["BOTS", Wn]].map(([r, v]) => v.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    v.map((I, J) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${I.botId}`,
                        "data-testid": `mention-option-${I.botId}`,
                        "aria-selected": ma[Math.max(Dt, 0)]?.botId === I.botId,
                        onMouseDown: (de) => de.preventDefault(),
                        onClick: () => qn(I),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${J % 3}`, children: I.botId === "everyone" ? "👥" : I.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: I.displayName }),
                          I.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      I.botId
                    ))
                  ] }, r))
                }
              ),
              Ct && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Ia.slashCommands.map((r) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        ye(`${r.command} `), Ae(!1);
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
              ot && (() => {
                const r = Ia.installedSkills.filter(
                  (I) => I.category !== "director" && !ts(I.skillId)
                ), v = Ia.installedSkills.filter(
                  (I) => I.category === "director" || ts(I.skillId)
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
                            r.map((I) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  ye(I.triggerPromptZh), Wt(null), ft(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: I.descriptionZh })
                                ]
                              },
                              I.skillId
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
                            v.map((I) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  ye(I.triggerPromptZh), Wt(I.skillId), ft(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: I.descriptionZh })
                                ]
                              },
                              I.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                At && (() => {
                  const r = Ia.installedSkills.find(
                    (v) => v.skillId === At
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
                              r?.labelZh ?? At
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Wt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                _e.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: _e.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => j(
                                (v) => v.filter(
                                  (I) => I.attachmentId !== r.attachmentId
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
                    ref: St,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Zt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: xe,
                    "aria-autocomplete": "list",
                    "aria-controls": Ca ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ca && Dt >= 0 ? `mention-option-${ma[Dt]?.botId}` : void 0,
                    onChange: (r) => {
                      ri(r.target.value, r.target.selectionStart), ii(r.target);
                    },
                    onSelect: (r) => {
                      const v = r.currentTarget;
                      v.selectionStart === v.selectionEnd && !v.value.startsWith("/") ? an(v.value, v.selectionStart) : Mt(void 0);
                    },
                    onKeyDown: li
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
                            className: `ovs-composer-icon-btn ${Z ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Z,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !Z;
                              Pe(), $(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${ie ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": ie,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !ie;
                              Pe(), we(r);
                            },
                            children: e === "zh-CN" ? `回复：${dt ? "仅 @" : Zt} ▾` : `Replies: ${dt ? "Mentions" : Zt} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Za ? "ovs-composer-budget-local" : ""} ${L ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Za ? "true" : "false",
                            "aria-label": e === "zh-CN" ? `执行护栏与预算：${Ea}` : `Guardrail & budget: ${Ea}`,
                            "aria-expanded": L,
                            title: Za ? e === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${f.runCostCapUsd.toFixed(2)} · 工程 ${Ea}）`,
                            onClick: () => {
                              const r = !L;
                              Pe(), K(r);
                            },
                            children: [
                              "🛡 ",
                              Ea
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${Ee ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Wa,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": Ee,
                            title: Kn,
                            onClick: () => {
                              if (!Wa) return;
                              const r = !Ee;
                              Pe(), kt(r);
                            },
                            children: [
                              Kn,
                              Wa ? " ▾" : ""
                            ]
                          }
                        ),
                        pa ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!pa.turnTrace?.workerLinks?.length || !pa.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => X?.(pa.messageId),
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
                              onClick: () => za("queue"),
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
                              onClick: () => za("steer_now"),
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
                        "aria-expanded": et,
                        onClick: () => {
                          const r = !et;
                          Pe(), r && qt?.(), Fe(r);
                        },
                        children: [
                          "🖥 ",
                          ui.label,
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
                        "aria-expanded": et,
                        onClick: () => {
                          const r = !et;
                          Pe(), r && qt?.(), Fe(r);
                        },
                        children: [
                          "👥 ",
                          _ || G || rn,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ha ? Ha.title : Ta,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ja?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Ha ? Ha.title : ja?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Ks(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function Xs(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const a = e.mediaRef.uri;
  return n?.[a] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(a) ? a : void 0;
}
function Ms(e, n, a, s, i, o, c, u, g, f = !1) {
  const m = Ks(e) ? e.mediaRef.uri : void 0, p = e?.mediaRef.kind === "image", h = m ? c?.[m] : void 0, [b, y] = d.useState(), x = h ?? (b?.uri === m && b?.projectFilePath === g ? b?.url : void 0), [k, E] = d.useState(), R = d.useRef(null), B = e ? ce(e.sourceRange.startTime) + Math.min(Math.max(0, ce(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, _ = d.useRef({ sourceTime: B, playing: a, muted: s });
  return _.current = { sourceTime: B, playing: a, muted: s }, d.useEffect(() => {
    if (!m || h || !u) return;
    let S = !0;
    return u(m).then((O) => {
      S && y({ uri: m, url: O, projectFilePath: g });
    }).catch(() => {
    }), () => {
      S = !1;
    };
  }, [m, h, u, g]), d.useEffect(() => {
    if (!x || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(x)) return;
    const S = document.createElement("canvas");
    S.width = i, S.height = o;
    const O = S.getContext("2d", { willReadFrequently: !0 });
    if (!O) return;
    const se = (G, U, H) => {
      if (!U || !H) return;
      const W = Math.min(i / U, o / H);
      f ? O.clearRect(0, 0, i, o) : (O.fillStyle = "#000", O.fillRect(0, 0, i, o)), O.drawImage(G, (i - U * W) / 2, (o - H * W) / 2, U * W, H * W), E({ url: x, frame: O.getImageData(0, 0, i, o) });
    };
    if (p) {
      const G = new Image();
      return G.crossOrigin = "anonymous", G.onload = () => se(G, G.naturalWidth, G.naturalHeight), G.src = x, () => {
        G.onload = null, G.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    R.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let re;
    const D = () => {
      !A.seeking && A.readyState >= 2 && se(A, A.videoWidth, A.videoHeight);
    }, q = () => {
      R.current === A && (D(), re = A.requestVideoFrameCallback(q));
    };
    return A.onloadedmetadata = () => Ga(A, _.current, !0), A.onloadeddata = D, A.onseeked = D, A.requestVideoFrameCallback ? re = A.requestVideoFrameCallback(q) : A.ontimeupdate = D, A.src = x, () => {
      R.current = null, re !== void 0 && A.cancelVideoFrameCallback(re), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [x, p, i, o, f]), d.useEffect(() => {
    R.current && Ga(R.current, _.current);
  }, [x, e?.id, B, a, s]), k?.url === x ? k?.frame : void 0;
}
function fo(e, n, a, s, i, o, c) {
  const [u, g] = d.useState({}), [f, m] = d.useState({}), p = d.useRef(/* @__PURE__ */ new Map()), h = d.useRef({ playing: n, width: a, height: s });
  h.current = { playing: n, width: a, height: s };
  const b = e.map((k) => {
    const E = Ks(k.clip) ? k.clip.mediaRef.uri : Xs(k.clip, i), R = `${c ?? ""}::${E ?? ""}`, B = E ? i?.[E] ?? u[R] : void 0, _ = ce(k.clip.sourceRange.startTime) + Math.min(
      Math.max(0, ce(k.clip.sourceRange.duration) - 1e-3),
      Math.max(0, k.sourceOffset)
    );
    return { clip: k.clip, uri: E, cacheKey: R, url: B, sourceTime: _ };
  }), y = b.filter((k) => k.uri && !k.url).map((k) => k.cacheKey).join("|");
  d.useEffect(() => {
    if (!o || !y) return;
    let k = !0;
    for (const E of b) {
      if (!E.uri || E.url) continue;
      const { uri: R, cacheKey: B } = E;
      o(R).then((_) => {
        !k || !_ || g((S) => S[B] === _ ? S : { ...S, [B]: _ });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [o, y]);
  const x = b.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}`).join("|");
  return d.useEffect(() => {
    const k = p.current, E = /* @__PURE__ */ new Set();
    for (const R of b) {
      if (!R.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(R.url)) continue;
      E.add(R.clip.id);
      const B = k.get(R.clip.id);
      if (B && B.url === R.url) {
        B.sync(R.sourceTime, h.current.playing);
        continue;
      }
      B && (B.cleanup(), k.delete(R.clip.id));
      const { url: _, clip: S } = R, O = S.mediaRef.kind === "image", se = document.createElement("canvas");
      se.width = a, se.height = s;
      const A = se.getContext("2d", { willReadFrequently: !0 });
      if (!A) continue;
      const re = (D, q, G) => {
        if (!q || !G) return;
        const U = Math.min(a / q, s / G);
        A.clearRect(0, 0, a, s), A.drawImage(D, (a - q * U) / 2, (s - G * U) / 2, q * U, G * U);
        const H = A.getImageData(0, 0, a, s);
        m((W) => ({ ...W, [S.id]: H }));
      };
      if (O) {
        const D = new Image();
        D.crossOrigin = "anonymous", D.onload = () => re(D, D.naturalWidth, D.naturalHeight), D.src = _, k.set(S.id, {
          url: _,
          sync: () => {
          },
          cleanup: () => {
            D.onload = null, D.removeAttribute("src");
          }
        });
      } else {
        const D = document.createElement("video");
        D.playsInline = !0, D.crossOrigin = "anonymous", D.preload = "auto", D.muted = !0;
        let q = { sourceTime: R.sourceTime, playing: h.current.playing, muted: !0 }, G;
        const U = () => {
          !D.seeking && D.readyState >= 2 && re(D, D.videoWidth, D.videoHeight);
        }, H = () => {
          k.has(S.id) && (U(), G = D.requestVideoFrameCallback(H));
        };
        D.onloadedmetadata = () => Ga(D, q, !0), D.onloadeddata = U, D.onseeked = U, D.requestVideoFrameCallback ? G = D.requestVideoFrameCallback(H) : D.ontimeupdate = U, D.src = _, k.set(S.id, {
          url: _,
          sync: (W, z) => {
            q = { sourceTime: W, playing: z, muted: !0 }, Ga(D, q);
          },
          cleanup: () => {
            G !== void 0 && D.cancelVideoFrameCallback(G), D.pause(), D.onloadedmetadata = D.onloadeddata = D.onseeked = D.ontimeupdate = null, D.removeAttribute("src"), D.load();
          }
        });
      }
    }
    for (const [R, B] of k.entries())
      E.has(R) || (B.cleanup(), k.delete(R), m((_) => {
        if (!(R in _)) return _;
        const S = { ..._ };
        return delete S[R], S;
      }));
  }, [x, a, s]), d.useEffect(() => {
    for (const k of b)
      p.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, x]), d.useEffect(() => () => {
    for (const k of p.current.values())
      k.cleanup();
    p.current.clear();
  }, []), f;
}
function bo(e, n, a, s, i) {
  const [o, c] = d.useState({}), u = d.useRef(/* @__PURE__ */ new Map()), g = d.useRef({ clips: [], playing: n }), f = e.map((h) => {
    const b = Xs(h.clip, a), y = `${i ?? ""}::${b ?? ""}`, x = b ? a?.[b] ?? o[y] : void 0;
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
  d.useEffect(() => {
    if (!s || !m) return;
    let h = !0;
    for (const b of f) {
      if (!b.uri || b.url) continue;
      const { uri: y, cacheKey: x } = b;
      s(y).then((k) => {
        !h || !k || c((E) => E[x] === k ? E : { ...E, [x]: k });
      }).catch(() => {
      });
    }
    return () => {
      h = !1;
    };
  }, [s, m]);
  const p = f.map((h) => `${h.clipId}:${h.url ?? ""}`).join("|");
  d.useEffect(() => {
    const h = u.current, b = /* @__PURE__ */ new Set();
    for (const y of f) {
      if (!y.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(y.url)) continue;
      b.add(y.clipId);
      let x = h.get(y.clipId);
      if (x && x.url !== y.url && (x.element.onloadedmetadata = null, x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y.clipId), x = void 0), !x) {
        const k = document.createElement("audio");
        k.preload = "auto", k.crossOrigin = "anonymous";
        const E = y.clipId;
        k.onloadedmetadata = () => {
          const R = g.current.clips.find((B) => B.clipId === E);
          R && Ss(k, R.sourceTimeSec, R.elementVolume, g.current.playing, !0);
        }, k.src = y.url, x = { url: y.url, element: k }, h.set(y.clipId, x);
      }
      Ss(x.element, y.sourceTimeSec, y.elementVolume, n);
    }
    for (const [y, x] of h.entries())
      b.has(y) || (x.element.onloadedmetadata = null, x.element.pause(), x.element.removeAttribute("src"), x.element.load(), h.delete(y));
  }, [p, n, e]), d.useEffect(() => () => {
    for (const h of u.current.values())
      h.element.onloadedmetadata = null, h.element.pause(), h.element.removeAttribute("src"), h.element.load();
    u.current.clear();
  }, []);
}
function Ss(e, n, a, s, i = !1) {
  if (e.muted = !1, e.volume = Math.max(0, Math.min(1, a)), s || e.pause(), e.readyState >= 1) {
    const o = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, c = Math.min(Math.max(0, n), o);
    Number.isFinite(c) && Math.abs(e.currentTime - c) > (s && !i ? 0.15 : 2e-3) && (e.currentTime = c);
  }
  s && e.paused && e.play().catch(() => {
  });
}
function Ga(e, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (e.muted = s, a || e.pause(), !e.readyState) return;
  const o = Math.min(n, Math.max(0, e.duration - 1e-3));
  Number.isFinite(o) && Math.abs(e.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (e.currentTime = o), a && e.paused && e.play().catch(() => {
  });
}
const In = 0.25, jn = 4, bn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Is = [0.5, 1, 1.5, 2, 3], Ne = 480, ke = 270;
function js(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(In, Math.min(jn, e));
  return Math.round(n * 100) / 100;
}
function Ts(e, n) {
  if (n === "in")
    return bn.find((s) => s > e + 1e-4) ?? jn;
  for (let a = bn.length - 1; a >= 0; a -= 1) {
    const s = bn[a];
    if (s < e - 1e-4)
      return s;
  }
  return In;
}
function go(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function vo(e, n) {
  const a = qa(e.rate), s = qa(n);
  return a.num === s.num && a.den === s.den ? e.value : _s(e, n, "nearest").value;
}
function xo(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, vo(n, s));
  return Di(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function yo(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function No(e, n) {
  const a = Math.max(0, ce(n)), s = e.tracks.filter(
    (u) => u.kind === "video" && Pt(u)
  ), i = s.some((u) => u.solo), o = s.filter((u) => !i || u.solo), c = [];
  for (const u of o) {
    const g = u.clips.find((f) => {
      if (!f.enabled || yo(f)) return !1;
      const m = a - ce(f.timelineStart);
      return m >= 0 && m < ce(f.sourceRange.duration);
    });
    g && c.push({
      track: u,
      clip: g,
      sourceOffset: a - ce(g.timelineStart)
    });
  }
  return c;
}
function ko(e, n, a) {
  const s = a.filter((o) => !!(o && o.width === e && o.height === n));
  if (s.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const o of s) {
    const c = o.data;
    for (let u = 0; u < i.length; u += 4) {
      const g = c[u + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        i[u] = c[u], i[u + 1] = c[u + 1], i[u + 2] = c[u + 2], i[u + 3] = 255;
        continue;
      }
      const f = g / 255, m = (i[u + 3] ?? 0) / 255, p = f + m * (1 - f);
      p <= 0 || (i[u] = Math.round((c[u] * f + i[u] * m * (1 - f)) / p), i[u + 1] = Math.round((c[u + 1] * f + i[u + 1] * m * (1 - f)) / p), i[u + 2] = Math.round((c[u + 2] * f + i[u + 2] * m * (1 - f)) / p), i[u + 3] = Math.round(p * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function wo(e) {
  return e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Co(e, n) {
  const a = Math.max(0, ce(n)), s = e.filter(
    (u) => u.kind === "audio" && Pt(u)
  ), i = s.some((u) => u.solo), o = s.filter((u) => !u.muted && (!i || u.solo)), c = [];
  for (const u of o) {
    const g = typeof u.volumeDb == "number" ? u.volumeDb : typeof u.metadata?.volumeDb == "number" ? u.metadata.volumeDb : void 0, f = wo(g), m = Math.max(0, Math.min(1, f));
    for (const p of u.clips) {
      if (!p.enabled || p.mediaRef.kind === "missing") continue;
      const h = ce(p.timelineStart), b = ce(p.sourceRange.duration), y = a - h;
      if (y < 0 || y >= b) continue;
      const x = ce(p.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, y));
      c.push({
        track: u,
        clip: p,
        sourceTimeSec: x,
        gain: f,
        elementVolume: m
      });
    }
  }
  return c;
}
function Mo(e, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !Pt(b))) {
      for (const y of b.clips) {
        if (!y.enabled) continue;
        const x = ce(y.timelineStart), k = x + Math.max(0.04, ce(y.sourceRange.duration));
        if (s >= x - 1e-4 && s <= k + 1e-4) {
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
  const o = ce(i.timelineStart), c = Math.max(0.04, ce(i.sourceRange.duration)), u = o + c;
  if (s < o - 1e-4 || s > u + 1e-4)
    return null;
  const g = e.tracks.find(
    (b) => b.clips.some((y) => y.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, y) => ce(b.timelineStart) - ce(y.timelineStart)
  ) : [], m = f.findIndex((b) => b.id === i.id), p = m > 0 ? f[m - 1] ?? null : null, h = m >= 0 && m < f.length - 1 ? f[m + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = s - o;
    if (x >= -1e-4 && x <= y + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, x / y)), E = as(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: k,
        displayNameZh: E.displayNameZh,
        displayNameEn: E.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: k,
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
    const b = i.transitionOut, y = Math.max(0.04, Math.min(b.durationSec, c * 0.5)), x = u - y;
    if (s >= x - 1e-4 && s <= u + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, (s - x) / y)), E = as(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: k,
        displayNameZh: E.displayNameZh,
        displayNameEn: E.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: k,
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
function $s(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Ji.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Yi(s.data), o = Qi.safeParse({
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
function So(e, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, c = null;
  for (const f of e.tracks)
    if (!(f.kind !== "video" || !Pt(f))) {
      for (const m of f.clips) {
        if (!m.enabled) continue;
        const p = ce(m.timelineStart), h = Math.max(0.04, ce(m.sourceRange.duration)), b = p + h;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const y = $s(m);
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
  const u = $s(n);
  if (!n || !u)
    return null;
  const g = Math.min(
    u.params.durationSec,
    Math.max(0.35, u.params.durationSec * 0.35)
  );
  return {
    ...u,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function Es(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Ri.safeParse(a.templateId);
  if (!s.success) return null;
  const i = sr(s.data), o = Fi.safeParse({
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
function Io(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Pt(c)))
      for (const u of c.clips) {
        if (!u.enabled || !u.mathExplainer) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = ns(u.mathExplainer.templateId);
          return {
            clipId: u.id,
            scene: u.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              u.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = ns(n.mathExplainer.templateId);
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
function jo(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Pt(c)))
      for (const u of c.clips) {
        if (!u.enabled || !u.motion3D) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = rs(u.motion3D.presetId);
          return {
            clipId: u.id,
            scene: u.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(u.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = rs(n.motion3D.presetId);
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
function To(e, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !Pt(c)))
      for (const u of c.clips) {
        if (!u.enabled) continue;
        const g = ce(u.timelineStart), f = Math.max(0.04, ce(u.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const m = Es(u);
          if (m)
            return {
              clipId: u.id,
              ...m,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = Es(n);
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
function Go({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: u,
  projectFilePath: g,
  luts: f,
  playhead: m,
  isPlaying: p,
  canUndo: h,
  canRedo: b,
  cursorsHidden: y,
  splitCompareOpen: x,
  splitPositionPct: k,
  comparePatch: E,
  isExpanded: R = !1,
  onToggleExpand: B,
  onImportMedia: _,
  onOpenProject: S,
  onGenerateFirstShot: O,
  onTogglePlay: se,
  onUndo: A,
  onRedo: re,
  onToggleCursorsHidden: D,
  onToggleSplitCompare: q,
  onChangeSplitPosition: G
}) {
  const U = s?.enabled && !a.tracks.some((N) => !Pt(N) && N.clips.some((F) => F.id === s.id)) ? s : null, [H, W] = d.useState("16:9"), [z, ae] = d.useState(!1), [w, ee] = d.useState("fit"), [Y, me] = d.useState(1), [le, fe] = d.useState({
    x: 0,
    y: 0
  }), [Ye, V] = d.useState(!1), [Q, ge] = d.useState({ width: 0, height: 0 }), Rt = d.useRef(null), qt = d.useRef(null), Ft = d.useRef(null), na = d.useRef(null), bt = d.useRef(null), dt = d.useRef(null), Bt = d.useRef(null), Ue = d.useRef(null), Be = d.useRef(null), Ie = d.useRef(null), je = d.useRef(null), [Oe, jt] = d.useState(!1);
  d.useEffect(() => {
    const N = Rt.current;
    if (!N) return;
    (() => {
      const ue = N.getBoundingClientRect();
      if (ue.width > 0 && ue.height > 0) {
        const Se = Math.floor(ue.width), xe = Math.floor(ue.height);
        ge(
          (ye) => ye.width === Se && ye.height === xe ? ye : { width: Se, height: xe }
        );
      }
    })();
    let oe = null;
    return typeof ResizeObserver < "u" && (oe = new ResizeObserver((ue) => {
      const Se = ue[0];
      if (!Se) return;
      const xe = Math.floor(Se.contentRect.width), ye = Math.floor(Se.contentRect.height);
      xe > 0 && ye > 0 && ge(
        (Ze) => Ze.width === xe && Ze.height === ye ? Ze : { width: xe, height: ye }
      );
    }), oe.observe(N)), () => {
      oe?.disconnect();
    };
  }, []);
  const Le = d.useMemo(() => {
    if (Q.width <= 0 || Q.height <= 0) return null;
    const N = go(H), F = Math.max(1, Q.width - 4), oe = Math.max(1, Q.height - 4), ue = Math.max(1, Math.floor(Math.min(F, oe * N))), Se = Math.max(1, Math.floor(ue / N));
    return { width: ue, height: Se };
  }, [Q.width, Q.height, H]), ze = w === "fit" ? 1 : Y, gt = w === "custom" && Y > 1, vt = d.useMemo(() => {
    if (!gt) return { maxX: 0, maxY: 0 };
    const N = Le?.width ?? Ne, F = Le?.height ?? ke, oe = Q.width > 0 ? Q.width : N, ue = Q.height > 0 ? Q.height : F;
    return {
      maxX: Math.max(0, Math.round((N * Y - oe) / 2)),
      maxY: Math.max(0, Math.round((F * Y - ue) / 2))
    };
  }, [gt, Le, Q.width, Q.height, Y]), Kt = d.useCallback(
    (N, F) => ({
      x: Math.max(-vt.maxX, Math.min(vt.maxX, Math.round(N))),
      y: Math.max(-vt.maxY, Math.min(vt.maxY, Math.round(F)))
    }),
    [vt.maxX, vt.maxY]
  ), ut = d.useMemo(
    () => gt ? Kt(le.x, le.y) : { x: 0, y: 0 },
    [gt, Kt, le.x, le.y]
  ), Ve = d.useCallback(() => {
    ee("fit"), me(1), fe({ x: 0, y: 0 });
  }, []), mt = d.useCallback((N) => {
    const F = js(N);
    ee("custom"), me(F), F <= 1 && fe({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const N = Rt.current;
    if (!N) return;
    const F = (oe) => {
      if (!(oe.ctrlKey || oe.metaKey)) return;
      oe.preventDefault();
      const ue = oe.deltaY < 0 ? 1.2 : 1 / 1.2;
      ee("custom"), me((Se) => {
        const xe = js(Se * ue);
        return xe <= 1 && fe({ x: 0, y: 0 }), xe;
      });
    };
    return N.addEventListener("wheel", F, { passive: !1 }), () => {
      N.removeEventListener("wheel", F);
    };
  }, []), d.useEffect(() => () => {
    Be.current?.(), Be.current = null;
  }, []);
  const xt = d.useMemo(() => Xa(f), [f]), Ot = d.useMemo(
    () => xo(
      a.tracks,
      m,
      a.settings.fps
    ),
    [a.tracks, m, a.settings.fps]
  ), Me = d.useMemo(
    () => Mo(a, U, m),
    [a, U, m]
  ), qe = Math.max(2, Ot.reduce((N, F) => N + F.text.split(/\r?\n/).length, 0)), st = ce(m), De = (N) => N ? a.tracks.filter(Pt).flatMap((F) => F.clips).find((F) => F.id === N && F.enabled) : void 0, it = d.useMemo(
    () => No(a, m),
    [a, m]
  ), Ke = it[0]?.clip, He = d.useMemo(
    () => i && !p ? [] : it.slice(1),
    [i, p, it]
  ), sa = d.useMemo(
    () => i && !p ? [] : Co(a.tracks, m),
    [i, p, a.tracks, m]
  );
  bo(
    sa,
    p,
    c,
    u,
    g
  );
  const te = i && !p ? U : Ke, X = !!te, ht = !!(te && !Ei(te) && He.length === 0), he = Me?.blendOptions, Xe = te && (te.id === he?.fromSeed || te.id === he?.toSeed) ? he : void 0, Re = Xe ? De(te?.id === Xe.fromSeed ? Xe.toSeed : Xe.fromSeed) : void 0, Tt = Ms(
    te,
    te ? st - ce(te.timelineStart) : 0,
    p,
    !1,
    Ne,
    ke,
    c,
    u,
    g,
    ht
  ), Lt = fo(
    He,
    p,
    Ne,
    ke,
    c,
    u,
    g
  ), Xt = Me?.transition.durationSec ?? 0, ya = Re ? ce(Re.sourceRange.duration) : 0, Na = (Re?.id === Xe?.fromSeed ? ya - Xt : 0) + Xt * (Xe?.progress ?? 0), zt = Ms(
    Re?.id !== te?.id ? Re : null,
    Na,
    !1,
    !0,
    Ne,
    ke,
    c,
    u,
    g
  ), pt = d.useMemo(() => ({
    ...te ? { [te.id]: Tt ?? vn(te, Ne, ke) } : {},
    ...Re ? { [Re.id]: zt ?? vn(Re, Ne, ke) } : {}
  }), [te, Tt, Re, zt]), $t = !!(Rs(te?.id, pt, Xe) || te?.metadata?.storyboard === !0), Te = d.useMemo(
    () => So(
      a,
      U,
      m,
      p
    ),
    [a, U, m, p]
  ), Qe = d.useMemo(
    () => jo(a, U, m, p),
    [a, U, m, p]
  ), $e = d.useMemo(
    () => Io(
      a,
      U,
      m,
      p
    ),
    [a, U, m, p]
  ), ve = d.useMemo(
    () => To(
      a,
      U,
      m,
      p
    ),
    [a, U, m, p]
  ), We = d.useMemo(() => {
    if (!x || !o)
      return null;
    const N = E ?? {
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
      const F = _i(a, {
        ...N,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: F.nodeGraphs.find((ue) => ue.id === o.id) ?? F.nodeGraphs[0] ?? o,
        luts: Xa(F.luts),
        label: N.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: xt,
        label: N.summaryZh ?? "Bot 新方案"
      };
    }
  }, [x, o, E, a, xt]);
  d.useEffect(() => {
    let N = !1;
    const F = cs(), oe = cs();
    return Bt.current = F, Ue.current = oe, Promise.all([
      F.initialize(Ft.current),
      oe.initialize(dt.current)
    ]).then(() => {
      N || jt(!0);
    }), () => {
      N = !0, F.dispose(), oe.dispose(), Bt.current = null, Ue.current = null;
    };
  }, []), d.useEffect(() => {
    const N = a.nodeGraphs.find((oe) => oe.id === te?.nodeGraphId) ?? o;
    !Oe || !N || !$t || !os(N)?.ok || (ls({
      graph: N,
      luts: xt,
      activeClip: te ?? null,
      width: Ne,
      height: ke,
      renderer: Bt.current ?? void 0,
      transitionBlend: Xe,
      decodedFrames: pt
    }), x && We && dt.current && (Ue.current?.attachFallbackCanvas(dt.current), os(We.graph)?.ok && ls({
      graph: We.graph,
      luts: We.luts,
      activeClip: te ?? null,
      width: Ne,
      height: ke,
      renderer: Ue.current ?? void 0,
      transitionBlend: Xe,
      decodedFrames: pt
    })));
  }, [
    Oe,
    $t,
    o,
    xt,
    te,
    a.nodeGraphs,
    pt,
    m,
    x,
    We,
    Xe
  ]), d.useEffect(() => {
    const N = na.current;
    if (!N) return;
    const F = N.getContext("2d");
    if (!F) return;
    if (He.length === 0) {
      F.clearRect(0, 0, Ne, ke);
      return;
    }
    const oe = He.map((xe) => Lt[xe.clip.id]), ue = ko(Ne, ke, oe);
    if (F.clearRect(0, 0, Ne, ke), !ue) return;
    const Se = typeof F.createImageData == "function" ? F.createImageData(Ne, ke) : new ImageData(Ne, ke);
    Se.data.set(ue.data), F.putImageData(Se, 0, 0);
  }, [He, Lt]), d.useEffect(() => {
    const N = bt.current;
    if (!N) return;
    const F = N.getContext("2d");
    if (!F) return;
    if ($e) {
      const ue = er({
        scene: $e.scene,
        timeSec: $e.localTimeSec,
        width: Ne,
        height: ke
      });
      Va(F, ue);
      return;
    }
    if (Qe) {
      const ue = tr({
        scene: Qe.scene,
        timeSec: Qe.localTimeSec,
        width: Ne,
        height: ke
      });
      Va(F, ue);
      return;
    }
    if (ve) {
      const ue = ar({
        templateId: ve.templateId,
        timeSec: ve.localTimeSec,
        params: ve.params,
        width: Ne,
        height: ke
      });
      Va(F, ue);
      return;
    }
    if (!Te) {
      F.clearRect(0, 0, Ne, ke);
      return;
    }
    const oe = nr({
      templateId: Te.templateId,
      timeSec: Te.localTimeSec,
      params: Te.params,
      width: Ne,
      height: ke
    });
    Va(F, oe);
  }, [$e, Qe, ve, Te]);
  const pe = (N) => {
    const F = qt.current;
    if (!F) return;
    const oe = F.getBoundingClientRect();
    if (oe.width <= 0) return;
    const ue = Math.round(
      Math.max(0, Math.min(100, (N - oe.left) / oe.width * 100))
    );
    G(ue);
  }, Ht = (N) => {
    if (N.stopPropagation(), N.preventDefault(), je.current = N.pointerId, ae(!0), typeof N.currentTarget.setPointerCapture == "function")
      try {
        N.currentTarget.setPointerCapture(N.pointerId);
      } catch {
      }
    pe(N.clientX);
  }, Gt = (N) => {
    z && (je.current !== null && typeof N.pointerId == "number" && N.pointerId !== je.current || (N.stopPropagation(), pe(N.clientX)));
  }, ia = (N) => {
    if (z && !(je.current !== null && typeof N.pointerId == "number" && N.pointerId !== je.current) && (N.stopPropagation(), je.current = null, ae(!1), typeof N.currentTarget.releasePointerCapture == "function"))
      try {
        N.currentTarget.releasePointerCapture(N.pointerId);
      } catch {
      }
  }, Jt = (N) => {
    if (!gt || typeof N.button == "number" && N.button !== 0 || N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]'))
      return;
    N.preventDefault(), Be.current?.(), Be.current = null;
    const F = N.currentTarget, oe = N.pointerId;
    if (Ie.current = oe, typeof F.setPointerCapture == "function")
      try {
        F.setPointerCapture(oe);
      } catch {
      }
    const ue = N.clientX, Se = N.clientY, xe = ut.x, ye = ut.y, Ze = (M) => {
      const C = M;
      if (Ie.current !== null && typeof C.pointerId == "number" && C.pointerId !== Ie.current || !Number.isFinite(C.clientX) || !Number.isFinite(C.clientY))
        return;
      const T = C.clientX - ue, L = C.clientY - Se;
      fe(Kt(xe + T, ye + L));
    }, Nt = () => {
      if (Ie.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ze), window.removeEventListener("pointerup", l), window.removeEventListener("pointercancel", l), window.removeEventListener("blur", l)), typeof F.releasePointerCapture == "function")
        try {
          F.releasePointerCapture(oe);
        } catch {
        }
    }, l = (M) => {
      M.type !== "blur" && Ie.current !== null && typeof M.pointerId == "number" && M.pointerId !== Ie.current || (Be.current = null, Nt(), V(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ze), window.addEventListener("pointerup", l), window.addEventListener("pointercancel", l), window.addEventListener("blur", l)), Be.current = Nt, V(!0);
  }, yt = Math.max(0, Math.min(100, k)), Et = Fs(a).length, ra = w === "custom" && Is.some((N) => Math.abs(N - Y) < 1e-4), ka = w === "fit" ? "fit" : String(Y), oa = {
    ...Le ? {
      width: `${Le.width}px`,
      height: `${Le.height}px`
    } : {},
    ...w === "custom" ? {
      transform: `translate3d(${ut.x}px, ${ut.y}px, 0) scale(${ze})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: U?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: w === "custom" && Y <= In,
                  onClick: () => mt(Ts(ze, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: ka,
                  onChange: (N) => {
                    const F = N.target.value;
                    F === "fit" ? Ve() : mt(Number(F));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    w === "custom" && !ra && /* @__PURE__ */ t.jsxs("option", { value: String(Y), children: [
                      Math.round(Y * 100),
                      "%"
                    ] }),
                    Is.map((N) => /* @__PURE__ */ t.jsxs("option", { value: String(N), children: [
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
                  disabled: w === "custom" && Y >= jn,
                  onClick: () => mt(Ts(ze, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${w === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ve,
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
                onClick: q,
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
                onClick: D,
                children: y ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${R ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": R,
                title: R ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => B?.(),
                children: R ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Et && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => _?.(),
            children: [
              "含未绑定占位分镜 (",
              Et,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: Rt,
              className: `aio-viewport-stage-box ${gt ? "aio-viewport-pannable" : ""} ${Ye ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: qt,
                  className: `aio-viewport-frame aio-aspect-${H.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": w,
                  "data-preview-zoom-scale": ze.toFixed(2),
                  "data-preview-pan-x": String(ut.x),
                  "data-preview-pan-y": String(ut.y),
                  style: oa,
                  onDragOver: (N) => {
                    !X && _ && N.dataTransfer.types.includes("Files") && N.preventDefault();
                  },
                  onDrop: (N) => {
                    !X && _ && N.dataTransfer.files.length && (N.preventDefault(), _(Array.from(N.dataTransfer.files)));
                  },
                  onPointerDown: Jt,
                  onDoubleClick: (N) => {
                    N.target instanceof Element && N.target.closest('[data-testid="split-compare-divider"]') || Ve();
                  },
                  children: [
                    !X && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !_,
                            onClick: () => _?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: O, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    X && !$t && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: te?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Ft,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": te?.metadata?.storyboard === !0 ? te.name : void 0,
                        "data-decoded-media": Tt ? "true" : void 0,
                        "data-active-transition-preset": Me?.transition.presetId ?? "",
                        hidden: !$t,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: na,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": He.length,
                        "data-overlay-clip-ids": He.map((N) => N.clip.id).join(","),
                        hidden: !X || He.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: bt,
                        width: Ne,
                        height: ke,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Te?.templateId ?? "",
                        "data-motion-window-mode": Te?.mode ?? "",
                        hidden: !X,
                        "aria-hidden": "true"
                      }
                    ),
                    X && Me && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Me.displayNameZh} ${Math.round(Me.progress * 100)}%` : `Transition · ${Me.displayNameEn} ${Math.round(Me.progress * 100)}%`
                      }
                    ),
                    X && !Me && $e && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${$e.titleZh}` : `Math Motion · ${$e.titleEn}`
                      }
                    ),
                    X && !Me && !$e && Qe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${Qe.titleZh}` : `3D · ${Qe.titleEn}`
                      }
                    ),
                    X && !Me && !$e && !Qe && ve && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${ve.titleZh}` : `Motion Canvas · ${ve.titleEn}`
                      }
                    ),
                    X && !Me && !$e && !Qe && !ve && Te && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${Te.nameZh}` : `Motion · ${Te.nameEn}`
                      }
                    ),
                    X && Ot.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: qe > 2 ? {
                          WebkitLineClamp: qe,
                          fontSize: `${10.5 / qe}cqh`
                        } : void 0, children: Ot.map((N, F) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: N.style && /^#[0-9a-f]{6}$/i.test(N.style.color) ? N.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${N.id}`,
                            children: [
                              F > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              N.text
                            ]
                          },
                          N.id
                        )) })
                      }
                    ),
                    X && x && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${yt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: dt,
                                  width: Ne,
                                  height: ke,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !$t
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
                              "aria-valuenow": yt,
                              tabIndex: 0,
                              style: { left: `${yt}%` },
                              onMouseDown: (N) => N.stopPropagation(),
                              onDoubleClick: (N) => N.stopPropagation(),
                              onPointerDown: Ht,
                              onPointerMove: Gt,
                              onPointerUp: ia,
                              onPointerCancel: ia,
                              onKeyDown: (N) => {
                                N.key === "ArrowLeft" ? (N.preventDefault(), G(Math.max(0, yt - 5))) : N.key === "ArrowRight" && (N.preventDefault(), G(Math.min(100, yt + 5)));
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
          X && x && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: yt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (N) => G(Number(N.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              yt,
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
                onClick: A,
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
                onClick: se,
                children: p ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Pa(m) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((N) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${H === N ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${N}`,
              onClick: () => W(N),
              children: N
            },
            N
          )) })
        ] })
      ]
    }
  );
}
const $o = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Jo({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: u, openSettings: g, focusPrompt: f }) {
  const [m, p] = d.useState(!1), [h, b] = d.useState([]), [y, x] = d.useState(""), k = d.useRef(null);
  d.useEffect(() => {
    f && k.current?.focus();
  }, [f]);
  const [E, R] = d.useState(5), [B, _] = d.useState("480p"), [S, O] = d.useState("16:9"), [se, A] = d.useState(!1), [re, D] = d.useState({}), [q, G] = d.useState(), [U, H] = d.useState(!1), [W, z] = d.useState(), ae = e.modelPoolConfig ?? Ai, w = d.useMemo(() => Pi(ae.customFalEndpoints).filter((V) => V.modality === "video" && ae.enabledModelIds.includes(V.modelId)), [ae]), ee = n?.id ?? "new-shot", Y = d.useMemo(() => {
    const V = h.filter((ge) => w.some((Rt) => Rt.modelId === ge)), Q = (ge) => re[ge]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ee,
      prompt: y.trim(),
      endpointIds: (V.length ? V : w.slice(0, 1).map((ge) => ge.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: E,
      resolution: B,
      aspectRatio: S,
      audio: se,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: Q("referenceImageUrls"),
      referenceVideoUrls: Q("referenceVideoUrls"),
      referenceAudioUrls: Q("referenceAudioUrls")
    };
  }, [y, w, h, m, ee, e.id, E, B, S, se, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !Y.prompt || !Y.endpointIds.length || !Y.durationSec || Y.durationSec < 2 || Y.durationSec > 45) return;
    let V = !0;
    const Q = setTimeout(() => {
      i(Y).then((ge) => {
        V && G({ request: Y, quote: ge });
      }).catch(() => {
        V && G({ request: Y, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      V = !1, clearTimeout(Q);
    };
  }, [a, s, i, Y, e.costLedger, e.budgetGuard]);
  const me = q?.request === Y ? q.quote : void 0, le = me?.ok ? me.reservedCostUsd : me?.estimatedCostUsd, fe = e.tracks.filter((V) => V.kind === "take-candidates").flatMap((V) => V.clips.flatMap((Q) => Q.takes.filter((ge) => ge.mediaRef.metadata?.gatewayProviderId === "fal").map((ge) => ({ carrier: Q, take: ge })))), Ye = async () => {
    if (!(U || !me?.ok)) {
      H(!0), z(void 0);
      try {
        z(await o({ ...Y, confirmedMaxCostUsd: me.reservedCostUsd }));
      } catch {
        z({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        H(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: k, value: y, maxLength: 4e3, disabled: U, onChange: (V) => x(V.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: U, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (V) => p(V.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...Y.endpointIds] : Y.endpointIds[0] ?? "",
            onChange: (V) => b(Array.from(V.target.selectedOptions, (Q) => Q.value).slice(0, 3)),
            children: [
              !w.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              w.map((V) => /* @__PURE__ */ t.jsx("option", { value: V.modelId, children: V.displayName }, V.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: E, onChange: (V) => R(Number(V.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: B, onChange: (V) => _(ss.parse(V.target.value)), children: ss.options.map((V) => /* @__PURE__ */ t.jsx("option", { children: V }, V)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: S, onChange: (V) => O(is.parse(V.target.value)), children: is.options.map((V) => /* @__PURE__ */ t.jsx("option", { children: V }, V)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: se, onChange: (V) => A(V.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        $o.map(([V, Q]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          Q,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: re[V] ?? "",
              placeholder: V.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ge) => D({ ...re, [V]: ge.target.value })
            }
          )
        ] }, V))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        le !== void 0 && `预占 $${le.toFixed(2)} · `,
        me?.ok ? "预算充足" : me?.messageZh ?? "填写生成参数后显示预算与费用。",
        me?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ye(), disabled: !me?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (U || W) && /* @__PURE__ */ t.jsx("p", { role: "status", children: U ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((V) => !V.ok).map((V) => /* @__PURE__ */ t.jsxs("small", { children: [
      V.endpointId,
      "：",
      V.errorMessage ?? "生成失败"
    ] }, V.endpointId)),
    fe.map(({ carrier: V, take: Q }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: Q.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => u(V.id, Q.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(Q.id), children: "采用到主轨 V1" })
    ] }, Q.id))
  ] });
}
export {
  Vo as A,
  Wo as B,
  Jo as F,
  qo as M,
  eo as N,
  Go as P,
  Bo as S,
  io as V,
  Oo as a,
  un as b,
  ir as c,
  Ho as d,
  ds as e,
  Lo as f,
  Xa as g,
  Zo as h,
  cr as i,
  Bs as j,
  Xo as k,
  Uo as l,
  zo as m,
  Ko as n,
  so as o,
  Ao as p,
  Mo as q,
  ls as r,
  $s as s,
  Po as u
};
