/* Bundled offline from IcestoneTech/video-studio-core@441bebc3b2027d2184c9760c6c2f3746ab2e5565 (@ovs/workbench-ui) */
import { r as d, j as e } from "./react-vendor.js";
import { a1 as ja, J as ce, a2 as Ka, E as an, u as Zs, z as Us, i as kt, K as ps, B as Ra, a3 as Qt, a4 as Vs, a5 as Ks, h as Dn, a6 as Aa, a7 as Fn, a8 as Rn, a9 as qs, aa as Xs, ab as Gs, ac as Js, ad as An, ae as Ys, BROADCAST_MENTION_ALIASES as Qs, af as ei, ag as ti, ah as ai, isBuiltinDirectorSkillId as Pn, ai as ni, I as zt, N as On, aj as si, ak as ii, al as ri, getMathExplainerTemplate as Ln, e as oi, d as li, am as ci, an as di, H as Bn, k as zn } from "./core-schema.js";
import { A as ui, s as mi, C as hi, a as pi, b as fi, c as bi, M as gi } from "./workbench-modals.js";
import { c as vi, a as xi, e as fs, N as yi, r as qa, C as Ni, b as Xa, W as ki, p as wi, d as Ci, g as Mi, f as Si, h as ji, i as Fa, j as Ii, k as Ti, l as _i, m as Hn, n as $i } from "./ovs-engines.js";
const Ei = vi();
function Pa(t) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...t, ...Ei])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function Wn(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: fs(t) };
  } catch (n) {
    return n instanceof yi ? {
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
function Zn() {
  return new ki();
}
function eo(t) {
  return wi(t);
}
function bs(t, n, a) {
  const s = t ? n?.[t] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function nn(t, n, a) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const s = xi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const l = o.createImageData(n, a);
  l.data.set(s.data), o.putImageData(l, 0, 0);
  const h = n * 0.075, g = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${ja(t.timelineStart)} · ${ce(t.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= g) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= g) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > g; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), ($) => $.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > g; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function Un(t) {
  const n = t.width ?? 320, a = t.height ?? 180, s = t.transitionBlend, i = bs(t.activeClip?.id, t.decodedFrames, s), o = i ? void 0 : nn(t.activeClip, n, a);
  if (o) {
    const g = { graph: t.graph, sourceFrame: o, luts: Pa(t.luts) };
    return t.renderer?.renderFrame(g) ?? qa(g, t.capability);
  }
  if (!i)
    return {
      frame: Xa(n, a, [10, 14, 24, 255]),
      plan: fs(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Ni,
      renderTimeMs: 0
    };
  const { source: l } = i, h = Pa(t.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : Xa(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : Xa(n, a, [10, 14, 24, 255]), u = t.graph.nodes.find((m) => m.kind === "output"), p = u ? t.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
    if (u && p) {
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
          ...t.graph.edges.filter((b) => b.id !== p.id),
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
      return t.renderer ? t.renderer.renderFrame({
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
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: l,
    luts: h
  }) : qa(
    {
      graph: t.graph,
      sourceFrame: l,
      luts: h
    },
    t.capability
  );
}
function gs(t) {
  return an(t.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function to(t, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const g = an(t.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (u) => {
      if (u.mediaRef.kind === "missing") f.add(u.id);
      else try {
        await n(u.mediaRef.uri);
      } catch {
        f.add(u.id);
      }
    })).then(() => {
      h && s({ project: t, ids: f });
    }), () => {
      h = !1;
    };
  }, [t, n]);
  const { video: i, all: o } = an(t.tracks), l = n && a?.project === t ? o.filter((h) => a.ids.has(h.id)) : gs(t);
  return {
    pending: !!n && a?.project !== t,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const ao = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let dn = null;
function un(t, n = {}) {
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
function Di(t, n, a) {
  const s = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, l = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = t.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Vn(t, "otio", a);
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
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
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
        { label: "Tracks", value: String(t.tracks.length) },
        { label: "Clips", value: String(h) },
        { label: "Schema", value: `OTIO ${p.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const p = Vn(t, "fcpxml", a);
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
  const g = un(t, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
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
function Ga(t, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : dn;
  if (!s)
    return Di(t, n, a);
  const i = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const p = s.serializeProjectToOtio(t, {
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
    const p = s.exportProjectToFcpxml(t, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), m = s.validateFcpxmlDocument(
      p.xml,
      t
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
    t,
    a.localRender
  ), l = a.outputDir ?? ".work/renders";
  let h = a.overlayAssets;
  if (!h && a.captureOverlayAssets) {
    const p = a.captureOverlayAssets(t, o, { outputDir: l });
    p && typeof p == "object" && !("then" in p && typeof p.then == "function") && (h = p);
  }
  const g = h !== void 0 && Object.keys(h).length > 0, f = s.planFfmpegRender(t, o, {
    outputDir: l,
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
async function no(t, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return Ga(t, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : dn, i = s ? s.createDefaultLocalRenderSpec(t, a.localRender) : un(t, a.localRender), o = a.outputDir ?? ".work/renders", h = {
      ...await a.captureOverlayAssets(t, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return Ga(t, n, {
      ...a,
      overlayAssets: h
    });
  }
  return Ga(t, n, a);
}
function Vn(t, n, a = {}) {
  const s = a.id ?? `exp_${n}_${t.exportManifests.length + 1}`, i = a.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ka.parse({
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
    return Ka.parse({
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
  const o = a.provider !== void 0 ? a.provider : dn, l = o ? o.createDefaultLocalRenderSpec(t, a.localRender) : un(t, a.localRender);
  return Ka.parse({
    id: s,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const da = 0.25, ua = 8, Ja = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Fi(t, n) {
  const a = Ra(t), s = Ra(n);
  return a.num === s.num && a.den === s.den;
}
function sn(t, n) {
  return Fi(t.rate, n) ? { value: t.value, rate: n } : ps(t, n, "nearest");
}
function so(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const a = n.clips.find((s) => s.id === t.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Bt(t, n) {
  return sn(t.sourceRange.duration, n).value;
}
function Ri(t, n = 15) {
  const a = t.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of t.tracks)
    for (const l of o.clips) {
      const h = l.timelineStart.value + Bt(l, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function Kn(t, n) {
  if (n === "in")
    return Ja.find((s) => s > t + 1e-6) ?? ua;
  for (let a = Ja.length - 1; a >= 0; a--) {
    const s = Ja[a];
    if (s < t - 1e-6)
      return s;
  }
  return da;
}
function Ai(t) {
  const n = t.settings.fps, a = [];
  for (const s of t.tracks)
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
          if (l.time.value < 0 || Zs(l.time, o) > 0) continue;
          const h = Us(i.timelineStart, l.time, n);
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
function Pi(t, n, a) {
  const s = Math.max(0, Math.floor(t)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), l = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * l)), g = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = g ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: ja(kt(m, n)),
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
function Oi(t, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < t.length; o++)
    a ^= t.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const l = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * l + 0.3 * h);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const Li = 220, qn = 750, Xn = 864e5, Gn = 9e4, Jn = [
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
function mn(t) {
  let n = 2166136261;
  for (let a = 0; a < t.length; a++)
    n ^= t.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Bi(t) {
  const n = Date.parse(t.createdAtIso), a = t.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function vs(t, n) {
  return t < n ? -1 : t > n ? 1 : 0;
}
function xs(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function zi(t, n) {
  if (xs(t)) return t;
  const a = `${t} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Jn[mn(t) % Jn.length];
}
function Yn(t) {
  return xs(t) ? Qt[t].colorHex : ma[mn(t) % ma.length];
}
const Hi = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Wi = {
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
}, Zi = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Ui = /* @__PURE__ */ new Set([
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
function Vi(t, n) {
  const a = t?.trim().toLowerCase();
  if (!a || Ui.has(a))
    return null;
  const s = n ? Hi.exec(n) : null, i = s ? s[1] : null, o = Wi[a];
  if (o)
    return i ?? o;
  if (!Zi.has(a))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function rn(t, n = 12) {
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
function qi(t) {
  if (t.length <= 1) return [...t];
  const n = [...t].sort((o, l) => vs(o.botId, l.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const l = mn(o.botId) % ma.length;
    let h = o.colorHex;
    for (let g = 0; g < ma.length; g++) {
      const f = ma[(l + g) % ma.length];
      if (!a.has(f)) {
        h = f;
        break;
      }
    }
    a.add(h), s.set(o.botId, h);
  }
  return t.map((o) => {
    const l = s.get(o.botId) ?? o.colorHex;
    return l === o.colorHex ? o : { ...o, colorHex: l };
  });
}
function Xi(t) {
  return t.length <= 16 ? t : `${t.slice(0, 8)}…${t.slice(-6)}`;
}
function Gi(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return t.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Xi(a.botId)}`
  });
}
function Ma(t) {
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
      (o, l) => vs(t[o].botId, t[l].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const l = t[s[o]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let h = o + 1; h < s.length; h++) {
        const g = t[s[h]].relativeOffset;
        if (!g || Math.abs(l.x - g.x) < 0.16 && Math.abs(l.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, l) => {
      const h = Ya[l % Ya.length], g = Math.floor(l / Ya.length), f = Math.min(0.92, Math.max(0.08, h.x + g * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Gi(qi(a));
}
const Ji = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function on(t, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, t))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function Yi(t, n, a, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return on(360 + n * 110 + o * 80, 555 + l * 24, a, s);
  const h = Ji[t] ?? { x: 480 + n * 90, y: 260 };
  return on(h.x + (o - 0.5) * 90, h.y + (l - 0.5) * 40, a, s);
}
function Qi(t, n, a, s, i) {
  if (t && typeof t.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const h = t.getBoundingClientRect(), g = l.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = g.left - h.left + g.width * f, m = g.top - h.top + g.height * u;
        return on(p, m, s, i);
      }
    }
  }
  return Yi(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function ys(t, n) {
  if (t.status === "idle")
    return !1;
  const a = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - a <= s;
}
function er(t, n, a) {
  const s = Ma(
    t.filter((f) => ys(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, h = Math.max(24, l - 88), g = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Qi(n, u, f, o, l);
    for (let b = 0; b < 6 && g.some(
      ($) => Math.abs($.point.x - p) < 156 && Math.abs($.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: u, point: { x: p, y: m } });
  }
  return g;
}
function io(t, n) {
  const a = t ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Ma(a);
  if (a.length === 0) return Ma(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Ma(Array.from(i.values()));
}
function tr(t) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of t) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function ro(t, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(t.tracks.map((p) => [p.id, p])), l = /* @__PURE__ */ new Map();
  for (const p of t.tracks)
    for (const m of p.clips)
      l.set(m.id, m);
  const h = tr(n.tracks);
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
          ($?.subtitleCues ?? []).map((C) => [C.id, C])
        );
        for (const C of y.subtitleCues) {
          const A = L.get(C.id);
          (!$ || !A || C.text !== A.text || JSON.stringify(C.range) !== JSON.stringify(A.range)) && (s[C.id] = i++, a.push({
            targetId: C.id,
            targetAnchor: `clip:${C.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!$) {
        s[y.id] = i++;
        const L = rn(y.name, 10);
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
      const P = JSON.stringify(y.transitionIn) !== JSON.stringify($.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify($.transitionOut), q = JSON.stringify(y.motion3D) !== JSON.stringify($.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify($.metadata?.commercialMotion), X = JSON.stringify(y.timelineStart) !== JSON.stringify($.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify($.sourceRange);
      (P || q || X) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: P || q ? "edit-export-bot" : "director-bot",
        actionBubbleZh: P ? "添加转场动效" : q ? "应用动效参数" : `调整 ${rn(y.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const p of t.nodeGraphs)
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
  })), n.audioMixSpec && JSON.stringify(t.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && a.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), a.length === 0 ? null : { steps: a, enteringTargets: s };
}
function Qn(t, n, a, s) {
  const i = s?.find((l) => l.botId === t)?.displayName, o = (a || i || "").trim();
  return o && o !== t ? o : Qt[n].displayNameZh;
}
class oo {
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
    const a = n.phase === "stepping" ? Li : qn;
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
      const g = s.get(l);
      if (g && g.state !== "working") continue;
      const f = h.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((F) => F.kind === "tool" && F.state === "running"), b = [...p].reverse().find((F) => F.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, $ = Vi(N, y);
      if (!$) continue;
      const P = Bi(h);
      if (P === void 0) continue;
      const q = Math.min(P, n);
      if (!g && n - q > Gn) continue;
      const X = i.get(l), L = X ? `${X.role ?? ""} ${X.displayName}` : void 0, C = zi(l, L), A = g?.state === "working";
      o.push({
        botId: l,
        role: C,
        displayNameZh: Qn(
          l,
          C,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Yn(l),
        status: "working",
        targetAnchor: $,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ki(y, C, N),
        updatedAtIso: A ? new Date(n).toISOString() : new Date(q).toISOString(),
        ttlMs: A ? Xn : Gn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", l = a.actor?.botId, h = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const m = a.steps[p];
      f.set(m.role, m);
    }
    const u = [];
    for (const [p, m] of f.entries()) {
      const b = !!l && l !== "bot" && (p === g || f.size === 1), N = b ? l : p, y = Qn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: Yn(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? qn : Xn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const l = Ma(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = l, this.cachedEnteringTargets = h, a && g && this.onChange();
  }
}
const Ns = "ovs.workbench.layout.v1", ks = 356, Jt = 304, ar = 580, ws = 312, Yt = 240, nr = 540, Cs = 260, Qa = 168, sr = 52, Sa = 8, Ms = 42, ir = 360, rr = 260, or = 300, Ss = {
  compact: 38,
  standard: 52,
  wide: 74
};
function ct(t, n, a) {
  const s = Math.max(n, a), i = Math.round(t);
  return Math.max(n, Math.min(s, i));
}
function js(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function lr(t, n, a) {
  const s = (n ? Sa : 0) + (a ? Sa : 0), l = (n ? Jt : 0) + (a ? Yt : Ms) + s, h = Math.min(
    ir,
    Math.max(rr, t - l)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function en(t, n, a, s) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, l = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, g = (l ? Sa : 0) + (h ? Sa : 0), f = lr(
    i,
    l,
    h
  ), u = Math.max(
    180,
    Math.min(ar, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(nr, Math.floor(i * 0.4))
  );
  let m, b, N, y, $, P;
  if (l && h) {
    const ne = Math.max(
      0,
      Math.floor(i - g - f)
    ), re = Math.min(Jt, u), j = Math.min(Yt, p);
    m = ct(a.leftHubWidth, re, u), b = ct(
      a.rightDrawerWidth,
      j,
      p
    );
    let E = m + b - ne;
    if (E > 0) {
      const U = Math.max(0, b - j), W = Math.min(E, U);
      b -= W, E -= W;
    }
    if (E > 0) {
      const U = Math.max(0, m - re), W = Math.min(E, U);
      m -= W, E -= W;
    }
    if (E > 0) {
      const U = Math.min(E, Math.max(0, b - 160));
      b -= U, E -= U;
    }
    if (E > 0) {
      const U = Math.min(E, Math.max(0, m - 180));
      m -= U, E -= U;
    }
    if (E > 0) {
      const U = Math.min(E, b);
      b -= U, E -= U, m = Math.max(0, m - E);
    }
    const ee = Math.max(
      0,
      Math.floor(i - b - g - f)
    ), H = Math.max(
      0,
      Math.floor(i - m - g - f)
    );
    y = Math.max(m, Math.min(u, ee)), N = Math.min(Jt, y), P = Math.max(b, Math.min(p, H)), $ = Math.min(Yt, P);
  } else if (l) {
    const ne = Math.max(
      0,
      Math.floor(
        i - Ms - g - f
      )
    );
    y = Math.max(
      Math.min(Jt, ne),
      Math.min(u, ne)
    ), N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y), P = p, $ = Math.min(Yt, P), b = ct(a.rightDrawerWidth, $, P);
  } else if (h) {
    const ne = Math.max(
      0,
      Math.floor(i - g - f)
    );
    P = Math.max(
      Math.min(Yt, ne),
      Math.min(p, ne)
    ), $ = Math.min(Yt, P), b = ct(a.rightDrawerWidth, $, P), y = u, N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Jt, y), m = ct(a.leftHubWidth, N, y), P = p, $ = Math.min(Yt, P), b = ct(a.rightDrawerWidth, $, P);
  const q = sr + Sa, X = Math.max(
    0,
    Math.floor(o - q - Qa)
  ), L = Math.min(
    or,
    X
  ), C = Math.max(
    Qa,
    Math.floor(o - q - L)
  ), A = Math.min(Qa, C), F = ct(
    a.timelineHeight,
    A,
    C
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: F,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: $,
      rightMax: P,
      timelineMin: A,
      timelineMax: C
    }
  };
}
function cr() {
  const t = {
    leftHubWidth: ks,
    rightDrawerWidth: ws,
    timelineHeight: Cs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(Ns);
    if (!n) return t;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return t;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : t.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : t.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : t.timelineHeight, h = js(s.trackDensity) ? s.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: l,
      trackDensity: h
    };
  } catch {
    return t;
  }
}
function dr(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ns,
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
function es() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function lo(t, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => cr()
  ), [l, h] = d.useState(() => es()), [g, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const G = t.current?.getBoundingClientRect(), pe = es(), te = G && Number.isFinite(G.width) && G.width > 0 ? Math.round(G.width) : pe.width, ge = G && Number.isFinite(G.height) && G.height > 0 ? Math.round(G.height) : pe.height;
      h(
        (de) => de.width === te && de.height === ge ? de : { width: te, height: ge }
      );
    };
    W(), window.addEventListener("resize", W);
    let O = null;
    return typeof ResizeObserver < "u" && t.current && (O = new ResizeObserver((J) => {
      const G = J[0];
      if (!G) return;
      const { width: pe, height: te } = G.contentRect;
      if (pe > 0 && te > 0) {
        const ge = Math.round(pe), de = Math.round(te);
        h(
          (_e) => _e.width === ge && _e.height === de ? _e : { width: ge, height: de }
        );
      }
    }), O.observe(t.current)), () => {
      window.removeEventListener("resize", W), O?.disconnect();
    };
  }, [t]);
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: $ } = m, P = i.trackDensity, q = Ss[P], X = d.useCallback(
    (W) => {
      o((O) => {
        const J = W(O);
        return dr(J), J;
      });
    },
    []
  ), L = d.useCallback(
    (W) => {
      Number.isFinite(W) && X((O) => {
        const J = en(
          l.width,
          l.height,
          {
            leftHubWidth: O.leftHubWidth,
            rightDrawerWidth: O.rightDrawerWidth,
            timelineHeight: O.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), G = ct(
          W,
          J.bounds.leftMin,
          J.bounds.leftMax
        ), pe = a && s && O.rightDrawerWidth > J.rightDrawerWidth ? J.rightDrawerWidth : O.rightDrawerWidth;
        return O.leftHubWidth === G && O.rightDrawerWidth === pe ? O : { ...O, leftHubWidth: G, rightDrawerWidth: pe };
      });
    },
    [l.width, l.height, a, s, X]
  ), C = d.useCallback(() => {
    L(ks);
  }, [L]), A = d.useCallback(
    (W) => {
      Number.isFinite(W) && X((O) => {
        const J = en(
          l.width,
          l.height,
          {
            leftHubWidth: O.leftHubWidth,
            rightDrawerWidth: O.rightDrawerWidth,
            timelineHeight: O.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), G = ct(
          W,
          J.bounds.rightMin,
          J.bounds.rightMax
        ), pe = a && s && O.leftHubWidth > J.leftHubWidth ? J.leftHubWidth : O.leftHubWidth;
        return O.rightDrawerWidth === G && O.leftHubWidth === pe ? O : { ...O, leftHubWidth: pe, rightDrawerWidth: G };
      });
    },
    [l.width, l.height, a, s, X]
  ), F = d.useCallback(() => {
    A(ws);
  }, [A]), ne = d.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const O = ct(
        W,
        b.timelineMin,
        b.timelineMax
      );
      X(
        (J) => J.timelineHeight === O ? J : { ...J, timelineHeight: O }
      );
    },
    [b.timelineMin, b.timelineMax, X]
  ), re = d.useCallback(() => {
    const W = ct(
      Cs,
      b.timelineMin,
      b.timelineMax
    );
    X((O) => ({ ...O, timelineHeight: W }));
  }, [b.timelineMin, b.timelineMax, X]), j = d.useCallback(
    (W) => {
      js(W) && X(
        (O) => O.trackDensity === W ? O : { ...O, trackDensity: W }
      );
    },
    [X]
  ), E = d.useCallback(() => {
    f((W) => W === "preview" ? "none" : "preview");
  }, []), ee = d.useCallback(() => {
    f((W) => W === "timeline" ? "none" : "timeline");
  }, []), H = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${$}px`,
      "--aio-track-row-height": `${q}px`
    }),
    [N, y, $, q]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: $,
    trackDensity: P,
    trackRowHeight: q,
    bounds: b,
    expandedZone: g,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: L,
    resetLeftHubWidth: C,
    setRightDrawerWidth: A,
    resetRightDrawerWidth: F,
    setTimelineHeight: ne,
    resetTimelineHeight: re,
    setTrackDensity: j,
    toggleExpandPreview: E,
    toggleExpandTimeline: ee,
    restoreExpandedZone: H,
    setIsResizing: p
  };
}
const ur = 16;
function co({
  testId: t,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: l = !1,
  stepPx: h = ur,
  title: g,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), $ = d.useRef(null), P = d.useRef({
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  });
  P.current = {
    min: i,
    max: o,
    reverseDelta: l,
    orientation: n,
    onResize: u,
    onResizeEnd: p
  };
  const q = d.useCallback(() => {
    const C = y.current;
    if (C) {
      if (y.current = null, $.current = null, C.cleanup(), C.captureElement && typeof C.captureElement.releasePointerCapture == "function")
        try {
          C.captureElement.releasePointerCapture(C.pointerId);
        } catch {
        }
      N(!1), P.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    q();
  }, [q]);
  const X = (C) => {
    if (typeof C.button == "number" && C.button !== 0) return;
    C.preventDefault(), C.stopPropagation(), q();
    const A = C.currentTarget, F = C.pointerId;
    if ($.current = F, typeof A.setPointerCapture == "function")
      try {
        A.setPointerCapture(F);
      } catch {
      }
    const ne = n === "vertical" ? C.clientX : C.clientY, re = s, j = (ee) => {
      const H = ee;
      if ($.current !== null && typeof H.pointerId == "number" && H.pointerId !== $.current)
        return;
      const U = P.current, W = U.orientation === "vertical" ? H.clientX : H.clientY;
      if (!Number.isFinite(W)) return;
      const O = W - ne, J = U.reverseDelta ? -O : O, G = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + J))
      );
      U.onResize(G);
    }, E = (ee) => {
      ee.type !== "blur" && $.current !== null && typeof ee.pointerId == "number" && ee.pointerId !== $.current || q();
    };
    typeof window < "u" && (window.addEventListener("pointermove", j), window.addEventListener("pointerup", E), window.addEventListener("pointercancel", E), window.addEventListener("blur", E)), y.current = {
      startPos: ne,
      startValue: re,
      pointerId: C.pointerId,
      captureElement: A,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", E), window.removeEventListener("pointercancel", E), window.removeEventListener("blur", E));
      }
    }, N(!0), f?.();
  }, L = (C) => {
    let A = 0;
    if (n === "vertical" ? C.key === "ArrowRight" ? A = 1 : C.key === "ArrowLeft" && (A = -1) : C.key === "ArrowDown" ? A = 1 : C.key === "ArrowUp" && (A = -1), A === 0) return;
    C.preventDefault();
    const F = (l ? -A : A) * h, ne = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + F))
    );
    u(ne);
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
      onPointerDown: X,
      onKeyDown: L,
      onDoubleClick: (C) => {
        C.preventDefault(), C.stopPropagation(), m();
      }
    }
  );
}
function mr(t, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function hr(t, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = a?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : l === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function pr(t, n) {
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
function uo({
  projectName: t,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: h,
  orcaHostProbe: g,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: p = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: N,
  systemPopoverOpen: y,
  onRenameProject: $,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: q,
  onToggleSplitCompare: X,
  onTogglePluginProposals: L,
  onOpenExportModal: C,
  onToggleLocale: A,
  onToggleSystemPopover: F
}) {
  const [ne, re] = d.useState(!1), [j, E] = d.useState(t), ee = () => {
    re(!1);
    const J = j.trim();
    J && J !== t ? $(J) : E(t);
  }, H = mr(g, h), U = hr(
    n,
    g,
    h,
    f,
    u,
    p
  ), W = pr(n, m), O = u + p;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ne ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: j,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (J) => E(J.target.value),
              onBlur: ee,
              onKeyDown: (J) => {
                J.key === "Enter" && ee(), J.key === "Escape" && (E(t), re(!1));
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
                E(t), re(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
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
              onClick: L,
              children: /* @__PURE__ */ e.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${O})` : `Proposals / Needs Me (${O})` })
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
              onClick: X,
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
              onClick: C,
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
              onClick: F,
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
              onClick: P,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${H}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: U })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${W.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: W.label })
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
              onClick: C,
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
              onClick: A,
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
              onClick: F,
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
function mo({
  presence: t,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, l] = d.useState(
    () => s ?? Date.now()
  ), [h, g] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || t.length === 0) return;
    l(Date.now());
    const m = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [s, a, t]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const m = () => g((N) => N + 1);
    window.addEventListener("resize", m);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [t, a]);
  const p = d.useMemo(
    () => a ? [] : er(t, n?.current, f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, f, n, h, a]
  );
  return a || p.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: p.map(({ bot: m, point: b }) => /* @__PURE__ */ e.jsxs(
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
const fr = 8, wa = 0.05, br = 184;
function ts(t) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, t.onEndTransaction?.());
  }, i = (g) => {
    n && t.onMove(g);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", h), t.windowTarget.removeEventListener("pointercancel", l), t.windowTarget.removeEventListener("blur", l), t.windowTarget.removeEventListener("lostpointercapture", l), t.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (n) {
      n = !1, o();
      try {
        t.onAbort();
      } finally {
        s();
      }
    }
  }, h = () => {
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
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", h), t.windowTarget.addEventListener("pointercancel", l), t.windowTarget.addEventListener("blur", l), t.windowTarget.addEventListener("lostpointercapture", l), t.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => n,
    dispose: () => {
      l();
    }
  };
}
function gr() {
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
function vr(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function xr(t, n) {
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
function yr(t) {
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
function Nr(t, n) {
  const a = Math.max(1, Bt(t, n)), i = Math.max(0, t.sourceRange.startTime.value) + a;
  if (t.mediaRef.availableRange) {
    const l = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function kr(t, n) {
  const a = t >= 0 ? "+" : "", s = (t / Math.max(1, n)).toFixed(2);
  return `${a}${t}f / ${a}${s}s`;
}
function as(t) {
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
function ho({
  onImportMedia: t,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: l,
  botPresence: h,
  botActions: g,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: y,
  onSplitAtPlayhead: $,
  onSplitClipAtFrame: P,
  onMoveClip: q,
  onTrimClip: X,
  onRippleDeleteClip: L,
  onCloseTrackGaps: C,
  onSnapCutsToBeats: A,
  onToggleTrackSolo: F,
  onToggleTrackMute: ne,
  onToggleTrackLock: re,
  onAddVideoTrack: j,
  onAddAudioTrack: E,
  onInsertMediaClip: ee,
  onUpsertSubtitleCue: H,
  onUndo: U,
  onRedo: W,
  onBeginTimelineTransaction: O,
  onEndTimelineTransaction: J,
  trackDensity: G,
  onChangeTrackDensity: pe,
  isExpanded: te = !1,
  onToggleExpand: ge
}) {
  const [de, _e] = d.useState("select"), [ht, B] = d.useState(!0), [V, fe] = d.useState(1), [$t, Ht] = d.useState("standard"), Et = G ?? $t, ea = d.useCallback(
    (c) => {
      pe ? pe(c) : Ht(c);
    },
    [pe]
  ), at = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const w = Math.max(da, Math.min(ua, c)), k = Math.round(w / wa) * wa, S = Math.max(da, Math.min(ua, k));
    return Number(S.toFixed(2));
  }, []), [pt, Dt] = d.useState(!1), [$e, Ae] = d.useState(null), [Me, Xe] = d.useState(
    null
  ), [Be, ze] = d.useState(null), [Ge, Se] = d.useState(null), [ft, Ot] = d.useState(null), [wt, Ft] = d.useState(
    () => b ?? Date.now()
  ), Pe = d.useRef(null), bt = d.useRef(null), Ct = d.useRef(null), Ee = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), dt = d.useRef(null), nt = d.useRef(null), He = d.useRef(null);
  He.current = Be;
  const We = d.useRef(null);
  We.current = Ge;
  const oe = d.useRef(
    gr()
  ), le = d.useRef(null), Mt = d.useRef(null), xe = b ?? wt;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Ft(Date.now());
    const c = setInterval(() => {
      Ft(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, h]), d.useEffect(() => () => {
    le.current?.dispose(), le.current = null, dt.current && clearTimeout(dt.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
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
  const Q = s.settings.fps, Je = Ri(s, 15), ue = V < 1 ? Math.max(Je, Math.round(Je / V)) : Je, St = d.useMemo(
    () => i.reduce((c, w) => c + w.clips.length, 0),
    [i]
  ) === 0, gt = d.useMemo(
    () => xr(i, a),
    [i, a]
  ), vt = d.useMemo(() => Ai(s), [s]), Ze = d.useMemo(
    () => vt.filter((c) => c.isDownbeat).map((c) => c.frame),
    [vt]
  ), st = d.useMemo(
    () => Vs(s),
    [s]
  ), Ye = d.useMemo(
    () => Pi(ue, Q, V),
    [ue, Q, V]
  ), Ue = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  Ee.current = { zoom: V, displayTotalFrames: ue, playheadPct: Ue };
  const ut = d.useCallback(
    (c, w) => {
      const k = c.getBoundingClientRect(), S = Pe.current?.getBoundingClientRect() ?? null, z = c.scrollLeft, Z = c.clientWidth > 0 ? c.clientWidth : k.width, R = S && S.width > 0 ? Math.max(0, S.left - k.left + z) : br, T = S && S.width > 0 ? S.width : c.scrollWidth > R ? c.scrollWidth - R : Z > R ? Math.max(
        1,
        (w > 1 ? Z * w : Z) - R
      ) : 0, se = c.scrollWidth > Z ? c.scrollWidth - Z : w > 1 && Z > 0 ? Math.max(0, Math.round(Z * w) - Z) : 0;
      return {
        scrollRect: k,
        rulerRect: S,
        oldScrollLeft: z,
        viewportWidth: Z,
        gutterWidth: R,
        trackWidth: T,
        maxScrollLeft: se
      };
    },
    []
  ), Wt = d.useCallback(
    (c) => {
      const w = bt.current;
      if (!w) return;
      const k = Ee.current, S = ut(w, k.zoom);
      if (S.trackWidth <= 0) return;
      let z;
      if (typeof c == "number" && Number.isFinite(c))
        z = c;
      else {
        const se = S.scrollRect.left + S.gutterWidth - S.oldScrollLeft + k.playheadPct / 100 * S.trackWidth, we = S.scrollRect.left + S.gutterWidth, tt = S.scrollRect.left + S.viewportWidth;
        se >= we && se <= tt ? z = se : z = we + Math.max(0, tt - we) / 2;
      }
      const Z = z - S.scrollRect.left - S.gutterWidth, T = (S.oldScrollLeft + Z) / S.trackWidth * Math.max(1, k.displayTotalFrames);
      Ct.current = {
        anchorFrame: T,
        anchorViewportOffset: Z,
        gutterWidth: S.gutterWidth
      };
    },
    [ut]
  ), Rt = d.useCallback(
    (c, w) => {
      Ct.current || Wt(w), fe((k) => {
        const S = typeof c == "function" ? c(k) : c;
        return at(S);
      });
    },
    [Wt, at]
  );
  d.useLayoutEffect(() => {
    const c = Ct.current;
    if (!c) return;
    Ct.current = null;
    const w = bt.current;
    if (!w) return;
    const k = ut(w, V);
    if (k.trackWidth <= 0) return;
    const z = c.anchorFrame / Math.max(1, ue) * k.trackWidth - c.anchorViewportOffset, Z = Math.max(
      0,
      Math.min(k.maxScrollLeft, Math.round(z))
    );
    w.scrollLeft = Z;
  }, [V, ue, ut]), d.useEffect(() => {
    const c = bt.current;
    if (!c) return;
    const w = (k) => {
      if (!(k.ctrlKey || k.metaKey)) return;
      k.preventDefault();
      const S = k.deltaY < 0, z = S ? 1.2 : 1 / 1.2;
      Rt((Z) => {
        let R = at(Z * z);
        return S && R <= Z && Z < ua ? R = at(Z + wa) : !S && R >= Z && Z > da && (R = at(Z - wa)), R;
      }, k.clientX);
    };
    return c.addEventListener("wheel", w, { passive: !1 }), () => {
      c.removeEventListener("wheel", w);
    };
  }, [at, Rt]);
  const At = d.useCallback(
    (c) => {
      const w = c && c > 0 ? c : Pe.current?.getBoundingClientRect().width || 960, k = Math.max(1, ue / Math.max(1, Q));
      return Math.max(10, w / k);
    },
    [ue, Q]
  ), it = d.useCallback(
    (c) => {
      const w = [];
      for (const k of i)
        for (const S of k.clips) {
          if (c && S.id === c) continue;
          const z = S.timelineStart.value, Z = z + Bt(S, Q);
          w.push(z, Z);
        }
      return w;
    },
    [i, Q]
  ), mt = d.useCallback(
    (c, w) => Ks({
      rawFrame: c,
      snappingEnabled: ht,
      snapTolerancePx: fr,
      zoomPxPerSec: At(w?.laneWidthPx),
      fps: Q,
      playheadFrame: w?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(w?.excludeClipId),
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
  ), he = d.useCallback(
    (c) => c ? i.find((w) => w.clips.some((k) => k.id === c)) ?? null : null,
    [i]
  ), je = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const k = gt.get(c.id)?.shortLabel ?? c.name;
      return be(
        a === "zh-CN" ? `「${k}」轨道已锁定，请先解锁后再编辑` : `Track "${k}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gt, be, a]
  ), Zt = d.useCallback(() => {
    if (!l) return;
    const c = he(l);
    je(c) || $(l);
  }, [l, he, je, $]), Ut = d.useCallback(() => {
    if (!l || !L) return;
    const c = he(l);
    je(c) || (L(l), be(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    L,
    he,
    je,
    be,
    a
  ]), pa = d.useCallback(() => {
    const c = he(l), w = c && c.kind === "video" ? c : i.find((k) => k.kind === "video") ?? i[0];
    w && (je(w) || C(w.id));
  }, [l, he, i, je, C]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (w) => {
      if (vr(w.target)) return;
      const k = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && k === "b") {
        w.preventDefault(), Zt();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && k === "z") {
          w.preventDefault(), fe(1);
          return;
        }
        if (k === "a" || k === "v") {
          w.preventDefault(), _e("select"), Ae(null);
          return;
        }
        if (k === "b") {
          w.preventDefault(), _e("blade");
          return;
        }
        if (k === "n") {
          w.preventDefault(), B((S) => !S);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && l && L && (w.preventDefault(), Ut());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    Zt,
    Ut,
    l,
    L
  ]);
  const v = d.useCallback(
    (c, w) => {
      const k = Math.max(1, w.width), S = Math.min(1, Math.max(0, (c - w.left) / k)), z = Math.min(Je, Math.round(S * ue)), Z = mt(z, {
        excludePlayhead: !0,
        laneWidthPx: k
      });
      Xe(Z.guideFrame), y(kt(Z.frame, Q));
    },
    [Je, ue, mt, y, Q]
  ), D = (c) => {
    if (c.button !== 0) return;
    const w = Pe.current;
    if (!w) return;
    c.preventDefault(), le.current?.dispose(), le.current = null;
    let k = null;
    const S = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), k = null;
    }, z = () => {
      nt.current = null, !(k === null || !Pe.current) && (v(k, Pe.current.getBoundingClientRect()), k = null);
    }, Z = ts({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        le.current = null, J?.();
      },
      onMove: (R) => {
        k = R.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(z)) : z();
      },
      onCommit: () => {
        const R = k;
        S(), R !== null && Pe.current && v(R, Pe.current.getBoundingClientRect()), Xe(null);
      },
      onAbort: () => {
        S(), Xe(null);
      },
      onCommitError: (R) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", R);
      }
    });
    le.current = Z;
    try {
      const R = w.getBoundingClientRect();
      v(c.clientX, R);
    } catch (R) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", R), Z.dispose();
    }
  }, K = (c, w, k, S) => {
    if (c.button !== 0 || de === "blade" && w === "move" || (c.stopPropagation(), je(k))) return;
    le.current?.dispose(), le.current = null;
    const Z = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), R = Math.max(1, Z?.width ?? 960), T = S.timelineStart.value, se = Math.max(1, Bt(S, Q)), we = T + se, tt = Math.max(0, S.sourceRange.startTime.value), Pt = Nr(S, Q);
    let It = 0, Oe;
    if (k.kind === "video" || k.kind === "subtitle")
      for (const M of k.clips) {
        if (M.id === S.id) continue;
        const _ = M.timelineStart.value, me = _ + Bt(M, Q);
        me <= T && me > It && (It = me), _ >= we && (Oe === void 0 || _ < Oe) && (Oe = _);
      }
    N(S.id);
    const rt = {
      kind: w,
      clipId: S.id,
      sourceTrackId: k.id,
      sourceTrackKind: k.kind,
      startClientX: c.clientX,
      origStartFrame: T,
      origDurationFrames: se,
      origSourceInFrame: tt,
      mediaDurationFrames: Pt,
      minNeighborStartFrame: It,
      maxNeighborEndFrame: Oe,
      laneWidthPx: R,
      currentStartFrame: T,
      currentDurationFrames: se,
      targetTrackId: k.id,
      targetTrackKind: k.kind,
      deltaFrames: 0
    };
    ze(rt), He.current = rt;
    const Ie = (M) => {
      const _ = He.current;
      if (!_) return;
      const me = M.clientX - _.startClientX, Ce = Math.round(me / _.laneWidthPx * ue);
      if (_.kind === "move") {
        const Tt = Math.max(0, _.origStartFrame + Ce), _t = mt(Tt, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        });
        Xe(_t.guideFrame);
        let ot = _.targetTrackId, Le = _.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Oa = document.elementsFromPoint(
            M.clientX,
            M.clientY
          );
          for (const Ta of Oa) {
            const fa = Ta.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (fa) {
              const qt = i.find((aa) => aa.id === fa);
              qt && (ot = qt.id, Le = qt.kind);
              break;
            }
          }
        }
        const Kt = {
          ..._,
          currentStartFrame: _t.frame,
          targetTrackId: ot,
          targetTrackKind: Le,
          deltaFrames: _t.frame - _.origStartFrame
        };
        He.current = Kt, ze(Kt);
      } else if (_.kind === "trim-in") {
        const Tt = _.origStartFrame + Ce, _t = mt(Tt, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        }), ot = Rn({
          edge: "in",
          currentStartFrame: _.origStartFrame,
          currentEndFrame: _.origStartFrame + _.origDurationFrames,
          currentSourceInFrame: _.origSourceInFrame,
          currentSourceOutFrame: _.origSourceInFrame + _.origDurationFrames,
          mediaDurationFrames: _.mediaDurationFrames,
          requestedFrame: _t.frame,
          fps: Q,
          minStartFrame: _.minNeighborStartFrame
        });
        Xe(_t.snapped ? ot.clampedFrame : null);
        const Le = {
          ..._,
          currentStartFrame: ot.nextStartFrame,
          currentDurationFrames: ot.nextEndFrame - ot.nextStartFrame,
          deltaFrames: ot.nextStartFrame - _.origStartFrame
        };
        He.current = Le, ze(Le);
      } else {
        const Tt = _.origStartFrame + _.origDurationFrames, _t = Tt + Ce, ot = mt(_t, {
          excludeClipId: _.clipId,
          laneWidthPx: _.laneWidthPx
        }), Le = Rn({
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
        const Kt = {
          ..._,
          currentDurationFrames: Le.nextEndFrame - Le.nextStartFrame,
          deltaFrames: Le.nextEndFrame - Tt
        };
        He.current = Kt, ze(Kt);
      }
    }, Te = ts({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        le.current = null, J?.();
      },
      onMove: Ie,
      onAbort: () => {
        He.current = null, ze(null), Xe(null);
      },
      onCommit: () => {
        const M = He.current;
        if (He.current = null, ze(null), Xe(null), !!M)
          if (M.kind === "move") {
            const _ = i.find(
              (me) => me.id === M.targetTrackId
            );
            _ && _.kind !== M.sourceTrackKind ? be(
              a === "zh-CN" ? `「${as(M.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${M.sourceTrackKind} clip onto ${_.kind} track`
            ) : _ && _.locked ? je(_) : q && (M.currentStartFrame !== M.origStartFrame || M.targetTrackId !== M.sourceTrackId) && q(
              M.clipId,
              M.targetTrackId,
              kt(M.currentStartFrame, Q)
            );
          } else M.kind === "trim-in" && X ? M.deltaFrames !== 0 && X(
            M.clipId,
            "in",
            kt(M.deltaFrames, Q)
          ) : M.kind === "trim-out" && X && M.deltaFrames !== 0 && X(
            M.clipId,
            "out",
            kt(M.deltaFrames, Q)
          );
      },
      onCommitError: (M) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", M), be(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = Te;
  }, ie = (c, w) => {
    const k = w.timelineStart.value, S = Math.max(1, Bt(w, Q)), z = k + S, R = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let T;
    if (R && R.width > 0) {
      const tt = Math.min(
        1,
        Math.max(0, (c.clientX - R.left) / R.width)
      );
      T = Math.round(tt * ue);
    } else
      T = Math.round(k + S / 2);
    const se = mt(T, {
      excludeClipId: w.id,
      laneWidthPx: R?.width
    }), we = Fn(Q);
    return S >= we * 2 ? Math.min(z - we, Math.max(k + we, se.frame)) : Math.min(z - 1, Math.max(k + 1, se.frame));
  }, ye = (c, w, k) => {
    if (de === "blade") {
      if (c.stopPropagation(), je(w)) return;
      const S = k.timelineStart.value, z = Math.max(1, Bt(k, Q)), Z = S + z, R = Fn(Q), T = $e && $e.clipId === k.id ? $e.frame : ie(c, k);
      if (z < R * 2 || T - S < R || Z - T < R) {
        be(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${R} 帧` : `Cannot split: both resulting segments must be at least ${R} frames`
        ), Ae(null);
        return;
      }
      P ? P(k.id, T) : (y(kt(T, Q)), $(k.id)), Ae(null);
      return;
    }
    N(k.id);
  }, Ne = (c, w, k) => {
    if (!ee) return;
    const S = c.kind === "audio" ? "audio" : "video", z = w ? i.find((R) => R.id === w) : (() => {
      const R = i.filter((se) => se.kind === S);
      return R.find((se) => !se.locked) ?? R[0];
    })();
    if (!z) return;
    if (z.kind !== S) {
      be(
        a === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${as(z.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (je(z)) return;
    ee(z.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: k ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(Q * 4)),
      mode: "insert"
    });
    const Z = gt.get(z.id);
    be(
      a === "zh-CN" ? `已将素材插入到 ${Z?.shortLabel ?? z.name}` : `Inserted media onto ${Z?.shortLabel ?? z.name}`
    );
  }, ke = (c, w) => {
    c.preventDefault();
    const k = c.dataTransfer?.getData("application/x-ovs-media");
    if (k)
      try {
        const S = JSON.parse(k), z = c.currentTarget.getBoundingClientRect(), Z = z.width > 0 ? Math.min(1, Math.max(0, (c.clientX - z.left) / z.width)) : 0, R = Math.round(Z * ue);
        Ne(S, w.id, R);
      } catch {
      }
  }, De = d.useCallback(() => {
    const c = We.current;
    if (!c || !H) {
      We.current = null, Se(null);
      return;
    }
    const w = c.text.trim();
    if (!w) {
      We.current = null, Se(null);
      return;
    }
    const k = Math.max(0, Math.round(c.startFrame)), S = Math.max(k + 1, Math.round(c.endFrame));
    We.current = null, Se(null), H(c.trackId, c.clipId, {
      id: c.cueId,
      range: Dn(
        kt(k, Q),
        kt(S - k, Q)
      ),
      text: w
    });
  }, [H, Q]), jt = d.useCallback(() => {
    We.current = null, Se(null);
  }, []), Qe = (c) => {
    if (je(c) || !H) return;
    const w = c.clips[0];
    if (!w) return;
    const k = Math.max(0, o.value), S = Math.max(12, Math.round(Q * 2)), z = `cue_custom_${Date.now().toString(36).slice(-5)}`, Z = {
      id: z,
      range: Dn(
        kt(k, Q),
        kt(S, Q)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    H(c.id, w.id, Z), oe.current.open();
    const R = {
      trackId: c.id,
      clipId: w.id,
      cueId: z,
      text: Z.text,
      startFrame: k,
      endFrame: k + S
    };
    We.current = R, Se(R);
  }, et = h.filter(
    (c) => ys(c, xe)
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
  })), xt = (c) => et.find((w) => w.targetAnchor === c) ?? null, ta = (c) => {
    const w = Oi(c.id, 36), k = w.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${k} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((S, z) => {
          const Z = Math.max(2, S * 12);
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
        "--aio-track-row-height": `${Ss[Et]}px`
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
                    _e("select"), Ae(null);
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
                  onClick: () => _e("blade"),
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
                onClick: () => B((c) => !c),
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
                disabled: St || !l || !L,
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
                onClick: A,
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
                disabled: !u || !U,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => U?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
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
                children: ja(o)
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
                  disabled: V <= da,
                  onClick: () => Rt((c) => Kn(c, "out")),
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
                  step: wa,
                  value: V,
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
                  disabled: V >= ua,
                  onClick: () => Rt((c) => Kn(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(V * 100),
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
                className: `btn btn-secondary btn-compact ${te ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": te,
                title: te ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ge?.(),
                children: te ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        pt && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: st.map((c) => {
            const w = Aa(c.label), k = (c.durationFrames / Math.max(1, Q)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (S) => {
                  S.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: w }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    k,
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
            style: { width: V > 1 ? `${Math.round(V * 100)}%` : "100%" },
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
                      disabled: !j,
                      onClick: () => j?.(),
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
                      disabled: !E,
                      onClick: () => E?.(),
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
                    onPointerDown: D,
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
                          title: ja(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const w = gt.get(c.id), k = w?.anchor ?? `track:${c.id}`, S = w?.shortLabel ?? c.name, z = xt(k), Z = Be !== null && Be.kind === "move" && Be.targetTrackId === c.id && Be.sourceTrackId !== c.id, R = f?.[c.id];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${Z ? "aio-track-drop-target" : ""} ${R !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": k,
                    "data-ovs-choreo-entering": R !== void 0 ? "true" : void 0,
                    style: z || R !== void 0 ? {
                      ...z ? {
                        boxShadow: `inset 0 0 0 1.5px ${z.colorHex}`,
                        background: `${z.colorHex}12`
                      } : {},
                      ...R !== void 0 ? { "--stagger-index": R } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: S }),
                          z && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${k}`,
                              style: { background: z.colorHex },
                              children: z.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && H && /* @__PURE__ */ e.jsx(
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
                              onClick: () => F?.(c.id),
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
                              onClick: () => ne(c.id),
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
                              onClick: () => re(c.id),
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
                            $e?.trackId === c.id && Ae(null);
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
                              const se = Math.min(
                                100,
                                T.frame / Math.max(1, ue) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${se}%` },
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
                            $e && $e.trackId === c.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, $e.frame / Math.max(1, ue) * 100)}%`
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
                              (T) => T.subtitleCues.map((se) => {
                                const we = se.range.startTime.value, tt = Math.max(1, se.range.duration.value), Pt = we / Math.max(1, ue) * 100, It = Math.max(
                                  8,
                                  tt / Math.max(1, ue) * 100
                                ), Oe = Ge !== null && Ge.cueId === se.id, rt = f?.[se.id], Ie = `clip:${se.id}`, Te = xt(Ie);
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Oe ? "aio-subtitle-editing" : ""} ${rt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${se.id}`,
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
                                    onClick: () => N(T.id),
                                    onDoubleClick: (M) => {
                                      if (M.stopPropagation(), je(c)) return;
                                      oe.current.open();
                                      const _ = {
                                        trackId: c.id,
                                        clipId: T.id,
                                        cueId: se.id,
                                        text: se.text,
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
                                        onClick: (M) => M.stopPropagation(),
                                        onPointerDown: (M) => M.stopPropagation(),
                                        onBlur: (M) => {
                                          const _ = M.relatedTarget, me = !!(_ && M.currentTarget.contains(_));
                                          oe.current.handleBlur(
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
                                              onChange: (M) => {
                                                const _ = M.target.value;
                                                Se((me) => {
                                                  const Ce = me ? { ...me, text: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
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
                                              onChange: (M) => {
                                                const _ = Number(M.target.value);
                                                Se((me) => {
                                                  const Ce = me ? { ...me, startFrame: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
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
                                              onChange: (M) => {
                                                const _ = Number(M.target.value);
                                                Se((me) => {
                                                  const Ce = me ? { ...me, endFrame: _ } : null;
                                                  return We.current = Ce, Ce;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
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
                                                oe.current.handleExplicitSave(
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
                                        children: se.text
                                      }
                                    )
                                  },
                                  se.id
                                );
                              })
                            ) : c.clips.map((T) => {
                              const se = Be?.clipId === T.id, we = se ? Be.currentStartFrame : T.timelineStart.value, tt = se ? Be.currentDurationFrames : Math.max(1, Bt(T, Q)), Pt = we / Math.max(1, ue) * 100, It = Math.max(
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
                                  className: `timeline-clip ${yr(c.kind)} ${Oe ? "clip-selected" : ""} ${se ? "clip-dragging" : ""} ${Te !== void 0 ? "ovs-choreo-enter" : ""}`,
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
                                  onPointerDown: (M) => K(M, "move", c, T),
                                  onMouseMove: (M) => {
                                    if (de !== "blade" || c.locked) return;
                                    const _ = ie(M, T);
                                    Ae({
                                      trackId: c.id,
                                      clipId: T.id,
                                      frame: _
                                    });
                                  },
                                  onClick: (M) => ye(M, c, T),
                                  onKeyDown: (M) => {
                                    (M.key === "Enter" || M.key === " ") && (M.preventDefault(), N(T.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${T.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (M) => K(M, "trim-in", c, T)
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
                                    se && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: kr(Be.deltaFrames, Q)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${T.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (M) => K(M, "trim-out", c, T)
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
const wr = {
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
function Cr(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Mr({
  locale: t,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: h,
  onSelectOption: g,
  onFreeformReply: f,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: m
}) {
  const [b, N] = d.useState(""), [y, $] = d.useState({}), P = wr[n.triggerKind], q = i ?? qs, X = [...n.options].sort((j, E) => j.recommended && !E.recommended ? -1 : !j.recommended && E.recommended ? 1 : 0), L = a ? Math.round(
    a.steps.reduce((j, E) => {
      const ee = y[E.stepId], H = ee?.enabledByUser ?? E.enabledByUser, U = !!ee?.downgradeToLocal;
      return !H || U || E.routeTier !== "external_paid_hero" ? j : j + E.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (j) => {
    j.preventDefault();
    const E = b.trim();
    E && (f(n, E), N(""));
  }, A = s?.candidates[0] ?? null, F = Aa(n.pausedNodeId), ne = new Set(l), re = (o ?? []).filter(
    (j) => !ne.has(j.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${P.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": P.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? P.badgeZh : P.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${F}` : `Paused: ${F}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        n.triggerKind === "pre_generation_cost_approval" && a && /* @__PURE__ */ e.jsxs(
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
                    (L ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((j) => {
                const E = y[j.stepId], ee = E?.enabledByUser ?? j.enabledByUser, H = !!E?.downgradeToLocal, U = Cr(j, H);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ee ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${j.stepId}`,
                    "data-route-tier": H ? "local_zero_cost" : j.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: (W) => $((O) => ({
                              ...O,
                              [j.stepId]: {
                                ...O[j.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: j.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        j.routeTier === "external_paid_hero" && !H && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${j.stepId}`,
                            onClick: () => $((W) => ({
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
                /* @__PURE__ */ e.jsx("ul", { children: s.failingQcItemsZh.map((j) => /* @__PURE__ */ e.jsx("li", { children: j }, j)) })
              ] }),
              A && s.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    A.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${h === A.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        A.candidateId,
                        A.patchPayload
                      ),
                      children: h === A.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: A.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: A.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: A.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: A.score.narrativeIntegrityScore
                  }
                ].map((j) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: j.label }),
                    /* @__PURE__ */ e.jsx("span", { children: j.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${j.val}%` }
                    }
                  ) })
                ] }, j.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((j, E) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${j.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      E + 1,
                      " ",
                      j.origin === "hybrid_merged" ? "融合最优" : j.authorBotIds.map((ee) => Aa(ee)).join(" + "),
                      " · ",
                      j.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      j.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                j.candidateId
              )) }),
              p && /* @__PURE__ */ e.jsx(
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
                        checked: q.mode === "authorized_bot_auto",
                        onChange: (j) => p(j.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      q.mode === "authorized_bot_auto" ? `开启 · >=${q.minOutcomeScore}分且领先+${q.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              re.length > 0 && m && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((j, E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  E + 1,
                  " · ",
                  j.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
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
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: X.map((j) => /* @__PURE__ */ e.jsx(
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
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: C, children: [
          /* @__PURE__ */ e.jsx(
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
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Sr(t) {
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
  const o = new Int32Array(t.length + 1), l = new Int32Array(t.length + 1), h = new Int32Array(t.length + 1);
  for (let u = t.length - 1; u >= 0; u--)
    o[u] = t[u] === "`" ? u : o[u + 1], l[u] = !a[u] && t[u] === "*" ? u : l[u + 1], h[u] = !a[u] && t[u] === "]" ? u : h[u + 1];
  const g = [];
  let f = 0;
  for (let u = 0; u < t.length; u++) {
    let p, m;
    if (a[u + 1])
      m = u + 1, p = t[m];
    else if (t[u] === "`" && o[u + 1] > u + 1)
      m = o[u + 1], p = /* @__PURE__ */ e.jsx("code", { children: t.slice(u + 1, m) }, u);
    else if (t[u] === "[") {
      const b = h[u + 1];
      if (b <= u + 1 || t[b + 1] !== "(" || (m = s[b + 1], m <= b + 2)) continue;
      const N = Sr(t.slice(b + 2, m)), y = ha(t.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ e.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ e.jsx(d.Fragment, { children: y }, u);
    } else if (t[u] === "*") {
      const b = t[u + 1] === "*", N = u + (b ? 2 : 1), y = l[N] ?? 0;
      if (y <= N || b && t[y + 1] !== "*") continue;
      const $ = ha(t.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ e.jsx("strong", { children: $ }, u) : /* @__PURE__ */ e.jsx("em", { children: $ }, u);
    } else continue;
    g.push(t.slice(f, u), p), f = m + 1, u = m;
  }
  return g.push(t.slice(f)), g;
}
const Is = /^\s*```/, Ts = /^\s*(#{1,6})\s+(.+)$/, ln = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ca = /^\s*>\s?/, ns = (t) => Is.test(t) || Ts.test(t) || ln.test(t) || Ca.test(t);
function cn(t) {
  const n = t.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function jr(t, n) {
  if (!t.includes("|") || !n?.includes("-")) return;
  const a = cn(t), s = cn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const ss = (t) => ha(t.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function is(t) {
  return t.map((n, a) => /* @__PURE__ */ e.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ e.jsx("br", {}),
    ha(n)
  ] }, a));
}
function Ir({ text: t }) {
  const n = t.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const l = o.match(Ts), h = o.match(ln), g = jr(o, n[s]);
    if (Is.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (l) {
      const f = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ e.jsx(f, { children: ha(l[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(ln);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ e.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ e.jsx("li", { children: ha(m) }, b)) }, i));
    } else if (Ca.test(o)) {
      const f = [o.replace(Ca, "")];
      for (; s < n.length && Ca.test(n[s]); ) f.push(n[s++].replace(Ca, ""));
      a.push(/* @__PURE__ */ e.jsx("blockquote", { children: is(f) }, i));
    } else if (g) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !ns(n[s]); )
        f.push(cn(n[s++]));
      a.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((u, p) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: g.align[p] }, children: ss(u) }, p)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((m, b) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: g.align[b] }, children: ss(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !ns(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ e.jsx("p", { children: is(f) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function Tr({
  data: t,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = t, [l, h] = d.useState(!1), [g, f] = d.useState(!1), [u, p] = d.useState(
    t.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [N, y] = d.useState(null), $ = u ?? t.contactSheetPreviewDataUrl, P = async () => {
    const C = !l;
    if (h(C), y(null), C && !$ && a && (t.videoPath || t.contactSheetPngPath)) {
      b(!0);
      try {
        const A = await a({
          videoPath: t.videoPath,
          contactSheetPngPath: t.contactSheetPngPath
        });
        A && A.startsWith("data:image/png;base64,") && p(A);
      } catch (A) {
        y(
          A instanceof Error ? A.message : "接触表预览加载失败。"
        );
      } finally {
        b(!1);
      }
    }
  }, q = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", X = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", L = t.contactSheetPngPath ? t.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${q}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-gate-label", children: X })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ e.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Xs.map((C) => {
          const A = Gs[C], F = o.dimensions[C];
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${F.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-dim-name", children: A.labelZh }),
                /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  F.earnedPoints,
                  "/",
                  F.maxPoints
                ] })
              ]
            },
            C
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((C, A) => /* @__PURE__ */ e.jsx("li", { children: C }, A)) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void P(),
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
              onClick: () => f((C) => !C),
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
              N && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", children: N }),
              $ ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: $,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !m && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: L ? `已生成本地 1920x1080 接触表（${L}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsx(
          ui,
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
function _r({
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
            const h = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ e.jsx("li", { children: h }, l);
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
function $r(t) {
  return t.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Er(t, n) {
  if (!(t === void 0 || n === void 0 || !Number.isFinite(t) || !Number.isFinite(n) || t < 0 || n < t))
    return Math.floor((n - t) / 1e3);
}
function Dr({ messageId: t, steps: n, live: a }) {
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
function Fr(t, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, l]) => l > 1 ? `${o} ×${l}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Rr = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], rs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Ar = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Pr(t) {
  return Qt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Or(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function po({
  locale: t,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: h,
  permissionMode: g = "ask_before_generating",
  budgetGuard: f = ti,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: $ = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: q = null,
  roomMode: X = "local_builtin_studio",
  orcaGroupTitle: L,
  orcaConnected: C = !1,
  discoveredBots: A,
  defaultResponderBotId: F = "director-bot",
  roomMessages: ne = [],
  harnessManifest: re,
  continueInOrcaNote: j = null,
  orcaDispatchFeedback: E,
  projectName: ee = "未命名工程",
  environments: H = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: W,
  installedEngines: O = [],
  loadingEngines: J = !1,
  engineModels: G = [],
  loadingModels: pe = !1,
  selectedAgentId: te = null,
  selectedModelId: ge = null,
  selectedEffort: de = null,
  onSelectEngine: _e,
  onSelectModel: ht,
  onSelectEffort: B,
  memberSessions: V = [],
  activeSessionId: fe = null,
  loadingSessions: $t = !1,
  onOpenSessionsPopover: Ht,
  onSelectSession: Et,
  onCreateNewSession: ea,
  onRenameSession: at,
  mentionOnlyMode: pt = !1,
  onToggleMentionOnlyMode: Dt,
  onSteerNowMessage: $e,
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
  onRetryOrcaDispatch: oe,
  onPickAttachments: le,
  onDropAttachments: Mt,
  onSendRoomMessage: xe,
  onInterruptTurn: be,
  onQueueFollowUp: Q,
  onRunFourBotDemo: Je,
  onSendInstruction: ue,
  onAcceptPatch: Ia,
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
  virtualGroupRelayStatus: he = null,
  onStopTeamCollaboration: je,
  defaultAestheticScopeTag: Zt,
  onLoadContactSheetPreview: Ut,
  onSubmitTasteCorrection: pa,
  onDirectExportFromAesthetic: v
}) {
  const [D, K] = d.useState(""), [ie, ye] = d.useState(bt), [Ne, ke] = d.useState(Ct), [De, jt] = d.useState(
    Ee
  ), [Qe, et] = d.useState(P), [Ve, Vt] = d.useState(!1), [xt, ta] = d.useState(!1), [c, w] = d.useState(!1), [k, S] = d.useState(!1), [z, Z] = d.useState({}), [R, T] = d.useState([]), [se, we] = d.useState(null), [tt, Pt] = d.useState(!1), [It, Oe] = d.useState(!1), [rt, Ie] = d.useState(!1), [Te, M] = d.useState(null), [_, me] = d.useState(), [Ce, Tt] = d.useState(-1), [_t, ot] = d.useState([]), Le = d.useRef(), [Kt, Oa] = d.useState({}), Ta = d.useRef(null), La = d.useRef(null), fa = d.useRef(null), qt = d.useRef(null), aa = d.useRef(!0), fn = d.useRef(0), bn = ne.some((r) => r.turnTrace?.state === "working"), [_s, gn] = d.useState(Date.now), yt = d.useRef(null), vn = d.useRef(null), xn = Js(u);
  d.useEffect(() => {
    const r = qt.current;
    r && aa.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ne]), d.useEffect(() => {
    const r = qt.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      aa.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!bn) return;
    gn(Date.now());
    const r = setInterval(() => gn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [bn]);
  const Ba = A?.filter((r) => r.origin === "orca_real_bot") ?? [], na = X === "orca_linked_group" ? Ba.filter(An) : [], sa = na.length > 0 ? na : Ys(F), yn = _?.query ?? "", Nn = na.filter(({ displayName: r }) => r.toLowerCase().includes(yn)), kn = /* @__PURE__ */ new Set([..._t, ...[...ne].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), wn = [
    ...Qs.some((r) => r.includes(yn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(kn).flatMap((r) => Nn.filter(({ botId: x }) => x === r))
  ], Cn = Nn.filter(({ botId: r }) => !kn.has(r)), ia = [...wn, ...Cn], ba = !!(_ && ia.length);
  d.useEffect(() => {
    if (Le.current === void 0 || !yt.current) return;
    const r = Le.current;
    Le.current = void 0, yt.current.focus(), yt.current.setSelectionRange(r, r);
  }, [D]);
  const ga = na.filter((r) => !r.paused).length, ra = na.length > 0 ? "orca_linked_group" : "local_builtin_studio", Mn = ra === "local_builtin_studio" && Ba.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ba.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: He, children: "导入已有团队" })
  ] }), va = sa.find((r) => r.botId === F) ?? sa[0] ?? null, xa = re ?? ei({
    roomMode: ra,
    orcaConnected: C,
    linkedBotCount: ga
  }), oa = [...ne].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Xt = () => {
    ye(!1), ke(!1), jt(!1);
  }, Fe = () => {
    me(void 0), Oe(!1), Ie(!1), et(!1), Vt(!1), ta(!1), w(!1), S(!1);
  }, Sn = ie || Ne || De || ba || It || rt || Qe || Ve || xt || c || k;
  d.useEffect(() => {
    if (!Sn) return;
    const r = (I) => {
      I.key === "Escape" && (Xt(), Fe());
    }, x = (I) => {
      const ae = I.target;
      if (ae instanceof Node) {
        if (!Ta.current?.contains(ae)) {
          Xt(), Fe();
          return;
        }
        La.current?.contains(ae) || Xt(), fa.current?.contains(ae) || Fe();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [Sn]);
  const $s = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, za = (r, x) => {
    const I = r.slice(0, x), ae = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(I), ve = ae?.[1]?.toLowerCase();
    if (ve === void 0 || ve.includes(" ") && !na.some(({ displayName: Da }) => Da.toLowerCase().startsWith(ve))) {
      me(void 0);
      return;
    }
    const Re = x - (ae?.[1]?.length ?? 0) - 1, Nt = r[Re - 1];
    if (Nt && /[._%+@-]/.test(Nt)) {
      me(void 0);
      return;
    }
    _?.start === Re && _.end === x && _.query === ve || (me({ start: Re, end: x, query: ve }), Tt(-1), Ie(!1), et(!1));
  }, Es = (r, x) => {
    K(r), r.startsWith("/") ? (Oe(!0), me(void 0), Ie(!1), et(!1)) : (Oe(!1), za(r, x));
  }, Ha = async (r) => {
    we(null);
    try {
      const x = await r();
      T((I) => [...new Map(
        [...I, ...x].map((ae) => [ae.filePath, ae])
      ).values()].slice(0, 16));
    } catch (x) {
      we(x instanceof Error ? x.message : String(x));
    }
  }, jn = (r) => Ha(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ni(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Ds = (r) => {
    r.preventDefault(), Pt(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Mt ? Ha(() => Mt(x)) : jn(x));
  }, _a = (r = "idle") => {
    const x = D.trim();
    if (!(!x && R.length === 0)) {
      if (r === "steer_now" && $e) {
        $e({
          content: x,
          ...R.length > 0 ? { attachments: R } : {},
          ...Te ? { selectedSkillId: Te } : {}
        }), K(""), T([]), M(null), Fe(), yt.current && (yt.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !ze && Q) {
        Q(x), K(""), M(null), yt.current && (yt.current.style.height = "auto");
        return;
      }
      xe ? xe({
        content: x,
        ...R.length > 0 ? { attachments: R } : {},
        ...Te ? { selectedSkillId: Te } : {}
      }) : ue(x), K(""), T([]), M(null), Fe(), yt.current && (yt.current.style.height = "auto");
    }
  }, Fs = (r) => {
    r.preventDefault(), _a(oa ? "queue" : "idle");
  }, Rs = (r) => {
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
          x && In(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), _a(oa ? "queue" : "idle"));
    }
  }, In = (r) => {
    if (!_) return;
    const x = `@${r.displayName} `, I = D.slice(_.end).replace(/^ +/, "");
    Le.current = _.start + x.length, K(D.slice(0, _.start) + x + I), r.botId !== "everyone" && ot((ae) => [r.botId, ...ae.filter((ve) => ve !== r.botId)]), me(void 0);
  }, As = (r) => {
    Oa((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Lt = va ? va.displayName : "分镜导演", Wa = O.find((r) => r.agentId === te) ?? O.find((r) => r.isDefault) ?? O[0] ?? null, Gt = G.find((r) => r.modelId === ge) ?? G.find((r) => r.isDefault) ?? G[0] ?? null, Ps = H.find((r) => r.id === U) ?? H[0] ?? { label: "本机" }, $a = V.find((r) => r.sessionId === fe) ?? null, Ea = C && O.length > 0, Tn = Ea ? [
    Wa?.displayName ?? Wa?.agentId,
    Gt?.label ?? Gt?.modelId,
    Gt && Gt.effortsKnown !== !1 && Gt.efforts.length > 0 ? de ?? Gt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", _n = new Map(Pe.map((r) => [r.botId, r])), Os = Pe.filter(({ state: r }) => r === "working").length, ya = xa.mcpServers[0], Za = q?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Na = ra === "orca_linked_group" ? `${ga} 位真实 Bot 已连接 · ${Os} 位工作中 · 默认负责人：${Lt}` : `本地协作模式 · 默认负责人：${Lt}（连接 Orca 后可切换真实团队）`, Ls = new Set($), ka = [...y].reverse().find((r) => !Ls.has(r.auditId)), Bs = s.length > 0 || i.length > 0, $n = ne.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(ka && At), zs = `$${xn.toFixed(2)}/$${Or(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Ta,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ra,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: La,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ga > 0 && C ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ga > 0 && C ? "green" : "muted",
                    title: L ? `${L} · ${Na}` : Na,
                    "aria-label": L ? `${L} · ${Na}` : Na
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": L ? !0 : void 0, title: L ?? Za, children: L ? `Orca Group · ${L}` : Za }),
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
                    className: `ovs-header-icon-btn ${ie ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ie,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ie;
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
                      const x = r.botId === va?.botId, I = C && r.origin === "orca_real_bot" && An(r) && !r.paused, ae = _n.get(r.botId), ve = ae?.state === "waiting" ? "dot-warn" : ae?.state === "offline" ? "dot-muted" : I ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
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
                                r.paused ? "暂停" : ae ? rs[ae.state] : I ? "在线" : "待命"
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
              ie && /* @__PURE__ */ e.jsxs(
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
                          zs,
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
          const I = _n.get(r);
          return I && /* @__PURE__ */ e.jsxs("div", { "data-state": I.state, "data-active-chat-id": I.activeChatId, title: I.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              x,
              " · ",
              rs[I.state]
            ] }),
            I.activeSummary && /* @__PURE__ */ e.jsx("small", { children: I.activeSummary })
          ] }, r);
        }) }),
        Mn,
        he && !he.cancelled && (he.activeRelays.length > 0 || he.queuedTargets.length > 0) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                t === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, he.hopCount)}/${he.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, he.hopCount)}/${he.maxHops})`,
                he.queuedTargets.length > 0 && (t === "zh-CN" ? ` · 排队 ${he.queuedTargets.length} 项` : ` · ${he.queuedTargets.length} queued`)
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
            ref: qt,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? aa.current = !0 : r.scrollTop < fn.current && (aa.current = !1), fn.current = r.scrollTop;
            },
            onClick: Xt,
            children: [
              L && /* @__PURE__ */ e.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${L}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${L}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              j && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: j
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
              h && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: h
                }
              ),
              !$n && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Mn,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Rr.map((r) => /* @__PURE__ */ e.jsx(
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
              ne.map((r) => {
                const x = r.turnTrace, I = x?.actionExecution, ae = E?.[r.messageId], ve = !!Kt[r.messageId], Re = x?.state === "working", Nt = x?.activitySteps?.length ? x.activitySteps : x ? $r(x) : [], Da = [...Nt].reverse().find((Y) => Y.kind === "tool" && Y.state === "running"), En = [...Nt].reverse().find((Y) => Y.kind === "assistant_note"), Ua = Re && x.agentStatusDetail === "waiting_approval", Va = Er(x?.startedAtMs, Re ? Math.max(_s, x.startedAtMs ?? 0) : x?.completedAtMs), Hs = Ua ? "等待确认中" : Da ? `正在执行：${Da.label}` : "思考中", Ws = !Re || r.content !== En?.label && r.content !== En?.detail && !(x.orcaChatId && Nt.length && r.content.startsWith("已发送给「"));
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
                            children: Ar[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Hs,
                        Nt.length > 0 && ` · ${Nt.length} 步`,
                        Va !== void 0 && ` · ${Va}s`
                      ] }),
                      Nt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ve,
                            onClick: () => As(r.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: ve ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Fr(Nt, Va) })
                            ]
                          }
                        ),
                        (Re || ve) && /* @__PURE__ */ e.jsx(Dr, { messageId: r.messageId, steps: Nt, live: Re })
                      ] }),
                      Ws && (r.senderType === "bot" && (x?.state === "done" || !x) ? mi(r.content).map((Y, lt) => {
                        if (Y.kind === "treatment") {
                          const la = (ca) => {
                            xe ? xe({ content: ca }) : ue(ca);
                          };
                          return /* @__PURE__ */ e.jsx(
                            _r,
                            {
                              data: Y.data,
                              onStartShoot: (ca) => la(`按视觉方案「${ca.title}」立即按此开拍执行`),
                              onSwitchLook: (ca) => la(`保留「${ca.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${lt}`
                          );
                        }
                        return Y.kind === "aesthetic-report" ? /* @__PURE__ */ e.jsx(
                          Tr,
                          {
                            data: Y.data,
                            defaultScopeTag: Zt,
                            onLoadContactSheetPreview: Ut,
                            onSubmitTasteCorrection: pa,
                            onDirectExport: v
                          },
                          `${r.messageId}_r_${lt}`
                        ) : /* @__PURE__ */ e.jsx(Ir, { text: Y.text }, `${r.messageId}_m_${lt}`);
                      }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      I && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: I.summaryZh }),
                        I.status === "applied" && ft?.(I.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ot?.(r.messageId), children: "撤销" }),
                        I.pendingActions?.some((Y) => Y.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => wt?.(r.messageId), children: "采纳到时间轴" }),
                        I.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          I.skippedCount,
                          " 项：",
                          I.warnings?.at(-1)
                        ] }),
                        I.pendingMediaAuthorizations?.map((Y) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (lt) => {
                              lt.preventDefault(), Ft?.(r.messageId, Y.requestId, new FormData(lt.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: Y.title ?? Y.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: Y.filePath, children: Y.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[Y.mediaKind],
                                " · ",
                                Y.sizeBytes.toLocaleString(),
                                " B · ",
                                Y.targetTrack ?? (Y.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                Y.startFrame !== void 0 ? `${Y.startFrame} 帧` : Y.startSec !== void 0 ? `${Y.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Ft, children: "确认授权并导入时间轴" })
                            ]
                          },
                          Y.requestId
                        )),
                        I.pendingActions?.map((Y, lt) => Y.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          Y.prompt
                        ] }, lt))
                      ] }),
                      r.senderType === "system" && r.content === ai && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: He,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (Ua || x?.state === "blocked" && Ge?.(r.messageId)) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Ua && /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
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
                                onChange: (Y) => {
                                  const lt = Y.target.value;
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
                                  const Y = r.orcaChatId ?? x?.orcaChatId ?? "", lt = (z[r.messageId] ?? "").trim() || "同意继续";
                                  Ae && Y ? Ae({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: Y,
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
                      ae && /* @__PURE__ */ e.jsxs("div", { role: "error" in ae ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ae ? `未能投递至执行引擎：${ae.error}` : `已投递 · 回执：${ae.messageId}`,
                        "error" in ae && /* @__PURE__ */ e.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ e.jsx(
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
                          /* @__PURE__ */ e.jsx(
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
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "recovery-fallback-model-btn",
                              onClick: () => {
                                Me ? Me(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Fe(), w(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      r.attachments && r.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: r.attachments.map((Y) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Y.displayName
                      ] }, Y.attachmentId)) }),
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
                          children: x.artifactLinks.map((Y) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Y.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Y.labelZh
                          ] }, Y.artifactId))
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
                                children: I ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((ae) => Aa(ae)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                  (ae) => ae.conflictId === r.conflictId
                ) ?? null : null, I = (r.planId && p?.planId === r.planId, p);
                return /* @__PURE__ */ e.jsx(
                  Mr,
                  {
                    locale: t,
                    card: r,
                    activePlan: I,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: $,
                    activeCompareCandidateId: l,
                    onSelectOption: (ae, ve, Re) => Ue?.(ae, ve, Re),
                    onFreeformReply: (ae, ve) => ut?.(ae, ve),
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
              $n && Bs && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = Pr(r.authorBotId), I = o === r.patchId;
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
                                onClick: () => Ia(r.patchId),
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
            onSubmit: Fs,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Pt(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Pt(!1);
            },
            onDrop: Ds,
            children: [
              /* @__PURE__ */ e.jsx(
                hi,
                {
                  open: Qe,
                  locale: t,
                  permissionMode: g,
                  budgetGuard: f,
                  projectSpentUsd: xn,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Ye,
                  onOpenModelSettings: mt
                }
              ),
              /* @__PURE__ */ e.jsx(
                pi,
                {
                  open: Ve,
                  locale: t,
                  onPickAttachment: () => {
                    Fe(), le ? Ha(le) : vn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = yt.current;
                    if (Fe(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: I } = r, ae = D.slice(0, x), ve = ae + (ae && !/[\s\p{P}]$/u.test(ae) ? " @" : "@"), Re = ve + D.slice(I);
                    Le.current = ve.length, K(Re), za(Re, ve.length);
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
                fi,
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
                bi,
                {
                  open: c,
                  locale: t,
                  orcaConnected: C,
                  loadingEngines: J,
                  loadingModels: pe,
                  engines: O,
                  models: G,
                  selectedAgentId: Wa?.agentId ?? null,
                  selectedModelId: Gt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(fe || ne.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => _e?.(r),
                  onSelectModel: (r, x) => {
                    ht?.(r, x), w(!1);
                  },
                  onSelectEffort: (r) => {
                    B?.(r), w(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                gi,
                {
                  open: k,
                  locale: t,
                  memberName: Lt,
                  environments: H,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: fe,
                  loading: $t,
                  onClose: () => S(!1),
                  onSelectEnvironment: W,
                  onSelectSession: (r) => {
                    Et?.(r), S(!1);
                  },
                  onCreateNewSession: () => {
                    ea?.(), S(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !le && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: vn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    jn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              se && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                se
              ] }),
              ba && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", wn], ["BOTS", Cn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((I, ae) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${I.botId}`,
                        "data-testid": `mention-option-${I.botId}`,
                        "aria-selected": ia[Math.max(Ce, 0)]?.botId === I.botId,
                        onMouseDown: (ve) => ve.preventDefault(),
                        onClick: () => In(I),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ae % 3}`, children: I.botId === "everyone" ? "👥" : I.displayName.slice(0, 1).toUpperCase() }),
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
                        K(`${r.command} `), Oe(!1);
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
                  (I) => I.category !== "director" && !Pn(I.skillId)
                ), x = xa.installedSkills.filter(
                  (I) => I.category === "director" || Pn(I.skillId)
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
                                  K(I.triggerPromptZh), M(null), Ie(!1);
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
                                  K(I.triggerPromptZh), M(I.skillId), Ie(!1);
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
                                onClick: () => M(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                R.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: R.map((r) => /* @__PURE__ */ e.jsxs(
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
                    value: D,
                    "aria-autocomplete": "list",
                    "aria-controls": ba ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": ba && Ce >= 0 ? `mention-option-${ia[Ce]?.botId}` : void 0,
                    onChange: (r) => {
                      Es(r.target.value, r.target.selectionStart), $s(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? za(x.value, x.selectionStart) : me(void 0);
                    },
                    onKeyDown: Rs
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
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Qe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": Qe,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !Qe;
                              Fe(), et(r);
                            },
                            children: "🛡"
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
                            disabled: !Ea,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": c,
                            title: Tn,
                            onClick: () => {
                              if (!Ea) return;
                              const r = !c;
                              Fe(), w(r);
                            },
                            children: [
                              Tn,
                              Ea ? " ▾" : ""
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
                        "aria-expanded": k,
                        onClick: () => {
                          const r = !k;
                          Fe(), r && Ht?.(), S(r);
                        },
                        children: [
                          "🖥 ",
                          Ps.label,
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
                        "aria-expanded": k,
                        onClick: () => {
                          const r = !k;
                          Fe(), r && Ht?.(), S(r);
                        },
                        children: [
                          "👥 ",
                          L || ee || Za,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: $a ? $a.title : Na,
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ya?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-footer-status-text", children: $a ? $a.title : ya?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Lr(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function os(t, n, a, s, i, o, l, h, g) {
  const f = Lr(t) ? t.mediaRef.uri : void 0, u = t?.mediaRef.kind === "image", p = f ? l?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === g ? m?.url : void 0), [y, $] = d.useState(), P = d.useRef(null), q = t ? ce(t.sourceRange.startTime) + Math.min(Math.max(0, ce(t.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, X = d.useRef({ sourceTime: q, playing: a, muted: s });
  return X.current = { sourceTime: q, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let L = !0;
    return h(f).then((C) => {
      L && b({ uri: f, url: C, projectFilePath: g });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [f, p, h, g]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const L = document.createElement("canvas");
    L.width = i, L.height = o;
    const C = L.getContext("2d", { willReadFrequently: !0 });
    if (!C) return;
    const A = (E, ee, H) => {
      if (!ee || !H) return;
      const U = Math.min(i / ee, o / H);
      C.fillStyle = "#000", C.fillRect(0, 0, i, o), C.drawImage(E, (i - ee * U) / 2, (o - H * U) / 2, ee * U, H * U), $({ url: N, frame: C.getImageData(0, 0, i, o) });
    };
    if (u) {
      const E = new Image();
      return E.crossOrigin = "anonymous", E.onload = () => A(E, E.naturalWidth, E.naturalHeight), E.src = N, () => {
        E.onload = null, E.removeAttribute("src");
      };
    }
    const F = document.createElement("video");
    P.current = F, F.playsInline = !0, F.crossOrigin = "anonymous", F.preload = "auto";
    let ne;
    const re = () => {
      !F.seeking && F.readyState >= 2 && A(F, F.videoWidth, F.videoHeight);
    }, j = () => {
      P.current === F && (re(), ne = F.requestVideoFrameCallback(j));
    };
    return F.onloadedmetadata = () => ls(F, X.current, !0), F.onloadeddata = re, F.onseeked = re, F.requestVideoFrameCallback ? ne = F.requestVideoFrameCallback(j) : F.ontimeupdate = re, F.src = N, () => {
      P.current = null, ne !== void 0 && F.cancelVideoFrameCallback(ne), F.pause(), F.onloadedmetadata = F.onloadeddata = F.onseeked = F.ontimeupdate = null, F.removeAttribute("src"), F.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    P.current && ls(P.current, X.current);
  }, [N, t?.id, q, a, s]), y?.url === N ? y?.frame : void 0;
}
function ls(t, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (t.muted = s, a || t.pause(), !t.readyState) return;
  const o = Math.min(n, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (t.currentTime = o), a && t.paused && t.play().catch(() => {
  });
}
const hn = 0.25, pn = 4, tn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], cs = [0.5, 1, 1.5, 2, 3], Ke = 480, qe = 270;
function ds(t) {
  if (!Number.isFinite(t)) return 1;
  const n = Math.max(hn, Math.min(pn, t));
  return Math.round(n * 100) / 100;
}
function us(t, n) {
  if (n === "in")
    return tn.find((s) => s > t + 1e-4) ?? pn;
  for (let a = tn.length - 1; a >= 0; a -= 1) {
    const s = tn[a];
    if (s < t - 1e-4)
      return s;
  }
  return hn;
}
function Br(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function zr(t, n) {
  const a = Ra(t.rate), s = Ra(n);
  return a.num === s.num && a.den === s.den ? t.value : ps(t, n, "nearest").value;
}
function Hr(t, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, zr(n, s));
  return ri(t, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Wr(t, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !zt(b))) {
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
  const g = t.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), f = g ? [...g.clips].sort(
    (b, N) => ce(b.timelineStart) - ce(N.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), p = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= N + 1e-4) {
      const $ = Math.max(0.02, Math.min(0.98, y / N)), P = On(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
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
      const $ = Math.max(0.02, Math.min(0.98, (s - y) / N)), P = On(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: $,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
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
function ms(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = Ci.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Mi(s.data), o = Si.safeParse({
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
function Zr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, l = null;
  for (const f of t.tracks)
    if (!(f.kind !== "video" || !zt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = ce(u.timelineStart), m = Math.max(0.04, ce(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = ms(u);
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
  const h = ms(n);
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
function hs(t) {
  const n = t?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = oi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = $i(s.data), o = li.safeParse({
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
function Ur(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const g = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = Ln(h.mathExplainer.templateId);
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
  const o = Ln(n.mathExplainer.templateId);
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
function Vr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const g = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = Hn(h.motion3D.presetId);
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
  const o = Hn(n.motion3D.presetId);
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
function Kr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !zt(l)))
      for (const h of l.clips) {
        if (!h.enabled) continue;
        const g = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + f + 1e-4) {
          const u = hs(h);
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
  const o = hs(n);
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
function fo({
  locale: t,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: h,
  projectFilePath: g,
  luts: f,
  playhead: u,
  isPlaying: p,
  canUndo: m,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: y,
  splitPositionPct: $,
  comparePatch: P,
  isExpanded: q = !1,
  onToggleExpand: X,
  onImportMedia: L,
  onOpenProject: C,
  onGenerateFirstShot: A,
  onTogglePlay: F,
  onUndo: ne,
  onRedo: re,
  onToggleCursorsHidden: j,
  onToggleSplitCompare: E,
  onChangeSplitPosition: ee
}) {
  const H = s?.enabled && !a.tracks.some((v) => !zt(v) && v.clips.some((D) => D.id === s.id)) ? s : null, [U, W] = d.useState("16:9"), [O, J] = d.useState(!1), [G, pe] = d.useState("fit"), [te, ge] = d.useState(1), [de, _e] = d.useState({
    x: 0,
    y: 0
  }), [ht, B] = d.useState(!1), [V, fe] = d.useState({ width: 0, height: 0 }), $t = d.useRef(null), Ht = d.useRef(null), Et = d.useRef(null), ea = d.useRef(null), at = d.useRef(null), pt = d.useRef(null), Dt = d.useRef(null), $e = d.useRef(null), Ae = d.useRef(null), Me = d.useRef(null), [Xe, Be] = d.useState(!1);
  d.useEffect(() => {
    const v = $t.current;
    if (!v) return;
    (() => {
      const ie = v.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const ye = Math.floor(ie.width), Ne = Math.floor(ie.height);
        fe(
          (ke) => ke.width === ye && ke.height === Ne ? ke : { width: ye, height: Ne }
        );
      }
    })();
    let K = null;
    return typeof ResizeObserver < "u" && (K = new ResizeObserver((ie) => {
      const ye = ie[0];
      if (!ye) return;
      const Ne = Math.floor(ye.contentRect.width), ke = Math.floor(ye.contentRect.height);
      Ne > 0 && ke > 0 && fe(
        (De) => De.width === Ne && De.height === ke ? De : { width: Ne, height: ke }
      );
    }), K.observe(v)), () => {
      K?.disconnect();
    };
  }, []);
  const ze = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const v = Br(U), D = Math.max(1, V.width - 4), K = Math.max(1, V.height - 4), ie = Math.max(1, Math.floor(Math.min(D, K * v))), ye = Math.max(1, Math.floor(ie / v));
    return { width: ie, height: ye };
  }, [V.width, V.height, U]), Ge = G === "fit" ? 1 : te, Se = G === "custom" && te > 1, ft = d.useMemo(() => {
    if (!Se) return { maxX: 0, maxY: 0 };
    const v = ze?.width ?? Ke, D = ze?.height ?? qe, K = V.width > 0 ? V.width : v, ie = V.height > 0 ? V.height : D;
    return {
      maxX: Math.max(0, Math.round((v * te - K) / 2)),
      maxY: Math.max(0, Math.round((D * te - ie) / 2))
    };
  }, [Se, ze, V.width, V.height, te]), Ot = d.useCallback(
    (v, D) => ({
      x: Math.max(-ft.maxX, Math.min(ft.maxX, Math.round(v))),
      y: Math.max(-ft.maxY, Math.min(ft.maxY, Math.round(D)))
    }),
    [ft.maxX, ft.maxY]
  ), wt = d.useMemo(
    () => Se ? Ot(de.x, de.y) : { x: 0, y: 0 },
    [Se, Ot, de.x, de.y]
  ), Ft = d.useCallback(() => {
    pe("fit"), ge(1), _e({ x: 0, y: 0 });
  }, []), Pe = d.useCallback((v) => {
    const D = ds(v);
    pe("custom"), ge(D), D <= 1 && _e({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const v = $t.current;
    if (!v) return;
    const D = (K) => {
      if (!(K.ctrlKey || K.metaKey)) return;
      K.preventDefault();
      const ie = K.deltaY < 0 ? 1.2 : 1 / 1.2;
      pe("custom"), ge((ye) => {
        const Ne = ds(ye * ie);
        return Ne <= 1 && _e({ x: 0, y: 0 }), Ne;
      });
    };
    return v.addEventListener("wheel", D, { passive: !1 }), () => {
      v.removeEventListener("wheel", D);
    };
  }, []), d.useEffect(() => () => {
    $e.current?.(), $e.current = null;
  }, []);
  const bt = d.useMemo(() => Pa(f), [f]), Ct = d.useMemo(
    () => Hr(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), Ee = d.useMemo(
    () => Wr(a, H, u),
    [a, H, u]
  ), dt = Math.max(2, Ct.reduce((v, D) => v + D.text.split(/\r?\n/).length, 0)), nt = ce(u), He = (v) => v ? a.tracks.filter(zt).flatMap((D) => D.clips).find((D) => D.id === v && D.enabled) : void 0, We = a.tracks.filter((v) => v.kind === "video" && zt(v)).reverse().flatMap((v) => v.clips).find((v) => {
    const D = nt - ce(v.timelineStart);
    return si(v) && D >= 0 && D < ce(v.sourceRange.duration);
  }), oe = i && !p ? H : We, le = !!oe, Mt = Ee?.blendOptions, xe = oe && (oe.id === Mt?.fromSeed || oe.id === Mt?.toSeed) ? Mt : void 0, be = xe ? He(oe?.id === xe.fromSeed ? xe.toSeed : xe.fromSeed) : void 0, Q = os(
    oe,
    oe ? nt - ce(oe.timelineStart) : 0,
    p,
    !1,
    Ke,
    qe,
    l,
    h,
    g
  ), Je = Ee?.transition.durationSec ?? 0, ue = be ? ce(be.sourceRange.duration) : 0, Ia = (be?.id === xe?.fromSeed ? ue - Je : 0) + Je * (xe?.progress ?? 0), St = os(
    be?.id !== oe?.id ? be : null,
    Ia,
    !1,
    !0,
    Ke,
    qe,
    l,
    h,
    g
  ), gt = d.useMemo(() => ({
    ...oe ? { [oe.id]: Q ?? nn(oe, Ke, qe) } : {},
    ...be ? { [be.id]: St ?? nn(be, Ke, qe) } : {}
  }), [oe, Q, be, St]), vt = !!(bs(oe?.id, gt, xe) || oe?.metadata?.storyboard === !0), Ze = d.useMemo(
    () => Zr(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), st = d.useMemo(
    () => Vr(a, H, u, p),
    [a, H, u, p]
  ), Ye = d.useMemo(
    () => Ur(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), Ue = d.useMemo(
    () => Kr(
      a,
      H,
      u,
      p
    ),
    [a, H, u, p]
  ), ut = d.useMemo(() => {
    if (!y || !o)
      return null;
    const v = P ?? {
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
      const D = ii(a, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: D.nodeGraphs.find((ie) => ie.id === o.id) ?? D.nodeGraphs[0] ?? o,
        luts: Pa(D.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: bt,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, P, a, bt]);
  d.useEffect(() => {
    let v = !1;
    const D = Zn(), K = Zn();
    return pt.current = D, Dt.current = K, Promise.all([
      D.initialize(Et.current),
      K.initialize(at.current)
    ]).then(() => {
      v || Be(!0);
    }), () => {
      v = !0, D.dispose(), K.dispose(), pt.current = null, Dt.current = null;
    };
  }, []), d.useEffect(() => {
    const v = a.nodeGraphs.find((K) => K.id === oe?.nodeGraphId) ?? o;
    !Xe || !v || !vt || !Wn(v)?.ok || (Un({
      graph: v,
      luts: bt,
      activeClip: oe ?? null,
      width: Ke,
      height: qe,
      renderer: pt.current ?? void 0,
      transitionBlend: xe,
      decodedFrames: gt
    }), y && ut && at.current && (Dt.current?.attachFallbackCanvas(at.current), Wn(ut.graph)?.ok && Un({
      graph: ut.graph,
      luts: ut.luts,
      activeClip: oe ?? null,
      width: Ke,
      height: qe,
      renderer: Dt.current ?? void 0,
      transitionBlend: xe,
      decodedFrames: gt
    })));
  }, [
    Xe,
    vt,
    o,
    bt,
    oe,
    a.nodeGraphs,
    gt,
    u,
    y,
    ut,
    xe
  ]), d.useEffect(() => {
    const v = ea.current;
    if (!v) return;
    const D = v.getContext("2d");
    if (!D) return;
    if (Ye) {
      const ie = ji({
        scene: Ye.scene,
        timeSec: Ye.localTimeSec,
        width: Ke,
        height: qe
      });
      Fa(D, ie);
      return;
    }
    if (st) {
      const ie = Ii({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: Ke,
        height: qe
      });
      Fa(D, ie);
      return;
    }
    if (Ue) {
      const ie = Ti({
        templateId: Ue.templateId,
        timeSec: Ue.localTimeSec,
        params: Ue.params,
        width: Ke,
        height: qe
      });
      Fa(D, ie);
      return;
    }
    if (!Ze) {
      D.clearRect(0, 0, Ke, qe);
      return;
    }
    const K = _i({
      templateId: Ze.templateId,
      timeSec: Ze.localTimeSec,
      params: Ze.params,
      width: Ke,
      height: qe
    });
    Fa(D, K);
  }, [Ye, st, Ue, Ze]);
  const Wt = (v) => {
    const D = Ht.current;
    if (!D) return;
    const K = D.getBoundingClientRect();
    if (K.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (v - K.left) / K.width * 100))
    );
    ee(ie);
  }, Rt = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Me.current = v.pointerId, J(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Wt(v.clientX);
  }, At = (v) => {
    O && (Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current || (v.stopPropagation(), Wt(v.clientX)));
  }, it = (v) => {
    if (O && !(Me.current !== null && typeof v.pointerId == "number" && v.pointerId !== Me.current) && (v.stopPropagation(), Me.current = null, J(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, mt = (v) => {
    if (!Se || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), $e.current?.(), $e.current = null;
    const D = v.currentTarget, K = v.pointerId;
    if (Ae.current = K, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(K);
      } catch {
      }
    const ie = v.clientX, ye = v.clientY, Ne = wt.x, ke = wt.y, De = (et) => {
      const Ve = et;
      if (Ae.current !== null && typeof Ve.pointerId == "number" && Ve.pointerId !== Ae.current || !Number.isFinite(Ve.clientX) || !Number.isFinite(Ve.clientY))
        return;
      const Vt = Ve.clientX - ie, xt = Ve.clientY - ye;
      _e(Ot(Ne + Vt, ke + xt));
    }, jt = () => {
      if (Ae.current = null, typeof window < "u" && (window.removeEventListener("pointermove", De), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), window.removeEventListener("blur", Qe)), typeof D.releasePointerCapture == "function")
        try {
          D.releasePointerCapture(K);
        } catch {
        }
    }, Qe = (et) => {
      et.type !== "blur" && Ae.current !== null && typeof et.pointerId == "number" && et.pointerId !== Ae.current || ($e.current = null, jt(), B(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", De), window.addEventListener("pointerup", Qe), window.addEventListener("pointercancel", Qe), window.addEventListener("blur", Qe)), $e.current = jt, B(!0);
  }, he = Math.max(0, Math.min(100, $)), je = gs(a).length, Zt = G === "custom" && cs.some((v) => Math.abs(v - te) < 1e-4), Ut = G === "fit" ? "fit" : String(te), pa = {
    ...ze ? {
      width: `${ze.width}px`,
      height: `${ze.height}px`
    } : {},
    ...G === "custom" ? {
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: H?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: G === "custom" && te <= hn,
                  onClick: () => Pe(us(Ge, "out")),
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
                    const D = v.target.value;
                    D === "fit" ? Ft() : Pe(Number(D));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    G === "custom" && !Zt && /* @__PURE__ */ e.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    cs.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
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
                  disabled: G === "custom" && te >= pn,
                  onClick: () => Pe(us(Ge, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${G === "fit" ? "aio-btn-active" : ""}`,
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
                onClick: E,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !N,
                onClick: j,
                children: N ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${q ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": q,
                title: q ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => X?.(),
                children: q ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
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
            onClick: () => L?.(),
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
              ref: $t,
              className: `aio-viewport-stage-box ${Se ? "aio-viewport-pannable" : ""} ${ht ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Ht,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": G,
                  "data-preview-zoom-scale": Ge.toFixed(2),
                  "data-preview-pan-x": String(wt.x),
                  "data-preview-pan-y": String(wt.y),
                  style: pa,
                  onDragOver: (v) => {
                    !le && L && v.dataTransfer.types.includes("Files") && v.preventDefault();
                  },
                  onDrop: (v) => {
                    !le && L && v.dataTransfer.files.length && (v.preventDefault(), L(Array.from(v.dataTransfer.files)));
                  },
                  onPointerDown: mt,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || Ft();
                  },
                  children: [
                    !le && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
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
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: A, children: "AI 生成首镜" }),
                        C && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: C, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    le && !vt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: oe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Et,
                        width: Ke,
                        height: qe,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": oe?.metadata?.storyboard === !0 ? oe.name : void 0,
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
                        width: Ke,
                        height: qe,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ze?.templateId ?? "",
                        "data-motion-window-mode": Ze?.mode ?? "",
                        hidden: !le,
                        "aria-hidden": "true"
                      }
                    ),
                    le && Ee && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Ee.displayNameZh} ${Math.round(Ee.progress * 100)}%` : `Transition · ${Ee.displayNameEn} ${Math.round(Ee.progress * 100)}%`
                      }
                    ),
                    le && !Ee && Ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ye.titleZh}` : `Math Motion · ${Ye.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && st && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && !st && Ue && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ue.titleZh}` : `Motion Canvas · ${Ue.titleEn}`
                      }
                    ),
                    le && !Ee && !Ye && !st && !Ue && Ze && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ze.nameZh}` : `Motion · ${Ze.nameEn}`
                      }
                    ),
                    le && Ct.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: dt > 2 ? {
                          WebkitLineClamp: dt,
                          fontSize: `${10.5 / dt}cqh`
                        } : void 0, children: Ct.map((v, D) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: v.style && /^#[0-9a-f]{6}$/i.test(v.style.color) ? v.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: [
                              D > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              v.text
                            ]
                          },
                          v.id
                        )) })
                      }
                    ),
                    le && y && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${he}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: Ke,
                                  height: qe,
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
                              "aria-valuenow": he,
                              tabIndex: 0,
                              style: { left: `${he}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Rt,
                              onPointerMove: At,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), ee(Math.max(0, he - 5))) : v.key === "ArrowRight" && (v.preventDefault(), ee(Math.min(100, he + 5)));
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
          le && y && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: he,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => ee(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              he,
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
                onClick: ne,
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
                onClick: re,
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
                onClick: F,
                children: p ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ja(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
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
const qr = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function bo({ project: t, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: l, audition: h, openSettings: g, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), $ = d.useRef(null);
  d.useEffect(() => {
    f && $.current?.focus();
  }, [f]);
  const [P, q] = d.useState(5), [X, L] = d.useState("480p"), [C, A] = d.useState("16:9"), [F, ne] = d.useState(!1), [re, j] = d.useState({}), [E, ee] = d.useState(), [H, U] = d.useState(!1), [W, O] = d.useState(), J = t.modelPoolConfig ?? ci, G = d.useMemo(() => di(J.customFalEndpoints).filter((B) => B.modality === "video" && J.enabledModelIds.includes(B.modelId)), [J]), pe = n?.id ?? "new-shot", te = d.useMemo(() => {
    const B = m.filter((fe) => G.some(($t) => $t.modelId === fe)), V = (fe) => re[fe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: pe,
      prompt: N.trim(),
      endpointIds: (B.length ? B : G.slice(0, 1).map((fe) => fe.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: P,
      resolution: X,
      aspectRatio: C,
      audio: F,
      startImageUrl: re.startImageUrl?.trim() || void 0,
      endImageUrl: re.endImageUrl?.trim() || void 0,
      videoUrl: re.videoUrl?.trim() || void 0,
      referenceImageUrls: V("referenceImageUrls"),
      referenceVideoUrls: V("referenceVideoUrls"),
      referenceAudioUrls: V("referenceAudioUrls")
    };
  }, [N, G, m, u, pe, t.id, P, X, C, F, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !te.prompt || !te.endpointIds.length || !te.durationSec || te.durationSec < 2 || te.durationSec > 45) return;
    let B = !0;
    const V = setTimeout(() => {
      i(te).then((fe) => {
        B && ee({ request: te, quote: fe });
      }).catch(() => {
        B && ee({ request: te, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      B = !1, clearTimeout(V);
    };
  }, [a, s, i, te, t.costLedger, t.budgetGuard]);
  const ge = E?.request === te ? E.quote : void 0, de = ge?.ok ? ge.reservedCostUsd : ge?.estimatedCostUsd, _e = t.tracks.filter((B) => B.kind === "take-candidates").flatMap((B) => B.clips.flatMap((V) => V.takes.filter((fe) => fe.mediaRef.metadata?.gatewayProviderId === "fal").map((fe) => ({ carrier: V, take: fe })))), ht = async () => {
    if (!(H || !ge?.ok)) {
      U(!0), O(void 0);
      try {
        O(await o({ ...te, confirmedMaxCostUsd: ge.reservedCostUsd }));
      } catch {
        O({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        U(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: $, value: N, maxLength: 4e3, disabled: H, onChange: (B) => y(B.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: H, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: u, onChange: (B) => p(B.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...te.endpointIds] : te.endpointIds[0] ?? "",
            onChange: (B) => b(Array.from(B.target.selectedOptions, (V) => V.value).slice(0, 3)),
            children: [
              !G.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              G.map((B) => /* @__PURE__ */ e.jsx("option", { value: B.modelId, children: B.displayName }, B.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: P, onChange: (B) => q(Number(B.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: X, onChange: (B) => L(Bn.parse(B.target.value)), children: Bn.options.map((B) => /* @__PURE__ */ e.jsx("option", { children: B }, B)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: C, onChange: (B) => A(zn.parse(B.target.value)), children: zn.options.map((B) => /* @__PURE__ */ e.jsx("option", { children: B }, B)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: F, onChange: (B) => ne(B.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        qr.map(([B, V]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: re[B] ?? "",
              placeholder: B.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (fe) => j({ ...re, [B]: fe.target.value })
            }
          )
        ] }, B))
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
    (H || W) && /* @__PURE__ */ e.jsx("p", { role: "status", children: H ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((B) => !B.ok).map((B) => /* @__PURE__ */ e.jsxs("small", { children: [
      B.endpointId,
      "：",
      B.errorMessage ?? "生成失败"
    ] }, B.endpointId)),
    _e.map(({ carrier: B, take: V }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: V.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => h(B.id, V.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  uo as A,
  oo as B,
  bo as F,
  mo as M,
  Mr as N,
  fo as P,
  ao as S,
  _r as V,
  no as a,
  Ga as b,
  Ei as c,
  ro as d,
  Vn as e,
  so as f,
  Pa as g,
  lo as h,
  Ri as i,
  ys as j,
  po as k,
  co as l,
  io as m,
  ho as n,
  Tr as o,
  eo as p,
  Wr as q,
  Un as r,
  ms as s,
  to as u
};
