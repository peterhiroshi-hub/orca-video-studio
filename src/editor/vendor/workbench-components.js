/* Bundled offline from IcestoneTech/video-studio-core@2b63e009d951abbba756c12be739a3e3306931fa (@ovs/workbench-ui) */
import { r as d, j as e } from "./react-vendor.js";
import { Y as Ia, B as le, Z as Xa, y as sn, o as Us, u as Vs, createRationalTime as kt, D as bs, w as Pa, _ as Qt, $ as qs, a0 as Ks, createTimeRange as Rn, a1 as Oa, a2 as An, a3 as Pn, a4 as Xs, a5 as Gs, a6 as Js, a7 as Ys, a8 as On, a9 as Qs, BROADCAST_MENTION_ALIASES as ei, aa as ti, ab as ai, ac as ni, isBuiltinDirectorSkillId as Ln, ad as si, z as zt, E as Bn, ae as ii, af as ri, ag as oi, getMathExplainerTemplate as zn, e as li, d as ci, ah as di, ai as ui, H as Hn, i as Wn } from "./core-schema.js";
import { A as mi, s as hi, C as pi, a as fi, b as bi, c as gi, M as vi } from "./workbench-modals.js";
import { c as xi, a as yi, e as gs, N as Ni, r as Ga, C as ki, b as Ja, W as wi, p as Ci, d as Mi, g as Si, f as ji, h as Ii, i as Aa, j as Ti, k as $i, l as _i, m as Zn, n as Ei } from "./ovs-engines.js";
const Di = xi();
function La(t) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...t, ...Di])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function Un(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: gs(t) };
  } catch (n) {
    return n instanceof Ni ? {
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
function Vn() {
  return new wi();
}
function no(t) {
  return Ci(t);
}
function vs(t, n, a) {
  const s = t ? n?.[t] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function rn(t, n, a) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const s = yi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const l = o.createImageData(n, a);
  l.data.set(s.data), o.putImageData(l, 0, 0);
  const p = n * 0.075, g = n - 2 * p, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(p, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Ia(t.timelineStart)} · ${le(t.sourceRange.duration).toFixed(2)}s`, p, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const m = u.length - 1, b = u[m] + h;
    if (o.measureText(b).width <= g) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(h).width <= g) u.push(h.trimStart());
    else {
      let k = u[m].trimEnd();
      for (; k.includes(" ") && o.measureText(k + "…").width > g; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(k || b.trimEnd()), ($) => $.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > g; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((h, m) => o.fillText(h, p, a * (0.25 + m * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", p, a * (0.26 + u.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function qn(t) {
  const n = t.width ?? 320, a = t.height ?? 180, s = t.transitionBlend, i = vs(t.activeClip?.id, t.decodedFrames, s), o = i ? void 0 : rn(t.activeClip, n, a);
  if (o) {
    const g = { graph: t.graph, sourceFrame: o, luts: La(t.luts) };
    return t.renderer?.renderFrame(g) ?? Ga(g, t.capability);
  }
  if (!i)
    return {
      frame: Ja(n, a, [10, 14, 24, 255]),
      plan: gs(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? ki,
      renderTimeMs: 0
    };
  const { source: l } = i, p = La(t.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : Ja(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : Ja(n, a, [10, 14, 24, 255]), u = t.graph.nodes.find((m) => m.kind === "output"), h = u ? t.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
    if (u && h) {
      const m = {
        id: `${t.graph.id}_tr`,
        name: `${t.graph.name} (Transition)`,
        nodes: [
          ...t.graph.nodes,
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
          ...t.graph.edges.filter((b) => b.id !== h.id),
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
            toNodeId: u.id,
            toPort: h.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: m,
        sourceFrame: g,
        secondarySources: { secondary: f },
        luts: p
      }) : Ga(
        {
          graph: m,
          sourceFrame: g,
          secondarySources: { secondary: f },
          luts: p
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: l,
    luts: p
  }) : Ga(
    {
      graph: t.graph,
      sourceFrame: l,
      luts: p
    },
    t.capability
  );
}
function xs(t) {
  return sn(t.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function so(t, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let p = !0;
    const g = sn(t.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (u) => {
      if (u.mediaRef.kind === "missing") f.add(u.id);
      else try {
        await n(u.mediaRef.uri);
      } catch {
        f.add(u.id);
      }
    })).then(() => {
      p && s({ project: t, ids: f });
    }), () => {
      p = !1;
    };
  }, [t, n]);
  const { video: i, all: o } = sn(t.tracks), l = n && a?.project === t ? o.filter((p) => a.ids.has(p.id)) : xs(t);
  return {
    pending: !!n && a?.project !== t,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const io = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let mn = null;
function hn(t, n = {}) {
  const a = n.videoCodec ?? "h264_videotoolbox", s = n.container ?? (a === "prores_ks" ? "mov" : "mp4");
  return {
    container: s,
    videoCodec: a,
    audioCodec: n.audioCodec ?? (a === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? t.settings.width,
    height: n.height ?? t.settings.height,
    fps: n.fps ?? t.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (a === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${t.id}-rev${t.revision}.${s}`
  };
}
function Fi(t, n, a) {
  const s = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, l = i.reduce(
    (h, m) => h + m.clips.length,
    0
  ), p = t.tracks.reduce((h, m) => h + m.clips.length, 0);
  if (n === "otio") {
    const h = Kn(t, "otio", a);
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
          manifest: h,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: p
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
        { label: "Tracks", value: String(t.tracks.length) },
        { label: "Clips", value: String(p) },
        { label: "Schema", value: `OTIO ${h.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = Kn(t, "fcpxml", a);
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
          manifest: h,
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
  const g = hn(t, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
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
function Ya(t, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : mn;
  if (!s)
    return Fi(t, n, a);
  const i = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const h = s.serializeProjectToOtio(t, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), m = s.validateOtioDocument(h.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: m.valid,
      validationIssues: m.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(m.summary.trackCount) },
        { label: "Clips", value: String(m.summary.clipCount) },
        { label: "Gaps", value: String(m.summary.gapCount) },
        { label: "Markers", value: String(m.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = s.exportProjectToFcpxml(t, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), m = s.validateFcpxmlDocument(
      h.xml,
      t
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: h.xml,
      validationValid: m.valid,
      validationIssues: m.issues.map((b) => `${b.path}: ${b.message}`),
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
  const o = s.createDefaultLocalRenderSpec(
    t,
    a.localRender
  ), l = a.outputDir ?? ".work/renders";
  let p = a.overlayAssets;
  if (!p && a.captureOverlayAssets) {
    const h = a.captureOverlayAssets(t, o, { outputDir: l });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (p = h);
  }
  const g = p !== void 0 && Object.keys(p).length > 0, f = s.planFfmpegRender(t, o, {
    outputDir: l,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: p } : {},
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
async function ro(t, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Ya(t, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : mn, i = s ? s.createDefaultLocalRenderSpec(t, a.localRender) : hn(t, a.localRender), o = a.outputDir ?? ".work/renders", p = {
      ...await a.captureOverlayAssets(t, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Ya(t, n, {
      ...a,
      overlayAssets: p
    });
  }
  return Ya(t, n, a);
}
function Kn(t, n, a = {}) {
  const s = a.id ?? `exp_${n}_${t.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Xa.parse({
      id: s,
      projectId: t.id,
      projectRevision: t.revision,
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
    return Xa.parse({
      id: s,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: a.fcpxml?.version ?? "1.10",
        targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const o = a.provider !== void 0 ? a.provider : mn, l = o ? o.createDefaultLocalRenderSpec(t, a.localRender) : hn(t, a.localRender);
  return Xa.parse({
    id: s,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const da = 0.25, ua = 8, Qa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ri(t, n) {
  const a = Pa(t), s = Pa(n);
  return a.num === s.num && a.den === s.den;
}
function on(t, n) {
  return Ri(t.rate, n) ? { value: t.value, rate: n } : bs(t, n, "nearest");
}
function oo(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const a = n.clips.find((s) => s.id === t.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Bt(t, n) {
  return on(t.sourceRange.duration, n).value;
}
function Ai(t, n = 15) {
  const a = t.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of t.tracks)
    for (const l of o.clips) {
      const p = l.timelineStart.value + Bt(l, a);
      p > i && (i = p);
    }
  return Math.max(s, i);
}
function Xn(t, n) {
  if (n === "in")
    return Qa.find((s) => s > t + 1e-6) ?? ua;
  for (let a = Qa.length - 1; a >= 0; a--) {
    const s = Qa[a];
    if (s < t - 1e-6)
      return s;
  }
  return da;
}
function Pi(t) {
  const n = t.settings.fps, a = [];
  for (const s of t.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = on(i.time, n);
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
        const o = on(i.sourceRange.duration, n);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || Us(l.time, o) > 0) continue;
          const p = Vs(i.timelineStart, l.time, n);
          p.value >= 0 && a.push({
            id: l.id,
            frame: p.value,
            time: p,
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
function Oi(t, n, a) {
  const s = Math.max(0, Math.floor(t)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), l = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, p = Math.max(1, Math.round(o * l)), g = [4, 5, 3, 2].find(
    (m) => p >= m && p % m === 0
  ), f = g ?? (p >= 4 ? 4 : Math.max(1, p)), u = [];
  let h = -1;
  for (let m = 0; m <= s; m += p) {
    m !== h && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: Ia(kt(m, n)),
      isMajor: !0
    }), h = m);
    for (let b = 1; b < f; b += 1) {
      const k = g ? m + p / g * b : m + Math.round(p * b / f);
      k <= h || k >= m + p || k > s || (u.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), h = k);
    }
  }
  return u;
}
function Li(t, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < t.length; o++)
    a ^= t.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const l = (a >>> 0) % 1e3 / 1e3, p = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * l + 0.3 * p);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const Bi = 220, Gn = 750, Jn = 864e5, Yn = 9e4, Qn = [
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
], en = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function pn(t) {
  let n = 2166136261;
  for (let a = 0; a < t.length; a++)
    n ^= t.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function zi(t) {
  const n = Date.parse(t.createdAtIso), a = t.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function ys(t, n) {
  return t < n ? -1 : t > n ? 1 : 0;
}
function Ns(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function Hi(t, n) {
  if (Ns(t)) return t;
  const a = `${t} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Qn[pn(t) % Qn.length];
}
function es(t) {
  return Ns(t) ? Qt[t].colorHex : ma[pn(t) % ma.length];
}
const Wi = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Zi = {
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
}, Ui = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Vi = /* @__PURE__ */ new Set([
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
function qi(t, n) {
  const a = t?.trim().toLowerCase();
  if (!a || Vi.has(a))
    return null;
  const s = n ? Wi.exec(n) : null, i = s ? s[1] : null, o = Zi[a];
  if (o)
    return i ?? o;
  if (!Ui.has(a))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function ln(t, n = 12) {
  const a = t.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Ki(t, n, a) {
  const s = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, i = (t ?? "").replace(/\s+/g, " ").trim();
  if (i && /[\u4e00-\u9fff]/.test(i)) {
    const o = i.split(/[。；;\n]/)[0]?.trim() || i;
    return ln(o, 16);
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
function Xi(t) {
  if (t.length <= 1) return [...t];
  const n = [...t].sort((o, l) => ys(o.botId, l.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const l = pn(o.botId) % ma.length;
    let p = o.colorHex;
    for (let g = 0; g < ma.length; g++) {
      const f = ma[(l + g) % ma.length];
      if (!a.has(f)) {
        p = f;
        break;
      }
    }
    a.add(p), s.set(o.botId, p);
  }
  return t.map((o) => {
    const l = s.get(o.botId) ?? o.colorHex;
    return l === o.colorHex ? o : { ...o, colorHex: l };
  });
}
function Gi(t) {
  return t.length <= 16 ? t : `${t.slice(0, 8)}…${t.slice(-6)}`;
}
function Ji(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return t.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Gi(a.botId)}`
  });
}
function Sa(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  t.forEach((s, i) => {
    const o = n.get(s.targetAnchor) ?? [];
    o.push(i), n.set(s.targetAnchor, o);
  });
  const a = t.map((s) => s);
  for (const s of n.values()) {
    if (s.length < 2) continue;
    s.sort(
      (o, l) => ys(t[o].botId, t[l].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const l = t[s[o]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let p = o + 1; p < s.length; p++) {
        const g = t[s[p]].relativeOffset;
        if (!g || Math.abs(l.x - g.x) < 0.16 && Math.abs(l.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, l) => {
      const p = en[l % en.length], g = Math.floor(l / en.length), f = Math.min(0.92, Math.max(0.08, p.x + g * 0.04)), u = Math.min(0.88, Math.max(0.12, p.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ji(Xi(a));
}
const Yi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function cn(t, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, t))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Qi(t, n, a, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return cn(360 + n * 110 + o * 80, 555 + l * 24, a, s);
  const p = Yi[t] ?? { x: 480 + n * 90, y: 260 };
  return cn(p.x + (o - 0.5) * 90, p.y + (l - 0.5) * 40, a, s);
}
function er(t, n, a, s, i) {
  if (t && typeof t.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const p = t.getBoundingClientRect(), g = l.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, h = g.left - p.left + g.width * f, m = g.top - p.top + g.height * u;
        return cn(h, m, s, i);
      }
    }
  }
  return Qi(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function ks(t, n) {
  if (t.status === "idle")
    return !1;
  const a = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - a <= s;
}
function tr(t, n, a) {
  const s = Sa(
    t.filter((f) => ks(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, p = Math.max(24, l - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: h, y: m } = er(n, u, f, o, l);
    for (let b = 0; b < 6 && g.some(
      ($) => Math.abs($.point.x - h) < 156 && Math.abs($.point.y - m) < 42
    ); b++) {
      const y = h + 164;
      y <= Math.max(40, o - 200) ? h = y : (h = Math.max(12, h - 164), m = Math.min(p, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: u, point: { x: h, y: m } });
  }
  return g;
}
function lo(t, n) {
  const a = t ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Sa(a);
  if (a.length === 0) return Sa(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Sa(Array.from(i.values()));
}
function ar(t) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of t) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function co(t, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(t.tracks.map((h) => [h.id, h])), l = /* @__PURE__ */ new Map();
  for (const h of t.tracks)
    for (const m of h.clips)
      l.set(m.id, m);
  const p = ar(n.tracks);
  for (const h of n.tracks) {
    const m = o.get(h.id), b = p.get(h.id) ?? "V1", k = `track:${b}`;
    m || (s[h.id] = i++, h.clips.length === 0 && a.push({
      targetId: h.id,
      targetAnchor: k,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of h.clips) {
      const $ = l.get(y.id);
      if (h.kind === "subtitle") {
        const A = new Map(
          ($?.subtitleCues ?? []).map((M) => [M.id, M])
        );
        for (const M of y.subtitleCues) {
          const W = A.get(M.id);
          (!$ || !W || M.text !== W.text || JSON.stringify(M.range) !== JSON.stringify(W.range)) && (s[M.id] = i++, a.push({
            targetId: M.id,
            targetAnchor: `clip:${M.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!$) {
        s[y.id] = i++;
        const A = ln(y.name, 10);
        h.kind === "audio" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${A}`
        }) : h.kind === "take-candidates" ? a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${A}`
        }) : a.push({
          targetId: y.id,
          targetAnchor: `clip:${y.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${A}`
        });
        continue;
      }
      const L = JSON.stringify(y.transitionIn) !== JSON.stringify($.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify($.transitionOut), K = JSON.stringify(y.motion3D) !== JSON.stringify($.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify($.metadata?.commercialMotion), G = JSON.stringify(y.timelineStart) !== JSON.stringify($.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify($.sourceRange);
      (L || K || G) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: L || K ? "edit-export-bot" : "director-bot",
        actionBubbleZh: L ? "添加转场动效" : K ? "应用动效参数" : `调整 ${ln(y.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const h of t.nodeGraphs)
    for (const m of h.nodes)
      (m.kind === "color_grade" || m.kind === "lut_3d") && g.set(`${h.id}:${m.id}`, m.params);
  let f = !1, u = "更新调色";
  for (const h of n.nodeGraphs)
    for (const m of h.nodes) {
      if (m.kind !== "color_grade" && m.kind !== "lut_3d") continue;
      const b = g.get(`${h.id}:${m.id}`);
      if (JSON.stringify(b) !== JSON.stringify(m.params) && (f = !0, m.kind === "color_grade")) {
        const k = Number(m.params.temperature ?? 0), y = Number(b?.temperature ?? 0);
        k > y ? u = "应用暖色调" : k < y ? u = "应用冷色调" : u = "调整调色参数";
      }
    }
  return f && (s["zone:pro_inspector"] = i++, a.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: u
  })), n.audioMixSpec && JSON.stringify(t.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && a.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), a.length === 0 ? null : { steps: a, enteringTargets: s };
}
function ts(t, n, a, s) {
  const i = s?.find((l) => l.botId === t)?.displayName, o = (a || i || "").trim();
  return o && o !== t ? o : Qt[n].displayNameZh;
}
class uo {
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
    const a = n.phase === "stepping" ? Bi : Gn;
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
    for (const [l, p] of a.entries()) {
      const g = s.get(l);
      if (g && g.state !== "working") continue;
      const f = p.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = p.turnTrace?.activitySteps ?? [], h = p.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((R) => R.kind === "tool" && R.state === "running"), b = [...h].reverse().find((R) => R.status === "running");
      if (!m && !b) continue;
      const k = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, $ = qi(k, y);
      if (!$) continue;
      const L = zi(p);
      if (L === void 0) continue;
      const K = Math.min(L, n);
      if (!g && n - K > Yn) continue;
      const G = i.get(l), A = G ? `${G.role ?? ""} ${G.displayName}` : void 0, M = Hi(l, A), W = g?.state === "working";
      o.push({
        botId: l,
        role: M,
        displayNameZh: ts(
          l,
          M,
          p.senderName,
          this.discoveredBots
        ),
        colorHex: es(l),
        status: "working",
        targetAnchor: $,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ki(y, M, k),
        updatedAtIso: W ? new Date(n).toISOString() : new Date(K).toISOString(),
        ttlMs: W ? Jn : Yn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", l = a.actor?.botId, p = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let h = 0; h <= a.stepIndex; h++) {
      const m = a.steps[h];
      f.set(m.role, m);
    }
    const u = [];
    for (const [h, m] of f.entries()) {
      const b = !!l && l !== "bot" && (h === g || f.size === 1), k = b ? l : h, y = ts(
        k,
        h,
        b ? a.actor?.displayName : void 0,
        p
      );
      u.push({
        botId: k,
        role: h,
        displayNameZh: y,
        colorHex: es(k),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? Gn : Jn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const l = Sa(Array.from(o.values())), p = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(p);
    this.cachedPresence = l, this.cachedEnteringTargets = p, a && g && this.onChange();
  }
}
const ws = "ovs.workbench.layout.v1", Cs = 356, Jt = 304, nr = 580, Ms = 312, Yt = 240, sr = 540, Ss = 260, tn = 168, ir = 52, ja = 8, js = 42, rr = 360, or = 260, lr = 300, Is = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ct(t, n, a) {
  const s = Math.max(n, a), i = Math.round(t);
  return Math.max(n, Math.min(s, i));
}
function Ts(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function cr(t, n, a) {
  const s = (n ? ja : 0) + (a ? ja : 0), l = (n ? Jt : 0) + (a ? Yt : js) + s, p = Math.min(
    rr,
    Math.max(or, t - l)
  );
  return t < 480 ? Math.min(p, Math.max(180, Math.floor(t * 0.45))) : p;
}
function an(t, n, a, s) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, l = s?.leftHubActive ?? !0, p = s?.rightDrawerOpen ?? !0, g = (l ? ja : 0) + (p ? ja : 0), f = cr(
    i,
    l,
    p
  ), u = Math.max(
    180,
    Math.min(nr, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(sr, Math.floor(i * 0.4))
  );
  let m, b, k, y, $, L;
  if (l && p) {
    const ae = Math.max(
      0,
      Math.floor(i - g - f)
    ), Y = Math.min(Jt, u), he = Math.min(Yt, h);
    m = ct(a.leftHubWidth, Y, u), b = ct(
      a.rightDrawerWidth,
      he,
      h
    );
    let H = m + b - ae;
    if (H > 0) {
      const E = Math.max(0, b - he), B = Math.min(H, E);
      b -= B, H -= B;
    }
    if (H > 0) {
      const E = Math.max(0, m - Y), B = Math.min(H, E);
      m -= B, H -= B;
    }
    if (H > 0) {
      const E = Math.min(H, Math.max(0, b - 160));
      b -= E, H -= E;
    }
    if (H > 0) {
      const E = Math.min(H, Math.max(0, m - 180));
      m -= E, H -= E;
    }
    if (H > 0) {
      const E = Math.min(H, b);
      b -= E, H -= E, m = Math.max(0, m - H);
    }
    const ie = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), N = Math.max(
      0,
      Math.floor(i - m - g - f)
    );
    y = Math.max(m, Math.min(u, ie)), k = Math.min(Jt, y), L = Math.max(b, Math.min(h, N)), $ = Math.min(Yt, L);
  } else if (l) {
    const ae = Math.max(
      0,
      Math.floor(
        i - js - g - f
      )
    );
    y = Math.max(
      Math.min(Jt, ae),
      Math.min(u, ae)
    ), k = Math.min(Jt, y), m = ct(a.leftHubWidth, k, y), L = h, $ = Math.min(Yt, L), b = ct(a.rightDrawerWidth, $, L);
  } else if (p) {
    const ae = Math.max(
      0,
      Math.floor(i - g - f)
    );
    L = Math.max(
      Math.min(Yt, ae),
      Math.min(h, ae)
    ), $ = Math.min(Yt, L), b = ct(a.rightDrawerWidth, $, L), y = u, k = Math.min(Jt, y), m = ct(a.leftHubWidth, k, y);
  } else
    y = u, k = Math.min(Jt, y), m = ct(a.leftHubWidth, k, y), L = h, $ = Math.min(Yt, L), b = ct(a.rightDrawerWidth, $, L);
  const K = ir + ja, G = Math.max(
    0,
    Math.floor(o - K - tn)
  ), A = Math.min(
    lr,
    G
  ), M = Math.max(
    tn,
    Math.floor(o - K - A)
  ), W = Math.min(tn, M), R = ct(
    a.timelineHeight,
    W,
    M
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: R,
    bounds: {
      leftMin: k,
      leftMax: y,
      rightMin: $,
      rightMax: L,
      timelineMin: W,
      timelineMax: M
    }
  };
}
function dr() {
  const t = {
    leftHubWidth: Cs,
    rightDrawerWidth: Ms,
    timelineHeight: Ss,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(ws);
    if (!n) return t;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return t;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : t.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : t.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : t.timelineHeight, p = Ts(s.trackDensity) ? s.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: l,
      trackDensity: p
    };
  } catch {
    return t;
  }
}
function ur(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        ws,
        JSON.stringify({
          leftHubWidth: t.leftHubWidth,
          rightDrawerWidth: t.rightDrawerWidth,
          timelineHeight: t.timelineHeight,
          trackDensity: t.trackDensity
        })
      );
    } catch {
    }
}
function as() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function mo(t, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => dr()
  ), [l, p] = d.useState(() => as()), [g, f] = d.useState("none"), [u, h] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const B = () => {
      const V = t.current?.getBoundingClientRect(), ce = as(), ee = V && Number.isFinite(V.width) && V.width > 0 ? Math.round(V.width) : ce.width, ge = V && Number.isFinite(V.height) && V.height > 0 ? Math.round(V.height) : ce.height;
      p(
        (de) => de.width === ee && de.height === ge ? de : { width: ee, height: ge }
      );
    };
    B(), window.addEventListener("resize", B);
    let D = null;
    return typeof ResizeObserver < "u" && t.current && (D = new ResizeObserver((U) => {
      const V = U[0];
      if (!V) return;
      const { width: ce, height: ee } = V.contentRect;
      if (ce > 0 && ee > 0) {
        const ge = Math.round(ce), de = Math.round(ee);
        p(
          ($e) => $e.width === ge && $e.height === de ? $e : { width: ge, height: de }
        );
      }
    }), D.observe(t.current)), () => {
      window.removeEventListener("resize", B), D?.disconnect();
    };
  }, [t]);
  const m = d.useMemo(
    () => an(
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
  ), { bounds: b, leftHubWidth: k, rightDrawerWidth: y, timelineHeight: $ } = m, L = i.trackDensity, K = Is[L], G = d.useCallback(
    (B) => {
      o((D) => {
        const U = B(D);
        return ur(U), U;
      });
    },
    []
  ), A = d.useCallback(
    (B) => {
      Number.isFinite(B) && G((D) => {
        const U = an(
          l.width,
          l.height,
          {
            leftHubWidth: D.leftHubWidth,
            rightDrawerWidth: D.rightDrawerWidth,
            timelineHeight: D.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), V = ct(
          B,
          U.bounds.leftMin,
          U.bounds.leftMax
        ), ce = a && s && D.rightDrawerWidth > U.rightDrawerWidth ? U.rightDrawerWidth : D.rightDrawerWidth;
        return D.leftHubWidth === V && D.rightDrawerWidth === ce ? D : { ...D, leftHubWidth: V, rightDrawerWidth: ce };
      });
    },
    [l.width, l.height, a, s, G]
  ), M = d.useCallback(() => {
    A(Cs);
  }, [A]), W = d.useCallback(
    (B) => {
      Number.isFinite(B) && G((D) => {
        const U = an(
          l.width,
          l.height,
          {
            leftHubWidth: D.leftHubWidth,
            rightDrawerWidth: D.rightDrawerWidth,
            timelineHeight: D.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), V = ct(
          B,
          U.bounds.rightMin,
          U.bounds.rightMax
        ), ce = a && s && D.leftHubWidth > U.leftHubWidth ? U.leftHubWidth : D.leftHubWidth;
        return D.rightDrawerWidth === V && D.leftHubWidth === ce ? D : { ...D, leftHubWidth: ce, rightDrawerWidth: V };
      });
    },
    [l.width, l.height, a, s, G]
  ), R = d.useCallback(() => {
    W(Ms);
  }, [W]), ae = d.useCallback(
    (B) => {
      if (!Number.isFinite(B)) return;
      const D = ct(
        B,
        b.timelineMin,
        b.timelineMax
      );
      G(
        (U) => U.timelineHeight === D ? U : { ...U, timelineHeight: D }
      );
    },
    [b.timelineMin, b.timelineMax, G]
  ), Y = d.useCallback(() => {
    const B = ct(
      Ss,
      b.timelineMin,
      b.timelineMax
    );
    G((D) => ({ ...D, timelineHeight: B }));
  }, [b.timelineMin, b.timelineMax, G]), he = d.useCallback(
    (B) => {
      Ts(B) && G(
        (D) => D.trackDensity === B ? D : { ...D, trackDensity: B }
      );
    },
    [G]
  ), H = d.useCallback(() => {
    f((B) => B === "preview" ? "none" : "preview");
  }, []), ie = d.useCallback(() => {
    f((B) => B === "timeline" ? "none" : "timeline");
  }, []), N = d.useCallback(() => {
    f("none");
  }, []), E = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${$}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [k, y, $, K]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: y,
    timelineHeight: $,
    trackDensity: L,
    trackRowHeight: K,
    bounds: b,
    expandedZone: g,
    isResizing: u,
    layoutStyle: E,
    setLeftHubWidth: A,
    resetLeftHubWidth: M,
    setRightDrawerWidth: W,
    resetRightDrawerWidth: R,
    setTimelineHeight: ae,
    resetTimelineHeight: Y,
    setTrackDensity: he,
    toggleExpandPreview: H,
    toggleExpandTimeline: ie,
    restoreExpandedZone: N,
    setIsResizing: h
  };
}
const mr = 16;
function ho({
  testId: t,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: l = !1,
  stepPx: p = mr,
  title: g,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: h,
  onReset: m
}) {
  const [b, k] = d.useState(!1), y = d.useRef(null), $ = d.useRef(null), L = d.useRef({
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: h
  });
  L.current = {
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: h
  };
  const K = d.useCallback(() => {
    const M = y.current;
    if (M) {
      if (y.current = null, $.current = null, M.cleanup(), M.captureElement && typeof M.captureElement.releasePointerCapture == "function")
        try {
          M.captureElement.releasePointerCapture(M.pointerId);
        } catch {
        }
      k(!1), L.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    K();
  }, [K]);
  const G = (M) => {
    if (typeof M.button == "number" && M.button !== 0) return;
    M.preventDefault(), M.stopPropagation(), K();
    const W = M.currentTarget, R = M.pointerId;
    if ($.current = R, typeof W.setPointerCapture == "function")
      try {
        W.setPointerCapture(R);
      } catch {
      }
    const ae = n === "vertical" ? M.clientX : M.clientY, Y = s, he = (ie) => {
      const N = ie;
      if ($.current !== null && typeof N.pointerId == "number" && N.pointerId !== $.current)
        return;
      const E = L.current, B = E.orientation === "vertical" ? N.clientX : N.clientY;
      if (!Number.isFinite(B)) return;
      const D = B - ae, U = E.reverseDelta ? -D : D, V = Math.max(
        E.min,
        Math.min(Math.max(E.min, E.max), Math.round(Y + U))
      );
      E.onResize(V);
    }, H = (ie) => {
      ie.type !== "blur" && $.current !== null && typeof ie.pointerId == "number" && ie.pointerId !== $.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", he), window.addEventListener("pointerup", H), window.addEventListener("pointercancel", H), window.addEventListener("blur", H)), y.current = {
      startPos: ae,
      startValue: Y,
      pointerId: M.pointerId,
      captureElement: W,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", he), window.removeEventListener("pointerup", H), window.removeEventListener("pointercancel", H), window.removeEventListener("blur", H));
      }
    }, k(!0), f?.();
  }, A = (M) => {
    let W = 0;
    if (n === "vertical" ? M.key === "ArrowRight" ? W = 1 : M.key === "ArrowLeft" && (W = -1) : M.key === "ArrowDown" ? W = 1 : M.key === "ArrowUp" && (W = -1), W === 0) return;
    M.preventDefault();
    const R = (l ? -W : W) * p, ae = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + R))
    );
    u(ae);
  };
  return /* @__PURE__ */ e.jsx(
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
      "data-testid": t,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: G,
      onKeyDown: A,
      onDoubleClick: (M) => {
        M.preventDefault(), M.stopPropagation(), m();
      }
    }
  );
}
function hr(t, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function pr(t, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = a?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : l === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function fr(t, n) {
  const a = n?.status ?? "not_connected", s = n?.branch ? ` · ${n.branch}` : "", i = n?.pendingChangeSummary?.length ?? 0;
  switch (a) {
    case "bound_clean":
      return {
        label: `GitHub${s || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${s} · ${i}` : `GitHub${s || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
        dotClass: "dot-warn"
      };
    case "auth_required":
      return {
        label: t === "zh-CN" ? "GitHub · 需登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: t === "zh-CN" ? "GitHub · 同步中" : "GitHub · Syncing",
        dotClass: "dot-active"
      };
    case "error":
      return {
        label: t === "zh-CN" ? "GitHub · 异常" : "GitHub · Error",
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
function po({
  projectName: t,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: p,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: h = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: k,
  systemPopoverOpen: y,
  onRenameProject: $,
  onToggleOrcaPopover: L,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: G,
  onTogglePluginProposals: A,
  onOpenExportModal: M,
  onToggleLocale: W,
  onToggleSystemPopover: R
}) {
  const [ae, Y] = d.useState(!1), [he, H] = d.useState(t), ie = () => {
    Y(!1);
    const U = he.trim();
    U && U !== t ? $(U) : H(t);
  }, N = hr(g, p), E = pr(
    n,
    g,
    p,
    f,
    u,
    h
  ), B = fr(n, m), D = u + h;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ae ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: he,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (U) => H(U.target.value),
              onBlur: ie,
              onKeyDown: (U) => {
                U.key === "Enter" && ie(), U.key === "Escape" && (H(t), Y(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: n === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                H(t), Y(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        a === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${N}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  s ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${l ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": l,
              "aria-haspopup": "dialog",
              onClick: A,
              children: /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${D})` : `Proposals / Needs Me (${D})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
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
          /* @__PURE__ */ e.jsx(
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
          /* @__PURE__ */ e.jsxs(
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
              onClick: R,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${b ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": b,
              "aria-haspopup": "dialog",
              onClick: L,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${N}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: E })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${k ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": k,
              "aria-haspopup": "dialog",
              onClick: K,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${B.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: B.label })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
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
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": n === "zh-CN" ? "切换语言" : "Switch language",
              onClick: W,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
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
              onClick: R,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-ok", "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "⚙" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function fo({
  presence: t,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, l] = d.useState(
    () => s ?? Date.now()
  ), [p, g] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || t.length === 0) return;
    l(Date.now());
    const m = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [s, a, t]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const m = () => g((k) => k + 1);
    window.addEventListener("resize", m);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [t, a]);
  const h = d.useMemo(
    () => a ? [] : tr(t, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, f, n, p, a]
  );
  return a || h.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: h.map(({ bot: m, point: b }) => /* @__PURE__ */ e.jsxs(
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
            /* @__PURE__ */ e.jsx(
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
                children: /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "bot-cursor-pill",
                style: {
                  pointerEvents: "none",
                  background: m.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: m.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: m.actionBubbleZh })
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
const br = 8, Ca = 0.05, gr = 184;
function ns(t) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, t.onEndTransaction?.());
  }, i = (g) => {
    n && t.onMove(g);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", p), t.windowTarget.removeEventListener("pointercancel", l), t.windowTarget.removeEventListener("blur", l), t.windowTarget.removeEventListener("lostpointercapture", l), t.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (n) {
      n = !1, o();
      try {
        t.onAbort();
      } finally {
        s();
      }
    }
  }, p = () => {
    if (n) {
      n = !1, o();
      try {
        t.onCommit();
      } catch (g) {
        t.onCommitError?.(g);
      } finally {
        s();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", p), t.windowTarget.addEventListener("pointercancel", l), t.windowTarget.addEventListener("blur", l), t.windowTarget.addEventListener("lostpointercapture", l), t.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => n,
    dispose: () => {
      l();
    }
  };
}
function vr() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (n, a, s) => n === "Enter" ? t ? !1 : (t = !0, a(), !0) : n === "Escape" ? t ? !1 : (t = !0, s(), !0) : !1,
    handleExplicitSave: (n) => t ? !1 : (t = !0, n(), !0),
    handleBlur: (n, a) => t || n ? !1 : (t = !0, a(), !0)
  };
}
function xr(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function yr(t, n) {
  const a = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, s = /* @__PURE__ */ new Map();
  for (const i of t) {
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
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((p) => p.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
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
function Nr(t) {
  switch (t) {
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
function kr(t, n) {
  const a = Math.max(1, Bt(t, n)), i = Math.max(0, t.sourceRange.startTime.value) + a;
  if (t.mediaRef.availableRange) {
    const l = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function wr(t, n) {
  const a = t >= 0 ? "+" : "", s = (t / Math.max(1, n)).toFixed(2);
  return `${a}${t}f / ${a}${s}s`;
}
function ss(t) {
  switch (t) {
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
function bo({
  onImportMedia: t,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: l,
  botPresence: p,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: h = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: k,
  onScrubPlayhead: y,
  onSplitAtPlayhead: $,
  onSplitClipAtFrame: L,
  onMoveClip: K,
  onTrimClip: G,
  onRippleDeleteClip: A,
  onCloseTrackGaps: M,
  onSnapCutsToBeats: W,
  onToggleTrackSolo: R,
  onToggleTrackMute: ae,
  onToggleTrackLock: Y,
  onAddVideoTrack: he,
  onAddAudioTrack: H,
  onInsertMediaClip: ie,
  onUpsertSubtitleCue: N,
  onUndo: E,
  onRedo: B,
  onBeginTimelineTransaction: D,
  onEndTimelineTransaction: U,
  trackDensity: V,
  onChangeTrackDensity: ce,
  isExpanded: ee = !1,
  onToggleExpand: ge
}) {
  const [de, $e] = d.useState("select"), [ht, O] = d.useState(!0), [q, fe] = d.useState(1), [_t, Ht] = d.useState("standard"), Et = V ?? _t, ea = d.useCallback(
    (c) => {
      ce ? ce(c) : Ht(c);
    },
    [ce]
  ), at = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const C = Math.max(da, Math.min(ua, c)), w = Math.round(C / Ca) * Ca, j = Math.max(da, Math.min(ua, w));
    return Number(j.toFixed(2));
  }, []), [pt, Dt] = d.useState(!1), [_e, Ae] = d.useState(null), [Me, Xe] = d.useState(
    null
  ), [Be, ze] = d.useState(null), [Ge, Se] = d.useState(null), [ft, Ot] = d.useState(null), [wt, Ft] = d.useState(
    () => b ?? Date.now()
  ), Pe = d.useRef(null), bt = d.useRef(null), Ct = d.useRef(null), Ee = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), dt = d.useRef(null), nt = d.useRef(null), He = d.useRef(null);
  He.current = Be;
  const We = d.useRef(null);
  We.current = Ge;
  const re = d.useRef(
    vr()
  ), oe = d.useRef(null), Mt = d.useRef(null), xe = b ?? wt;
  d.useEffect(() => {
    if (b !== void 0 || p.length === 0) return;
    Ft(Date.now());
    const c = setInterval(() => {
      Ft(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, p]), d.useEffect(() => () => {
    oe.current?.dispose(), oe.current = null, dt.current && clearTimeout(dt.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
  }, []);
  const be = d.useCallback((c) => {
    Ot(c), dt.current && clearTimeout(dt.current), dt.current = setTimeout(() => {
      Ot(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      Mt.current = null;
      return;
    }
    m !== Mt.current && (Mt.current = m, be(m));
  }, [m, be]);
  const Q = s.settings.fps, Je = Ai(s, 15), ue = q < 1 ? Math.max(Je, Math.round(Je / q)) : Je, St = d.useMemo(
    () => i.reduce((c, C) => c + C.clips.length, 0),
    [i]
  ) === 0, gt = d.useMemo(
    () => yr(i, a),
    [i, a]
  ), vt = d.useMemo(() => Pi(s), [s]), Ze = d.useMemo(
    () => vt.filter((c) => c.isDownbeat).map((c) => c.frame),
    [vt]
  ), st = d.useMemo(
    () => qs(s),
    [s]
  ), Ye = d.useMemo(
    () => Oi(ue, Q, q),
    [ue, Q, q]
  ), Ue = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  Ee.current = { zoom: q, displayTotalFrames: ue, playheadPct: Ue };
  const ut = d.useCallback(
    (c, C) => {
      const w = c.getBoundingClientRect(), j = Pe.current?.getBoundingClientRect() ?? null, z = c.scrollLeft, Z = c.clientWidth > 0 ? c.clientWidth : w.width, P = j && j.width > 0 ? Math.max(0, j.left - w.left + z) : gr, T = j && j.width > 0 ? j.width : c.scrollWidth > P ? c.scrollWidth - P : Z > P ? Math.max(
        1,
        (C > 1 ? Z * C : Z) - P
      ) : 0, ne = c.scrollWidth > Z ? c.scrollWidth - Z : C > 1 && Z > 0 ? Math.max(0, Math.round(Z * C) - Z) : 0;
      return {
        scrollRect: w,
        rulerRect: j,
        oldScrollLeft: z,
        viewportWidth: Z,
        gutterWidth: P,
        trackWidth: T,
        maxScrollLeft: ne
      };
    },
    []
  ), Wt = d.useCallback(
    (c) => {
      const C = bt.current;
      if (!C) return;
      const w = Ee.current, j = ut(C, w.zoom);
      if (j.trackWidth <= 0) return;
      let z;
      if (typeof c == "number" && Number.isFinite(c))
        z = c;
      else {
        const ne = j.scrollRect.left + j.gutterWidth - j.oldScrollLeft + w.playheadPct / 100 * j.trackWidth, we = j.scrollRect.left + j.gutterWidth, tt = j.scrollRect.left + j.viewportWidth;
        ne >= we && ne <= tt ? z = ne : z = we + Math.max(0, tt - we) / 2;
      }
      const Z = z - j.scrollRect.left - j.gutterWidth, T = (j.oldScrollLeft + Z) / j.trackWidth * Math.max(1, w.displayTotalFrames);
      Ct.current = {
        anchorFrame: T,
        anchorViewportOffset: Z,
        gutterWidth: j.gutterWidth
      };
    },
    [ut]
  ), Rt = d.useCallback(
    (c, C) => {
      Ct.current || Wt(C), fe((w) => {
        const j = typeof c == "function" ? c(w) : c;
        return at(j);
      });
    },
    [Wt, at]
  );
  d.useLayoutEffect(() => {
    const c = Ct.current;
    if (!c) return;
    Ct.current = null;
    const C = bt.current;
    if (!C) return;
    const w = ut(C, q);
    if (w.trackWidth <= 0) return;
    const z = c.anchorFrame / Math.max(1, ue) * w.trackWidth - c.anchorViewportOffset, Z = Math.max(
      0,
      Math.min(w.maxScrollLeft, Math.round(z))
    );
    C.scrollLeft = Z;
  }, [q, ue, ut]), d.useEffect(() => {
    const c = bt.current;
    if (!c) return;
    const C = (w) => {
      if (!(w.ctrlKey || w.metaKey)) return;
      w.preventDefault();
      const j = w.deltaY < 0, z = j ? 1.2 : 1 / 1.2;
      Rt((Z) => {
        let P = at(Z * z);
        return j && P <= Z && Z < ua ? P = at(Z + Ca) : !j && P >= Z && Z > da && (P = at(Z - Ca)), P;
      }, w.clientX);
    };
    return c.addEventListener("wheel", C, { passive: !1 }), () => {
      c.removeEventListener("wheel", C);
    };
  }, [at, Rt]);
  const At = d.useCallback(
    (c) => {
      const C = c && c > 0 ? c : Pe.current?.getBoundingClientRect().width || 960, w = Math.max(1, ue / Math.max(1, Q));
      return Math.max(10, C / w);
    },
    [ue, Q]
  ), it = d.useCallback(
    (c) => {
      const C = [];
      for (const w of i)
        for (const j of w.clips) {
          if (c && j.id === c) continue;
          const z = j.timelineStart.value, Z = z + Bt(j, Q);
          C.push(z, Z);
        }
      return C;
    },
    [i, Q]
  ), mt = d.useCallback(
    (c, C) => Ks({
      rawFrame: c,
      snappingEnabled: ht,
      snapTolerancePx: br,
      zoomPxPerSec: At(C?.laneWidthPx),
      fps: Q,
      playheadFrame: C?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(C?.excludeClipId),
      downbeatFrames: Ze
    }),
    [
      ht,
      At,
      Q,
      o.value,
      it,
      Ze
    ]
  ), pe = d.useCallback(
    (c) => c ? i.find((C) => C.clips.some((w) => w.id === c)) ?? null : null,
    [i]
  ), je = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const w = gt.get(c.id)?.shortLabel ?? c.name;
      return be(
        a === "zh-CN" ? `「${w}」轨道已锁定，请先解锁后再编辑` : `Track "${w}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gt, be, a]
  ), Zt = d.useCallback(() => {
    if (!l) return;
    const c = pe(l);
    je(c) || $(l);
  }, [l, pe, je, $]), Ut = d.useCallback(() => {
    if (!l || !A) return;
    const c = pe(l);
    je(c) || (A(l), be(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    A,
    pe,
    je,
    be,
    a
  ]), pa = d.useCallback(() => {
    const c = pe(l), C = c && c.kind === "video" ? c : i.find((w) => w.kind === "video") ?? i[0];
    C && (je(C) || M(C.id));
  }, [l, pe, i, je, M]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (C) => {
      if (xr(C.target)) return;
      const w = C.key.toLowerCase();
      if ((C.metaKey || C.ctrlKey) && w === "b") {
        C.preventDefault(), Zt();
        return;
      }
      if (!(C.metaKey || C.ctrlKey || C.altKey)) {
        if (C.shiftKey && w === "z") {
          C.preventDefault(), fe(1);
          return;
        }
        if (w === "a" || w === "v") {
          C.preventDefault(), $e("select"), Ae(null);
          return;
        }
        if (w === "b") {
          C.preventDefault(), $e("blade");
          return;
        }
        if (w === "n") {
          C.preventDefault(), O((j) => !j);
          return;
        }
        (C.key === "Delete" || C.key === "Backspace") && l && A && (C.preventDefault(), Ut());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    Zt,
    Ut,
    l,
    A
  ]);
  const v = d.useCallback(
    (c, C) => {
      const w = Math.max(1, C.width), j = Math.min(1, Math.max(0, (c - C.left) / w)), z = Math.min(Je, Math.round(j * ue)), Z = mt(z, {
        excludePlayhead: !0,
        laneWidthPx: w
      });
      Xe(Z.guideFrame), y(kt(Z.frame, Q));
    },
    [Je, ue, mt, y, Q]
  ), F = (c) => {
    if (c.button !== 0) return;
    const C = Pe.current;
    if (!C) return;
    c.preventDefault(), oe.current?.dispose(), oe.current = null;
    let w = null;
    const j = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), w = null;
    }, z = () => {
      nt.current = null, !(w === null || !Pe.current) && (v(w, Pe.current.getBoundingClientRect()), w = null);
    }, Z = ns({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: D,
      onEndTransaction: () => {
        oe.current = null, U?.();
      },
      onMove: (P) => {
        w = P.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(z)) : z();
      },
      onCommit: () => {
        const P = w;
        j(), P !== null && Pe.current && v(P, Pe.current.getBoundingClientRect()), Xe(null);
      },
      onAbort: () => {
        j(), Xe(null);
      },
      onCommitError: (P) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", P);
      }
    });
    oe.current = Z;
    try {
      const P = C.getBoundingClientRect();
      v(c.clientX, P);
    } catch (P) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", P), Z.dispose();
    }
  }, X = (c, C, w, j) => {
    if (c.button !== 0 || de === "blade" && C === "move" || (c.stopPropagation(), je(w))) return;
    oe.current?.dispose(), oe.current = null;
    const Z = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), P = Math.max(1, Z?.width ?? 960), T = j.timelineStart.value, ne = Math.max(1, Bt(j, Q)), we = T + ne, tt = Math.max(0, j.sourceRange.startTime.value), Pt = kr(j, Q);
    let It = 0, Oe;
    if (w.kind === "video" || w.kind === "subtitle")
      for (const S of w.clips) {
        if (S.id === j.id) continue;
        const _ = S.timelineStart.value, me = _ + Bt(S, Q);
        me <= T && me > It && (It = me), _ >= we && (Oe === void 0 || _ < Oe) && (Oe = _);
      }
    k(j.id);
    const rt = {
      kind: C,
      clipId: j.id,
      sourceTrackId: w.id,
      sourceTrackKind: w.kind,
      startClientX: c.clientX,
      origStartFrame: T,
      origDurationFrames: ne,
      origSourceInFrame: tt,
      mediaDurationFrames: Pt,
      minNeighborStartFrame: It,
      maxNeighborEndFrame: Oe,
      laneWidthPx: P,
      currentStartFrame: T,
      currentDurationFrames: ne,
      targetTrackId: w.id,
      targetTrackKind: w.kind,
      deltaFrames: 0
    };
    ze(rt), He.current = rt;
    const Ie = (S) => {
      const _ = He.current;
      if (!_) return;
      const me = S.clientX - _.startClientX, Ce = Math.round(me / _.laneWidthPx * ue);
      if (_.kind === "move") {
        const Tt = Math.max(0, _.origStartFrame + Ce), $t = mt(Tt, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        });
        Xe($t.guideFrame);
        let ot = _.targetTrackId, Le = _.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ba = document.elementsFromPoint(
            S.clientX,
            S.clientY
          );
          for (const $a of Ba) {
            const fa = $a.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (fa) {
              const Kt = i.find((aa) => aa.id === fa);
              Kt && (ot = Kt.id, Le = Kt.kind);
              break;
            }
          }
        }
        const qt = {
          ..._,
          currentStartFrame: $t.frame,
          targetTrackId: ot,
          targetTrackKind: Le,
          deltaFrames: $t.frame - _.origStartFrame
        };
        He.current = qt, ze(qt);
      } else if (_.kind === "trim-in") {
        const Tt = _.origStartFrame + Ce, $t = mt(Tt, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        }), ot = Pn({
          edge: "in",
          currentStartFrame: _.origStartFrame,
          currentEndFrame: _.origStartFrame + _.origDurationFrames,
          currentSourceInFrame: _.origSourceInFrame,
          currentSourceOutFrame: _.origSourceInFrame + _.origDurationFrames,
          mediaDurationFrames: _.mediaDurationFrames,
          requestedFrame: $t.frame,
          fps: Q,
          minStartFrame: _.minNeighborStartFrame
        });
        Xe($t.snapped ? ot.clampedFrame : null);
        const Le = {
          ..._,
          currentStartFrame: ot.nextStartFrame,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextStartFrame - _.origStartFrame
        };
        He.current = Le, ze(Le);
      } else {
        const Tt = _.origStartFrame + _.origDurationFrames, $t = Tt + Ce, ot = mt($t, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        }), Le = Pn({
          edge: "out",
          currentStartFrame: _.origStartFrame,
          currentEndFrame: Tt,
          currentSourceInFrame: _.origSourceInFrame,
          currentSourceOutFrame: _.origSourceInFrame + _.origDurationFrames,
          mediaDurationFrames: _.mediaDurationFrames,
          requestedFrame: ot.frame,
          fps: Q,
          maxEndFrame: _.maxNeighborEndFrame
        });
        Xe(ot.snapped ? Le.clampedFrame : null);
        const qt = {
          ..._,
          currentDurationFrames: Le.nextEndFrame - Le.nextStartFrame,
          deltaFrames: Le.nextEndFrame - Tt
        };
        He.current = qt, ze(qt);
      }
    }, Te = ns({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: D,
      onEndTransaction: () => {
        oe.current = null, U?.();
      },
      onMove: Ie,
      onAbort: () => {
        He.current = null, ze(null), Xe(null);
      },
      onCommit: () => {
        const S = He.current;
        if (He.current = null, ze(null), Xe(null), !!S)
          if (S.kind === "move") {
            const _ = i.find(
              (me) => me.id === S.targetTrackId
            );
            _ && _.kind !== S.sourceTrackKind ? be(
              a === "zh-CN" ? `「${ss(S.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${S.sourceTrackKind} clip onto ${_.kind} track`
            ) : _ && _.locked ? je(_) : K && (S.currentStartFrame !== S.origStartFrame || S.targetTrackId !== S.sourceTrackId) && K(
              S.clipId,
              S.targetTrackId,
              kt(S.currentStartFrame, Q)
            );
          } else S.kind === "trim-in" && G ? S.deltaFrames !== 0 && G(
            S.clipId,
            "in",
            kt(S.deltaFrames, Q)
          ) : S.kind === "trim-out" && G && S.deltaFrames !== 0 && G(
            S.clipId,
            "out",
            kt(S.deltaFrames, Q)
          );
      },
      onCommitError: (S) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", S), be(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    oe.current = Te;
  }, se = (c, C) => {
    const w = C.timelineStart.value, j = Math.max(1, Bt(C, Q)), z = w + j, P = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let T;
    if (P && P.width > 0) {
      const tt = Math.min(
        1,
        Math.max(0, (c.clientX - P.left) / P.width)
      );
      T = Math.round(tt * ue);
    } else
      T = Math.round(w + j / 2);
    const ne = mt(T, {
      excludeClipId: C.id,
      laneWidthPx: P?.width
    }), we = An(Q);
    return j >= we * 2 ? Math.min(z - we, Math.max(w + we, ne.frame)) : Math.min(z - 1, Math.max(w + 1, ne.frame));
  }, ye = (c, C, w) => {
    if (de === "blade") {
      if (c.stopPropagation(), je(C)) return;
      const j = w.timelineStart.value, z = Math.max(1, Bt(w, Q)), Z = j + z, P = An(Q), T = _e && _e.clipId === w.id ? _e.frame : se(c, w);
      if (z < P * 2 || T - j < P || Z - T < P) {
        be(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${P} 帧` : `Cannot split: both resulting segments must be at least ${P} frames`
        ), Ae(null);
        return;
      }
      L ? L(w.id, T) : (y(kt(T, Q)), $(w.id)), Ae(null);
      return;
    }
    k(w.id);
  }, Ne = (c, C, w) => {
    if (!ie) return;
    const j = c.kind === "audio" ? "audio" : "video", z = C ? i.find((P) => P.id === C) : (() => {
      const P = i.filter((ne) => ne.kind === j);
      return P.find((ne) => !ne.locked) ?? P[0];
    })();
    if (!z) return;
    if (z.kind !== j) {
      be(
        a === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ss(z.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (je(z)) return;
    ie(z.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: w ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(Q * 4)),
      mode: "insert"
    });
    const Z = gt.get(z.id);
    be(
      a === "zh-CN" ? `已将素材插入到 ${Z?.shortLabel ?? z.name}` : `Inserted media onto ${Z?.shortLabel ?? z.name}`
    );
  }, ke = (c, C) => {
    c.preventDefault();
    const w = c.dataTransfer?.getData("application/x-ovs-media");
    if (w)
      try {
        const j = JSON.parse(w), z = c.currentTarget.getBoundingClientRect(), Z = z.width > 0 ? Math.min(1, Math.max(0, (c.clientX - z.left) / z.width)) : 0, P = Math.round(Z * ue);
        Ne(j, C.id, P);
      } catch {
      }
  }, De = d.useCallback(() => {
    const c = We.current;
    if (!c || !N) {
      We.current = null, Se(null);
      return;
    }
    const C = c.text.trim();
    if (!C) {
      We.current = null, Se(null);
      return;
    }
    const w = Math.max(0, Math.round(c.startFrame)), j = Math.max(w + 1, Math.round(c.endFrame));
    We.current = null, Se(null), N(c.trackId, c.clipId, {
      id: c.cueId,
      range: Rn(
        kt(w, Q),
        kt(j - w, Q)
      ),
      text: C
    });
  }, [N, Q]), jt = d.useCallback(() => {
    We.current = null, Se(null);
  }, []), Qe = (c) => {
    if (je(c) || !N) return;
    const C = c.clips[0];
    if (!C) return;
    const w = Math.max(0, o.value), j = Math.max(12, Math.round(Q * 2)), z = `cue_custom_${Date.now().toString(36).slice(-5)}`, Z = {
      id: z,
      range: Rn(
        kt(w, Q),
        kt(j, Q)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    N(c.id, C.id, Z), re.current.open();
    const P = {
      trackId: c.id,
      clipId: C.id,
      cueId: z,
      text: Z.text,
      startFrame: w,
      endFrame: w + j
    };
    We.current = P, Se(P);
  }, et = p.filter(
    (c) => ks(c, xe)
  ), Ve = g.slice(-3).reverse(), Vt = Ve.length > 0 ? Ve.map((c) => ({
    id: c.id,
    name: Qt[c.role].displayNameZh,
    color: Qt[c.role].colorHex,
    text: c.summaryZh
  })) : et.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), xt = (c) => et.find((C) => C.targetAnchor === c) ?? null, ta = (c) => {
    const C = Li(c.id, 36), w = C.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${w} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: C.map((j, z) => {
          const Z = Math.max(2, j * 12);
          return /* @__PURE__ */ e.jsx(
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
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${de === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": de,
      "data-snapping-enabled": ht ? "true" : "false",
      "data-track-density": Et,
      style: {
        "--aio-track-row-height": `${Is[Et]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Vt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Vt.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: c.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: c.name }),
                /* @__PURE__ */ e.jsx("span", { children: c.text })
              ] }, c.id)) }),
              ft && /* @__PURE__ */ e.jsx(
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
        /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            t && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-tool-btn",
                "data-testid": "timeline-import-media-btn",
                onClick: t,
                disabled: n,
                children: n ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${de === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": de === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    $e("select"), Ae(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${de === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": de === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => $e("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${ht ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": ht,
                title: "磁吸对齐开关 (N)",
                onClick: () => O((c) => !c),
                children: a === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: St || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Zt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: St || !l || !A,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ut,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: St,
                onClick: pa,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: St,
                onClick: W,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !u || !E,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => E?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !h || !B,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => B?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${pt ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": pt,
                onClick: () => Dt((c) => !c),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: Ia(o)
              }
            ),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                className: "aio-sr-scrub-input",
                "data-testid": "timeline-scrub-range",
                "aria-label": "播放头帧位置",
                min: 0,
                max: Je,
                step: 1,
                value: o.value,
                onChange: (c) => y(kt(Number(c.target.value), Q))
              }
            ),
            /* @__PURE__ */ e.jsx(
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
                ].map((c) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Et === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": Et === c.id,
                    title: `${a === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => ea(c.id),
                    children: a === "zh-CN" ? c.zh : c.en
                  },
                  c.id
                ))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-zoom-group", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-out-btn",
                  "aria-label": a === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: a === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: q <= da,
                  onClick: () => Rt((c) => Xn(c, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "range",
                  className: "aio-zoom-slider",
                  "data-testid": "timeline-zoom-slider",
                  "aria-label": "时间轴缩放",
                  min: da,
                  max: ua,
                  step: Ca,
                  value: q,
                  onChange: (c) => Rt(Number(c.target.value))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": a === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: a === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: q >= ua,
                  onClick: () => Rt((c) => Xn(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(q * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ee,
                title: ee ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ge?.(),
                children: ee ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        pt && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: st.map((c) => {
            const C = Oa(c.label), w = (c.durationFrames / Math.max(1, Q)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: C }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    w,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => Ne(c),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        St && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: bt, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: q > 1 ? `${Math.round(q * 100)}%` : "100%" },
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-ruler-row", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-ruler-corner", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-video-track-btn",
                      title: "新增视频叠加轨 (V2)",
                      disabled: !he,
                      onClick: () => he?.(),
                      children: "+V"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "aio-add-track-btn",
                      "data-testid": "timeline-add-audio-track-btn",
                      title: "新增辅助音频轨 (A2)",
                      disabled: !H,
                      onClick: () => H?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Pe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Je,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: F,
                    children: [
                      Ye.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      Me !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Me / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ue}%` },
                          title: Ia(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const C = gt.get(c.id), w = C?.anchor ?? `track:${c.id}`, j = C?.shortLabel ?? c.name, z = xt(w), Z = Be !== null && Be.kind === "move" && Be.targetTrackId === c.id && Be.sourceTrackId !== c.id, P = f?.[c.id];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${Z ? "aio-track-drop-target" : ""} ${P !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": w,
                    "data-ovs-choreo-entering": P !== void 0 ? "true" : void 0,
                    style: z || P !== void 0 ? {
                      ...z ? {
                        boxShadow: `inset 0 0 0 1.5px ${z.colorHex}`,
                        background: `${z.colorHex}12`
                      } : {},
                      ...P !== void 0 ? { "--stagger-index": P } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: j }),
                          z && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${w}`,
                              style: { background: z.colorHex },
                              children: z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && N && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Qe(c),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${c.id}`,
                              "aria-pressed": c.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => R?.(c.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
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
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${c.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${c.id}`,
                              "aria-pressed": c.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => Y(c.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${c.id}`,
                          onDragOver: (T) => T.preventDefault(),
                          onDrop: (T) => ke(T, c),
                          onMouseLeave: () => {
                            _e?.trackId === c.id && Ae(null);
                          },
                          children: [
                            c.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${c.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            vt.filter((T) => T.isDownbeat).map((T) => {
                              const ne = Math.min(
                                100,
                                T.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${T.id}`
                              );
                            }),
                            Me !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Me / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            _e && _e.trackId === c.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, _e.frame / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ue}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (T) => T.subtitleCues.map((ne) => {
                                const we = ne.range.startTime.value, tt = Math.max(1, ne.range.duration.value), Pt = we / Math.max(1, ue) * 100, It = Math.max(
                                  8,
                                  tt / Math.max(1, ue) * 100
                                ), Oe = Ge !== null && Ge.cueId === ne.id, rt = f?.[ne.id], Ie = `clip:${ne.id}`, Te = xt(Ie);
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Oe ? "aio-subtitle-editing" : ""} ${rt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${ne.id}`,
                                    "data-ovs-target": Ie,
                                    "data-ovs-choreo-entering": rt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Pt}%`,
                                      width: `${It}%`,
                                      opacity: c.muted ? 0.45 : 1,
                                      ...Te ? {
                                        borderColor: Te.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Te.colorHex}`
                                      } : {},
                                      ...rt !== void 0 ? { "--stagger-index": rt } : {}
                                    },
                                    onClick: () => k(T.id),
                                    onDoubleClick: (S) => {
                                      if (S.stopPropagation(), je(c)) return;
                                      re.current.open();
                                      const _ = {
                                        trackId: c.id,
                                        clipId: T.id,
                                        cueId: ne.id,
                                        text: ne.text,
                                        startFrame: we,
                                        endFrame: we + tt
                                      };
                                      We.current = _, Se(_);
                                    },
                                    children: Oe ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (S) => S.stopPropagation(),
                                        onPointerDown: (S) => S.stopPropagation(),
                                        onBlur: (S) => {
                                          const _ = S.relatedTarget, me = !!(_ && S.currentTarget.contains(_));
                                          re.current.handleBlur(
                                            me,
                                            De
                                          );
                                        },
                                        children: [
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "text",
                                              className: "aio-subtitle-inline-input",
                                              "data-testid": "subtitle-inline-text-input",
                                              autoFocus: !0,
                                              value: Ge.text,
                                              onChange: (S) => {
                                                const _ = S.target.value;
                                                Se((me) => {
                                                  const Ce = me ? { ...me, text: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  De,
                                                  jt
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-start-input",
                                              "aria-label": "入点帧",
                                              min: 0,
                                              value: Ge.startFrame,
                                              onChange: (S) => {
                                                const _ = Number(S.target.value);
                                                Se((me) => {
                                                  const Ce = me ? { ...me, startFrame: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  De,
                                                  jt
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "input",
                                            {
                                              type: "number",
                                              className: "aio-subtitle-frame-input",
                                              "data-testid": "subtitle-inline-end-input",
                                              "aria-label": "出点帧",
                                              min: 1,
                                              value: Ge.endFrame,
                                              onChange: (S) => {
                                                const _ = Number(S.target.value);
                                                Se((me) => {
                                                  const Ce = me ? { ...me, endFrame: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (S) => {
                                                (S.key === "Enter" || S.key === "Escape") && (S.preventDefault(), re.current.handleKeyDown(
                                                  S.key,
                                                  De,
                                                  jt
                                                ));
                                              }
                                            }
                                          ),
                                          /* @__PURE__ */ e.jsx(
                                            "button",
                                            {
                                              type: "button",
                                              className: "aio-sub-save-btn",
                                              "data-testid": "subtitle-inline-save-btn",
                                              onClick: () => {
                                                re.current.handleExplicitSave(
                                                  De
                                                );
                                              },
                                              children: "完成"
                                            }
                                          )
                                        ]
                                      }
                                    ) : /* @__PURE__ */ e.jsx(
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
                            ) : c.clips.map((T) => {
                              const ne = Be?.clipId === T.id, we = ne ? Be.currentStartFrame : T.timelineStart.value, tt = ne ? Be.currentDurationFrames : Math.max(1, Bt(T, Q)), Pt = we / Math.max(1, ue) * 100, It = Math.max(
                                4,
                                tt / Math.max(1, ue) * 100
                              ), Oe = T.id === l, rt = `clip:${T.id}`, Ie = xt(rt), Te = f?.[T.id];
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Oe,
                                  "data-testid": `timeline-clip-${T.id}`,
                                  "data-clip-start-frame": we,
                                  "data-clip-duration-frames": tt,
                                  "data-ovs-target": rt,
                                  "data-ovs-choreo-entering": Te !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Nr(c.kind)} ${Oe ? "clip-selected" : ""} ${ne ? "clip-dragging" : ""} ${Te !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Pt}%`,
                                    width: `${It}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...Ie ? {
                                      borderColor: Ie.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ie.colorHex}`
                                    } : {},
                                    ...Te !== void 0 ? { "--stagger-index": Te } : {}
                                  },
                                  onPointerDown: (S) => X(S, "move", c, T),
                                  onMouseMove: (S) => {
                                    if (de !== "blade" || c.locked) return;
                                    const _ = se(S, T);
                                    Ae({
                                      trackId: c.id,
                                      clipId: T.id,
                                      frame: _
                                    });
                                  },
                                  onClick: (S) => ye(S, c, T),
                                  onKeyDown: (S) => {
                                    (S.key === "Enter" || S.key === " ") && (S.preventDefault(), k(T.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${T.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (S) => X(S, "trim-in", c, T)
                                      }
                                    ),
                                    T.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${T.id}`,
                                        title: `入场转场 · ${T.transitionIn.presetId} (${T.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          T.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: T.name }),
                                      T.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${T.id}`,
                                          title: `公式与架构动效 · ${T.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      T.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${T.id}`,
                                          title: `3D 动效 · ${T.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!T.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${T.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Ie && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${T.id}`,
                                          style: { background: Ie.colorHex },
                                          children: Ie.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && ta(T),
                                    T.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${T.id}`,
                                        title: `出场转场 · ${T.transitionOut.presetId} (${T.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          T.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: wr(Be.deltaFrames, Q)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${T.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (S) => X(S, "trim-out", c, T)
                                      }
                                    )
                                  ]
                                },
                                T.id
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
const Cr = [0.5, 1, 1.5];
function Mr({
  locale: t,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = t === "zh-CN", o = n.recommendedCeilingUsd || 0.5, l = Number.isFinite(a) && a > 0 ? a : o, [p, g] = d.useState(() => l.toFixed(2)), [f, u] = d.useState(!1);
  return d.useEffect(() => {
    f || g(l.toFixed(2));
  }, [l, f]), /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "needs-me-plan-table provider-budget-card",
      "data-testid": "provider-budget-approval-card",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "needs-me-plan-totals", children: [
          /* @__PURE__ */ e.jsxs("span", { "data-testid": "provider-budget-model-id", children: [
            i ? "目标模型：" : "Model: ",
            /* @__PURE__ */ e.jsx("strong", { children: n.modelId })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-route-pill needs-route-paid", "data-testid": "provider-budget-modality", children: n.modality })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "provider-budget-price-row", children: n.pricingUnknown ? /* @__PURE__ */ e.jsx(
          "span",
          {
            className: "needs-route-pill needs-route-warn",
            "data-testid": "provider-pricing-unknown-warning",
            children: i ? "暂无官方实时单价" : "Official live pricing unavailable"
          }
        ) : /* @__PURE__ */ e.jsxs("span", { className: "provider-budget-estimate", "data-testid": "provider-budget-estimate", children: [
          i ? "预估单次花费：" : "Estimated cost: ",
          /* @__PURE__ */ e.jsxs("strong", { children: [
            "$",
            (n.estimatedCostUsd ?? 0).toFixed(2)
          ] })
        ] }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "provider-budget-ceiling-row", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "provider-budget-ceiling-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: i ? "单次预算上限 (USD)：" : "Per-call ceiling (USD):" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "number",
                min: "0.01",
                max: "1000",
                step: "0.05",
                className: "ovs-settings-input provider-budget-ceiling-input",
                "data-testid": "provider-budget-ceiling-input",
                value: p,
                onFocus: () => u(!0),
                onChange: (h) => {
                  const m = h.target.value;
                  g(m);
                  const b = Number.parseFloat(m);
                  Number.isFinite(b) && b > 0 && s(b);
                },
                onBlur: () => {
                  u(!1);
                  const h = Number.parseFloat(p);
                  if (Number.isFinite(h) && h > 0) {
                    const m = Math.min(1e3, Math.max(0.01, h));
                    s(m), g(m.toFixed(2));
                  } else
                    g(l.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "provider-budget-presets", children: Cr.map((h) => {
            const m = Math.abs(l - h) < 1e-3, b = Math.abs(h - o) < 1e-3;
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${m ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  u(!1), g(h.toFixed(2)), s(h);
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
const Sr = {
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
function jr(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Ir({
  locale: t,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: p,
  errorMessage: g,
  onSelectOption: f,
  onFreeformReply: u,
  onToggleSplitComparePatch: h,
  onToggleAutoApprovePolicy: m,
  onRollbackConflictAudit: b
}) {
  const [k, y] = d.useState(""), [$, L] = d.useState({}), [K, G] = d.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), A = Sr[n.triggerKind], M = i ?? Xs, W = [...n.options].sort((N, E) => N.recommended && !E.recommended ? -1 : !N.recommended && E.recommended ? 1 : 0), R = a ? Math.round(
    a.steps.reduce((N, E) => {
      const B = $[E.stepId], D = B?.enabledByUser ?? E.enabledByUser, U = !!B?.downgradeToLocal;
      return !D || U || E.routeTier !== "external_paid_hero" ? N : N + E.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, ae = (N) => {
    N.preventDefault();
    const E = k.trim();
    E && (u(n, E), y(""));
  }, Y = s?.candidates[0] ?? null, he = Oa(n.pausedNodeId), H = new Set(l), ie = (o ?? []).filter(
    (N) => !H.has(N.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${A.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": A.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? A.badgeZh : A.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${he}` : `Paused: ${he}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        !n.providerBudgetRequest && n.triggerKind === "pre_generation_cost_approval" && a && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-plan-table",
            "data-testid": "needs-me-cost-breakdown",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "needs-me-plan-totals", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "预计本次花费：",
                  /* @__PURE__ */ e.jsxs("strong", { children: [
                    "$",
                    (R ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((N) => {
                const E = $[N.stepId], B = E?.enabledByUser ?? N.enabledByUser, D = !!E?.downgradeToLocal, U = jr(N, D);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${B ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${N.stepId}`,
                    "data-route-tier": D ? "local_zero_cost" : N.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: B,
                            onChange: (V) => L((ce) => ({
                              ...ce,
                              [N.stepId]: {
                                ...ce[N.stepId],
                                enabledByUser: V.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: N.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        N.routeTier === "external_paid_hero" && !D && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${N.stepId}`,
                            onClick: () => L((V) => ({
                              ...V,
                              [N.stepId]: {
                                ...V[N.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  N.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ e.jsx(
          Mr,
          {
            locale: t,
            request: n.providerBudgetRequest,
            ceilingUsd: K,
            onChangeCeilingUsd: G
          }
        ),
        n.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-cap-banner",
            role: "alert",
            "data-testid": "needs-me-budget-cap-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "已触发预算保护熔断 · 自动切回“生成前先询问”" }),
              /* @__PURE__ */ e.jsx("span", { children: "已完成步骤已自动缓存保留，重试或继续绝不重复扣费。" })
            ]
          }
        ),
        n.triggerKind === "multi_bot_conflict_decision" && s && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              s.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                s.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              s.status === "all_fail_qc" && s.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: s.failingQcItemsZh.map((N) => /* @__PURE__ */ e.jsx("li", { children: N }, N)) })
              ] }),
              Y && s.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    Y.score.weightedTotal,
                    " 分"
                  ] }),
                  h && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${p === Y.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => h(
                        Y.candidateId,
                        Y.patchPayload
                      ),
                      children: p === Y.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: Y.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: Y.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: Y.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: Y.score.narrativeIntegrityScore
                  }
                ].map((N) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: N.label }),
                    /* @__PURE__ */ e.jsx("span", { children: N.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${N.val}%` }
                    }
                  ) })
                ] }, N.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((N, E) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${N.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      E + 1,
                      " ",
                      N.origin === "hybrid_merged" ? "融合最优" : N.authorBotIds.map((B) => Oa(B)).join(" + "),
                      " · ",
                      N.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      N.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                N.candidateId
              )) }),
              m && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "needs-me-policy-row",
                  "data-testid": "conflict-auto-approve-policy-row",
                  children: /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        "data-testid": "conflict-auto-approve-toggle",
                        checked: M.mode === "authorized_bot_auto",
                        onChange: (N) => m(N.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      M.mode === "authorized_bot_auto" ? `开启 · >=${M.minOutcomeScore}分且领先+${M.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              ie.length > 0 && b && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: ie.slice(-2).map((N, E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  E + 1,
                  " · ",
                  N.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${N.auditId}`,
                    onClick: () => b(N.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, N.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        g && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: g
          }
        ),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: W.map((N) => {
          const E = n.providerBudgetRequest, D = !!E && N.actionType === "approve_plan" ? E?.pricingUnknown ? `允许并预留 $${K.toFixed(2)} 上限${N.recommended ? "（推荐）" : ""}` : Math.abs(K - (E?.recommendedCeilingUsd ?? 0)) < 1e-3 ? N.labelZh : `确认生成（上限 $${K.toFixed(2)}）${N.recommended ? "（推荐）" : ""}` : N.labelZh;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${N.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${N.optionId}`,
              "data-action-type": N.actionType,
              onClick: () => {
                const U = n.providerBudgetRequest && N.actionType === "approve_plan" ? {
                  ...N,
                  payload: {
                    ...N.payload,
                    maxBudgetCeilingUsd: K
                  }
                } : N;
                f(n, U, $);
              },
              children: D
            },
            N.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: ae, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: k,
              onChange: (N) => y(N.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Tr(t) {
  const n = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function ha(t, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const a = new Uint8Array(t.length), s = new Int32Array(t.length), i = [];
  for (let u = 0; u < t.length; u++)
    t[u] === "\\" && /[\\`*_[\]()]/.test(t[u + 1] ?? "") ? a[++u] = 1 : t[u] === "(" ? i.push(u) : t[u] === ")" && i.length && (s[i.pop()] = u);
  const o = new Int32Array(t.length + 1), l = new Int32Array(t.length + 1), p = new Int32Array(t.length + 1);
  for (let u = t.length - 1; u >= 0; u--)
    o[u] = t[u] === "`" ? u : o[u + 1], l[u] = !a[u] && t[u] === "*" ? u : l[u + 1], p[u] = !a[u] && t[u] === "]" ? u : p[u + 1];
  const g = [];
  let f = 0;
  for (let u = 0; u < t.length; u++) {
    let h, m;
    if (a[u + 1])
      m = u + 1, h = t[m];
    else if (t[u] === "`" && o[u + 1] > u + 1)
      m = o[u + 1], h = /* @__PURE__ */ e.jsx("code", { children: t.slice(u + 1, m) }, u);
    else if (t[u] === "[") {
      const b = p[u + 1];
      if (b <= u + 1 || t[b + 1] !== "(" || (m = s[b + 1], m <= b + 2)) continue;
      const k = Tr(t.slice(b + 2, m)), y = ha(t.slice(u + 1, b), n + 1);
      h = k ? /* @__PURE__ */ e.jsx("a", { href: k, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ e.jsx(d.Fragment, { children: y }, u);
    } else if (t[u] === "*") {
      const b = t[u + 1] === "*", k = u + (b ? 2 : 1), y = l[k] ?? 0;
      if (y <= k || b && t[y + 1] !== "*") continue;
      const $ = ha(t.slice(k, y), n + 1);
      m = y + (b ? 1 : 0), h = b ? /* @__PURE__ */ e.jsx("strong", { children: $ }, u) : /* @__PURE__ */ e.jsx("em", { children: $ }, u);
    } else continue;
    g.push(t.slice(f, u), h), f = m + 1, u = m;
  }
  return g.push(t.slice(f)), g;
}
const $s = /^\s*```/, _s = /^\s*(#{1,6})\s+(.+)$/, dn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ma = /^\s*>\s?/, is = (t) => $s.test(t) || _s.test(t) || dn.test(t) || Ma.test(t);
function un(t) {
  const n = t.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function $r(t, n) {
  if (!t.includes("|") || !n?.includes("-")) return;
  const a = un(t), s = un(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const rs = (t) => ha(t.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function os(t) {
  return t.map((n, a) => /* @__PURE__ */ e.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ e.jsx("br", {}),
    ha(n)
  ] }, a));
}
function _r({ text: t }) {
  const n = t.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const l = o.match(_s), p = o.match(dn), g = $r(o, n[s]);
    if ($s.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (l) {
      const f = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ e.jsx(f, { children: ha(l[2]) }, i));
    } else if (p) {
      const f = p[2] !== void 0, u = [p[3]];
      for (; ; ) {
        const m = n[s]?.match(dn);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const h = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ e.jsx(h, { start: f ? Number(p[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ e.jsx("li", { children: ha(m) }, b)) }, i));
    } else if (Ma.test(o)) {
      const f = [o.replace(Ma, "")];
      for (; s < n.length && Ma.test(n[s]); ) f.push(n[s++].replace(Ma, ""));
      a.push(/* @__PURE__ */ e.jsx("blockquote", { children: os(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !is(n[s]); )
        f.push(un(n[s++]));
      a.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((u, h) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: g.align[h] }, children: rs(u) }, h)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: f.map((u, h) => /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((m, b) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: g.align[b] }, children: rs(u[b] ?? "") }, b)) }, h)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !is(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ e.jsx("p", { children: os(f) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Er({
  data: t,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = t, [l, p] = d.useState(!1), [g, f] = d.useState(!1), [u, h] = d.useState(
    t.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [k, y] = d.useState(null), $ = u ?? t.contactSheetPreviewDataUrl, L = async () => {
    const M = !l;
    if (p(M), y(null), M && !$ && a && (t.videoPath || t.contactSheetPngPath)) {
      b(!0);
      try {
        const W = await a({
          videoPath: t.videoPath,
          contactSheetPngPath: t.contactSheetPngPath
        });
        W && W.startsWith("data:image/png;base64,") && h(W);
      } catch (W) {
        y(
          W instanceof Error ? W.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, K = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", G = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", A = t.contactSheetPngPath ? t.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${o.totalScore} 分 ${o.gradeTier} 级`,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${K}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-gate-label", children: G })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ e.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Gs.map((M) => {
          const W = Js[M], R = o.dimensions[M];
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${R.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-dim-name", children: W.labelZh }),
                /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  R.earnedPoints,
                  "/",
                  R.maxPoints
                ] })
              ]
            },
            M
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((M, W) => /* @__PURE__ */ e.jsx("li", { children: M }, W)) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void L(),
              children: l ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ e.jsx(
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
          /* @__PURE__ */ e.jsx(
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
        l && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              m && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              k && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", children: k }),
              $ ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: $,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !m && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: A ? `已生成本地 1920x1080 接触表（${A}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsx(
          mi,
          {
            open: g,
            report: o,
            defaultScopeTag: t.scopeTag ?? n,
            onClose: () => f(!1),
            onSubmitTasteCorrection: s
          }
        )
      ]
    }
  );
}
function Dr({
  data: t,
  onStartShoot: n,
  onSwitchLook: a
}) {
  const s = t.lutLabel ?? t.lutId, i = [
    t.bpm !== void 0 ? `${t.bpm} BPM` : null,
    t.pacing ?? null
  ].filter(Boolean).join(" · ");
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-treatment-card",
      "data-testid": "visual-treatment-card",
      "aria-label": t.title,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "ovs-treatment-header", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-kicker", children: "视觉方案" }),
          /* @__PURE__ */ e.jsx("strong", { className: "ovs-treatment-title", children: t.title })
        ] }),
        (s || i || t.budgetLabel) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-meta", children: [
          s && /* @__PURE__ */ e.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            s
          ] }),
          i && /* @__PURE__ */ e.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-pacing", children: [
            "节奏：",
            i
          ] }),
          t.budgetLabel && /* @__PURE__ */ e.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-budget", children: [
            "预算：",
            t.budgetLabel
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-hook", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-section-label", children: "0-3s 黄金开场" }),
          /* @__PURE__ */ e.jsx("p", { className: "ovs-treatment-section-text", children: t.hook0to3s })
        ] }),
        t.midBeats && t.midBeats.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-beats", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-section-label", children: "中段节拍与转场" }),
          /* @__PURE__ */ e.jsx("ul", { className: "ovs-treatment-beat-list", children: t.midBeats.map((o, l) => {
            const p = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ e.jsx("li", { children: p }, l);
          }) })
        ] }),
        t.ctaEndcard && /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-cta", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-section-label", children: "收尾落版" }),
          /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-section-text", children: t.ctaEndcard })
        ] }),
        t.activeSimPreferences && t.activeSimPreferences.length > 0 && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-treatment-sim-prefs",
            "data-testid": "treatment-sim-preferences",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "ovs-treatment-section-label", children: "已生效团队品味偏好" }),
              /* @__PURE__ */ e.jsx("ul", { className: "ovs-treatment-pref-list", children: t.activeSimPreferences.map((o, l) => /* @__PURE__ */ e.jsx("li", { children: o }, l)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "treatment-start-shoot-btn",
              onClick: () => n?.(t),
              children: "立即按此开拍"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "treatment-switch-look-btn",
              onClick: () => a?.(t),
              children: "换一套影调"
            }
          )
        ] })
      ]
    }
  );
}
function Fr(t) {
  return t.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Rr(t, n) {
  if (!(t === void 0 || n === void 0 || !Number.isFinite(t) || !Number.isFinite(n) || t < 0 || n < t))
    return Math.floor((n - t) / 1e3);
}
function Ar({ messageId: t, steps: n, live: a }) {
  const s = d.useRef(null);
  return d.useEffect(() => {
    a && s.current && (s.current.scrollTop = s.current.scrollHeight);
  }, [a, n]), /* @__PURE__ */ e.jsx("ul", { ref: s, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: n.map((i) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ e.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function Pr(t, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, l]) => l > 1 ? `${o} ×${l}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Or = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ls = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Lr = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Br(t) {
  return Qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function zr(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function go({
  locale: t,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = ai,
  costLedger: u = [],
  activeExecutionPlan: h = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: k,
  conflictAuditLog: y = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: L = !1,
  roomTitle: K = null,
  roomMode: G = "local_builtin_studio",
  orcaGroupTitle: A,
  orcaConnected: M = !1,
  discoveredBots: W,
  defaultResponderBotId: R = "director-bot",
  roomMessages: ae = [],
  harnessManifest: Y,
  continueInOrcaNote: he = null,
  orcaDispatchFeedback: H,
  projectName: ie = "未命名工程",
  environments: N = [],
  activeEnvironmentId: E = "local",
  onSelectEnvironment: B,
  installedEngines: D = [],
  loadingEngines: U = !1,
  engineModels: V = [],
  loadingModels: ce = !1,
  selectedAgentId: ee = null,
  selectedModelId: ge = null,
  selectedEffort: de = null,
  onSelectEngine: $e,
  onSelectModel: ht,
  onSelectEffort: O,
  memberSessions: q = [],
  activeSessionId: fe = null,
  loadingSessions: _t = !1,
  onOpenSessionsPopover: Ht,
  onSelectSession: Et,
  onCreateNewSession: ea,
  onRenameSession: at,
  mentionOnlyMode: pt = !1,
  onToggleMentionOnlyMode: Dt,
  onSteerNowMessage: _e,
  onResolveRuntimeApproval: Ae,
  onRecoverFailedMessage: Me,
  onOpenRoleSoulEditor: Xe,
  queuedFollowUps: Be = [],
  nativeFollowUp: ze = !1,
  canRetryOrcaReply: Ge,
  onRetryOrcaReply: Se,
  canUndoChatActions: ft,
  onUndoChatActions: Ot,
  onAdoptChatActions: wt,
  onConfirmChatMedia: Ft,
  teamLiveStatus: Pe = [],
  initialTeamMenuOpen: bt = !1,
  initialMoreMenuOpen: Ct = !1,
  initialMembersPopoverOpen: Ee = !1,
  onSetDefaultResponderBotId: dt,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: He,
  onOpenCreateTeamTemplateWizard: We,
  onRetryOrcaDispatch: re,
  onPickAttachments: oe,
  onDropAttachments: Mt,
  onSendRoomMessage: xe,
  onInterruptTurn: be,
  onQueueFollowUp: Q,
  onRunFourBotDemo: Je,
  onSendInstruction: ue,
  onAcceptPatch: Ta,
  onRetryPatch: St,
  onRejectPatch: gt,
  onToggleComparePatch: vt,
  onPromoteTakeProposal: Ze,
  onChangePermissionMode: st,
  onUpdateBudgetCap: Ye,
  onSelectNeedsMeOption: Ue,
  onFreeformNeedsMeReply: ut,
  onToggleSplitCompareCandidate: Wt,
  onToggleAutoApprovePolicy: Rt,
  onRollbackConflictAudit: At,
  shotRoutingPreview: it = null,
  onOpenModelSettings: mt,
  virtualGroupRelayStatus: pe = null,
  onStopTeamCollaboration: je,
  defaultAestheticScopeTag: Zt,
  onLoadContactSheetPreview: Ut,
  onSubmitTasteCorrection: pa,
  onDirectExportFromAesthetic: v
}) {
  const [F, X] = d.useState(""), [se, ye] = d.useState(bt), [Ne, ke] = d.useState(Ct), [De, jt] = d.useState(
    Ee
  ), [Qe, et] = d.useState(L), [Ve, Vt] = d.useState(!1), [xt, ta] = d.useState(!1), [c, C] = d.useState(!1), [w, j] = d.useState(!1), [z, Z] = d.useState({}), [P, T] = d.useState([]), [ne, we] = d.useState(null), [tt, Pt] = d.useState(!1), [It, Oe] = d.useState(!1), [rt, Ie] = d.useState(!1), [Te, S] = d.useState(null), [_, me] = d.useState(), [Ce, Tt] = d.useState(-1), [$t, ot] = d.useState([]), Le = d.useRef(), [qt, Ba] = d.useState({}), $a = d.useRef(null), za = d.useRef(null), fa = d.useRef(null), Kt = d.useRef(null), aa = d.useRef(!0), gn = d.useRef(0), vn = ae.some((r) => r.turnTrace?.state === "working"), [Es, xn] = d.useState(Date.now), yt = d.useRef(null), yn = d.useRef(null), Nn = Ys(u);
  d.useEffect(() => {
    const r = Kt.current;
    r && aa.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ae]), d.useEffect(() => {
    const r = Kt.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      aa.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!vn) return;
    xn(Date.now());
    const r = setInterval(() => xn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [vn]);
  const Ha = W?.filter((r) => r.origin === "orca_real_bot") ?? [], na = G === "orca_linked_group" ? Ha.filter(On) : [], sa = na.length > 0 ? na : Qs(R), kn = _?.query ?? "", wn = na.filter(({ displayName: r }) => r.toLowerCase().includes(kn)), Cn = /* @__PURE__ */ new Set([...$t, ...[...ae].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Mn = [
    ...ei.some((r) => r.includes(kn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Cn).flatMap((r) => wn.filter(({ botId: x }) => x === r))
  ], Sn = wn.filter(({ botId: r }) => !Cn.has(r)), ia = [...Mn, ...Sn], ba = !!(_ && ia.length);
  d.useEffect(() => {
    if (Le.current === void 0 || !yt.current) return;
    const r = Le.current;
    Le.current = void 0, yt.current.focus(), yt.current.setSelectionRange(r, r);
  }, [F]);
  const ga = na.filter((r) => !r.paused).length, ra = na.length > 0 ? "orca_linked_group" : "local_builtin_studio", jn = ra === "local_builtin_studio" && Ha.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ha.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: He, children: "导入已有团队" })
  ] }), va = sa.find((r) => r.botId === R) ?? sa[0] ?? null, xa = Y ?? ti({
    roomMode: ra,
    orcaConnected: M,
    linkedBotCount: ga
  }), oa = [...ae].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Xt = () => {
    ye(!1), ke(!1), jt(!1);
  }, Fe = () => {
    me(void 0), Oe(!1), Ie(!1), et(!1), Vt(!1), ta(!1), C(!1), j(!1);
  }, In = se || Ne || De || ba || It || rt || Qe || Ve || xt || c || w;
  d.useEffect(() => {
    if (!In) return;
    const r = (I) => {
      I.key === "Escape" && (Xt(), Fe());
    }, x = (I) => {
      const te = I.target;
      if (te instanceof Node) {
        if (!$a.current?.contains(te)) {
          Xt(), Fe();
          return;
        }
        za.current?.contains(te) || Xt(), fa.current?.contains(te) || Fe();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [In]);
  const Ds = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, Wa = (r, x) => {
    const I = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(I), ve = te?.[1]?.toLowerCase();
    if (ve === void 0 || ve.includes(" ") && !na.some(({ displayName: Ra }) => Ra.toLowerCase().startsWith(ve))) {
      me(void 0);
      return;
    }
    const Re = x - (te?.[1]?.length ?? 0) - 1, Nt = r[Re - 1];
    if (Nt && /[._%+@-]/.test(Nt)) {
      me(void 0);
      return;
    }
    _?.start === Re && _.end === x && _.query === ve || (me({ start: Re, end: x, query: ve }), Tt(-1), Ie(!1), et(!1));
  }, Fs = (r, x) => {
    X(r), r.startsWith("/") ? (Oe(!0), me(void 0), Ie(!1), et(!1)) : (Oe(!1), Wa(r, x));
  }, Za = async (r) => {
    we(null);
    try {
      const x = await r();
      T((I) => [...new Map(
        [...I, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      we(x instanceof Error ? x.message : String(x));
    }
  }, Tn = (r) => Za(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: si(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Rs = (r) => {
    r.preventDefault(), Pt(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Mt ? Za(() => Mt(x)) : Tn(x));
  }, _a = (r = "idle") => {
    const x = F.trim();
    if (!(!x && P.length === 0)) {
      if (r === "steer_now" && _e) {
        _e({
          content: x,
          ...P.length > 0 ? { attachments: P } : {},
          ...Te ? { selectedSkillId: Te } : {}
        }), X(""), T([]), S(null), Fe(), yt.current && (yt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !ze && Q) {
        Q(x), X(""), S(null), yt.current && (yt.current.style.height = "auto");
        return;
      }
      xe ? xe({
        content: x,
        ...P.length > 0 ? { attachments: P } : {},
        ...Te ? { selectedSkillId: Te } : {}
      }) : ue(x), X(""), T([]), S(null), Fe(), yt.current && (yt.current.style.height = "auto");
    }
  }, As = (r) => {
    r.preventDefault(), _a(oa ? "queue" : "idle");
  }, Ps = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (ba) {
        if (r.key === "Escape") {
          r.preventDefault(), me(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ia.length, I = Ce < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (Ce + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          Tt(I), document.getElementById(`mention-option-${ia[I]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ia[Math.max(Ce, 0)];
          x && $n(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), _a(oa ? "queue" : "idle"));
    }
  }, $n = (r) => {
    if (!_) return;
    const x = `@${r.displayName} `, I = F.slice(_.end).replace(/^ +/, "");
    Le.current = _.start + x.length, X(F.slice(0, _.start) + x + I), r.botId !== "everyone" && ot((te) => [r.botId, ...te.filter((ve) => ve !== r.botId)]), me(void 0);
  }, Os = (r) => {
    Ba((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Lt = va ? va.displayName : "分镜导演", Ua = D.find((r) => r.agentId === ee) ?? D.find((r) => r.isDefault) ?? D[0] ?? null, Gt = V.find((r) => r.modelId === ge) ?? V.find((r) => r.isDefault) ?? V[0] ?? null, Ls = N.find((r) => r.id === E) ?? N[0] ?? { label: "本机" }, Ea = q.find((r) => r.sessionId === fe) ?? null, Da = M && D.length > 0, _n = Da ? [
    Ua?.displayName ?? Ua?.agentId,
    Gt?.label ?? Gt?.modelId,
    Gt && Gt.effortsKnown !== !1 && Gt.efforts.length > 0 ? de ?? Gt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", En = new Map(Pe.map((r) => [r.botId, r])), Bs = Pe.filter(({ state: r }) => r === "working").length, ya = xa.mcpServers[0], Va = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Na = ra === "orca_linked_group" ? `${ga} 位真实 Bot 已连接 · ${Bs} 位工作中 · 默认负责人：${Lt}` : `本地协作模式 · 默认负责人：${Lt}（连接 Orca 后可切换真实团队）`, zs = new Set($), ka = [...y].reverse().find((r) => !zs.has(r.auditId)), Hs = s.length > 0 || i.length > 0, Dn = ae.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(ka && At), Fa = f.projectCostCapUsd <= 0 || f.runCostCapUsd <= 0, wa = Fa ? t === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Nn.toFixed(2)}/$${zr(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: $a,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ra,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: za,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ga > 0 && M ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ga > 0 && M ? "green" : "muted",
                    title: A ? `${A} · ${Na}` : Na,
                    "aria-label": A ? `${A} · ${Na}` : Na
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": A ? !0 : void 0, title: A ?? Va, children: A ? `Orca Group · ${A}` : Va }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": De,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Lt}）`,
                    onClick: () => {
                      const r = !De;
                      Xt(), jt(r);
                    },
                    children: [
                      ra === "local_builtin_studio" ? "内置预览 · " : "",
                      sa.length,
                      " 人"
                    ]
                  }
                ),
                m.length > 0 && /* @__PURE__ */ e.jsxs(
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
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${se ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": se,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !se;
                      Xt(), ye(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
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
              De && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-members-popover",
                  "data-testid": "room-member-bar",
                  role: "list",
                  "aria-label": "协作成员列表",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-header-popover-head", children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "协作成员（默认：★ ",
                        Lt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: ra === "orca_linked_group" ? `${ga} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    sa.map((r) => {
                      const x = r.botId === va?.botId, I = M && r.origin === "orca_real_bot" && On(r) && !r.paused, te = En.get(r.botId), ve = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : I ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": I ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ve}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : te ? ls[te.state] : I ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${r.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${r.displayName}）`,
                                "aria-label": `设 ${r.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  dt?.(r.botId), jt(!1);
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
              se && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-team-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-import-orca-group-btn",
                        onClick: () => {
                          ye(!1), He?.();
                        },
                        children: "导入已有团队"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-create-team-template-btn",
                        onClick: () => {
                          ye(!1), We?.();
                        },
                        children: "从模板创建团队"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-manage-studio-bots-btn",
                        onClick: () => {
                          ye(!1), nt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    Xe && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          ye(!1), Xe(va?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    ya && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ya.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: ya.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ne && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-header-popover ovs-header-menu",
                  "data-testid": "room-more-menu-popover",
                  role: "menu",
                  children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-section-label", children: "示例场景体验" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-4bot-demo",
                        disabled: n,
                        onClick: () => {
                          ke(!1), Je("brand-15s-flagship");
                        },
                        children: "示例：品牌宣传片"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-tech-unboxing",
                        disabled: n,
                        onClick: () => {
                          ke(!1), Je("tech-unboxing-15s");
                        },
                        children: "科技新品开箱快剪 15s"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "starter-card-mood-color",
                        disabled: n,
                        onClick: () => {
                          ke(!1), Je("mood-color-demo");
                        },
                        children: "情绪氛围短片调色演示"
                      }
                    ),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-header-menu-divider" }),
                    /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-cost-ledger-btn",
                        onClick: () => {
                          ke(!1), Fe(), et((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          wa,
                          "）"
                        ]
                      }
                    ),
                    mt && /* @__PURE__ */ e.jsx(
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
        Pe.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: sa.map(({ botId: r, displayName: x }) => {
          const I = En.get(r);
          return I && /* @__PURE__ */ e.jsxs("div", { "data-state": I.state, "data-active-chat-id": I.activeChatId, title: I.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              x,
              " · ",
              ls[I.state]
            ] }),
            I.activeSummary && /* @__PURE__ */ e.jsx("small", { children: I.activeSummary })
          ] }, r);
        }) }),
        jn,
        pe && !pe.cancelled && (pe.activeRelays.length > 0 || pe.queuedTargets.length > 0) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, pe.hopCount)}/${pe.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, pe.hopCount)}/${pe.maxHops})`,
                pe.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${pe.queuedTargets.length} 项` : ` · ${pe.queuedTargets.length} queued`)
              ] }),
              je && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: je,
                  children: t === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: Kt,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? aa.current = !0 : r.scrollTop < gn.current && (aa.current = !1), gn.current = r.scrollTop;
            },
            onClick: Xt,
            children: [
              A && /* @__PURE__ */ e.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${A}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${A}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              he && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: he
                }
              ),
              a && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: a
                }
              ),
              p && !m.some(
                (r) => !!r.providerBudgetRequest
              ) && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: p
                }
              ),
              !Dn && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                jn,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Or.map((r) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      xe ? xe({ content: r }) : ue(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              ae.map((r) => {
                const x = r.turnTrace, I = x?.actionExecution, te = H?.[r.messageId], ve = !!qt[r.messageId], Re = x?.state === "working", Nt = x?.activitySteps?.length ? x.activitySteps : x ? Fr(x) : [], Ra = [...Nt].reverse().find((J) => J.kind === "tool" && J.state === "running"), Fn = [...Nt].reverse().find((J) => J.kind === "assistant_note"), qa = Re && x.agentStatusDetail === "waiting_approval", Ka = Rr(x?.startedAtMs, Re ? Math.max(Es, x.startedAtMs ?? 0) : x?.completedAtMs), Ws = qa ? "等待确认中" : Ra ? `正在执行：${Ra.label}` : "思考中", Zs = !Re || r.content !== Fn?.label && r.content !== Fn?.detail && !(x.orcaChatId && Nt.length && r.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${r.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${r.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: r.senderName }),
                        x && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${x.state}`,
                            "data-testid": `turn-state-pill-${r.messageId}`,
                            children: Lr[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Ws,
                        Nt.length > 0 && ` · ${Nt.length} 步`,
                        Ka !== void 0 && ` · ${Ka}s`
                      ] }),
                      Nt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ve,
                            onClick: () => Os(r.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: ve ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Pr(Nt, Ka) })
                            ]
                          }
                        ),
                        (Re || ve) && /* @__PURE__ */ e.jsx(Ar, { messageId: r.messageId, steps: Nt, live: Re })
                      ] }),
                      Zs && (r.senderType === "bot" && (x?.state === "done" || !x) ? hi(r.content).map((J, lt) => {
                        if (J.kind === "treatment") {
                          const la = (ca) => {
                            xe ? xe({ content: ca }) : ue(ca);
                          };
                          return /* @__PURE__ */ e.jsx(
                            Dr,
                            {
                              data: J.data,
                              onStartShoot: (ca) => la(`按视觉方案「${ca.title}」立即按此开拍执行`),
                              onSwitchLook: (ca) => la(`保留「${ca.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${lt}`
                          );
                        }
                        return J.kind === "aesthetic-report" ? /* @__PURE__ */ e.jsx(
                          Er,
                          {
                            data: J.data,
                            defaultScopeTag: Zt,
                            onLoadContactSheetPreview: Ut,
                            onSubmitTasteCorrection: pa,
                            onDirectExport: v
                          },
                          `${r.messageId}_r_${lt}`
                        ) : /* @__PURE__ */ e.jsx(_r, { text: J.text }, `${r.messageId}_m_${lt}`);
                      }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      I && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: I.summaryZh }),
                        I.status === "applied" && ft?.(I.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ot?.(r.messageId), children: "撤销" }),
                        I.pendingActions?.some((J) => J.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => wt?.(r.messageId), children: "采纳到时间轴" }),
                        I.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          I.skippedCount,
                          " 项：",
                          I.warnings?.at(-1)
                        ] }),
                        I.pendingMediaAuthorizations?.map((J) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (lt) => {
                              lt.preventDefault(), Ft?.(r.messageId, J.requestId, new FormData(lt.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: J.title ?? J.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: J.filePath, children: J.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[J.mediaKind],
                                " · ",
                                J.sizeBytes.toLocaleString(),
                                " B · ",
                                J.targetTrack ?? (J.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                J.startFrame !== void 0 ? `${J.startFrame} 帧` : J.startSec !== void 0 ? `${J.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Ft, children: "确认授权并导入时间轴" })
                            ]
                          },
                          J.requestId
                        )),
                        I.pendingActions?.map((J, lt) => J.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          J.prompt
                        ] }, lt))
                      ] }),
                      r.senderType === "system" && r.content === ni && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: He,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (qa || x?.state === "blocked" && Ge?.(r.messageId)) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        qa && /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ e.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${r.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: z[r.messageId] ?? "",
                                onChange: (J) => {
                                  const lt = J.target.value;
                                  Z((la) => ({ ...la, [r.messageId]: lt }));
                                }
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "inline-approval-reply-submit",
                                onClick: () => {
                                  const J = r.orcaChatId ?? x?.orcaChatId ?? "", lt = (z[r.messageId] ?? "").trim() || "同意继续";
                                  Ae && J ? Ae({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? E,
                                    sessionId: J,
                                    replyText: lt
                                  }) : xe && xe({ content: lt }), Z((la) => ({ ...la, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Ge?.(r.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Se?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      te && /* @__PURE__ */ e.jsxs("div", { role: "error" in te ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in te ? `未能投递至执行引擎：${te.error}` : `已投递 · 回执：${te.messageId}`,
                        "error" in te && /* @__PURE__ */ e.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                Me ? Me(r, { kind: "retry", labelZh: "一键重试投递" }) : re?.(r);
                              },
                              children: "一键重试投递"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "recovery-cold-launch-btn",
                              onClick: () => {
                                Me ? Me(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : re?.(r);
                              },
                              children: "自动重启新会话并重发"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "recovery-fallback-model-btn",
                              onClick: () => {
                                Me ? Me(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Fe(), C(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((J) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        J.displayName
                      ] }, J.attachmentId)) }),
                      x?.thinkingSummary && !Re && /* @__PURE__ */ e.jsxs(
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
                      x?.artifactLinks && x.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${r.messageId}`,
                          children: x.artifactLinks.map((J) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            J.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            J.labelZh
                          ] }, J.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => be?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              it && it.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        it.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        it.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: it.map((r, x) => {
                      const I = r.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": r.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              r.shotSemanticClass === "title_typography" ? "标题字卡" : r.shotSemanticClass === "infographic_motion" ? "数据动效" : r.shotSemanticClass === "brand_endcard" ? "品牌落版" : r.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: I ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: I ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((te) => Oa(te)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
              m.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: m.map((r) => {
                const x = r.conflictId ? b.find(
                  (te) => te.conflictId === r.conflictId
                ) ?? null : null, I = (r.planId && h?.planId === r.planId, h);
                return /* @__PURE__ */ e.jsx(
                  Ir,
                  {
                    locale: t,
                    card: r,
                    activePlan: I,
                    conflictSession: x,
                    autoApprovePolicy: k,
                    conflictAuditLog: y,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: l,
                    errorMessage: r.providerBudgetRequest ? p : null,
                    onSelectOption: (te, ve, Re) => Ue?.(te, ve, Re),
                    onFreeformReply: (te, ve) => ut?.(te, ve),
                    onToggleSplitComparePatch: Wt,
                    onToggleAutoApprovePolicy: Rt,
                    onRollbackConflictAudit: At
                  },
                  r.decisionId
                );
              }) }),
              ka && At && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ka.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ka.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => At(ka.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Dn && Hs && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = Br(r.authorBotId), I = o === r.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${r.patchId}`,
                        style: { borderLeftColor: x.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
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
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: r.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${r.patchId}`,
                                onClick: () => Ta(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => vt(r.patchId),
                                children: I ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => St(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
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
                  i.slice(0, 3).map((r) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${r.takeId}`,
                      style: {
                        borderLeftColor: Qt["director-bot"].colorHex
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                          /* @__PURE__ */ e.jsx(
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
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: r.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${r.takeId}`,
                            onClick: () => Ze(r.clipId, r.takeId),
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
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: fa,
            className: `ovs-composer-dock${tt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: As,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Pt(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Pt(!1);
            },
            onDrop: Rs,
            children: [
              /* @__PURE__ */ e.jsx(
                pi,
                {
                  open: Qe,
                  locale: t,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: Nn,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Ye,
                  onOpenModelSettings: mt
                }
              ),
              /* @__PURE__ */ e.jsx(
                fi,
                {
                  open: Ve,
                  locale: t,
                  onPickAttachment: () => {
                    Fe(), oe ? Za(oe) : yn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = yt.current;
                    if (Fe(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: I } = r, te = F.slice(0, x), ve = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), Re = ve + F.slice(I);
                    Le.current = ve.length, X(Re), Wa(Re, ve.length);
                  },
                  onTriggerSlash: () => {
                    Fe(), Oe(!0);
                  },
                  onTriggerSkills: () => {
                    Fe(), Ie(!0);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                bi,
                {
                  open: xt,
                  locale: t,
                  members: sa,
                  defaultResponderBotId: va?.botId ?? null,
                  mentionOnly: pt,
                  onSelectResponder: (r) => {
                    Dt?.(!1), dt?.(r), ta(!1);
                  },
                  onSelectMentionOnly: () => {
                    Dt?.(!0), ta(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                gi,
                {
                  open: c,
                  locale: t,
                  orcaConnected: M,
                  loadingEngines: U,
                  loadingModels: ce,
                  engines: D,
                  models: V,
                  selectedAgentId: Ua?.agentId ?? null,
                  selectedModelId: Gt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(fe || ae.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => $e?.(r),
                  onSelectModel: (r, x) => {
                    ht?.(r, x), C(!1);
                  },
                  onSelectEffort: (r) => {
                    O?.(r), C(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                vi,
                {
                  open: w,
                  locale: t,
                  memberName: Lt,
                  environments: N,
                  activeEnvironmentId: E,
                  sessions: q,
                  activeSessionId: fe,
                  loading: _t,
                  onClose: () => j(!1),
                  onSelectEnvironment: B,
                  onSelectSession: (r) => {
                    Et?.(r), j(!1);
                  },
                  onCreateNewSession: () => {
                    ea?.(), j(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !oe && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: yn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Tn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              ne && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ne
              ] }),
              ba && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Mn], ["BOTS", Sn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((I, te) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${I.botId}`,
                        "data-testid": `mention-option-${I.botId}`,
                        "aria-selected": ia[Math.max(Ce, 0)]?.botId === I.botId,
                        onMouseDown: (ve) => ve.preventDefault(),
                        onClick: () => $n(I),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: I.botId === "everyone" ? "👥" : I.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: I.displayName }),
                          I.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      I.botId
                    ))
                  ] }, r))
                }
              ),
              It && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: xa.slashCommands.map((r) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        X(`${r.command} `), Oe(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: r.command }),
                          /* @__PURE__ */ e.jsx("span", { children: r.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: r.available ? r.descriptionZh : r.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    r.command
                  ))
                }
              ),
              rt && (() => {
                const r = xa.installedSkills.filter(
                  (I) => I.category !== "director" && !Ln(I.skillId)
                ), x = xa.installedSkills.filter(
                  (I) => I.category === "director" || Ln(I.skillId)
                );
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      r.length > 0 && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            r.map((I) => /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  X(I.triggerPromptZh), S(null), Ie(!1);
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ e.jsx("span", { children: I.descriptionZh })
                                ]
                              },
                              I.skillId
                            ))
                          ]
                        }
                      ),
                      x.length > 0 && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            x.map((I) => /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${I.skillId}`,
                                onClick: () => {
                                  X(I.triggerPromptZh), S(I.skillId), Ie(!1);
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx("strong", { children: I.labelZh }),
                                  /* @__PURE__ */ e.jsx("span", { children: I.descriptionZh })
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
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                Te && (() => {
                  const r = xa.installedSkills.find(
                    (x) => x.skillId === Te
                  );
                  return /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-attachment-chip-row",
                      "data-testid": "composer-active-skill-row",
                      children: /* @__PURE__ */ e.jsxs(
                        "span",
                        {
                          className: "ovs-attachment-chip ovs-active-skill-pill",
                          "data-testid": "composer-active-skill-pill",
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              "✦ ",
                              r?.labelZh ?? Te
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => S(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                P.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: P.map((r) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${r.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            r.kind === "image" ? "🖼️" : r.kind === "video" ? "🎞️" : r.kind === "audio" ? "🎵" : "📄",
                            " ",
                            r.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${r.displayName}`,
                              onClick: () => T(
                                (x) => x.filter(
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
                Be.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Be.length,
                      "）：",
                      Be[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: yt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Lt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: F,
                    "aria-autocomplete": "list",
                    "aria-controls": ba ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ba && Ce >= 0 ? `mention-option-${ia[Ce]?.botId}` : void 0,
                    onChange: (r) => {
                      Fs(r.target.value, r.target.selectionStart), Ds(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Wa(x.value, x.selectionStart) : me(void 0);
                    },
                    onKeyDown: Ps
                  }
                ),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-composer-toolbar",
                    "data-testid": "harness-composer-toolbar",
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-left", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ve ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Ve,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !Ve;
                              Fe(), Vt(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${xt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": xt,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !xt;
                              Fe(), ta(r);
                            },
                            children: t === "zh-CN" ? `回复：${pt ? "仅 @" : Lt} ▾` : `Replies: ${pt ? "Mentions" : Lt} ▾`
                          }
                        ),
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Fa ? "ovs-composer-budget-local" : ""} ${Qe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Fa ? "true" : "false",
                            "aria-label": t === "zh-CN" ? `执行护栏与预算：${wa}` : `Guardrail & budget: ${wa}`,
                            "aria-expanded": Qe,
                            title: Fa ? t === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${f.runCostCapUsd.toFixed(2)} · 工程 ${wa}）`,
                            onClick: () => {
                              const r = !Qe;
                              Fe(), et(r);
                            },
                            children: [
                              "🛡 ",
                              wa
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${c ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Da,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": c,
                            title: _n,
                            onClick: () => {
                              if (!Da) return;
                              const r = !c;
                              Fe(), C(r);
                            },
                            children: [
                              _n,
                              Da ? " ▾" : ""
                            ]
                          }
                        ),
                        oa ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!oa.turnTrace?.workerLinks?.length || !oa.turnTrace?.orcaChatId) && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => be?.(oa.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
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
                          /* @__PURE__ */ e.jsx(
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
                        ] }) : /* @__PURE__ */ e.jsx(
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
              /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-composer-context-footer",
                  "data-testid": "composer-context-footer",
                  children: [
                    /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip",
                        "data-testid": "footer-host-picker-btn",
                        "aria-expanded": w,
                        onClick: () => {
                          const r = !w;
                          Fe(), r && Ht?.(), j(r);
                        },
                        children: [
                          "🖥 ",
                          Ls.label,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "ovs-footer-chip ovs-footer-chip-center",
                        "data-testid": "footer-team-session-btn",
                        "aria-expanded": w,
                        onClick: () => {
                          const r = !w;
                          Fe(), r && Ht?.(), j(r);
                        },
                        children: [
                          "👥 ",
                          A || ie || Va,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Ea ? Ea.title : Na,
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ya?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-footer-status-text", children: Ea ? Ea.title : ya?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Hr(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function cs(t, n, a, s, i, o, l, p, g) {
  const f = Hr(t) ? t.mediaRef.uri : void 0, u = t?.mediaRef.kind === "image", h = f ? l?.[f] : void 0, [m, b] = d.useState(), k = h ?? (m?.uri === f && m?.projectFilePath === g ? m?.url : void 0), [y, $] = d.useState(), L = d.useRef(null), K = t ? le(t.sourceRange.startTime) + Math.min(Math.max(0, le(t.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, G = d.useRef({ sourceTime: K, playing: a, muted: s });
  return G.current = { sourceTime: K, playing: a, muted: s }, d.useEffect(() => {
    if (!f || h || !p) return;
    let A = !0;
    return p(f).then((M) => {
      A && b({ uri: f, url: M, projectFilePath: g });
    }).catch(() => {
    }), () => {
      A = !1;
    };
  }, [f, h, p, g]), d.useEffect(() => {
    if (!k || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(k)) return;
    const A = document.createElement("canvas");
    A.width = i, A.height = o;
    const M = A.getContext("2d", { willReadFrequently: !0 });
    if (!M) return;
    const W = (H, ie, N) => {
      if (!ie || !N) return;
      const E = Math.min(i / ie, o / N);
      M.fillStyle = "#000", M.fillRect(0, 0, i, o), M.drawImage(H, (i - ie * E) / 2, (o - N * E) / 2, ie * E, N * E), $({ url: k, frame: M.getImageData(0, 0, i, o) });
    };
    if (u) {
      const H = new Image();
      return H.crossOrigin = "anonymous", H.onload = () => W(H, H.naturalWidth, H.naturalHeight), H.src = k, () => {
        H.onload = null, H.removeAttribute("src");
      };
    }
    const R = document.createElement("video");
    L.current = R, R.playsInline = !0, R.crossOrigin = "anonymous", R.preload = "auto";
    let ae;
    const Y = () => {
      !R.seeking && R.readyState >= 2 && W(R, R.videoWidth, R.videoHeight);
    }, he = () => {
      L.current === R && (Y(), ae = R.requestVideoFrameCallback(he));
    };
    return R.onloadedmetadata = () => ds(R, G.current, !0), R.onloadeddata = Y, R.onseeked = Y, R.requestVideoFrameCallback ? ae = R.requestVideoFrameCallback(he) : R.ontimeupdate = Y, R.src = k, () => {
      L.current = null, ae !== void 0 && R.cancelVideoFrameCallback(ae), R.pause(), R.onloadedmetadata = R.onloadeddata = R.onseeked = R.ontimeupdate = null, R.removeAttribute("src"), R.load();
    };
  }, [k, u, i, o]), d.useEffect(() => {
    L.current && ds(L.current, G.current);
  }, [k, t?.id, K, a, s]), y?.url === k ? y?.frame : void 0;
}
function ds(t, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (t.muted = s, a || t.pause(), !t.readyState) return;
  const o = Math.min(n, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (t.currentTime = o), a && t.paused && t.play().catch(() => {
  });
}
const fn = 0.25, bn = 4, nn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], us = [0.5, 1, 1.5, 2, 3], qe = 480, Ke = 270;
function ms(t) {
  if (!Number.isFinite(t)) return 1;
  const n = Math.max(fn, Math.min(bn, t));
  return Math.round(n * 100) / 100;
}
function hs(t, n) {
  if (n === "in")
    return nn.find((s) => s > t + 1e-4) ?? bn;
  for (let a = nn.length - 1; a >= 0; a -= 1) {
    const s = nn[a];
    if (s < t - 1e-4)
      return s;
  }
  return fn;
}
function Wr(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Zr(t, n) {
  const a = Pa(t.rate), s = Pa(n);
  return a.num === s.num && a.den === s.den ? t.value : bs(t, n, "nearest").value;
}
function Ur(t, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Zr(n, s));
  return oi(t, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Vr(t, n, a) {
  const s = Math.max(0, le(a));
  let i = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !zt(b))) {
      for (const k of b.clips) {
        if (!k.enabled) continue;
        const y = le(k.timelineStart), $ = y + Math.max(0.04, le(k.sourceRange.duration));
        if (s >= y - 1e-4 && s <= $ + 1e-4) {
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
  if (i || (i = n), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const o = le(i.timelineStart), l = Math.max(0.04, le(i.sourceRange.duration)), p = o + l;
  if (s < o - 1e-4 || s > p + 1e-4)
    return null;
  const g = t.tracks.find(
    (b) => b.clips.some((k) => k.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, k) => le(b.timelineStart) - le(k.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), h = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, k = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= k + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, y / k)), L = Bn(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: L.displayNameZh,
        displayNameEn: L.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: $,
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
    const b = i.transitionOut, k = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = p - k;
    if (s >= y - 1e-4 && s <= p + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, (s - y) / k)), L = Bn(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: L.displayNameZh,
        displayNameEn: L.displayNameEn,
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
function ps(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Mi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Si(s.data), o = ji.safeParse({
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
function qr(t, n, a, s) {
  const i = Math.max(0, le(a));
  let o = null, l = null;
  for (const f of t.tracks)
    if (!(f.kind !== "video" || !zt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const h = le(u.timelineStart), m = Math.max(0.04, le(u.sourceRange.duration)), b = h + m;
        if (i >= h - 1e-4 && i <= b + 1e-4) {
          const k = ps(u);
          if (k) {
            o = u, l = k;
            break;
          }
        }
      }
      if (o && l)
        break;
    }
  if (o && l) {
    const f = le(o.timelineStart), u = Math.max(0, i - f), h = Math.min(l.params.durationSec, u);
    return {
      ...l,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (s)
    return null;
  const p = ps(n);
  if (!n || !p)
    return null;
  const g = Math.min(
    p.params.durationSec,
    Math.max(0.35, p.params.durationSec * 0.35)
  );
  return {
    ...p,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function fs(t) {
  const n = t?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = li.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ei(s.data), o = ci.safeParse({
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
function Kr(t, n, a, s) {
  const i = Math.max(0, le(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const p of l.clips) {
        if (!p.enabled || !p.mathExplainer) continue;
        const g = le(p.timelineStart), f = Math.max(0.04, le(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = zn(p.mathExplainer.templateId);
          return {
            clipId: p.id,
            scene: p.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              p.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = zn(n.mathExplainer.templateId);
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
function Xr(t, n, a, s) {
  const i = Math.max(0, le(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const p of l.clips) {
        if (!p.enabled || !p.motion3D) continue;
        const g = le(p.timelineStart), f = Math.max(0.04, le(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = Zn(p.motion3D.presetId);
          return {
            clipId: p.id,
            scene: p.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(p.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = Zn(n.motion3D.presetId);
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
function Gr(t, n, a, s) {
  const i = Math.max(0, le(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const p of l.clips) {
        if (!p.enabled) continue;
        const g = le(p.timelineStart), f = Math.max(0.04, le(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = fs(p);
          if (u)
            return {
              clipId: p.id,
              ...u,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = fs(n);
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
function vo({
  locale: t,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: p,
  projectFilePath: g,
  luts: f,
  playhead: u,
  isPlaying: h,
  canUndo: m,
  canRedo: b,
  cursorsHidden: k,
  splitCompareOpen: y,
  splitPositionPct: $,
  comparePatch: L,
  isExpanded: K = !1,
  onToggleExpand: G,
  onImportMedia: A,
  onOpenProject: M,
  onGenerateFirstShot: W,
  onTogglePlay: R,
  onUndo: ae,
  onRedo: Y,
  onToggleCursorsHidden: he,
  onToggleSplitCompare: H,
  onChangeSplitPosition: ie
}) {
  const N = s?.enabled && !a.tracks.some((v) => !zt(v) && v.clips.some((F) => F.id === s.id)) ? s : null, [E, B] = d.useState("16:9"), [D, U] = d.useState(!1), [V, ce] = d.useState("fit"), [ee, ge] = d.useState(1), [de, $e] = d.useState({
    x: 0,
    y: 0
  }), [ht, O] = d.useState(!1), [q, fe] = d.useState({ width: 0, height: 0 }), _t = d.useRef(null), Ht = d.useRef(null), Et = d.useRef(null), ea = d.useRef(null), at = d.useRef(null), pt = d.useRef(null), Dt = d.useRef(null), _e = d.useRef(null), Ae = d.useRef(null), Me = d.useRef(null), [Xe, Be] = d.useState(!1);
  d.useEffect(() => {
    const v = _t.current;
    if (!v) return;
    (() => {
      const se = v.getBoundingClientRect();
      if (se.width > 0 && se.height > 0) {
        const ye = Math.floor(se.width), Ne = Math.floor(se.height);
        fe(
          (ke) => ke.width === ye && ke.height === Ne ? ke : { width: ye, height: Ne }
        );
      }
    })();
    let X = null;
    return typeof ResizeObserver < "u" && (X = new ResizeObserver((se) => {
      const ye = se[0];
      if (!ye) return;
      const Ne = Math.floor(ye.contentRect.width), ke = Math.floor(ye.contentRect.height);
      Ne > 0 && ke > 0 && fe(
        (De) => De.width === Ne && De.height === ke ? De : { width: Ne, height: ke }
      );
    }), X.observe(v)), () => {
      X?.disconnect();
    };
  }, []);
  const ze = d.useMemo(() => {
    if (q.width <= 0 || q.height <= 0) return null;
    const v = Wr(E), F = Math.max(1, q.width - 4), X = Math.max(1, q.height - 4), se = Math.max(1, Math.floor(Math.min(F, X * v))), ye = Math.max(1, Math.floor(se / v));
    return { width: se, height: ye };
  }, [q.width, q.height, E]), Ge = V === "fit" ? 1 : ee, Se = V === "custom" && ee > 1, ft = d.useMemo(() => {
    if (!Se) return { maxX: 0, maxY: 0 };
    const v = ze?.width ?? qe, F = ze?.height ?? Ke, X = q.width > 0 ? q.width : v, se = q.height > 0 ? q.height : F;
    return {
      maxX: Math.max(0, Math.round((v * ee - X) / 2)),
      maxY: Math.max(0, Math.round((F * ee - se) / 2))
    };
  }, [Se, ze, q.width, q.height, ee]), Ot = d.useCallback(
    (v, F) => ({
      x: Math.max(-ft.maxX, Math.min(ft.maxX, Math.round(v))),
      y: Math.max(-ft.maxY, Math.min(ft.maxY, Math.round(F)))
    }),
    [ft.maxX, ft.maxY]
  ), wt = d.useMemo(
    () => Se ? Ot(de.x, de.y) : { x: 0, y: 0 },
    [Se, Ot, de.x, de.y]
  ), Ft = d.useCallback(() => {
    ce("fit"), ge(1), $e({ x: 0, y: 0 });
  }, []), Pe = d.useCallback((v) => {
    const F = ms(v);
    ce("custom"), ge(F), F <= 1 && $e({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const v = _t.current;
    if (!v) return;
    const F = (X) => {
      if (!(X.ctrlKey || X.metaKey)) return;
      X.preventDefault();
      const se = X.deltaY < 0 ? 1.2 : 1 / 1.2;
      ce("custom"), ge((ye) => {
        const Ne = ms(ye * se);
        return Ne <= 1 && $e({ x: 0, y: 0 }), Ne;
      });
    };
    return v.addEventListener("wheel", F, { passive: !1 }), () => {
      v.removeEventListener("wheel", F);
    };
  }, []), d.useEffect(() => () => {
    _e.current?.(), _e.current = null;
  }, []);
  const bt = d.useMemo(() => La(f), [f]), Ct = d.useMemo(
    () => Ur(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), Ee = d.useMemo(
    () => Vr(a, N, u),
    [a, N, u]
  ), dt = Math.max(2, Ct.reduce((v, F) => v + F.text.split(/\r?\n/).length, 0)), nt = le(u), He = (v) => v ? a.tracks.filter(zt).flatMap((F) => F.clips).find((F) => F.id === v && F.enabled) : void 0, We = a.tracks.filter((v) => v.kind === "video" && zt(v)).reverse().flatMap((v) => v.clips).find((v) => {
    const F = nt - le(v.timelineStart);
    return ii(v) && F >= 0 && F < le(v.sourceRange.duration);
  }), re = i && !h ? N : We, oe = !!re, Mt = Ee?.blendOptions, xe = re && (re.id === Mt?.fromSeed || re.id === Mt?.toSeed) ? Mt : void 0, be = xe ? He(re?.id === xe.fromSeed ? xe.toSeed : xe.fromSeed) : void 0, Q = cs(
    re,
    re ? nt - le(re.timelineStart) : 0,
    h,
    !1,
    qe,
    Ke,
    l,
    p,
    g
  ), Je = Ee?.transition.durationSec ?? 0, ue = be ? le(be.sourceRange.duration) : 0, Ta = (be?.id === xe?.fromSeed ? ue - Je : 0) + Je * (xe?.progress ?? 0), St = cs(
    be?.id !== re?.id ? be : null,
    Ta,
    !1,
    !0,
    qe,
    Ke,
    l,
    p,
    g
  ), gt = d.useMemo(() => ({
    ...re ? { [re.id]: Q ?? rn(re, qe, Ke) } : {},
    ...be ? { [be.id]: St ?? rn(be, qe, Ke) } : {}
  }), [re, Q, be, St]), vt = !!(vs(re?.id, gt, xe) || re?.metadata?.storyboard === !0), Ze = d.useMemo(
    () => qr(
      a,
      N,
      u,
      h
    ),
    [a, N, u, h]
  ), st = d.useMemo(
    () => Xr(a, N, u, h),
    [a, N, u, h]
  ), Ye = d.useMemo(
    () => Kr(
      a,
      N,
      u,
      h
    ),
    [a, N, u, h]
  ), Ue = d.useMemo(
    () => Gr(
      a,
      N,
      u,
      h
    ),
    [a, N, u, h]
  ), ut = d.useMemo(() => {
    if (!y || !o)
      return null;
    const v = L ?? {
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
      const F = ri(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: F.nodeGraphs.find((se) => se.id === o.id) ?? F.nodeGraphs[0] ?? o,
        luts: La(F.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: bt,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, L, a, bt]);
  d.useEffect(() => {
    let v = !1;
    const F = Vn(), X = Vn();
    return pt.current = F, Dt.current = X, Promise.all([
      F.initialize(Et.current),
      X.initialize(at.current)
    ]).then(() => {
      v || Be(!0);
    }), () => {
      v = !0, F.dispose(), X.dispose(), pt.current = null, Dt.current = null;
    };
  }, []), d.useEffect(() => {
    const v = a.nodeGraphs.find((X) => X.id === re?.nodeGraphId) ?? o;
    !Xe || !v || !vt || !Un(v)?.ok || (qn({
      graph: v,
      luts: bt,
      activeClip: re ?? null,
      width: qe,
      height: Ke,
      renderer: pt.current ?? void 0,
      transitionBlend: xe,
      decodedFrames: gt
    }), y && ut && at.current && (Dt.current?.attachFallbackCanvas(at.current), Un(ut.graph)?.ok && qn({
      graph: ut.graph,
      luts: ut.luts,
      activeClip: re ?? null,
      width: qe,
      height: Ke,
      renderer: Dt.current ?? void 0,
      transitionBlend: xe,
      decodedFrames: gt
    })));
  }, [
    Xe,
    vt,
    o,
    bt,
    re,
    a.nodeGraphs,
    gt,
    u,
    y,
    ut,
    xe
  ]), d.useEffect(() => {
    const v = ea.current;
    if (!v) return;
    const F = v.getContext("2d");
    if (!F) return;
    if (Ye) {
      const se = Ii({
        scene: Ye.scene,
        timeSec: Ye.localTimeSec,
        width: qe,
        height: Ke
      });
      Aa(F, se);
      return;
    }
    if (st) {
      const se = Ti({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: qe,
        height: Ke
      });
      Aa(F, se);
      return;
    }
    if (Ue) {
      const se = $i({
        templateId: Ue.templateId,
        timeSec: Ue.localTimeSec,
        params: Ue.params,
        width: qe,
        height: Ke
      });
      Aa(F, se);
      return;
    }
    if (!Ze) {
      F.clearRect(0, 0, qe, Ke);
      return;
    }
    const X = _i({
      templateId: Ze.templateId,
      timeSec: Ze.localTimeSec,
      params: Ze.params,
      width: qe,
      height: Ke
    });
    Aa(F, X);
  }, [Ye, st, Ue, Ze]);
  const Wt = (v) => {
    const F = Ht.current;
    if (!F) return;
    const X = F.getBoundingClientRect();
    if (X.width <= 0) return;
    const se = Math.round(
      Math.max(0, Math.min(100, (v - X.left) / X.width * 100))
    );
    ie(se);
  }, Rt = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Me.current = v.pointerId, U(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Wt(v.clientX);
  }, At = (v) => {
    D && (Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current || (v.stopPropagation(), Wt(v.clientX)));
  }, it = (v) => {
    if (D && !(Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current) && (v.stopPropagation(), Me.current = null, U(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, mt = (v) => {
    if (!Se || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), _e.current?.(), _e.current = null;
    const F = v.currentTarget, X = v.pointerId;
    if (Ae.current = X, typeof F.setPointerCapture == "function")
      try {
        F.setPointerCapture(X);
      } catch {
      }
    const se = v.clientX, ye = v.clientY, Ne = wt.x, ke = wt.y, De = (et) => {
      const Ve = et;
      if (Ae.current !== null && typeof Ve.pointerId == "number" && Ve.pointerId !== Ae.current || !Number.isFinite(Ve.clientX) || !Number.isFinite(Ve.clientY))
        return;
      const Vt = Ve.clientX - se, xt = Ve.clientY - ye;
      $e(Ot(Ne + Vt, ke + xt));
    }, jt = () => {
      if (Ae.current = null, typeof window < "u" && (window.removeEventListener("pointermove", De), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), window.removeEventListener("blur", Qe)), typeof F.releasePointerCapture == "function")
        try {
          F.releasePointerCapture(X);
        } catch {
        }
    }, Qe = (et) => {
      et.type !== "blur" && Ae.current !== null && typeof et.pointerId == "number" && et.pointerId !== Ae.current || (_e.current = null, jt(), O(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", De), window.addEventListener("pointerup", Qe), window.addEventListener("pointercancel", Qe), window.addEventListener("blur", Qe)), _e.current = jt, O(!0);
  }, pe = Math.max(0, Math.min(100, $)), je = xs(a).length, Zt = V === "custom" && us.some((v) => Math.abs(v - ee) < 1e-4), Ut = V === "fit" ? "fit" : String(ee), pa = {
    ...ze ? {
      width: `${ze.width}px`,
      height: `${ze.height}px`
    } : {},
    ...V === "custom" ? {
      transform: `translate3d(${wt.x}px, ${wt.y}px, 0) scale(${Ge})`
    } : {}
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "aio-preview-stage",
      "data-testid": "zone-preview-stage",
      "data-ovs-target": "zone:preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: N?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": t === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": t === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: t === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: V === "custom" && ee <= fn,
                  onClick: () => Pe(hs(Ge, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ut,
                  onChange: (v) => {
                    const F = v.target.value;
                    F === "fit" ? Ft() : Pe(Number(F));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    V === "custom" && !Zt && /* @__PURE__ */ e.jsxs("option", { value: String(ee), children: [
                      Math.round(ee * 100),
                      "%"
                    ] }),
                    us.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
                      Math.round(v * 100),
                      "%"
                    ] }, v))
                  ]
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": t === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: t === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: V === "custom" && ee >= bn,
                  onClick: () => Pe(hs(Ge, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${V === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ft,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${y ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": y,
                onClick: H,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !k,
                onClick: he,
                children: k ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${K ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": K,
                title: K ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => G?.(),
                children: K ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!je && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => A?.(),
            children: [
              "含未绑定占位分镜 (",
              je,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: _t,
              className: `aio-viewport-stage-box ${Se ? "aio-viewport-pannable" : ""} ${ht ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Ht,
                  className: `aio-viewport-frame aio-aspect-${E.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": V,
                  "data-preview-zoom-scale": Ge.toFixed(2),
                  "data-preview-pan-x": String(wt.x),
                  "data-preview-pan-y": String(wt.y),
                  style: pa,
                  onDragOver: (v) => {
                    !oe && A && v.dataTransfer.types.includes("Files") && v.preventDefault();
                  },
                  onDrop: (v) => {
                    !oe && A && v.dataTransfer.files.length && (v.preventDefault(), A(Array.from(v.dataTransfer.files)));
                  },
                  onPointerDown: mt,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Ft();
                  },
                  children: [
                    !oe && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !A,
                            onClick: () => A?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: W, children: "AI 生成首镜" }),
                        M && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: M, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    oe && !vt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: re?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Et,
                        width: qe,
                        height: Ke,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": re?.metadata?.storyboard === !0 ? re.name : void 0,
                        "data-decoded-media": Q ? "true" : void 0,
                        "data-active-transition-preset": Ee?.transition.presetId ?? "",
                        hidden: !vt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ea,
                        width: qe,
                        height: Ke,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ze?.templateId ?? "",
                        "data-motion-window-mode": Ze?.mode ?? "",
                        hidden: !oe,
                        "aria-hidden": "true"
                      }
                    ),
                    oe && Ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Ee.displayNameZh} ${Math.round(Ee.progress * 100)}%` : `Transition · ${Ee.displayNameEn} ${Math.round(Ee.progress * 100)}%`
                      }
                    ),
                    oe && !Ee && Ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ye.titleZh}` : `Math Motion · ${Ye.titleEn}`
                      }
                    ),
                    oe && !Ee && !Ye && st && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    oe && !Ee && !Ye && !st && Ue && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ue.titleZh}` : `Motion Canvas · ${Ue.titleEn}`
                      }
                    ),
                    oe && !Ee && !Ye && !st && !Ue && Ze && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ze.nameZh}` : `Motion · ${Ze.nameEn}`
                      }
                    ),
                    oe && Ct.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: dt > 2 ? {
                          WebkitLineClamp: dt,
                          fontSize: `${10.5 / dt}cqh`
                        } : void 0, children: Ct.map((v, F) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: v.style && /^#[0-9a-f]{6}$/i.test(v.style.color) ? v.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: [
                              F > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              v.text
                            ]
                          },
                          v.id
                        )) })
                      }
                    ),
                    oe && y && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${pe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: qe,
                                  height: Ke,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !vt
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: t === "zh-CN" ? "修改前" : "Before" }),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: t === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-divider",
                              "data-testid": "split-compare-divider",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": t === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-valuenow": pe,
                              tabIndex: 0,
                              style: { left: `${pe}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Rt,
                              onPointerMove: At,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), ie(Math.max(0, pe - 5))) : v.key === "ArrowRight" && (v.preventDefault(), ie(Math.min(100, pe + 5)));
                              },
                              children: /* @__PURE__ */ e.jsx("span", { className: "aio-split-handle", "aria-hidden": "true", children: "↔" })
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
          oe && y && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: pe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => ie(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              pe,
              "%）"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !m,
                title: "撤销 (Cmd+Z)",
                onClick: ae,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !b,
                title: "重做 (Cmd+Shift+Z)",
                onClick: Y,
                children: t === "zh-CN" ? "重做" : "Redo"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-center", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "preview-play-btn",
                onClick: R,
                children: h ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ia(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${E === v ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${v}`,
              onClick: () => B(v),
              children: v
            },
            v
          )) })
        ] })
      ]
    }
  );
}
const Jr = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function xo({ project: t, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: l, audition: p, openSettings: g, focusPrompt: f }) {
  const [u, h] = d.useState(!1), [m, b] = d.useState([]), [k, y] = d.useState(""), $ = d.useRef(null);
  d.useEffect(() => {
    f && $.current?.focus();
  }, [f]);
  const [L, K] = d.useState(5), [G, A] = d.useState("480p"), [M, W] = d.useState("16:9"), [R, ae] = d.useState(!1), [Y, he] = d.useState({}), [H, ie] = d.useState(), [N, E] = d.useState(!1), [B, D] = d.useState(), U = t.modelPoolConfig ?? di, V = d.useMemo(() => ui(U.customFalEndpoints).filter((O) => O.modality === "video" && U.enabledModelIds.includes(O.modelId)), [U]), ce = n?.id ?? "new-shot", ee = d.useMemo(() => {
    const O = m.filter((fe) => V.some((_t) => _t.modelId === fe)), q = (fe) => Y[fe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ce,
      prompt: k.trim(),
      endpointIds: (O.length ? O : V.slice(0, 1).map((fe) => fe.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: L,
      resolution: G,
      aspectRatio: M,
      audio: R,
      startImageUrl: Y.startImageUrl?.trim() || void 0,
      endImageUrl: Y.endImageUrl?.trim() || void 0,
      videoUrl: Y.videoUrl?.trim() || void 0,
      referenceImageUrls: q("referenceImageUrls"),
      referenceVideoUrls: q("referenceVideoUrls"),
      referenceAudioUrls: q("referenceAudioUrls")
    };
  }, [k, V, m, u, ce, t.id, L, G, M, R, Y]);
  d.useEffect(() => {
    if (!a || !s || !i || !ee.prompt || !ee.endpointIds.length || !ee.durationSec || ee.durationSec < 2 || ee.durationSec > 45) return;
    let O = !0;
    const q = setTimeout(() => {
      i(ee).then((fe) => {
        O && ie({ request: ee, quote: fe });
      }).catch(() => {
        O && ie({ request: ee, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      O = !1, clearTimeout(q);
    };
  }, [a, s, i, ee, t.costLedger, t.budgetGuard]);
  const ge = H?.request === ee ? H.quote : void 0, de = ge?.ok ? ge.reservedCostUsd : ge?.estimatedCostUsd, $e = t.tracks.filter((O) => O.kind === "take-candidates").flatMap((O) => O.clips.flatMap((q) => q.takes.filter((fe) => fe.mediaRef.metadata?.gatewayProviderId === "fal").map((fe) => ({ carrier: q, take: fe })))), ht = async () => {
    if (!(N || !ge?.ok)) {
      E(!0), D(void 0);
      try {
        D(await o({ ...ee, confirmedMaxCostUsd: ge.reservedCostUsd }));
      } catch {
        D({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        E(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: $, value: k, maxLength: 4e3, disabled: N, onChange: (O) => y(O.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: N, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: u, onChange: (O) => h(O.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...ee.endpointIds] : ee.endpointIds[0] ?? "",
            onChange: (O) => b(Array.from(O.target.selectedOptions, (q) => q.value).slice(0, 3)),
            children: [
              !V.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              V.map((O) => /* @__PURE__ */ e.jsx("option", { value: O.modelId, children: O.displayName }, O.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: L, onChange: (O) => K(Number(O.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: G, onChange: (O) => A(Hn.parse(O.target.value)), children: Hn.options.map((O) => /* @__PURE__ */ e.jsx("option", { children: O }, O)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: M, onChange: (O) => W(Wn.parse(O.target.value)), children: Wn.options.map((O) => /* @__PURE__ */ e.jsx("option", { children: O }, O)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: R, onChange: (O) => ae(O.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Jr.map(([O, q]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          q,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: Y[O] ?? "",
              placeholder: O.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (fe) => he({ ...Y, [O]: fe.target.value })
            }
          )
        ] }, O))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        ge?.ok ? "预算充足" : ge?.messageZh ?? "填写生成参数后显示预算与费用。",
        ge?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void ht(), disabled: !ge?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (N || B) && /* @__PURE__ */ e.jsx("p", { role: "status", children: N ? "正在生成并下载候选镜头…" : B?.messageZh }),
    B?.lanes?.filter((O) => !O.ok).map((O) => /* @__PURE__ */ e.jsxs("small", { children: [
      O.endpointId,
      "：",
      O.errorMessage ?? "生成失败"
    ] }, O.endpointId)),
    $e.map(({ carrier: O, take: q }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: q.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => p(O.id, q.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(q.id), children: "采用到主轨 V1" })
    ] }, q.id))
  ] });
}
export {
  po as A,
  uo as B,
  xo as F,
  fo as M,
  Ir as N,
  vo as P,
  io as S,
  Dr as V,
  ro as a,
  Ya as b,
  Di as c,
  co as d,
  Kn as e,
  oo as f,
  La as g,
  mo as h,
  Ai as i,
  ks as j,
  go as k,
  ho as l,
  lo as m,
  bo as n,
  Er as o,
  no as p,
  Vr as q,
  qn as r,
  ps as s,
  so as u
};
