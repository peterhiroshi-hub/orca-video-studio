/* Bundled offline from IcestoneTech/video-studio-core@6e3634dc9a5997d8257893d203a83b42d22a78c0 (@ovs/workbench-ui) */
import { r as c, j as e } from "./react-vendor.js";
import { X as qa, z as xe, x as Ws, Y as Is, o as fo, u as bo, createRationalTime as un, B as Ir, v as us, getProjectTimelines as Us, getActiveTimelineId as Zs, Z as ha, _ as go, $ as vo, createTimeRange as wi, a0 as ms, a1 as Mi, a2 as ji, a3 as xo, AESTHETIC_DIMENSION_KEYS as yo, AESTHETIC_DIMENSION_SPECS as ko, a4 as No, a5 as Ti, a6 as Co, BROADCAST_MENTION_ALIASES as Io, a7 as So, a8 as wo, a9 as Mo, isBuiltinDirectorSkillId as _i, aa as jo, y as Yt, ab as To, ac as _o, ad as Ro, D as Ri, getMathExplainerTemplate as $i, e as $o, d as Eo, ae as Ao, af as Do, H as Ei, i as Ai } from "./core-schema.js";
import { A as Fo, s as Oo, C as Bo, a as Po, b as zo, c as Lo, M as Ho } from "./workbench-modals.js";
import { c as Wo, a as Uo, e as Sr, N as Zo, r as Ss, C as Vo, b as ws, W as qo, p as Ko, d as Go, f as cs, g as Xo, h as Jo, i as Yo, j as Di, k as Qo, l as ec, m as tc, n as nc } from "./ovs-engines.js";
const ac = Wo();
function hs(t) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...t, ...ac])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function Fi(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Sr(t) };
  } catch (n) {
    return n instanceof Zo ? {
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
function Oi() {
  return new qo();
}
function sd(t) {
  return Ko(t);
}
function wr(t, n, s) {
  const a = t ? n?.[t] : void 0;
  if (!a) return;
  const i = s?.fromSeed ? n?.[s.fromSeed] : a, r = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !r))
    return { source: a, from: i, to: r };
}
function Vs(t, n, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const a = Uo(n, s);
  if (typeof document > "u") return a;
  const i = document.createElement("canvas");
  i.width = n, i.height = s;
  const r = i.getContext("2d");
  if (!r) return a;
  const o = r.createImageData(n, s);
  o.data.set(a.data), r.putImageData(o, 0, 0);
  const l = n * 0.075, f = n - 2 * l, v = Math.min(n, s);
  r.save(), r.beginPath(), r.rect(l, 0, f, s * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${v * 0.036}px monospace`, r.fillText(`STORYBOARD · ${qa(t.timelineStart)} · ${xe(t.sourceRange.duration).toFixed(2)}s`, l, s * 0.14, f), r.fillStyle = "#f1ede7", r.font = `600 ${v * 0.08}px system-ui`;
  const p = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const g = p.length - 1, b = p[g] + h;
    if (r.measureText(b).width <= f) p[g] = b;
    else if (g === 0 && p[g] && r.measureText(h).width <= f) p.push(h.trimStart());
    else {
      let k = p[g].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > f; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const N = Array.from(new Intl.Segmenter().segment(k || b.trimEnd()), (C) => C.segment);
      for (; N.length && r.measureText(N.join("") + "…").width > f; ) N.pop();
      p[g] = N.join("") + "…";
      break;
    }
  }
  return p.forEach((h, g) => r.fillText(h, l, s * (0.25 + g * 0.092), f)), r.fillStyle = "#c3bbb1", r.font = `${v * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", l, s * (0.26 + p.length * 0.092), f), r.restore(), { width: n, height: s, data: r.getImageData(0, 0, n, s).data };
}
function Bi(t) {
  const n = t.width ?? 320, s = t.height ?? 180, a = t.transitionBlend, i = wr(t.activeClip?.id, t.decodedFrames, a), r = i ? void 0 : Vs(t.activeClip, n, s);
  if (r) {
    const f = { graph: t.graph, sourceFrame: r, luts: hs(t.luts) };
    return t.renderer?.renderFrame(f) ?? Ss(f, t.capability);
  }
  if (!i)
    return {
      frame: ws(n, s, [10, 14, 24, 255]),
      plan: Sr(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Vo,
      renderTimeMs: 0
    };
  const { source: o } = i, l = hs(t.luts);
  if (a) {
    const f = i.from && !a.fadeFromBlack ? i.from : ws(n, s, [10, 14, 24, 255]), v = i.to && !a.fadeToBlack ? i.to : ws(n, s, [10, 14, 24, 255]), p = t.graph.nodes.find((g) => g.kind === "output"), h = p ? t.graph.edges.find((g) => g.toNodeId === p.id) : void 0;
    if (p && h) {
      const g = {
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
            label: `Transition (${a.presetId})`,
            position: { x: p.position.x - 120, y: p.position.y },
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
            toNodeId: p.id,
            toPort: h.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: g,
        sourceFrame: f,
        secondarySources: { secondary: v },
        luts: l
      }) : Ss(
        {
          graph: g,
          sourceFrame: f,
          secondarySources: { secondary: v },
          luts: l
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: o,
    luts: l
  }) : Ss(
    {
      graph: t.graph,
      sourceFrame: o,
      luts: l
    },
    t.capability
  );
}
function Mr(t) {
  return Ws(t.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function id(t, n) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let l = !0;
    const f = Ws(t.tracks).all, v = /* @__PURE__ */ new Set();
    return Promise.all(f.map(async (p) => {
      if (p.mediaRef.kind === "missing") v.add(p.id);
      else try {
        await n(p.mediaRef.uri);
      } catch {
        v.add(p.id);
      }
    })).then(() => {
      l && a({ project: t, ids: v });
    }), () => {
      l = !1;
    };
  }, [t, n]);
  const { video: i, all: r } = Ws(t.tracks), o = n && s?.project === t ? r.filter((l) => s.ids.has(l.id)) : Mr(t);
  return {
    pending: !!n && s?.project !== t,
    empty: !i.length,
    missing: o,
    draftLabel: o.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const rd = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let ai = null;
function si(t, n = {}) {
  const s = n.videoCodec ?? "h264_videotoolbox", a = n.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: a,
    videoCodec: s,
    audioCodec: n.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? t.settings.width,
    height: n.height ?? t.settings.height,
    fps: n.fps ?? t.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${t.id}-rev${t.revision}.${a}`
  };
}
function sc(t, n, s) {
  const a = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), r = t.tracks.length - i.length, o = i.reduce(
    (h, g) => h + g.clips.length,
    0
  ), l = t.tracks.reduce((h, g) => h + g.clips.length, 0);
  if (n === "otio") {
    const h = Pi(t, "otio", s);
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
          manifest: h,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: l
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
        { label: "Clips", value: String(l) },
        { label: "Schema", value: `OTIO ${h.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = Pi(t, "fcpxml", s);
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
          manifest: h,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: o,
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
        { label: "Committed Clips", value: String(o) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const f = si(t, s.localRender), v = s.alphaMode ?? "none", p = s.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: f.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: p,
        alphaMode: v,
        localRender: f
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
      { label: "Codec", value: f.videoCodec },
      { label: "Container", value: f.container },
      { label: "Alpha", value: v }
    ]
  };
}
function Ms(t, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : ai;
  if (!a)
    return sc(t, n, s);
  const i = `${t.id}-rev${t.revision}`;
  if (n === "otio") {
    const h = a.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), g = a.validateOtioDocument(h.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(g.summary.trackCount) },
        { label: "Clips", value: String(g.summary.clipCount) },
        { label: "Gaps", value: String(g.summary.gapCount) },
        { label: "Markers", value: String(g.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = a.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), g = a.validateFcpxmlDocument(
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
      validationValid: g.valid,
      validationIssues: g.issues.map((b) => `${b.path}: ${b.message}`),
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
  const r = a.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), o = s.outputDir ?? ".work/renders";
  let l = s.overlayAssets;
  if (!l && s.captureOverlayAssets) {
    const h = s.captureOverlayAssets(t, r, { outputDir: o });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (l = h);
  }
  const f = l !== void 0 && Object.keys(l).length > 0, v = a.planFfmpegRender(t, r, {
    outputDir: o,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...f ? { commercialMotionOverlayMap: l } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), p = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${v.outputPath}`,
    `# Codec: ${v.videoCodec} (${v.pixelFormat}, alpha=${v.alphaMode}) + ${v.audioCodec}`,
    `# Duration: ${v.durationSeconds.toFixed(2)}s @ ${v.fps} fps (${v.width}x${v.height})`,
    "",
    v.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(v.args, null, 2)
  ];
  return {
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: r.outputFileName,
    mimeType: "text/plain",
    content: p.join(`
`),
    validationValid: v.args.length > 0 && v.executable === "ffmpeg",
    validationIssues: [],
    warnings: v.warnings,
    metrics: [
      { label: "Codec", value: v.videoCodec },
      { label: "Pixel Format", value: v.pixelFormat },
      { label: "Alpha", value: v.alphaMode },
      { label: "argv Tokens", value: String(v.args.length) }
    ]
  };
}
async function od(t, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Ms(t, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : ai, i = a ? a.createDefaultLocalRenderSpec(t, s.localRender) : si(t, s.localRender), r = s.outputDir ?? ".work/renders", l = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: r,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Ms(t, n, {
      ...s,
      overlayAssets: l
    });
  }
  return Ms(t, n, s);
}
function Pi(t, n, s = {}) {
  const a = s.id ?? `exp_${n}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Is.parse({
      id: a,
      projectId: t.id,
      projectRevision: t.revision,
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
    return Is.parse({
      id: a,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: s.fcpxml?.version ?? "1.10",
        targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const r = s.provider !== void 0 ? s.provider : ai, o = r ? r.createDefaultLocalRenderSpec(t, s.localRender) : si(t, s.localRender);
  return Is.parse({
    id: a,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: o,
    createdAt: i
  });
}
const wa = 0.25, Ma = 8, js = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function ic(t, n) {
  const s = us(t), a = us(n);
  return s.num === a.num && s.den === a.den;
}
function qs(t, n) {
  return ic(t.rate, n) ? { value: t.value, rate: n } : Ir(t, n, "nearest");
}
function cd(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const s = n.clips.find((a) => a.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Jn(t, n) {
  return qs(t.sourceRange.duration, n).value;
}
function rc(t, n = 15) {
  const s = t.settings.fps, a = Math.max(1, Math.round(s));
  let i = a * n;
  for (const r of t.tracks)
    for (const o of r.clips) {
      const l = o.timelineStart.value + Jn(o, s);
      l > i && (i = l);
    }
  return Math.max(a, i);
}
function zi(t, n) {
  if (n === "in")
    return js.find((a) => a > t + 1e-6) ?? Ma;
  for (let s = js.length - 1; s >= 0; s--) {
    const a = js[s];
    if (a < t - 1e-6)
      return a;
  }
  return wa;
}
function oc(t) {
  const n = t.settings.fps, s = [];
  for (const a of t.tracks)
    if (a.kind === "audio") {
      for (const i of a.markers)
        if (i.kind === "beat" && i.beat) {
          const r = qs(i.time, n);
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
        const r = qs(i.sourceRange.duration, n);
        for (const o of i.beatMarkers) {
          if (o.time.value < 0 || fo(o.time, r) > 0) continue;
          const l = bo(i.timelineStart, o.time, n);
          l.value >= 0 && s.push({
            id: o.id,
            frame: l.value,
            time: l,
            isDownbeat: o.isDownbeat,
            strength: o.strength,
            barIndex: o.barIndex,
            beatIndex: o.beatIndex,
            trackId: a.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((a, i) => a.frame !== i.frame ? a.frame - i.frame : a.isDownbeat !== i.isDownbeat ? a.isDownbeat ? -1 : 1 : a.strength !== i.strength ? i.strength - a.strength : a.id.localeCompare(i.id)), s;
}
function cc(t, n, s) {
  const a = Math.max(0, Math.floor(t)), i = Math.max(1, a), r = Math.max(1, Math.round(n)), o = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, l = Math.max(1, Math.round(r * o)), f = [4, 5, 3, 2].find(
    (g) => l >= g && l % g === 0
  ), v = f ?? (l >= 4 ? 4 : Math.max(1, l)), p = [];
  let h = -1;
  for (let g = 0; g <= a; g += l) {
    g !== h && (p.push({
      frame: g,
      pct: Math.min(100, g / i * 100),
      label: qa(un(g, n)),
      isMajor: !0
    }), h = g);
    for (let b = 1; b < v; b += 1) {
      const k = f ? g + l / f * b : g + Math.round(l * b / v);
      k <= h || k >= g + l || k > a || (p.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), h = k);
    }
  }
  return p;
}
function lc(t, n = 48) {
  let s = 2166136261;
  for (let r = 0; r < t.length; r++)
    s ^= t.charCodeAt(r), s = Math.imul(s, 16777619);
  const a = [], i = Math.max(8, n);
  for (let r = 0; r < i; r++) {
    s = Math.imul(s ^ r + 1, 1664525) + 1013904223;
    const o = (s >>> 0) % 1e3 / 1e3, l = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), f = 0.2 + (0.45 * o + 0.3 * l);
    a.push(Number(Math.min(0.95, Math.max(0.18, f)).toFixed(3)));
  }
  return a;
}
const dc = 550, uc = 320, Ts = 1800, Li = 8e3, Ks = 40, _s = 864e5, ls = 9e4, Hi = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ja = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Rs = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function ii(t) {
  let n = 2166136261;
  for (let s = 0; s < t.length; s++)
    n ^= t.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function mc(t) {
  const n = Date.parse(t.createdAtIso), s = t.turnTrace?.startedAtMs, a = Number.isFinite(n), i = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && i)
    return Math.max(n, s);
  if (a) return n;
  if (i) return s;
}
function jr(t, n) {
  return t < n ? -1 : t > n ? 1 : 0;
}
function Tr(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function $s(t, n) {
  if (Tr(t)) return t;
  const s = `${t} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : Hi[ii(t) % Hi.length];
}
function Es(t) {
  return Tr(t) ? ha[t].colorHex : ja[ii(t) % ja.length];
}
const Wi = /^(?:mcp__video[-_]studio__|video[-_]studio[:.])/i;
function _r(t) {
  let n = t.trim().toLowerCase();
  for (; Wi.test(n); )
    n = n.replace(Wi, "");
  return n;
}
const Gs = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector|timeline_tabs))\b/i, hc = {
  add_shot_clip: "track:V1",
  "studio.promote_take": "track:V1",
  ovs_promote_take: "track:V1",
  ovs_import_media: "track:V1",
  ovs_timeline_inspect: "track:V1",
  upsert_subtitle: "track:S1",
  upsert_subtitle_cue: "track:S1",
  ovs_update_subtitle: "track:S1",
  update_color_grade: "zone:pro_inspector",
  "studio.update_grade": "zone:pro_inspector",
  ovs_update_grade: "zone:pro_inspector",
  ovs_update_lut: "zone:pro_inspector",
  ovs_apply_ae_motion: "zone:pro_inspector",
  ovs_apply_motion_3d: "zone:pro_inspector",
  snap_to_beats: "track:A1",
  "studio.propose_av_sync": "track:A1",
  ovs_propose_av_sync: "track:A1",
  ovs_propose_audio_mix: "track:A1",
  ovs_manage_timelines: "zone:timeline_tabs"
}, pc = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), fc = /* @__PURE__ */ new Set([
  "read_file",
  "write_file",
  "edit_file",
  "delete_file",
  "list_dir",
  "find_by_name",
  "grep_search",
  "grep",
  "glob",
  "bash",
  "execute",
  "run_command",
  "search_web",
  "web_search",
  "fetch_web",
  "orchestration",
  "update_steps",
  "invoke_subagent",
  "send_message",
  "ask_question",
  "manage_task",
  "schedule",
  "ovs_extract_aesthetic_contact_sheet",
  "extract_aesthetic_contact_sheet",
  "extractaestheticcontactsheet",
  "ovs_manage_aesthetic_sim",
  "manage_aesthetic_sim",
  "manageaestheticsim",
  "ovs_search_provider_models",
  "search_provider_models",
  "aesthetic_self_inspect",
  "aesthetic_eval",
  "background_render",
  "ffmpeg_render",
  "export_run_ffmpeg",
  "ovs_export_video",
  "ovs_render_preview"
]), Xs = [
  "targetAnchor",
  "anchor",
  "zone",
  "timelineId",
  "trackId",
  "trackCode",
  "trackKind",
  "clipId",
  "cueId",
  "action",
  "operation",
  "op",
  "presetId",
  "templateId",
  "lutId"
], bc = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, gc = /(https?:\/\/)[^/@\s]+@/gi, vc = /(?:\/(?:Users|home|var|etc|tmp|opt|Volumes)\/|~\/|[A-Za-z]:\\)[^\s"',;)}\]]+/g, As = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi;
function xc(t) {
  As.lastIndex = 0;
  let n;
  const s = [];
  for (; (n = As.exec(t)) !== null; ) {
    const r = n.index;
    let o = r + n[0].length;
    if (o < t.length) {
      const l = t[o];
      if (l === '"' || l === "'")
        for (o += 1; o < t.length; ) {
          const f = t[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < t.length && t[o + 1] !== "\r" && t[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === l) break;
        }
      else
        for (; o < t.length; ) {
          const f = t[o];
          if (/[\s,;}\]"']/.test(f)) break;
          o += 1;
        }
    }
    s.push({ start: r, end: o }), As.lastIndex = o;
  }
  if (s.length === 0) return t;
  const a = [];
  let i = 0;
  for (const r of s)
    r.start > i && a.push(t.slice(i, r.start)), a.push("[redacted]"), i = r.end;
  return i < t.length && a.push(t.slice(i)), a.join("");
}
function Js(t) {
  return xc(
    t.replace(gc, "$1[redacted]@").replace(bc, "[redacted]")
  ).replace(vc, "[path]").replace(/[\r\n\t]+/g, " ").trim().slice(0, 64);
}
function Rr(t, n, s = 0) {
  for (const a of Xs) {
    const i = t[a];
    if (typeof i == "string") {
      const r = Js(i);
      r && (n[a] = r);
    } else (typeof i == "number" && Number.isFinite(i) || typeof i == "boolean") && (n[a] = i);
  }
  if (s < 1)
    for (const a of ["target", "params", "arguments", "input"]) {
      const i = t[a];
      i && typeof i == "object" && !Array.isArray(i) && Rr(
        i,
        n,
        s + 1
      );
    }
}
function Ys(t) {
  if (t == null) return "";
  if (typeof t == "object" && !Array.isArray(t)) {
    const i = {};
    if (Rr(t, i), Object.keys(i).length === 0) return "";
    const r = JSON.stringify(i);
    if (r.length <= 200) return r;
    const o = {};
    for (const f of Xs) {
      if (i[f] === void 0) continue;
      JSON.stringify({ ...o, [f]: i[f] }).length <= 200 && (o[f] = i[f]);
    }
    const l = JSON.stringify(o);
    return l === "{}" ? "" : l;
  }
  if (typeof t != "string") return "";
  const n = t.trim();
  if (!n) return "";
  if (n.startsWith("{"))
    try {
      const i = JSON.parse(n);
      if (i && typeof i == "object" && !Array.isArray(i))
        return Ys(i);
    } catch {
    }
  const s = {}, a = Gs.exec(n);
  a && (s.targetAnchor = a[1]);
  for (const i of Xs) {
    const o = new RegExp(
      `(?:\\b|")${i}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(n);
    if (o && o[2]) {
      const l = Js(o[2]);
      l && (s[i] = l);
    }
  }
  return Object.keys(s).length > 0 ? Ys(s) : n.startsWith("{") || n.startsWith("[") ? "" : Js(n).slice(0, 200);
}
function yc(t) {
  if (!t) return null;
  const n = Gs.exec(t);
  if (n)
    return n[1];
  let s = null;
  const a = t.trim();
  if (a.startsWith("{"))
    try {
      const g = JSON.parse(a);
      g && typeof g == "object" && !Array.isArray(g) && (s = g);
    } catch {
      s = null;
    }
  const i = (g) => {
    const b = s?.[g];
    return typeof b == "string" && b.trim() ? b.trim() : new RegExp(
      `(?:\\b|")${g}(?:"\\s*:\\s*|\\s*=\\s*)("?)([A-Za-z0-9._:-]+)\\1`,
      "i"
    ).exec(t)?.[2]?.trim();
  }, r = i("targetAnchor") ?? i("anchor");
  if (r && Gs.test(r))
    return r;
  const o = i("cueId");
  if (o) return `clip:${o}`;
  const l = i("clipId");
  if (l) return `clip:${l}`;
  const f = i("trackCode");
  if (f && /^[VAST][1-9]\d*$/i.test(f))
    return `track:${f.toUpperCase()}`;
  const v = i("trackId");
  if (v) {
    const g = /^trk_?([VAST][1-9]\d*)$/i.exec(v);
    if (g) return `track:${g[1].toUpperCase()}`;
    if (/sub|caption/i.test(v)) return "track:S1";
    if (/audio|bgm|sfx/i.test(v)) return "track:A1";
    if (/take|candidate/i.test(v)) return "track:T1";
    if (/video|main/i.test(v)) return "track:V1";
  }
  const p = i("zone");
  return p === "preview" || p === "split_compare" || p === "pro_inspector" || p === "timeline_tabs" ? `zone:${p}` : i("timelineId") ? "zone:timeline_tabs" : null;
}
function Ui(t, n) {
  if (!t) return null;
  const s = _r(t);
  if (!s || fc.has(s))
    return null;
  const a = yc(n), i = hc[s];
  if (i)
    return a ?? i;
  if (!pc.has(s))
    return null;
  if (a) return a;
  const r = (n ?? "").toLowerCase();
  return /timeline.?tab|时间轴标签|新建时间轴|切换时间轴/.test(r) ? "zone:timeline_tabs" : /sub|caption|字幕|\bs1\b/.test(r) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba[12]\b/.test(r) ? /\ba2\b/.test(r) ? "track:A2" : "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(r) ? "zone:pro_inspector" : /split|对比/.test(r) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(r) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(r) ? "track:T1" : /\bv2\b/.test(r) ? "track:V2" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(r) ? "track:V1" : null;
}
function wn(t, n = 12) {
  const s = t.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function Zi(t, n, s) {
  const a = s ? _r(s) : void 0, i = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    ovs_apply_timeline_edit: "应用时间轴编辑",
    ovs_manage_timelines: "管理多时间轴",
    ovs_import_media: "导入素材落轨",
    ovs_apply_ae_motion: "应用 AE 动效",
    ovs_apply_motion_3d: "应用 3D 动效",
    ovs_propose_audio_mix: "优化音频混音",
    ovs_update_subtitle: "写入字幕",
    ovs_update_grade: "调色审片",
    ovs_update_lut: "应用 LUT 调色",
    ovs_promote_take: "提升候选镜头",
    ovs_propose_av_sync: "对齐音画节拍",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, r = (t ?? "").replace(/\s+/g, " ").trim();
  if (r && /[\u4e00-\u9fff]/.test(r)) {
    const o = r.split(/[。；;\n]/)[0]?.trim() || r;
    return wn(o, 16);
  }
  if (a && i[a]) return i[a];
  if (r && i[r]) return i[r];
  if (r && !r.startsWith("{") && r.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(r))
    return r;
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
function kc(t) {
  if (t.length <= 1) return [...t];
  const n = [...t].sort((r, o) => jr(r.botId, o.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), i = [];
  for (const r of n)
    s.has(r.colorHex) ? i.push(r) : (s.add(r.colorHex), a.set(r.botId, r.colorHex));
  for (const r of i) {
    const o = ii(r.botId) % ja.length;
    let l = r.colorHex;
    for (let f = 0; f < ja.length; f++) {
      const v = ja[(o + f) % ja.length];
      if (!s.has(v)) {
        l = v;
        break;
      }
    }
    s.add(l), a.set(r.botId, l);
  }
  return t.map((r) => {
    const o = a.get(r.botId) ?? r.colorHex;
    return o === r.colorHex ? r : { ...r, colorHex: o };
  });
}
function Nc(t) {
  return t.length <= 16 ? t : `${t.slice(0, 8)}…${t.slice(-6)}`;
}
function Cc(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  for (const s of t)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return t.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Nc(s.botId)}`
  });
}
function Za(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  t.forEach((a, i) => {
    const r = n.get(a.targetAnchor) ?? [];
    r.push(i), n.set(a.targetAnchor, r);
  });
  const s = t.map((a) => a);
  for (const a of n.values()) {
    if (a.length < 2) continue;
    a.sort(
      (r, o) => jr(t[r].botId, t[o].botId)
    );
    let i = !1;
    for (let r = 0; r < a.length; r++) {
      const o = t[a[r]].relativeOffset;
      if (!o) {
        i = !0;
        break;
      }
      for (let l = r + 1; l < a.length; l++) {
        const f = t[a[l]].relativeOffset;
        if (!f || Math.abs(o.x - f.x) < 0.16 && Math.abs(o.y - f.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && a.forEach((r, o) => {
      const l = Rs[o % Rs.length], f = Math.floor(o / Rs.length), v = Math.min(0.92, Math.max(0.08, l.x + f * 0.04)), p = Math.min(0.88, Math.max(0.12, l.y));
      s[r] = {
        ...s[r],
        relativeOffset: { x: Number(v.toFixed(2)), y: Number(p.toFixed(2)) }
      };
    });
  }
  return Cc(kc(s));
}
const Ic = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "zone:timeline_tabs": { x: 340, y: 470 },
  "track:V1": { x: 460, y: 560 },
  "track:V2": { x: 460, y: 515 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:A2": { x: 590, y: 705 },
  "track:S1": { x: 650, y: 725 }
};
function ps(t, n, s, a) {
  const i = Math.max(24, s - 320), r = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, t))),
    y: Math.round(Math.max(12, Math.min(r, n)))
  };
}
function Sc(t, n, s, a, i) {
  const r = i?.x ?? 0.5, o = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return ps(360 + n * 110 + r * 80, 555 + o * 24, s, a);
  const l = Ic[t] ?? { x: 480 + n * 90, y: 260 };
  return ps(l.x + (r - 0.5) * 90, l.y + (o - 0.5) * 40, s, a);
}
function wc(t, n, s, a, i) {
  if (t && typeof t.querySelector == "function") {
    const r = n.targetAnchor.replace(/"/g, '\\"'), o = t.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (o) {
      const l = t.getBoundingClientRect(), f = o.getBoundingClientRect();
      if (f.width > 0 && f.height > 0) {
        const v = n.relativeOffset?.x ?? 0.5, p = n.relativeOffset?.y ?? 0.5;
        let h = f.left - l.left + f.width * v, g = f.top - l.top + f.height * p;
        const b = typeof o.closest == "function" ? o.closest(".aio-tracks-scroll") : null;
        if (b) {
          const k = b.getBoundingClientRect();
          if (k.width > 0 && k.height > 0) {
            const N = k.left - l.left + 12, C = Math.max(
              N,
              k.right - l.left - 36
            );
            h = Math.max(N, Math.min(C, h));
            const I = k.top - l.top + 8, F = Math.max(
              I,
              k.bottom - l.top - 24
            );
            g = Math.max(I, Math.min(F, g));
          }
        }
        return ps(h, g, a, i);
      }
    }
  }
  return Sc(
    n.targetAnchor,
    s,
    a,
    i,
    n.relativeOffset
  );
}
function $r(t, n) {
  if (t.status === "idle")
    return !1;
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - s <= a;
}
function Mc(t, n, s) {
  const a = Za(
    t.filter((p) => $r(p, s))
  );
  if (a.length === 0) return [];
  const i = n?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, o = i && i.height > 0 ? i.height : 800, l = Math.max(24, r - 320), f = Math.max(24, o - 88), v = [];
  for (let p = 0; p < a.length; p++) {
    const h = a[p];
    let { x: g, y: b } = wc(n, h, p, r, o);
    for (let k = 0; k < 6 && v.some(
      (I) => Math.abs(I.point.x - g) < 156 && Math.abs(I.point.y - b) < 42
    ); k++) {
      const C = g + 164;
      C <= l ? g = C : (g = Math.max(12, g - 164), b = Math.min(f, Math.max(12, b + (k % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: h, point: ps(g, b, r, o) });
  }
  return v;
}
function ld(t, n) {
  const s = t ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return Za(s);
  if (s.length === 0) return Za(a);
  const i = /* @__PURE__ */ new Map();
  for (const r of s) i.set(r.botId, r);
  for (const r of a) i.set(r.botId, r);
  return Za(Array.from(i.values()));
}
function Vi(t) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of t) {
    n[a.kind] += 1;
    const i = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${i}${n[a.kind]}`);
  }
  return s;
}
const jc = [
  "gain",
  "volumeDb",
  "audioGain",
  "fadeIn",
  "fadeOut",
  "fadeInSec",
  "fadeOutSec",
  "audioFadeIn",
  "audioFadeOut",
  "audioDucking"
], Tc = [
  "transform",
  "effects",
  "effect",
  "filter",
  "blur",
  "blend",
  "opacity",
  "scale",
  "rotation",
  "colorGrade"
];
function qi(t, n, s) {
  for (const a of s)
    if (JSON.stringify(t?.[a]) !== JSON.stringify(n?.[a]))
      return !0;
  return !1;
}
function dd(t, n) {
  const s = [], a = {};
  let i = 0;
  const r = Us(t), o = Us(n), l = new Map(r.map((x) => [x.id, x])), f = new Map(o.map((x) => [x.id, x])), v = Zs(t), p = Zs(n), h = v !== p;
  let g = !1;
  for (const x of o) {
    const A = l.get(x.id);
    A ? A.name !== x.name && s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `重命名时间轴 ${wn(x.name, 8)}`
    }) : (x.id === p && (g = !0), s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `新建时间轴 ${wn(x.name, 8)}`
    }));
  }
  for (const x of r)
    f.has(x.id) || s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `移除时间轴 ${wn(x.name, 8)}`
    });
  if (h && !g) {
    const x = f.get(p);
    s.push({
      targetId: "zone:timeline_tabs",
      targetAnchor: "zone:timeline_tabs",
      role: "director-bot",
      kind: "zone",
      actionBubbleZh: `切换时间轴 ${wn(x?.name ?? p, 8)}`
    });
  }
  const b = h ? l.get(p) : void 0, k = h ? b?.tracks ?? [] : t.tracks, N = t.nodeGraphs, C = new Map(
    k.map((x) => [x.id, x])
  ), I = /* @__PURE__ */ new Map();
  for (const x of k)
    for (const A of x.clips)
      I.set(A.id, A);
  const F = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Set();
  for (const x of n.tracks)
    for (const A of x.clips) {
      F.set(A.id, A);
      for (const w of A.subtitleCues)
        D.add(w.id);
    }
  const Z = Vi(n.tracks), V = Vi(k), y = new Map(
    N.map((x) => [x.id, x])
  ), O = new Map(
    n.nodeGraphs.map((x) => [x.id, x])
  );
  for (const x of n.tracks) {
    const A = C.get(x.id), w = Z.get(x.id) ?? "V1", G = `track:${w}`;
    !A && x.clips.length === 0 && (a[x.id] = i++, s.push({
      targetId: x.id,
      maskTargetId: x.id,
      targetAnchor: G,
      role: x.kind === "audio" ? "audio-beat-bot" : x.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      kind: "add",
      actionBubbleZh: `新建轨道 ${w}`
    }));
    for (const E of x.clips) {
      const L = I.get(E.id);
      if (x.kind === "subtitle") {
        const Ce = new Map(
          (L?.subtitleCues ?? []).map((ve) => [ve.id, ve])
        );
        for (const ve of E.subtitleCues) {
          const Re = Ce.get(ve.id);
          !L || !Re ? (a[ve.id] = i++, s.push({
            targetId: ve.id,
            maskTargetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "add",
            actionBubbleZh: "写入字幕"
          })) : (ve.text !== Re.text || JSON.stringify(ve.range) !== JSON.stringify(Re.range)) && s.push({
            targetId: ve.id,
            targetAnchor: `clip:${ve.id}`,
            role: "edit-export-bot",
            kind: "modify",
            actionBubbleZh: "更新字幕"
          });
        }
        if (L)
          for (const ve of L.subtitleCues)
            D.has(ve.id) || s.push({
              targetId: `deleted:${ve.id}`,
              targetAnchor: G,
              role: "edit-export-bot",
              kind: "delete",
              actionBubbleZh: `移除字幕 ${wn(ve.text, 8)}`
            });
        continue;
      }
      if (!L) {
        a[E.id] = i++;
        const Ce = wn(E.name, 10);
        x.kind === "audio" ? s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "audio-beat-bot",
          kind: "add",
          actionBubbleZh: `落轨音频 ${Ce}`
        }) : x.kind === "take-candidates" ? s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `添加候选 ${Ce}`
        }) : s.push({
          targetId: E.id,
          maskTargetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: "director-bot",
          kind: "add",
          actionBubbleZh: `落轨 ${Ce}`
        });
        continue;
      }
      const T = wn(E.name, 10), q = JSON.stringify(E.mediaRef) !== JSON.stringify(L.mediaRef) || E.activeTakeId !== L.activeTakeId || JSON.stringify(E.takes) !== JSON.stringify(L.takes), re = JSON.stringify(E.transitionIn) !== JSON.stringify(L.transitionIn) || JSON.stringify(E.transitionOut) !== JSON.stringify(L.transitionOut), ne = JSON.stringify(E.motion3D) !== JSON.stringify(L.motion3D) || JSON.stringify(E.metadata?.commercialMotion) !== JSON.stringify(L.metadata?.commercialMotion) || JSON.stringify(E.metadata?.programmaticMotion) !== JSON.stringify(L.metadata?.programmaticMotion), Q = qi(
        L.metadata,
        E.metadata,
        jc
      ) || JSON.stringify(E.beatMarkers) !== JSON.stringify(L.beatMarkers), te = (Ce) => Ce ? Ce.nodes.filter(
        (ve) => ve.kind !== "color_grade" && ve.kind !== "lut_3d"
      ) : null, fe = E.nodeGraphId !== L.nodeGraphId || JSON.stringify(
        L.nodeGraphId ? te(y.get(L.nodeGraphId)) : null
      ) !== JSON.stringify(
        E.nodeGraphId ? te(O.get(E.nodeGraphId)) : null
      ), K = JSON.stringify(E.postprocessing) !== JSON.stringify(L.postprocessing) || JSON.stringify(E.mathExplainer) !== JSON.stringify(L.mathExplainer) || qi(
        L.metadata,
        E.metadata,
        Tc
      ) || fe, be = E.name !== L.name, Me = JSON.stringify(E.timelineStart) !== JSON.stringify(L.timelineStart) || JSON.stringify(E.sourceRange) !== JSON.stringify(L.sourceRange) || E.enabled !== L.enabled || JSON.stringify(E.markers) !== JSON.stringify(L.markers);
      if (q || re || ne || Q || K || be || Me) {
        let Ce = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `调整 ${T}`;
        q ? (Ce = x.kind === "audio" ? "audio-beat-bot" : "director-bot", ve = `替换镜头 ${T}`) : re ? (Ce = "edit-export-bot", ve = "添加转场动效") : ne ? (Ce = "edit-export-bot", ve = "应用动效参数") : Q ? (Ce = "audio-beat-bot", ve = `调整音频 ${T}`) : K ? (Ce = "visual-grade-bot", ve = `调整效果 ${T}`) : be && (Ce = "director-bot", ve = `重命名 ${T}`), s.push({
          targetId: E.id,
          targetAnchor: `clip:${E.id}`,
          role: Ce,
          kind: "modify",
          actionBubbleZh: ve
        });
      }
    }
  }
  for (const x of k) {
    if (x.kind === "subtitle") continue;
    const A = Z.get(x.id) ?? V.get(x.id) ?? "V1";
    for (const w of x.clips)
      F.has(w.id) || s.push({
        targetId: `deleted:${w.id}`,
        targetAnchor: `track:${A}`,
        role: x.kind === "audio" ? "audio-beat-bot" : "director-bot",
        kind: "delete",
        actionBubbleZh: `移除片段 ${wn(w.name, 10)}`
      });
  }
  const z = /* @__PURE__ */ new Map();
  for (const x of N)
    for (const A of x.nodes)
      (A.kind === "color_grade" || A.kind === "lut_3d") && z.set(`${x.id}:${A.id}`, A.params);
  let B = !1, J = JSON.stringify(t.luts) !== JSON.stringify(n.luts), S = J ? "应用 LUT 调色" : "更新调色";
  for (const x of n.nodeGraphs)
    for (const A of x.nodes) {
      if (A.kind !== "color_grade" && A.kind !== "lut_3d") continue;
      const w = z.get(`${x.id}:${A.id}`);
      if (JSON.stringify(w) !== JSON.stringify(A.params)) {
        if (B = !0, A.kind === "lut_3d")
          J = !0, S = "应用 LUT 调色";
        else if (A.kind === "color_grade") {
          const G = Number(A.params.temperature ?? 0), E = Number(w?.temperature ?? 0);
          G > E ? S = "应用暖色调" : G < E ? S = "应用冷色调" : J || (S = "调整调色参数");
        }
      }
    }
  return (B || J) && s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    kind: "zone",
    actionBubbleZh: S
  }), n.audioMixSpec && JSON.stringify(t.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    kind: "zone",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function Ha(t, n, s, a) {
  const i = a?.find((f) => f.botId === t)?.displayName, r = s?.trim(), l = ((r && r !== t && r.toLowerCase() !== "bot" ? r : void 0) || i || "").trim();
  return l && l !== t ? l : ha[n].displayNameZh;
}
function Ki(t) {
  const n = t.replace(/^✓\s*已落轨\s*/, "").replace(/^落轨\s*/, "").trim();
  return n ? `✓ 已落轨 ${wn(n, 12)}` : "✓ 已落轨";
}
function Gi(t, n = Ks) {
  if (t.length <= n) return t;
  const s = n - 1, a = t.slice(0, s), i = t.slice(s), r = i[i.length - 1], o = [];
  for (const l of i)
    l.maskTargetIds ? o.push(...l.maskTargetIds) : l.maskTargetId && o.push(l.maskTargetId);
  return a.push({
    ...r,
    ...o.length > 0 ? { maskTargetIds: o } : {}
  }), a;
}
class ud {
  constructor(n, s) {
    this.onChange = n, this.reducedMotionOverride = s;
  }
  teamLiveStatus = [];
  roomMessages = [];
  discoveredBots = [];
  liveToolEvents = /* @__PURE__ */ new Map();
  activeChoreo = null;
  choreoTimer = null;
  paused = !1;
  disposed = !1;
  cachedPresence = [];
  cachedEnteringTargets = {};
  cachedPendingTargetIds = [];
  cachedActiveTargetId = null;
  cachedRevealedTargetIds = [];
  isReducedMotion() {
    return this.reducedMotionOverride !== void 0 ? this.reducedMotionOverride : typeof window < "u" && typeof window.matchMedia == "function" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : !1;
  }
  getPresence() {
    return this.cachedPresence;
  }
  getEnteringTargets() {
    return this.cachedEnteringTargets;
  }
  getPendingTargetIds() {
    return this.cachedPendingTargetIds;
  }
  getActiveTargetId() {
    return this.cachedActiveTargetId;
  }
  getRevealedTargetIds() {
    return this.cachedRevealedTargetIds;
  }
  syncLiveState(n, s = !0) {
    this.disposed || (this.teamLiveStatus = n.teamLiveStatus, this.roomMessages = n.roomMessages, n.discoveredBots && (this.discoveredBots = n.discoveredBots), this.recompute(Date.now(), s));
  }
  /**
   * Direct live-event hook for real-time Bot tool stream updates (Wave 2B `#1260`).
   * Strictly honors standing redline: non-UI tools and non-running states emit 0 cursors.
   */
  ingestLiveBotToolEvent(n, s = !0) {
    if (this.disposed) return;
    const a = n.botId.trim();
    if (!a) return;
    if (n.status !== "running") {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const i = Ys(
      n.argsPreview ?? n.detail
    ), r = i || n.label, o = Ui(n.toolName, r);
    if (!o) {
      this.liveToolEvents.delete(a) && this.recompute(Date.now(), s);
      return;
    }
    const l = this.discoveredBots.find((h) => h.botId === a), f = l ? `${l.role ?? ""} ${l.displayName}` : void 0, v = $s(a, f), p = Date.now();
    this.liveToolEvents.set(a, {
      botId: a,
      displayName: n.displayName,
      role: v,
      targetAnchor: o,
      actionBubbleZh: Zi(
        n.label ?? i,
        v,
        n.toolName
      ),
      timestampMs: n.timestampMs ?? p
    }), this.recompute(p, s);
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.isReducedMotion() || this.paused) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const i = Date.now(), r = this.annotateStepsWithActor(n.steps, s);
    if (this.activeChoreo) {
      const p = this.activeChoreo;
      s?.bots?.length && (p.actor = {
        ...p.actor ?? {},
        bots: s.bots
      });
      const h = p.phase === "dwelling", g = p.steps.length, b = [...p.steps];
      let k = Object.keys(p.enteringTargets).length;
      for (const N of r) {
        const I = (N.maskTargetIds ?? (N.maskTargetId ? [N.maskTargetId] : [])).filter(
          (D) => !p.revealedSet.has(D) && p.activeTargetId !== D
        );
        if (!(b.slice(p.stepIndex).some(
          (D) => D.targetId === N.targetId && D.kind === N.kind && D.actionBubbleZh === N.actionBubbleZh
        ) && I.length === 0)) {
          for (const D of I)
            p.pendingSet.add(D), p.enteringTargets[D] === void 0 && (p.enteringTargets[D] = k++);
          b.push({
            ...N,
            maskTargetId: I[0],
            maskTargetIds: I.length > 0 ? I : void 0
          });
        }
      }
      if (b.length === g)
        return;
      if (b.length > Ks) {
        const N = b.slice(0, p.stepIndex + 1), C = Gi(
          b.slice(p.stepIndex + 1),
          Math.max(1, Ks - N.length)
        );
        p.steps = [...N, ...C];
      } else
        p.steps = b;
      h && g < p.steps.length && (p.phase = "stepping", p.dwellStartedAtMs = void 0, p.stepIndex = g, this.activateCurrentStep(p), this.scheduleNextChoreoTick()), this.recompute(i, a);
      return;
    }
    const o = Gi([...r]), l = { ...n.enteringTargets }, f = /* @__PURE__ */ new Set();
    for (const p of o) {
      const h = p.maskTargetIds ?? (p.maskTargetId ? [p.maskTargetId] : []);
      for (const g of h)
        f.add(g);
    }
    const v = {
      steps: o,
      enteringTargets: l,
      pendingSet: f,
      revealedSet: /* @__PURE__ */ new Set(),
      activeTargetId: null,
      actor: s,
      stepIndex: 0,
      phase: "stepping",
      startedAtMs: i
    };
    this.activateCurrentStep(v), this.activeChoreo = v, this.scheduleNextChoreoTick(), this.recompute(i, a);
  }
  annotateStepsWithActor(n, s) {
    if (!s) return [...n];
    const a = n[0]?.role, i = s.botId && s.botId !== "bot" ? s.botId : void 0, r = s.bots ?? this.discoveredBots;
    return n.map((o) => {
      if (o.actorBotId) return o;
      if (i && (n.length === 1 || o.role === a))
        return {
          ...o,
          actorBotId: i,
          actorDisplayName: Ha(
            i,
            o.role,
            s.displayName,
            r
          )
        };
      const l = s.roleActors?.[o.role];
      if (l && l.botId !== "bot")
        return {
          ...o,
          actorBotId: l.botId,
          actorDisplayName: l.displayName ?? Ha(l.botId, o.role, void 0, r)
        };
      const f = r.find(
        (v) => v.origin === "orca_real_bot" && $s(v.botId, `${v.role ?? ""} ${v.displayName}`) === o.role
      );
      return f ? {
        ...o,
        actorBotId: f.botId,
        actorDisplayName: f.displayName
      } : o;
    });
  }
  activateCurrentStep(n) {
    const s = n.activeTargetId;
    s && n.enteringTargets[s] !== void 0 && n.revealedSet.add(s);
    const a = n.steps[n.stepIndex];
    if (!a) return;
    const i = a.maskTargetIds ?? (a.maskTargetId ? [a.maskTargetId] : []);
    for (const r of i)
      n.pendingSet.delete(r), r !== a.targetId && n.revealedSet.add(r);
    n.pendingSet.delete(a.targetId), n.activeTargetId = a.targetId;
  }
  /**
   * Instant 0ms escape hatch: flushes all queued steps & visual masks so 100% of
   * targets reveal immediately and all choreography timers are cleared.
   */
  flushChoreography(n = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), n));
  }
  cancelChoreography(n = !0) {
    this.flushChoreography(n);
  }
  setPaused(n) {
    if (this.disposed || this.paused === n) return;
    if (this.paused = n, n) {
      this.clearChoreoTimer(), this.activeChoreo = null, this.recompute(Date.now(), !0);
      return;
    }
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(n = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [], this.liveToolEvents.clear();
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0 || this.cachedPendingTargetIds.length > 0 || this.cachedActiveTargetId !== null || this.cachedRevealedTargetIds.length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [], n && s && this.onChange();
  }
  dispose() {
    this.disposed = !0, this.clearChoreoTimer(), this.activeChoreo = null, this.liveToolEvents.clear(), this.cachedPresence = [], this.cachedEnteringTargets = {}, this.cachedPendingTargetIds = [], this.cachedActiveTargetId = null, this.cachedRevealedTargetIds = [];
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  computeStepDelayMs(n, s) {
    const a = n.steps.length, i = Math.max(0, s - n.startedAtMs);
    if (n.phase === "dwelling") {
      const v = Math.max(120, Li - i);
      return Math.min(Ts, v);
    }
    const r = Math.max(1, a - n.stepIndex), o = Math.max(
      r * 40,
      Li - Ts - i
    ), l = Math.floor(o / r), f = a > 8 ? uc : dc;
    return Math.max(40, Math.min(f, l));
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const n = this.activeChoreo;
    if (this.disposed || this.paused || !n) return;
    const s = this.computeStepDelayMs(n, Date.now());
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const a = this.activeChoreo, i = Date.now();
      if (a.phase === "stepping") {
        if (a.stepIndex + 1 < a.steps.length) {
          a.stepIndex += 1, this.activateCurrentStep(a), this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        a.activeTargetId && a.enteringTargets[a.activeTargetId] !== void 0 && a.revealedSet.add(a.activeTargetId), a.activeTargetId = null, a.pendingSet.clear(), a.phase = "dwelling", a.dwellStartedAtMs = i, this.scheduleNextChoreoTick(), this.recompute(i, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(i, !0);
    }, s);
  }
  buildWorkingCursors(n) {
    const s = /* @__PURE__ */ new Map();
    for (const o of this.roomMessages)
      o.senderType === "bot" && s.set(o.senderId, o);
    const a = /* @__PURE__ */ new Map();
    for (const o of this.teamLiveStatus)
      a.set(o.botId, o);
    const i = new Map(
      this.discoveredBots.map((o) => [o.botId, o])
    ), r = /* @__PURE__ */ new Map();
    for (const [o, l] of s.entries()) {
      const f = a.get(o);
      if (f && f.state !== "working") continue;
      const v = l.turnTrace?.state;
      if (v !== "working" && v !== "thinking") continue;
      const p = l.turnTrace?.activitySteps ?? [], h = l.turnTrace?.toolCalls ?? [], g = [...p].reverse().find((O) => O.kind === "tool" && O.state === "running"), b = [...h].reverse().find((O) => O.status === "running");
      if (!g && !b) continue;
      const k = g?.toolName ?? b?.toolName, N = g?.detail ?? b?.argsPreview ?? g?.label ?? b?.outputSummary, C = Ui(k, N);
      if (!C) continue;
      const I = mc(l);
      if (I === void 0) continue;
      const F = Math.min(I, n);
      if (!f && n - F > ls) continue;
      const D = i.get(o), Z = D ? `${D.role ?? ""} ${D.displayName}` : void 0, V = $s(o, Z), y = f?.state === "working";
      r.set(o, {
        botId: o,
        role: V,
        displayNameZh: Ha(
          o,
          V,
          l.senderName,
          this.discoveredBots
        ),
        colorHex: Es(o),
        status: "working",
        targetAnchor: C,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Zi(
          g?.label ?? N,
          V,
          k
        ),
        updatedAtIso: y ? new Date(n).toISOString() : new Date(F).toISOString(),
        ttlMs: y ? _s : ls
      });
    }
    for (const [o, l] of this.liveToolEvents.entries()) {
      const f = a.get(o);
      f && f.state !== "working" || n - l.timestampMs > ls || r.set(o, {
        botId: o,
        role: l.role,
        displayNameZh: Ha(
          o,
          l.role,
          l.displayName,
          this.discoveredBots
        ),
        colorHex: Es(o),
        status: "working",
        targetAnchor: l.targetAnchor,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: l.actionBubbleZh,
        updatedAtIso: new Date(Math.min(l.timestampMs, n)).toISOString(),
        ttlMs: f?.state === "working" ? _s : ls
      });
    }
    return Array.from(r.values());
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], i = s.phase === "dwelling", r = new Date(
      i ? s.dwellStartedAtMs ?? n : n
    ).toISOString(), o = s.actor?.botId, l = s.actor?.bots ?? this.discoveredBots, f = s.steps[0].role, v = /* @__PURE__ */ new Map();
    for (let g = 0; g <= s.stepIndex; g++) {
      const b = s.steps[g], k = !!o && o !== "bot" && (b.role === f || s.steps.length === 1), N = b.actorBotId ?? (k ? o : b.role);
      v.set(N, b);
    }
    const p = a.actorBotId ?? (o && o !== "bot" && (a.role === f || s.steps.length === 1) ? o : a.role), h = [];
    for (const [g, b] of v.entries()) {
      const k = Ha(
        g,
        b.role,
        b.actorDisplayName ?? (g === o ? s.actor?.displayName : void 0),
        l
      ), N = g === p, C = i && N || i ? Ki(b.actionBubbleZh) : b.actionBubbleZh;
      h.push({
        botId: g,
        role: b.role,
        displayNameZh: k,
        colorHex: Es(g),
        status: "working",
        targetAnchor: b.targetAnchor,
        relativeOffset: N && b.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: C,
        updatedAtIso: r,
        ttlMs: i ? Ts : _s
      });
    }
    return h;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), r = /* @__PURE__ */ new Map();
    for (const g of a) r.set(g.botId, g);
    for (const g of i) r.set(g.botId, g);
    const o = Za(Array.from(r.values())), l = this.activeChoreo ? { ...this.activeChoreo.enteringTargets } : {}, f = this.activeChoreo ? Array.from(this.activeChoreo.pendingSet) : [], v = this.activeChoreo ? this.activeChoreo.activeTargetId : null, p = this.activeChoreo ? Array.from(this.activeChoreo.revealedSet) : [], h = JSON.stringify(this.cachedPresence) !== JSON.stringify(o) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(l) || JSON.stringify(this.cachedPendingTargetIds) !== JSON.stringify(f) || this.cachedActiveTargetId !== v || JSON.stringify(this.cachedRevealedTargetIds) !== JSON.stringify(p);
    this.cachedPresence = o, this.cachedEnteringTargets = l, this.cachedPendingTargetIds = f, this.cachedActiveTargetId = v, this.cachedRevealedTargetIds = p, s && h && this.onChange();
  }
}
const Er = "ovs.workbench.layout.v1", Ar = 356, da = 304, _c = 580, Dr = 312, ua = 240, Rc = 540, Fr = 260, Ds = 168, $c = 52, Va = 8, Or = 42, Ec = 360, Ac = 260, Dc = 300, Br = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Ht(t, n, s) {
  const a = Math.max(n, s), i = Math.round(t);
  return Math.max(n, Math.min(a, i));
}
function Pr(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function Fc(t, n, s) {
  const a = (n ? Va : 0) + (s ? Va : 0), o = (n ? da : 0) + (s ? ua : Or) + a, l = Math.min(
    Ec,
    Math.max(Ac, t - o)
  );
  return t < 480 ? Math.min(l, Math.max(180, Math.floor(t * 0.45))) : l;
}
function Fs(t, n, s, a) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, r = Number.isFinite(n) && n > 0 ? n : 900, o = a?.leftHubActive ?? !0, l = a?.rightDrawerOpen ?? !0, f = (o ? Va : 0) + (l ? Va : 0), v = Fc(
    i,
    o,
    l
  ), p = Math.max(
    180,
    Math.min(_c, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(Rc, Math.floor(i * 0.4))
  );
  let g, b, k, N, C, I;
  if (o && l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    ), B = Math.min(da, p), J = Math.min(ua, h);
    g = Ht(s.leftHubWidth, B, p), b = Ht(
      s.rightDrawerWidth,
      J,
      h
    );
    let S = g + b - z;
    if (S > 0) {
      const w = Math.max(0, b - J), G = Math.min(S, w);
      b -= G, S -= G;
    }
    if (S > 0) {
      const w = Math.max(0, g - B), G = Math.min(S, w);
      g -= G, S -= G;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, b - 160));
      b -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, Math.max(0, g - 180));
      g -= w, S -= w;
    }
    if (S > 0) {
      const w = Math.min(S, b);
      b -= w, S -= w, g = Math.max(0, g - S);
    }
    const x = Math.max(
      0,
      Math.floor(i - b - f - v)
    ), A = Math.max(
      0,
      Math.floor(i - g - f - v)
    );
    N = Math.max(g, Math.min(p, x)), k = Math.min(da, N), I = Math.max(b, Math.min(h, A)), C = Math.min(ua, I);
  } else if (o) {
    const z = Math.max(
      0,
      Math.floor(
        i - Or - f - v
      )
    );
    N = Math.max(
      Math.min(da, z),
      Math.min(p, z)
    ), k = Math.min(da, N), g = Ht(s.leftHubWidth, k, N), I = h, C = Math.min(ua, I), b = Ht(s.rightDrawerWidth, C, I);
  } else if (l) {
    const z = Math.max(
      0,
      Math.floor(i - f - v)
    );
    I = Math.max(
      Math.min(ua, z),
      Math.min(h, z)
    ), C = Math.min(ua, I), b = Ht(s.rightDrawerWidth, C, I), N = p, k = Math.min(da, N), g = Ht(s.leftHubWidth, k, N);
  } else
    N = p, k = Math.min(da, N), g = Ht(s.leftHubWidth, k, N), I = h, C = Math.min(ua, I), b = Ht(s.rightDrawerWidth, C, I);
  const F = $c + Va, D = Math.max(
    0,
    Math.floor(r - F - Ds)
  ), Z = Math.min(
    Dc,
    D
  ), V = Math.max(
    Ds,
    Math.floor(r - F - Z)
  ), y = Math.min(Ds, V), O = Ht(
    s.timelineHeight,
    y,
    V
  );
  return {
    leftHubWidth: g,
    rightDrawerWidth: b,
    timelineHeight: O,
    bounds: {
      leftMin: k,
      leftMax: N,
      rightMin: C,
      rightMax: I,
      timelineMin: y,
      timelineMax: V
    }
  };
}
function Oc() {
  const t = {
    leftHubWidth: Ar,
    rightDrawerWidth: Dr,
    timelineHeight: Fr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(Er);
    if (!n) return t;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return t;
    const a = s, i = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : t.leftHubWidth, r = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : t.rightDrawerWidth, o = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : t.timelineHeight, l = Pr(a.trackDensity) ? a.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: o,
      trackDensity: l
    };
  } catch {
    return t;
  }
}
function Bc(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Er,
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
function Xi() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function md(t, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [i, r] = c.useState(
    () => Oc()
  ), [o, l] = c.useState(() => Xi()), [f, v] = c.useState("none"), [p, h] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const G = () => {
      const T = t.current?.getBoundingClientRect(), q = Xi(), re = T && Number.isFinite(T.width) && T.width > 0 ? Math.round(T.width) : q.width, ne = T && Number.isFinite(T.height) && T.height > 0 ? Math.round(T.height) : q.height;
      l(
        (Q) => Q.width === re && Q.height === ne ? Q : { width: re, height: ne }
      );
    };
    G(), window.addEventListener("resize", G);
    let E = null;
    return typeof ResizeObserver < "u" && t.current && (E = new ResizeObserver((L) => {
      const T = L[0];
      if (!T) return;
      const { width: q, height: re } = T.contentRect;
      if (q > 0 && re > 0) {
        const ne = Math.round(q), Q = Math.round(re);
        l(
          (te) => te.width === ne && te.height === Q ? te : { width: ne, height: Q }
        );
      }
    }), E.observe(t.current)), () => {
      window.removeEventListener("resize", G), E?.disconnect();
    };
  }, [t]);
  const g = c.useMemo(
    () => Fs(
      o.width,
      o.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: a }
    ),
    [
      o.width,
      o.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      a
    ]
  ), { bounds: b, leftHubWidth: k, rightDrawerWidth: N, timelineHeight: C } = g, I = i.trackDensity, F = Br[I], D = c.useCallback(
    (G) => {
      r((E) => {
        const L = G(E);
        return Bc(L), L;
      });
    },
    []
  ), Z = c.useCallback(
    (G) => {
      Number.isFinite(G) && D((E) => {
        const L = Fs(
          o.width,
          o.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Ht(
          G,
          L.bounds.leftMin,
          L.bounds.leftMax
        ), q = s && a && E.rightDrawerWidth > L.rightDrawerWidth ? L.rightDrawerWidth : E.rightDrawerWidth;
        return E.leftHubWidth === T && E.rightDrawerWidth === q ? E : { ...E, leftHubWidth: T, rightDrawerWidth: q };
      });
    },
    [o.width, o.height, s, a, D]
  ), V = c.useCallback(() => {
    Z(Ar);
  }, [Z]), y = c.useCallback(
    (G) => {
      Number.isFinite(G) && D((E) => {
        const L = Fs(
          o.width,
          o.height,
          {
            leftHubWidth: E.leftHubWidth,
            rightDrawerWidth: E.rightDrawerWidth,
            timelineHeight: E.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), T = Ht(
          G,
          L.bounds.rightMin,
          L.bounds.rightMax
        ), q = s && a && E.leftHubWidth > L.leftHubWidth ? L.leftHubWidth : E.leftHubWidth;
        return E.rightDrawerWidth === T && E.leftHubWidth === q ? E : { ...E, leftHubWidth: q, rightDrawerWidth: T };
      });
    },
    [o.width, o.height, s, a, D]
  ), O = c.useCallback(() => {
    y(Dr);
  }, [y]), z = c.useCallback(
    (G) => {
      if (!Number.isFinite(G)) return;
      const E = Ht(
        G,
        b.timelineMin,
        b.timelineMax
      );
      D(
        (L) => L.timelineHeight === E ? L : { ...L, timelineHeight: E }
      );
    },
    [b.timelineMin, b.timelineMax, D]
  ), B = c.useCallback(() => {
    const G = Ht(
      Fr,
      b.timelineMin,
      b.timelineMax
    );
    D((E) => ({ ...E, timelineHeight: G }));
  }, [b.timelineMin, b.timelineMax, D]), J = c.useCallback(
    (G) => {
      Pr(G) && D(
        (E) => E.trackDensity === G ? E : { ...E, trackDensity: G }
      );
    },
    [D]
  ), S = c.useCallback(() => {
    v((G) => G === "preview" ? "none" : "preview");
  }, []), x = c.useCallback(() => {
    v((G) => G === "timeline" ? "none" : "timeline");
  }, []), A = c.useCallback(() => {
    v("none");
  }, []), w = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${N}px`,
      "--aio-timeline-height": `${C}px`,
      "--aio-track-row-height": `${F}px`
    }),
    [k, N, C, F]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: N,
    timelineHeight: C,
    trackDensity: I,
    trackRowHeight: F,
    bounds: b,
    expandedZone: f,
    isResizing: p,
    layoutStyle: w,
    setLeftHubWidth: Z,
    resetLeftHubWidth: V,
    setRightDrawerWidth: y,
    resetRightDrawerWidth: O,
    setTimelineHeight: z,
    resetTimelineHeight: B,
    setTrackDensity: J,
    toggleExpandPreview: S,
    toggleExpandTimeline: x,
    restoreExpandedZone: A,
    setIsResizing: h
  };
}
const Ji = 8, Yi = 10, fs = "data-ovs-preview-media-host";
function Pc() {
  if (typeof document > "u" || !document.body) return null;
  let t = document.body.querySelector(`[${fs}="true"]`);
  return t || (t = document.createElement("div"), t.setAttribute(fs, "true"), t.setAttribute("aria-hidden", "true"), t.style.position = "fixed", t.style.left = "-9999px", t.style.top = "-9999px", t.style.width = "1px", t.style.height = "1px", t.style.opacity = "0.001", t.style.pointerEvents = "none", document.body.appendChild(t)), t;
}
function ma(t, n, s, a) {
  t.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? t.setAttribute("data-ovs-clip-id", s) : t.removeAttribute("data-ovs-clip-id"), a ? t.setAttribute("data-ovs-preview-role", a) : t.removeAttribute("data-ovs-preview-role"), t.controls = !0, t.tabIndex = -1, t.style.display = "block", t.style.width = "1px", t.style.height = "1px";
  const i = Pc();
  i && t.parentElement !== i && i.appendChild(t);
}
function zc(t) {
  const n = t.parentElement;
  n && (t.remove(), n.getAttribute(fs) === "true" && n.childElementCount === 0 && n.remove());
}
function Qs(t) {
  t.onloadedmetadata = null, t.onloadeddata = null, t.oncanplay = null, t.onseeked = null, t.onerror = null, "ontimeupdate" in t && (t.ontimeupdate = null);
}
function Xn(t) {
  Qs(t);
  try {
    t.pause();
  } catch {
  }
  t.removeAttribute("src");
  try {
    t.load();
  } catch {
  }
  zc(t);
}
function Qi(t, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(t.duration) && t.duration > 0 ? Math.min(s, Math.max(0, t.duration - 1e-3)) : s;
}
class Lc {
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
    const i = this.entries.filter((r) => r.kind === n && r.ownerId === null && r.pinnedBy.size === 0).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] ?? (s ? this.entries.filter((r) => r.kind === n && r.ownerId === null).sort((r, o) => r.lastUsedSeq - o.lastUsedSeq)[0] : void 0);
    return i ? (this.entries = this.entries.filter((r) => r.id !== i.id), Xn(i.element), !0) : !1;
  }
  acquire(n, s, a, i) {
    const r = this.entries.find((h) => h.ownerId === n);
    if (r && r.kind === a && r.url === s)
      if (r.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== r.id), Xn(r.element);
      else
        return r.element.playbackRate = 1, r.lastUsedSeq = ++this.seqCounter, ma(r.element, a, i?.clipId, i?.role), { entry: r, hit: !0, reusedSameOwner: !0 };
    else r && this.release(n);
    const o = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, g) => g.lastUsedSeq - h.lastUsedSeq);
    for (const h of o)
      h.element.error !== null && (this.entries = this.entries.filter((g) => g.id !== h.id), Xn(h.element));
    const l = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, g) => g.lastUsedSeq - h.lastUsedSeq)[0];
    if (l)
      return this.poolHits += 1, l.ownerId = n, l.lastUsedSeq = ++this.seqCounter, Qs(l.element), l.element.playbackRate = 1, ma(l.element, a, i?.clipId, i?.role), { entry: l, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const f = a === "video" ? Ji : Yi;
    for (; this.countKind(a) >= f && this.evictOne(a, !0); )
      ;
    const v = document.createElement(a);
    v.crossOrigin = "anonymous", v.preload = "auto", v.playbackRate = 1, a === "video" && (v.playsInline = !0), ma(v, a, i?.clipId, i?.role);
    const p = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: v,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(p), v.src = s, { entry: p, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      Qs(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, ma(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, i) {
    const r = this.entries.find((p) => p.kind === a && p.url === s);
    if (r)
      if (r.ownerId === null && r.element.error !== null)
        this.entries = this.entries.filter((p) => p.id !== r.id), Xn(r.element);
      else {
        if (r.pinnedBy.add(n), r.lastUsedSeq = ++this.seqCounter, r.ownerId === null && (r.element.muted = !0, r.element.preload = "auto", r.element.playbackRate = 1, r.element.readyState >= 1)) {
          const p = Qi(r.element, i);
          Math.abs(r.element.currentTime - p) > 0.05 && (r.element.currentTime = p);
        }
        return;
      }
    const o = a === "video" ? Ji : Yi;
    if (this.countKind(a) >= o && !this.evictOne(a, !1))
      return;
    const l = document.createElement(a);
    l.crossOrigin = "anonymous", l.preload = "auto", l.muted = !0, l.playbackRate = 1, a === "video" && (l.playsInline = !0), ma(l, a, void 0, "lookahead");
    const f = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: l,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(f);
    const v = () => {
      if (f.ownerId === null && l.readyState >= 1) {
        const p = Qi(l, i);
        Math.abs(l.currentTime - p) > 2e-3 && (l.currentTime = p);
      }
    };
    l.onloadedmetadata = v, l.src = s, l.readyState >= 1 && v();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const i of a.pinnedBy)
        s.has(i) || a.pinnedBy.delete(i);
      a.ownerId === null && ma(
        a.element,
        a.kind,
        void 0,
        a.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const a of n)
      this.prewarmLookahead(a.pinId, a.url, a.kind, a.seekTimeSec);
  }
  evictByUrl(n) {
    if (!n) return 0;
    let s = 0;
    const a = [];
    for (const i of this.entries)
      i.url === n ? (Xn(i.element), s += 1) : a.push(i);
    return s > 0 && (this.entries = a), s;
  }
  evictByOwnerId(n) {
    const s = this.entries.findIndex((i) => i.ownerId === n);
    if (s < 0) return !1;
    const [a] = this.entries.splice(s, 1);
    return a ? (Xn(a.element), !0) : !1;
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? Xn(a.element) : s.push(a);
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
      Xn(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${fs}="true"]`).forEach((n) => n.remove());
  }
}
const Se = new Lc();
function ri(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
const Yn = /^ovs-media:\/\/local\/[a-f0-9]+$/, zr = [400, 1200, 2500], Hc = zr.length;
function Wc(t) {
  if (typeof t == "string")
    return Yn.test(t) ? { playbackUrl: t } : { playbackUrl: null, cause: "expired" };
  if (t && typeof t == "object") {
    const n = t, s = typeof n.playbackUrl == "string" && Yn.test(n.playbackUrl) ? n.playbackUrl : null, a = typeof n.cause == "string" ? n.cause : void 0;
    return { playbackUrl: s, cause: a };
  }
  return { playbackUrl: null, cause: "missing_file" };
}
function oi(t, n, s, a) {
  const i = c.useRef(/* @__PURE__ */ new Map()), r = c.useRef(!0), o = c.useRef(a), [l, f] = c.useState({}), v = c.useRef({ invalidateFn: t, resolveFn: n });
  v.current = { invalidateFn: t, resolveFn: n };
  const p = c.useCallback(() => {
    for (const C of i.current.values())
      C.timer !== null && (clearTimeout(C.timer), C.timer = null), C.gen += 1, C.inFlight = !1;
    i.current.clear();
  }, []);
  c.useEffect(() => (r.current = !0, () => {
    r.current = !1, p();
  }), [p]), c.useEffect(() => {
    o.current !== a && (o.current = a, p(), f({}), s({}));
  }, [a, p, s]);
  const h = c.useCallback(
    (C) => {
      const I = /* @__PURE__ */ new Set();
      for (const F of C) {
        if (!F.uri) continue;
        const D = `${F.clipId}\0${F.uri}`;
        I.add(D);
        let Z = i.current.get(D);
        Z || (Z = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(D, Z)), F.url && Yn.test(F.url) && (Z.lastNonEmptyUrl !== void 0 && Z.lastNonEmptyUrl !== F.url ? Z.autoRetryResolvedUrl === F.url ? (Z.autoRetryResolvedUrl = void 0, Z.lastNonEmptyUrl = F.url) : (Z.timer !== null && (clearTimeout(Z.timer), Z.timer = null), Z.gen += 1, Z.attempt = 0, Z.inFlight = !1, Z.exhausted = !1, Z.autoRetryResolvedUrl = void 0, Z.lastNonEmptyUrl = F.url) : Z.lastNonEmptyUrl === void 0 && (Z.lastNonEmptyUrl = F.url));
      }
      for (const [F, D] of i.current.entries())
        I.has(F) || (D.timer !== null && (clearTimeout(D.timer), D.timer = null), D.gen += 1, D.inFlight = !1, i.current.delete(F));
    },
    []
  ), g = c.useCallback((C, I) => {
    if (!I) return !1;
    const F = i.current.get(`${C}\0${I}`);
    return F ? F.timer !== null || F.inFlight || F.exhausted : !1;
  }, []), b = c.useCallback((C, I) => {
    if (!I) return;
    const F = i.current.get(`${C}\0${I}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), k = c.useCallback((C, I) => {
    if (!I) return;
    const F = i.current.get(`${C}\0${I}`);
    F && (F.timer !== null && (clearTimeout(F.timer), F.timer = null), F.gen += 1, F.attempt = 0, F.inFlight = !1, F.exhausted = !1, F.autoRetryResolvedUrl = void 0);
  }, []), N = c.useCallback(
    (C, I, F, D, Z) => {
      if (!I) {
        Z?.();
        return;
      }
      const V = `${C}\0${I}`;
      let y = i.current.get(V);
      if (y || (y = { attempt: 0, timer: null, inFlight: !1, gen: 0, exhausted: !1 }, i.current.set(V, y)), y.timer !== null || y.inFlight) return;
      if (y.exhausted || y.attempt >= Hc) {
        y.exhausted = !0, Z?.();
        return;
      }
      const { invalidateFn: O, resolveFn: z } = v.current;
      if (!O && !z) {
        y.exhausted = !0, Z?.();
        return;
      }
      const B = zr[y.attempt];
      y.attempt += 1;
      const J = y.gen;
      y.timer = setTimeout(() => {
        if (y.timer = null, !r.current || y.gen !== J) return;
        const { invalidateFn: S, resolveFn: x } = v.current, A = S ? S(I, { forceRefresh: !0 }) : x ? x(I) : null;
        if (!A) {
          y.exhausted = !0, Z?.();
          return;
        }
        y.inFlight = !0, A.then(
          (w) => {
            if (!r.current || y.gen !== J) return;
            y.inFlight = !1;
            const G = Wc(w);
            if (G.playbackUrl) {
              y.autoRetryResolvedUrl = G.playbackUrl, (!D || !S) && s(
                (E) => E[F] === G.playbackUrl ? E : { ...E, [F]: G.playbackUrl }
              ), f((E) => ({ ...E, [C]: (E[C] ?? 0) + 1 }));
              return;
            }
            if (G.cause === "unauthorized") {
              y.exhausted = !0, Z?.();
              return;
            }
            G.cause !== "transcoding" && N(C, I, F, D, Z);
          },
          () => {
            !r.current || y.gen !== J || (y.inFlight = !1, N(C, I, F, D, Z));
          }
        );
      }, B);
    },
    [s]
  );
  return {
    reloadNonces: l,
    syncSpecs: h,
    isRetryingOrExhausted: g,
    markSuccess: b,
    resetForManualRetry: k,
    scheduleRetry: N
  };
}
function ci(t, n) {
  if (!t || t.mediaRef.kind === "missing") return;
  const s = t.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function Uc(t) {
  const n = (t instanceof Error ? t.message : String(t ?? "")).toUpperCase();
  return n.includes("UNAUTHORIZED") || n.includes("SANDBOX_VIOLATION") || n.includes("INVALID_FILE_PATH") || n.includes("EACCES") || n.includes("EPERM") ? "unauthorized" : n.includes("ENOENT") || n.includes("NOT_FOUND") ? "missing_file" : "decode_failed";
}
function er(t) {
  const n = t?.name ?? "", s = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function Lr(t, n, s = !0) {
  try {
    Promise.resolve(t.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(er(a));
      }
    );
  } catch (a) {
    s && n?.(er(a));
  }
}
function li(t, n) {
  return t ? xe(t.sourceRange.startTime) + Math.min(Math.max(0, xe(t.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function tr(t, n, s, a, i, r, o, l, f, v = !1, p) {
  const h = `decoded_${c.useId()}`, g = ri(t) ? t.mediaRef.uri : void 0, b = t?.mediaRef.kind === "image", k = g ? o?.[g] : void 0, [N, C] = c.useState(), I = k ?? (N?.uri === g && N?.projectFilePath === f ? N?.url : void 0), [F, D] = c.useState(), Z = c.useRef(null), V = li(t, n), y = p?.volume ?? 1, O = p?.onAudioStatus, z = p?.retrySignal ?? 0, B = p?.mediaReloadSignal ?? 0, J = p?.suppressAutoResolve === !0, S = p?.zeroCopy === !0, x = c.useRef({
    sourceTime: V,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: O,
    onReadyChange: p?.onReadyChange,
    onFrameAvailable: p?.onFrameAvailable,
    onError: p?.onError,
    onGetImageDataCall: p?.onGetImageDataCall,
    liveHandleRef: p?.liveHandleRef,
    clipId: t?.id
  });
  return x.current = {
    sourceTime: V,
    playing: s,
    muted: a,
    volume: y,
    onAudioStatus: O,
    onReadyChange: p?.onReadyChange,
    onFrameAvailable: p?.onFrameAvailable,
    onError: p?.onError,
    onGetImageDataCall: p?.onGetImageDataCall,
    liveHandleRef: p?.liveHandleRef,
    clipId: t?.id
  }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!g || k || !l || J) return;
    let A = !0;
    return l(g).then((w) => {
      if (A) {
        if (!w || !Yn.test(w)) {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
            uri: g,
            kind: b ? "image" : "video",
            cause: "missing_file"
          });
          return;
        }
        C({ uri: g, url: w, projectFilePath: f });
      }
    }).catch((w) => {
      A && (C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({
        uri: g,
        kind: b ? "image" : "video",
        cause: Uc(w),
        message: w instanceof Error ? w.message : String(w)
      }));
    }), () => {
      A = !1;
    };
  }, [g, k, l, f, J, b]), c.useEffect(() => {
    if (!I || !Yn.test(I)) {
      x.current.liveHandleRef && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onAudioStatus?.({ status: "idle" }), k !== void 0 && x.current.onError?.({
        uri: g,
        url: k,
        kind: b ? "image" : "video",
        cause: "expired"
      });
      return;
    }
    if (b) {
      x.current.onAudioStatus?.({ status: "idle" });
      const Q = new Image();
      if (Q.crossOrigin = "anonymous", S) {
        let K = !1;
        const be = () => {
          K || Q.naturalWidth > 0 && Q.naturalHeight > 0 && (K = !0, x.current.liveHandleRef && (x.current.liveHandleRef.current = {
            clipId: x.current.clipId,
            url: I,
            kind: "image",
            element: Q,
            ready: !0
          }), x.current.onReadyChange?.(!0), x.current.onFrameAvailable?.());
        };
        return x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "image",
          element: Q,
          ready: !1
        }), Q.onload = be, Q.onerror = () => {
          C(void 0), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
        }, x.current.onReadyChange?.(!1), Q.src = I, Q.complete && Q.naturalWidth > 0 && be(), () => {
          Q.onload = null, Q.onerror = null, Q.removeAttribute("src"), x.current.liveHandleRef?.current?.element === Q && (x.current.liveHandleRef.current = null);
        };
      }
      const te = document.createElement("canvas");
      te.width = i, te.height = r;
      const fe = te.getContext("2d", { willReadFrequently: !0 });
      return fe ? (Q.onload = () => {
        const K = Q.naturalWidth, be = Q.naturalHeight;
        if (!K || !be) return;
        const Me = Math.min(i / K, r / be);
        v ? fe.clearRect(0, 0, i, r) : (fe.fillStyle = "#000", fe.fillRect(0, 0, i, r)), fe.drawImage(Q, (i - K * Me) / 2, (r - be * Me) / 2, K * Me, be * Me), x.current.onGetImageDataCall?.(), D({ url: I, frame: fe.getImageData(0, 0, i, r) });
      }, Q.onerror = () => {
        C(void 0), x.current.onError?.({ uri: g, url: I, kind: "image", cause: "decode_failed" });
      }, Q.src = I, () => {
        Q.onload = null, Q.onerror = null, Q.removeAttribute("src");
      }) : void 0;
    }
    const { entry: A } = Se.acquire(h, I, "video", {
      clipId: x.current.clipId,
      role: v ? "overlay" : "primary"
    }), w = A.element;
    if (Z.current = w, S) {
      let Q = !1;
      const te = (K = !1) => {
        const be = w.readyState >= 2 && !w.seeking;
        x.current.liveHandleRef && (x.current.liveHandleRef.current = {
          clipId: x.current.clipId,
          url: I,
          kind: "video",
          element: w,
          ready: be
        }), be && !Q && (Q = !0, x.current.onReadyChange?.(!0)), K && be && x.current.onFrameAvailable?.();
      }, fe = () => {
        te(!0), x.current.playing && w.paused && At(w, x.current);
      };
      return w.onloadedmetadata = () => {
        At(w, x.current, !0), te(!1);
      }, w.onloadeddata = fe, w.oncanplay = fe, w.onseeked = () => te(!0), w.onerror = () => {
        Q = !1, Se.evictByUrl(I), C(void 0), x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), x.current.onReadyChange?.(!1), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
      }, At(w, x.current, !0), te(!1), Q || x.current.onReadyChange?.(!1), () => {
        Z.current = null, x.current.liveHandleRef?.current?.element === w && (x.current.liveHandleRef.current = null), Se.release(h), x.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const G = document.createElement("canvas");
    G.width = i, G.height = r;
    const E = G.getContext("2d", { willReadFrequently: !0 });
    if (!E) {
      Se.release(h);
      return;
    }
    const L = (Q, te, fe) => {
      if (!te || !fe) return;
      const K = Math.min(i / te, r / fe);
      v ? E.clearRect(0, 0, i, r) : (E.fillStyle = "#000", E.fillRect(0, 0, i, r)), E.drawImage(Q, (i - te * K) / 2, (r - fe * K) / 2, te * K, fe * K), x.current.onGetImageDataCall?.(), D({ url: I, frame: E.getImageData(0, 0, i, r) });
    };
    let T;
    const q = () => {
      !w.seeking && w.readyState >= 2 && (L(w, w.videoWidth, w.videoHeight), x.current.onFrameAvailable?.());
    }, re = () => {
      Z.current === w && (q(), T = w.requestVideoFrameCallback(re));
    }, ne = () => {
      x.current.playing && w.paused && At(w, x.current);
    };
    return w.onloadedmetadata = () => At(w, x.current, !0), w.onloadeddata = () => {
      q(), ne();
    }, w.oncanplay = () => {
      q(), ne();
    }, w.onseeked = q, w.onerror = () => {
      Se.evictByUrl(I), C(void 0), x.current.onError?.({ uri: g, url: I, kind: "video", cause: "decode_failed" });
    }, w.requestVideoFrameCallback ? T = w.requestVideoFrameCallback(re) : w.ontimeupdate = q, At(w, x.current, !0), w.readyState >= 2 && q(), () => {
      Z.current = null, T !== void 0 && w.cancelVideoFrameCallback(T), Se.release(h), x.current.onAudioStatus?.({ status: "idle" });
    };
  }, [h, I, b, i, r, v, S, B]), c.useEffect(() => {
    Z.current && (t?.id && ma(Z.current, "video", t.id, v ? "overlay" : "primary"), S && x.current.liveHandleRef?.current?.element === Z.current && (x.current.liveHandleRef.current = {
      ...x.current.liveHandleRef.current,
      clipId: t?.id,
      ready: Z.current.readyState >= 2
    }), At(Z.current, x.current));
  }, [I, t?.id, V, s, a, y, z, v, S]), S ? void 0 : F?.url === I ? F?.frame : void 0;
}
function Zc(t, n, s, a, i, r = !0, o, l, f, v) {
  const p = c.useId(), [h, g] = c.useState({}), b = oi(
    f,
    a,
    g,
    v ?? i ?? ""
  ), k = c.useRef([]), N = c.useRef(/* @__PURE__ */ new Map()), C = c.useRef({ playing: n, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f });
  C.current = { playing: n, onAnyReady: o, onFrameAvailable: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const I = r ? t.map((y) => {
    const O = ri(y.clip) ? y.clip.mediaRef.uri : ci(y.clip, s), z = `${i ?? ""}::${O ?? ""}`, B = O ? s?.[O] ?? h[z] : void 0, J = li(y.clip, y.sourceOffset), S = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: z, url: B, sourceTime: J, reloadNonce: S };
  }) : [], F = I.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(I);
  }, [F, b.syncSpecs]);
  const D = I.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !D) return;
    let y = !0;
    for (const O of I) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: z, cacheKey: B } = O;
      a(z).then((J) => {
        !y || !J || g((S) => S[B] === J ? S : { ...S, [B]: J });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [a, D]);
  const Z = I.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|"), V = () => {
    const y = [];
    for (const O of I) {
      const z = N.current.get(O.clip.id);
      z && y.push({
        clipId: O.clip.id,
        url: z.url,
        kind: z.kind,
        element: z.element,
        ready: z.ready
      });
    }
    k.current = y;
  };
  return c.useEffect(() => {
    const y = N.current, O = /* @__PURE__ */ new Set();
    for (const z of I) {
      if (!z.url || !Yn.test(z.url)) continue;
      O.add(z.clip.id);
      const B = y.get(z.clip.id);
      if (B && B.url === z.url && B.reloadNonce === z.reloadNonce) {
        B.sync(z.sourceTime, C.current.playing);
        continue;
      }
      B && (B.cleanup(), y.delete(z.clip.id));
      const { url: J, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", E = `overlay_zc_${p}_${S.id}`;
      if (G) {
        const L = new Image();
        L.crossOrigin = "anonymous";
        const T = {
          ownerId: E,
          url: J,
          reloadNonce: w,
          kind: "image",
          element: L,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            L.onload = null, L.onerror = null, L.removeAttribute("src");
          }
        };
        L.onload = () => {
          L.naturalWidth > 0 && L.naturalHeight > 0 && (b.markSuccess(S.id, x), T.ready = !0, V(), C.current.onAnyReady?.());
        }, L.onerror = () => {
          T.ready = !1, b.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, T), L.src = J, L.complete && L.naturalWidth > 0 && (b.markSuccess(S.id, x), T.ready = !0, C.current.onAnyReady?.());
      } else {
        const { entry: L } = Se.acquire(E, J, "video", {
          clipId: S.id,
          role: "overlay"
        }), T = L.element;
        let q = { sourceTime: z.sourceTime, playing: C.current.playing, muted: !0 };
        const re = {
          ownerId: E,
          url: J,
          reloadNonce: w,
          kind: "video",
          element: T,
          ready: T.readyState >= 2,
          sync: (te, fe) => {
            q = { sourceTime: te, playing: fe, muted: !0 }, At(T, q);
          },
          cleanup: () => {
            Se.release(E);
          }
        }, ne = (te = !1) => {
          const fe = T.readyState >= 2 && !T.seeking, K = re.ready;
          re.ready = fe, fe && (b.markSuccess(S.id, x), V(), K || C.current.onAnyReady?.(), te && C.current.onFrameAvailable?.()), q.playing && T.paused && At(T, q);
        }, Q = () => ne(!0);
        T.onloadedmetadata = () => {
          At(T, q, !0), ne(!1);
        }, T.onloadeddata = Q, T.oncanplay = Q, T.onseeked = Q, T.onerror = () => {
          re.ready = !1, Se.evictByUrl(J), b.scheduleRetry(S.id, x, A, !!(x && s?.[x]));
        }, y.set(S.id, re), At(T, q, !0);
      }
    }
    for (const [z, B] of y.entries())
      O.has(z) || (B.cleanup(), y.delete(z));
    V();
  }, [Z, r]), c.useEffect(() => {
    for (const y of I)
      N.current.get(y.clip.id)?.sync(y.sourceTime, n);
    V();
  }, [n, t, Z]), c.useEffect(() => () => {
    for (const y of N.current.values())
      y.cleanup();
    N.current.clear(), k.current = [];
  }, []), k;
}
function Vc(t, n, s, a, i, r, o, l, f, v) {
  const p = c.useId(), [h, g] = c.useState({}), b = oi(
    f,
    r,
    g,
    v ?? o ?? ""
  ), [k, N] = c.useState({}), C = c.useRef(/* @__PURE__ */ new Map()), I = c.useRef({ playing: n, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f });
  I.current = { playing: n, width: s, height: a, onGetImageDataCall: l, onInvalidatePlaybackUrl: f }, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const F = t.map((y) => {
    const O = ri(y.clip) ? y.clip.mediaRef.uri : ci(y.clip, i), z = `${o ?? ""}::${O ?? ""}`, B = O ? i?.[O] ?? h[z] : void 0, J = li(y.clip, y.sourceOffset), S = b.reloadNonces[y.clip.id] ?? 0;
    return { clip: y.clip, clipId: y.clip.id, uri: O, cacheKey: z, url: B, sourceTime: J, reloadNonce: S };
  }), D = F.map((y) => `${y.clipId}:${y.uri ?? ""}:${y.url ?? ""}`).join("|");
  c.useEffect(() => {
    b.syncSpecs(F);
  }, [D, b.syncSpecs]);
  const Z = F.filter((y) => y.uri && !y.url && !b.isRetryingOrExhausted(y.clipId, y.uri)).map((y) => y.cacheKey).join("|");
  c.useEffect(() => {
    if (!r || !Z) return;
    let y = !0;
    for (const O of F) {
      if (!O.uri || O.url || b.isRetryingOrExhausted(O.clipId, O.uri)) continue;
      const { uri: z, cacheKey: B } = O;
      r(z).then((J) => {
        !y || !J || g((S) => S[B] === J ? S : { ...S, [B]: J });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [r, Z]);
  const V = F.map((y) => `${y.clip.id}:${y.url ?? ""}:${y.clip.mediaRef.kind}:${y.reloadNonce}`).join("|");
  return c.useEffect(() => {
    const y = C.current, O = /* @__PURE__ */ new Set();
    for (const z of F) {
      if (!z.url || !Yn.test(z.url)) continue;
      O.add(z.clip.id);
      const B = y.get(z.clip.id);
      if (B && B.url === z.url && B.reloadNonce === z.reloadNonce) {
        B.sync(z.sourceTime, I.current.playing);
        continue;
      }
      B && (B.cleanup(), y.delete(z.clip.id));
      const { url: J, clip: S, uri: x, cacheKey: A, reloadNonce: w } = z, G = S.mediaRef.kind === "image", E = document.createElement("canvas");
      E.width = s, E.height = a;
      const L = E.getContext("2d", { willReadFrequently: !0 });
      if (!L) continue;
      const T = (q, re, ne) => {
        if (!re || !ne) return;
        const Q = Math.min(s / re, a / ne);
        L.clearRect(0, 0, s, a), L.drawImage(q, (s - re * Q) / 2, (a - ne * Q) / 2, re * Q, ne * Q), I.current.onGetImageDataCall?.();
        const te = L.getImageData(0, 0, s, a);
        N((fe) => ({ ...fe, [S.id]: te }));
      };
      if (G) {
        const q = new Image();
        q.crossOrigin = "anonymous", q.onload = () => {
          b.markSuccess(S.id, x), T(q, q.naturalWidth, q.naturalHeight);
        }, q.onerror = () => {
          b.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, q.src = J, y.set(S.id, {
          url: J,
          reloadNonce: w,
          sync: () => {
          },
          cleanup: () => {
            q.onload = null, q.onerror = null, q.removeAttribute("src");
          }
        });
      } else {
        const q = `overlay_rgba_${p}_${S.id}`, { entry: re } = Se.acquire(q, J, "video", {
          clipId: S.id,
          role: "overlay"
        }), ne = re.element;
        let Q = { sourceTime: z.sourceTime, playing: I.current.playing, muted: !0 }, te;
        const fe = () => {
          !ne.seeking && ne.readyState >= 2 && (b.markSuccess(S.id, x), T(ne, ne.videoWidth, ne.videoHeight));
        }, K = () => {
          y.has(S.id) && (fe(), te = ne.requestVideoFrameCallback(K));
        };
        ne.onloadedmetadata = () => At(ne, Q, !0), ne.onloadeddata = fe, ne.oncanplay = fe, ne.onseeked = fe, ne.onerror = () => {
          Se.evictByUrl(J), b.scheduleRetry(S.id, x, A, !!(x && i?.[x]));
        }, ne.requestVideoFrameCallback ? te = ne.requestVideoFrameCallback(K) : ne.ontimeupdate = fe, At(ne, Q, !0), ne.readyState >= 2 && fe(), y.set(S.id, {
          url: J,
          reloadNonce: w,
          sync: (be, Me) => {
            Q = { sourceTime: be, playing: Me, muted: !0 }, At(ne, Q);
          },
          cleanup: () => {
            te !== void 0 && ne.cancelVideoFrameCallback(te), Se.release(q);
          }
        });
      }
    }
    for (const [z, B] of y.entries())
      O.has(z) || (B.cleanup(), y.delete(z), N((J) => {
        if (!(z in J)) return J;
        const S = { ...J };
        return delete S[z], S;
      }));
  }, [V, s, a]), c.useEffect(() => {
    for (const y of F)
      C.current.get(y.clip.id)?.sync(y.sourceTime, n);
  }, [n, t, V]), c.useEffect(() => () => {
    for (const y of C.current.values())
      y.cleanup();
    C.current.clear();
  }, []), k;
}
function qc(t, n, s, a, i, r, o) {
  const l = c.useId(), [f, v] = c.useState({}), p = oi(
    r,
    a,
    v,
    o ?? i ?? ""
  ), [h, g] = c.useState({}), b = c.useRef(/* @__PURE__ */ new Map()), k = c.useRef({ clips: [], playing: n }), N = c.useRef(r);
  N.current = r, c.useEffect(() => (Se.retainConsumer(), () => {
    Se.releaseConsumer();
  }), []);
  const C = t.map((S) => {
    const x = ci(S.clip, s), A = `${i ?? ""}::${x ?? ""}`, w = x ? s?.[x] ?? f[A] : void 0, G = p.reloadNonces[S.clip.id] ?? 0;
    return {
      clipId: S.clip.id,
      uri: x,
      cacheKey: A,
      url: w,
      reloadNonce: G,
      sourceTimeSec: S.sourceTimeSec,
      elementVolume: S.elementVolume
    };
  });
  k.current = { clips: C, playing: n };
  const I = C.map((S) => `${S.clipId}:${S.uri ?? ""}:${S.url ?? ""}`).join("|");
  c.useEffect(() => {
    p.syncSpecs(C);
  }, [I, p.syncSpecs]);
  const F = c.useCallback((S, x) => {
    g((A) => {
      const w = A[S];
      return w?.status === x.status && w?.message === x.message ? A : { ...A, [S]: x };
    });
  }, []), D = C.filter((S) => S.uri && !S.url && !p.isRetryingOrExhausted(S.clipId, S.uri)).map((S) => S.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !D) return;
    let S = !0;
    for (const x of C) {
      if (!x.uri || x.url || p.isRetryingOrExhausted(x.clipId, x.uri)) continue;
      const { uri: A, cacheKey: w } = x;
      a(A).then((G) => {
        !S || !G || v((E) => E[w] === G ? E : { ...E, [w]: G });
      }).catch(() => {
      });
    }
    return () => {
      S = !1;
    };
  }, [a, D]);
  const Z = C.map((S) => `${S.clipId}:${S.url ?? ""}:${S.reloadNonce}`).join("|"), V = C.map((S) => `${S.clipId}:${S.sourceTimeSec.toFixed(3)}:${S.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const S = b.current, x = /* @__PURE__ */ new Set();
    for (const A of k.current.clips) {
      if (!A.url || !Yn.test(A.url)) continue;
      x.add(A.clipId);
      let w = S.get(A.clipId);
      if (w && (w.url !== A.url || w.reloadNonce !== A.reloadNonce) && (Se.release(w.ownerId), S.delete(A.clipId), w = void 0), !w) {
        const G = `audio_${l}_${A.clipId}`, { entry: E } = Se.acquire(G, A.url, "audio", {
          clipId: A.clipId
        }), L = E.element, T = A.clipId, q = (fe) => {
          const K = k.current.clips.find((be) => be.clipId === T);
          K && Os(
            L,
            K.sourceTimeSec,
            K.elementVolume,
            k.current.playing,
            fe,
            (be) => F(T, be)
          );
        }, re = A.url, ne = A.uri, Q = A.cacheKey, te = () => {
          p.markSuccess(T, ne), k.current.playing && L.paused ? q(!1) : k.current.playing || F(T, { status: "idle" });
        };
        L.onloadedmetadata = () => q(!0), L.onloadeddata = te, L.oncanplay = te, L.onerror = () => {
          Se.evictByUrl(re), F(T, { status: "error", message: "音频加载失败，请检查素材文件" }), p.scheduleRetry(T, ne, Q, !!(ne && s?.[ne]), () => {
            F(T, { status: "error", message: "音频加载失败，请检查素材文件" });
          });
        }, q(!0), w = { url: A.url, reloadNonce: A.reloadNonce, ownerId: G, element: L }, S.set(A.clipId, w);
      }
    }
    for (const [A, w] of S.entries())
      x.has(A) || (Se.release(w.ownerId), S.delete(A));
    g((A) => {
      let w = !1;
      const G = {};
      for (const E of x)
        A[E] && (G[E] = A[E]);
      for (const E of Object.keys(A))
        x.has(E) || (w = !0);
      return w ? G : A;
    });
  }, [Z, l, F]), c.useEffect(() => {
    for (const S of k.current.clips) {
      const x = b.current.get(S.clipId);
      x && Os(
        x.element,
        S.sourceTimeSec,
        S.elementVolume,
        n,
        !1,
        (A) => F(S.clipId, A)
      );
    }
  }, [Z, n, V, F]), c.useEffect(() => () => {
    for (const S of b.current.values())
      Se.release(S.ownerId);
    b.current.clear();
  }, []);
  const y = c.useCallback(() => {
    for (const [S, x] of b.current.entries()) {
      const A = k.current.clips.find((w) => w.clipId === S);
      A && (p.resetForManualRetry(S, A.uri), A.uri && x.element.error && (Se.evictByUrl(x.url), N.current?.(A.uri, { forceRefresh: !0 })), Os(
        x.element,
        A.sourceTimeSec,
        A.elementVolume,
        k.current.playing,
        !1,
        (w) => F(S, w)
      ));
    }
  }, [F, p.resetForManualRetry]), O = Object.values(h), z = O.find((S) => S.status === "error");
  if (z) return { ...z, retryAudioPlayback: y };
  const B = O.find((S) => S.status === "blocked");
  return B ? { ...B, retryAudioPlayback: y } : {
    status: n && O.some((S) => S.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: y
  };
}
function Os(t, n, s, a, i = !1, r) {
  const o = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (t.muted = o <= 0, t.volume = o, a || (t.pause(), r?.({ status: "idle" })), t.readyState >= 1) {
    const l = Number.isFinite(t.duration) && t.duration > 0 ? Math.max(0, t.duration - 1e-3) : n, f = Math.min(Math.max(0, n), l);
    Number.isFinite(f) && (!a || i || !t.seeking) && Math.abs(t.currentTime - f) > (a && !i ? 0.35 : 2e-3) && (t.currentTime = f);
  }
  a && t.paused ? Lr(t, r, o > 0) : a && !t.paused && r?.({ status: "playing" });
}
function At(t, { sourceTime: n, playing: s, muted: a, volume: i = 1, onAudioStatus: r }, o = !1) {
  if (t.muted = a, t.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), s || (t.pause(), a || r?.({ status: "idle" })), !t.readyState) return;
  const l = Number.isFinite(t.duration) && t.duration > 0 ? Math.max(0, t.duration - 1e-3) : n, f = Math.min(Math.max(0, n), l);
  Number.isFinite(f) && (!s || o || !t.seeking) && Math.abs(t.currentTime - f) > (s && !o ? 0.35 : 2e-3) && (t.currentTime = f), s && t.paused ? Lr(t, r, !a) : s && !t.paused && !a && r?.({ status: "playing" });
}
const Kc = 16;
function hd({
  testId: t,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: i,
  max: r,
  reverseDelta: o = !1,
  stepPx: l = Kc,
  title: f,
  onResizeStart: v,
  onResize: p,
  onResizeEnd: h,
  onReset: g
}) {
  const [b, k] = c.useState(!1), N = c.useRef(null), C = c.useRef(null), I = c.useRef({
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: p,
    onResizeEnd: h
  });
  I.current = {
    min: i,
    max: r,
    reverseDelta: o,
    orientation: n,
    onResize: p,
    onResizeEnd: h
  };
  const F = c.useCallback(() => {
    const V = N.current;
    if (V) {
      if (N.current = null, C.current = null, V.cleanup(), V.captureElement && typeof V.captureElement.releasePointerCapture == "function")
        try {
          V.captureElement.releasePointerCapture(V.pointerId);
        } catch {
        }
      k(!1), I.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    F();
  }, [F]);
  const D = (V) => {
    if (typeof V.button == "number" && V.button !== 0) return;
    V.preventDefault(), V.stopPropagation(), F();
    const y = V.currentTarget, O = V.pointerId;
    if (C.current = O, typeof y.setPointerCapture == "function")
      try {
        y.setPointerCapture(O);
      } catch {
      }
    const z = n === "vertical" ? V.clientX : V.clientY, B = a, J = (x) => {
      const A = x;
      if (C.current !== null && typeof A.pointerId == "number" && A.pointerId !== C.current)
        return;
      const w = I.current, G = w.orientation === "vertical" ? A.clientX : A.clientY;
      if (!Number.isFinite(G)) return;
      const E = G - z, L = w.reverseDelta ? -E : E, T = Math.max(
        w.min,
        Math.min(Math.max(w.min, w.max), Math.round(B + L))
      );
      w.onResize(T);
    }, S = (x) => {
      x.type !== "blur" && C.current !== null && typeof x.pointerId == "number" && x.pointerId !== C.current || F();
    };
    typeof window < "u" && (window.addEventListener("pointermove", J), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S), window.addEventListener("blur", S)), N.current = {
      startPos: z,
      startValue: B,
      pointerId: V.pointerId,
      captureElement: y,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", J), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), window.removeEventListener("blur", S));
      }
    }, k(!0), v?.();
  }, Z = (V) => {
    let y = 0;
    if (n === "vertical" ? V.key === "ArrowRight" ? y = 1 : V.key === "ArrowLeft" && (y = -1) : V.key === "ArrowDown" ? y = 1 : V.key === "ArrowUp" && (y = -1), y === 0) return;
    V.preventDefault();
    const O = (o ? -y : y) * l, z = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(a + O))
    );
    p(z);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(a),
      tabIndex: 0,
      title: f ?? s,
      "data-testid": t,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: Z,
      onDoubleClick: (V) => {
        V.preventDefault(), V.stopPropagation(), g();
      }
    }
  );
}
function Gc(t, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Xc(t, n, s, a, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const o = s?.liveSyncPhase;
  return o === "bots_active" || a > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : o === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : o === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Jc(t, n) {
  const s = n?.status ?? "not_connected", a = n?.repoFullName, i = a ? a.split("/")[1] || a : void 0, r = n?.branch || "main", o = n?.pendingChangeSummary?.length ?? 0, l = n?.behindCount ?? 0, f = n?.aheadCount ?? 0, v = !!n?.diverged;
  switch (s) {
    case "bound_clean":
      return i ? {
        label: v ? t === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : l > 0 ? t === "zh-CN" ? `${i} · 云端有新版本` : `${i} · Cloud Updates` : `${i} · ${r}`,
        dotClass: v || l > 0 ? "dot-warn" : "dot-ok",
        title: a
      } : {
        label: t === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "dirty_changes":
      return i ? {
        label: o > 0 ? `${i} · ${o} 待同步` : v ? t === "zh-CN" ? `${i} · 需智能合并` : `${i} · Merge Ready` : f > 0 ? t === "zh-CN" ? `${i} · ${f} 待上传` : `${i} · ${f} Ahead` : `${i} · 待同步`,
        dotClass: "dot-warn",
        title: a
      } : {
        label: t === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
    case "auth_required":
      return {
        label: t === "zh-CN" ? "GitHub · 未登录" : "GitHub · Sign In",
        dotClass: "dot-warn"
      };
    case "syncing":
      return {
        label: t === "zh-CN" ? "同步中…" : "Syncing…",
        dotClass: "dot-active",
        title: a
      };
    case "error":
      return {
        label: t === "zh-CN" ? "GitHub · 同步异常" : "GitHub · Error",
        dotClass: "dot-error",
        title: a
      };
    case "not_connected":
    default:
      return {
        label: t === "zh-CN" ? "关联 GitHub" : "Connect GitHub",
        dotClass: "dot-muted"
      };
  }
}
function Yc() {
  return /* @__PURE__ */ e.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ e.jsx("defs", { children: /* @__PURE__ */ e.jsxs("linearGradient", { id: "ovs-tb-ring", x1: "4", y1: "4", x2: "20", y2: "20", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ e.jsx("stop", { offset: "0%", stopColor: "#38BDF8" }),
      /* @__PURE__ */ e.jsx("stop", { offset: "100%", stopColor: "#6366F1" })
    ] }) }),
    /* @__PURE__ */ e.jsx("rect", { x: "1", y: "1", width: "22", height: "22", rx: "6", fill: "#0B101B", stroke: "#283548", strokeWidth: "1.2" }),
    /* @__PURE__ */ e.jsx("path", { d: "M17.2 7.8 A6.8 6.8 0 1 1 15.2 6.0", stroke: "url(#ovs-tb-ring)", strokeWidth: "2.1", strokeLinecap: "round" }),
    /* @__PURE__ */ e.jsx("circle", { cx: "17.8", cy: "6.2", r: "1.35", fill: "#F59E0B" }),
    /* @__PURE__ */ e.jsx("path", { d: "M9.6 8.3 L15.7 12 L9.6 15.7 Z", fill: "#38BDF8" })
  ] });
}
function Qc() {
  return /* @__PURE__ */ e.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(
    "path",
    {
      d: "M2 4.25C2 3.56 2.56 3 3.25 3h3.1l1.2 1.5h5.2c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H3.25C2.56 13 2 12.44 2 11.75v-7.5z",
      stroke: "currentColor",
      strokeWidth: "1.35",
      strokeLinejoin: "round"
    }
  ) });
}
function el() {
  return /* @__PURE__ */ e.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" }) });
}
const pd = c.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: i = null,
  defaultResponderName: r = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: f,
  orcaHostProbe: v,
  activeBotCount: p,
  pendingProposalCount: h,
  pendingNeedsMeCount: g = 0,
  githubBinding: b,
  orcaPopoverOpen: k,
  githubPopoverOpen: N,
  systemPopoverOpen: C,
  projectMenuOpen: I = !1,
  onRenameProject: F,
  onToggleProjectMenu: D,
  onToggleOrcaPopover: Z,
  onToggleGitHubPopover: V,
  onToggleSplitCompare: y,
  onTogglePluginProposals: O,
  onOpenExportModal: z,
  onToggleLocale: B,
  onToggleSystemPopover: J
}) {
  const [S, x] = c.useState(!1), [A, w] = c.useState(n), G = () => {
    x(!1);
    const re = A.trim();
    re && re !== n ? F(re) : w(n);
  }, E = Gc(v, f), L = Xc(
    s,
    v,
    f,
    p,
    h,
    g
  ), T = Jc(s, b), q = h + g;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "data-testid": "topbar-brand-logo", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(Yc, {}) }),
          S ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: A,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (re) => w(re.target.value),
              onBlur: G,
              onKeyDown: (re) => {
                re.key === "Enter" && G(), re.key === "Escape" && (w(n), x(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                w(n), x(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: n })
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn aio-open-project-btn ${I ? "aio-pill-btn-open" : ""}`,
              "data-testid": "topbar-open-project-menu-btn",
              "aria-expanded": I,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开已有项目或新建工程 (Cmd+O)" : "Open or switch project (Cmd+O)",
              onClick: D,
              children: [
                /* @__PURE__ */ e.jsx(Qc, {}),
                /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? "打开项目 ▾" : "Open ▾" })
              ]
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  i ?? "Orca 原生协作群",
                  r ? ` · ★ ${r}` : ""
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
              onClick: O,
              children: /* @__PURE__ */ e.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${q})` : `Proposals / Needs Me (${q})` })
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
              onClick: y,
              children: s === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: z,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: J,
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
              className: `aio-pill-btn ${k ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": k,
              "aria-haspopup": "dialog",
              onClick: Z,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${E}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: L })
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
              title: T.title,
              onClick: V,
              children: [
                /* @__PURE__ */ e.jsx(el, {}),
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${T.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: T.label })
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
              onClick: z,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": s === "zh-CN" ? "切换语言" : "Switch language",
              onClick: B,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${C ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": C,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: J,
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
});
function tl(t, n) {
  let s = Math.abs(Math.round(t)), a = Math.abs(Math.round(n));
  for (; a !== 0; ) {
    const i = a;
    a = s % a, s = i;
  }
  return s || 1;
}
function nl(t, n) {
  const s = tl(t, n);
  return `${Math.round(t / s)}:${Math.round(n / s)}`;
}
function al(t) {
  let n = 0;
  for (const s of t.tracks)
    for (const a of s.clips) {
      const i = xe(a.timelineStart) + xe(a.sourceRange.duration);
      i > n && (n = i);
    }
  return n;
}
const sl = c.memo(function({
  locale: n,
  project: s,
  importingProject: a = !1,
  onSwitchTimeline: i,
  onCreateTimeline: r,
  onDuplicateTimeline: o,
  onRenameTimeline: l,
  onDeleteTimeline: f,
  onImportProjectAsTimeline: v,
  onMultiAspectReframe: p,
  reframingTimeline: h = !1,
  onScoreTimelineSfx: g,
  scoringTimelineSfx: b = !1
}) {
  const k = Us(s), N = Zs(s), [C, I] = c.useState(null), [F, D] = c.useState(""), Z = c.useRef(!1), V = (B) => {
    l && (Z.current = !1, I(B.id), D(B.name));
  }, y = (B) => {
    if (Z.current) return;
    Z.current = !0;
    const J = F.trim();
    I(null), J && J !== B.name && l && l(B.id, J);
  }, O = () => {
    Z.current || (Z.current = !0, I(null));
  }, z = k.length > 1 && !!f;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-timeline-tabbar",
      "data-testid": "timeline-tab-bar",
      "data-ovs-target": "zone:timeline_tabs",
      role: "tablist",
      "aria-label": n === "zh-CN" ? "多时间轴列表" : "Timelines",
      children: [
        /* @__PURE__ */ e.jsx("div", { className: "aio-timeline-tabs-scroll", children: k.map((B) => {
          const J = B.id === N, S = C === B.id, x = al(B), A = nl(B.settings.width, B.settings.height);
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              role: "tab",
              "aria-selected": J,
              tabIndex: 0,
              className: `aio-tl-tab ${J ? "aio-tl-tab-active" : ""}`,
              "data-testid": `timeline-tab-${B.id}`,
              onClick: () => {
                S || i?.(B.id);
              },
              onKeyDown: (w) => {
                !S && (w.key === "Enter" || w.key === " ") && (w.preventDefault(), i?.(B.id));
              },
              onDoubleClick: (w) => {
                w.stopPropagation(), V(B);
              },
              children: [
                S ? /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-tl-rename-input",
                    "data-testid": `timeline-rename-input-${B.id}`,
                    value: F,
                    maxLength: 160,
                    autoFocus: !0,
                    onClick: (w) => w.stopPropagation(),
                    onChange: (w) => D(w.target.value),
                    onBlur: () => y(B),
                    onKeyDown: (w) => {
                      w.key === "Enter" ? (w.preventDefault(), y(B)) : w.key === "Escape" && (w.preventDefault(), w.stopPropagation(), O());
                    }
                  }
                ) : /* @__PURE__ */ e.jsx("span", { className: "aio-tl-tab-name", title: `${B.name} (${A}, ${B.settings.fps}fps)`, children: B.name }),
                /* @__PURE__ */ e.jsxs("span", { className: "aio-tl-tab-badge", children: [
                  A,
                  " · ",
                  x.toFixed(1),
                  "s"
                ] }),
                l && !S && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-rename-btn-${B.id}`,
                    title: n === "zh-CN" ? "重命名时间轴" : "Rename timeline",
                    "aria-label": n === "zh-CN" ? `重命名 ${B.name}` : `Rename ${B.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), V(B);
                    },
                    children: "✎"
                  }
                ),
                o && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action",
                    "data-testid": `timeline-tab-duplicate-btn-${B.id}`,
                    title: n === "zh-CN" ? "复制时间轴" : "Duplicate timeline",
                    "aria-label": n === "zh-CN" ? `复制 ${B.name}` : `Duplicate ${B.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), o(B.id);
                    },
                    children: "⧉"
                  }
                ),
                z && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "aio-tl-tab-action aio-tl-tab-delete",
                    "data-testid": `timeline-delete-btn-${B.id}`,
                    title: n === "zh-CN" ? "删除时间轴" : "Delete timeline",
                    "aria-label": n === "zh-CN" ? `删除 ${B.name}` : `Delete ${B.name}`,
                    onClick: (w) => {
                      w.stopPropagation(), f?.(B.id);
                    },
                    children: "×"
                  }
                )
              ]
            },
            B.id
          );
        }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-tabbar-actions", children: [
          r && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-add-btn",
              onClick: r,
              children: n === "zh-CN" ? "+ 新建时间轴" : "+ New Timeline"
            }
          ),
          o && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-duplicate-btn",
              onClick: () => o(N),
              children: n === "zh-CN" ? "复制当前" : "Duplicate"
            }
          ),
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-import-btn",
              disabled: a,
              onClick: v,
              children: a ? n === "zh-CN" ? "导入中…" : "Importing…" : n === "zh-CN" ? "导入工程为时间轴" : "Import Project"
            }
          ),
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-multi-reframe-btn",
              disabled: h,
              onClick: p,
              children: h ? n === "zh-CN" ? "重构中…" : "Reframing…" : n === "zh-CN" ? "多画幅" : "Multi-Aspect"
            }
          ),
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "timeline-cut-sfx-btn",
              disabled: b,
              onClick: g,
              children: b ? n === "zh-CN" ? "配效中…" : "Scoring…" : n === "zh-CN" ? "卡点配效" : "Cut SFX"
            }
          )
        ] })
      ]
    }
  );
});
function fd({
  presence: t,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: i,
  activeTargetId: r
}) {
  const [o, l] = c.useState(
    () => a ?? Date.now()
  ), [f, v] = c.useState(0), p = a ?? o, h = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  c.useEffect(() => {
    if (a !== void 0 || s || t.length === 0) return;
    l(Date.now());
    const b = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(b);
  }, [a, s, t]), c.useEffect(() => {
    if (typeof window > "u" || s) return;
    const b = () => v((N) => N + 1);
    window.addEventListener("resize", b);
    const k = typeof requestAnimationFrame == "function" ? requestAnimationFrame(b) : null;
    return () => {
      window.removeEventListener("resize", b), k !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(k);
    };
  }, [t, s]);
  const g = c.useMemo(
    () => s ? [] : Mc(t, n?.current, p),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, p, n, f, s]
  );
  return s || g.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: g.map(({ bot: b, point: k }) => {
        const N = b.actionBubbleZh.startsWith("✓"), C = !h && !N, I = `${b.botId}:${b.targetAnchor}:${r ?? ""}:${b.actionBubbleZh}`;
        return /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `bot-cursor-node bot-cursor-status-${b.status}`,
            "data-testid": `bot-cursor-${b.botId}`,
            "data-bot-role": b.role,
            "data-target-anchor": b.targetAnchor,
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              pointerEvents: "none",
              transform: `translate3d(${k.x}px, ${k.y}px, 0)`,
              transition: h ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
              willChange: h ? "auto" : "transform"
            },
            children: [
              C && /* @__PURE__ */ e.jsx(
                "svg",
                {
                  className: "bot-cursor-click-ring",
                  "data-testid": "bot-cursor-click-ring",
                  width: "28",
                  height: "28",
                  viewBox: "0 0 28 28",
                  fill: "none",
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    left: -13,
                    top: -13,
                    pointerEvents: "none"
                  },
                  children: /* @__PURE__ */ e.jsx(
                    "circle",
                    {
                      cx: "14",
                      cy: "14",
                      r: "10",
                      stroke: b.colorHex,
                      strokeWidth: "2",
                      fill: "none"
                    }
                  )
                },
                I
              ),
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
                      fill: b.colorHex,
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
                    background: b.colorHex,
                    color: "#ffffff"
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: b.displayNameZh }),
                    /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: b.actionBubbleZh })
                  ]
                }
              )
            ]
          },
          b.botId
        );
      })
    }
  );
}
const il = 8, Wa = 0.05, Bs = 184;
function nr(t) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (f) => {
    n && t.onMove(f);
  }, r = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", l), t.windowTarget.removeEventListener("pointercancel", o), t.windowTarget.removeEventListener("blur", o), t.windowTarget.removeEventListener("lostpointercapture", o), t.captureTarget?.removeEventListener("lostpointercapture", o);
  }, o = () => {
    if (n) {
      n = !1, r();
      try {
        t.onAbort();
      } finally {
        a();
      }
    }
  }, l = () => {
    if (n) {
      n = !1, r();
      try {
        t.onCommit();
      } catch (f) {
        t.onCommitError?.(f);
      } finally {
        a();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", l), t.windowTarget.addEventListener("pointercancel", o), t.windowTarget.addEventListener("blur", o), t.windowTarget.addEventListener("lostpointercapture", o), t.captureTarget?.addEventListener("lostpointercapture", o), {
    isActive: () => n,
    dispose: () => {
      o();
    }
  };
}
function rl() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (n, s, a) => n === "Enter" ? t ? !1 : (t = !0, s(), !0) : n === "Escape" ? t ? !1 : (t = !0, a(), !0) : !1,
    handleExplicitSave: (n) => t ? !1 : (t = !0, n(), !0),
    handleBlur: (n, s) => t || n ? !1 : (t = !0, s(), !0)
  };
}
function ol(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function cl(t, n) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, a = /* @__PURE__ */ new Map();
  for (const i of t) {
    s[i.kind] += 1;
    const r = s[i.kind];
    if (i.kind === "video") {
      const o = `V${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? r === 1 ? "V1 主画面" : `${o} 叠加画面` : `${o} Video`
      });
    } else if (i.kind === "take-candidates") {
      const o = `T${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? `${o} 候选镜头` : `${o} Takes`
      });
    } else if (i.kind === "audio") {
      const o = `A${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? r === 1 ? i.markers.some((l) => l.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${o} 辅助音频` : `${o} Audio`
      });
    } else {
      const o = `S${r}`;
      a.set(i.id, {
        anchor: `track:${o}`,
        code: o,
        shortLabel: n === "zh-CN" ? `${o} 字幕` : `${o} Captions`
      });
    }
  }
  return a;
}
function ll(t) {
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
function dl(t, n) {
  const s = Math.max(1, Jn(t, n)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const o = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, o);
  }
  const r = t.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function ul(t, n) {
  const s = t >= 0 ? "+" : "", a = (t / Math.max(1, n)).toFixed(2);
  return `${s}${t}f / ${s}${a}s`;
}
function ar(t) {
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
const ml = (t) => () => {
};
function di(t, n, s) {
  const a = c.useCallback(
    () => s ? s() : t,
    [s, t]
  );
  return c.useSyncExternalStore(
    n ?? ml,
    a,
    () => t
  );
}
const hl = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: i,
  fps: r,
  onScrubPlayhead: o
}) {
  const l = di(n, s, a);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: qa(l)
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
        max: i,
        step: 1,
        value: l.value,
        onChange: (f) => o(un(Number(f.target.value), r))
      }
    )
  ] });
}), pl = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i,
  rulerRef: r
}) {
  const o = di(n, s, a), l = Math.min(100, Math.max(0, o.value / Math.max(1, i) * 100));
  return c.useEffect(() => {
    r.current?.setAttribute("aria-valuenow", String(o.value));
  }, [o.value, r]), /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${l}%` },
      title: qa(o)
    }
  );
}), fl = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: i
}) {
  const r = di(n, s, a), o = Math.min(100, Math.max(0, r.value / Math.max(1, i) * 100));
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${o}%` },
      "aria-hidden": "true"
    }
  );
}), bd = c.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: i,
  tracks: r,
  playhead: o,
  subscribePlayhead: l,
  getPlayhead: f,
  selectedClipId: v,
  botPresence: p,
  botActions: h,
  choreoEnteringTargets: g,
  choreoPendingTargetIds: b,
  choreoActiveTargetId: k = null,
  choreoRevealedTargetIds: N,
  isPlaying: C = !1,
  isHumanTimelineDragging: I = !1,
  cursorsHidden: F = !1,
  onFlushBotChoreography: D,
  canUndo: Z = !1,
  canRedo: V = !1,
  lastTimelineError: y = null,
  nowMs: O,
  onSelectClip: z,
  onScrubPlayhead: B,
  onSplitAtPlayhead: J,
  onSplitClipAtFrame: S,
  onMoveClip: x,
  onTrimClip: A,
  onRippleDeleteClip: w,
  onCloseTrackGaps: G,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: L,
  onToggleTrackMute: T,
  onToggleTrackLock: q,
  onAddVideoTrack: re,
  onAddAudioTrack: ne,
  onInsertMediaClip: Q,
  onUpsertSubtitleCue: te,
  onUndo: fe,
  onRedo: K,
  onBeginTimelineTransaction: be,
  onEndTimelineTransaction: Me,
  trackDensity: Ce,
  onChangeTrackDensity: ve,
  isExpanded: Re = !1,
  onToggleExpand: Wt,
  onSwitchTimeline: mn,
  onCreateTimeline: Mn,
  onDuplicateTimeline: pa,
  onRenameTimeline: Pn,
  onDeleteTimeline: et,
  onImportProjectAsTimeline: zn,
  importingTimelineProject: Qn = !1,
  onCutDeadAir: ea,
  cuttingDeadAir: jn = !1,
  onMultiAspectReframe: hn,
  reframingTimeline: Ln = !1,
  onScoreTimelineSfx: pn,
  scoringTimelineSfx: fn = !1
}) {
  const [ze, kt] = c.useState("select"), [mt, Qt] = c.useState(!0), [Xe, Tn] = c.useState(1), [Dt, Ra] = c.useState("standard"), en = Ce ?? Dt, fa = c.useCallback(
    (m) => {
      ve ? ve(m) : Ra(m);
    },
    [ve]
  ), tn = c.useCallback((m) => {
    if (!Number.isFinite(m)) return 1;
    const M = Math.max(wa, Math.min(Ma, m)), R = Math.round(M / Wa) * Wa, P = Math.max(wa, Math.min(Ma, R));
    return Number(P.toFixed(2));
  }, []), [bn, $a] = c.useState(!1), [Ut, nn] = c.useState(null), [Nt, Zt] = c.useState(
    null
  ), [We, Ve] = c.useState(null), [Vt, qe] = c.useState(null), [Ft, Oe] = c.useState(null), [Ct, ta] = c.useState(
    () => O ?? Date.now()
  ), bt = c.useRef(null), we = c.useRef(null), _n = c.useRef(null), It = c.useCallback(
    () => f ? f() : o,
    [f, o]
  ), na = c.useRef({ zoom: 1, displayTotalFrames: 1 }), gn = c.useRef(null), Ot = c.useRef(null), Ue = c.useRef(null);
  Ue.current = We;
  const Je = c.useRef(null);
  Je.current = Vt;
  const tt = c.useRef(
    rl()
  ), ot = c.useRef(null), Bt = c.useRef(null), ba = O ?? Ct;
  c.useEffect(() => {
    if (O !== void 0 || p.length === 0) return;
    ta(Date.now());
    const m = setInterval(() => {
      ta(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [O, p]), c.useEffect(() => () => {
    ot.current?.dispose(), ot.current = null, gn.current && clearTimeout(gn.current), Ot.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ot.current);
  }, []);
  const nt = c.useCallback((m) => {
    Oe(m), gn.current && clearTimeout(gn.current), gn.current = setTimeout(() => {
      Oe(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!y) {
      Bt.current = null;
      return;
    }
    y !== Bt.current && (Bt.current = y, nt(y));
  }, [y, nt]);
  const ge = i.settings.fps, St = rc(i, 15), ye = Xe < 1 ? Math.max(St, Math.round(St / Xe)) : St, an = c.useMemo(
    () => r.reduce((m, M) => m + M.clips.length, 0),
    [r]
  ) === 0, Rn = c.useMemo(
    () => cl(r, a),
    [r, a]
  ), at = c.useMemo(() => oc(i), [i]), sn = c.useMemo(
    () => at.filter((m) => m.isDownbeat).map((m) => m.frame),
    [at]
  ), Hn = c.useMemo(
    () => go(i),
    [i]
  ), qt = c.useMemo(
    () => cc(ye, ge, Xe),
    [ye, ge, Xe]
  );
  na.current = { zoom: Xe, displayTotalFrames: ye };
  const Pt = c.useCallback(
    (m, M) => {
      const R = m.getBoundingClientRect(), P = bt.current?.getBoundingClientRect() ?? null, ae = m.scrollLeft, se = m.clientWidth > 0 ? m.clientWidth : R.width, X = P && P.width > 0 ? Math.max(0, P.left - R.left + ae) : Bs, me = P && P.width > 0 ? P.width : m.scrollWidth > X ? m.scrollWidth - X : se > X ? Math.max(
        1,
        (M > 1 ? se * M : se) - X
      ) : 0, Y = m.scrollWidth > se ? m.scrollWidth - se : M > 1 && se > 0 ? Math.max(0, Math.round(se * M) - se) : 0;
      return {
        scrollRect: R,
        rulerRect: P,
        oldScrollLeft: ae,
        viewportWidth: se,
        gutterWidth: X,
        trackWidth: me,
        maxScrollLeft: Y
      };
    },
    []
  ), Wn = c.useCallback(
    (m) => {
      const M = we.current;
      if (!M) return;
      const R = na.current, P = Pt(M, R.zoom);
      if (P.trackWidth <= 0) return;
      let ae;
      if (typeof m == "number" && Number.isFinite(m))
        ae = m;
      else {
        const Y = Math.min(
          100,
          Math.max(0, It().value / Math.max(1, R.displayTotalFrames) * 100)
        ), pe = P.scrollRect.left + P.gutterWidth - P.oldScrollLeft + Y / 100 * P.trackWidth, _e = P.scrollRect.left + P.gutterWidth, Ye = P.scrollRect.left + P.viewportWidth;
        pe >= _e && pe <= Ye ? ae = pe : ae = _e + Math.max(0, Ye - _e) / 2;
      }
      const se = ae - P.scrollRect.left - P.gutterWidth, me = (P.oldScrollLeft + se) / P.trackWidth * Math.max(1, R.displayTotalFrames);
      _n.current = {
        anchorFrame: me,
        anchorViewportOffset: se,
        gutterWidth: P.gutterWidth
      };
    },
    [Pt, It]
  ), wt = c.useCallback(
    (m, M) => {
      _n.current || Wn(M), Tn((R) => {
        const P = typeof m == "function" ? m(R) : m;
        return tn(P);
      });
    },
    [Wn, tn]
  );
  c.useLayoutEffect(() => {
    const m = _n.current;
    if (!m) return;
    _n.current = null;
    const M = we.current;
    if (!M) return;
    const R = Pt(M, Xe);
    if (R.trackWidth <= 0) return;
    const ae = m.anchorFrame / Math.max(1, ye) * R.trackWidth - m.anchorViewportOffset, se = Math.max(
      0,
      Math.min(R.maxScrollLeft, Math.round(ae))
    );
    M.scrollLeft = se;
  }, [Xe, ye, Pt]), c.useEffect(() => {
    const m = we.current;
    if (!m) return;
    const M = (R) => {
      if (!(R.ctrlKey || R.metaKey)) return;
      R.preventDefault();
      const P = R.deltaY < 0, ae = P ? 1.2 : 1 / 1.2;
      wt((se) => {
        let X = tn(se * ae);
        return P && X <= se && se < Ma ? X = tn(se + Wa) : !P && X >= se && se > wa && (X = tn(se - Wa)), X;
      }, R.clientX);
    };
    return m.addEventListener("wheel", M, { passive: !1 }), () => {
      m.removeEventListener("wheel", M);
    };
  }, [tn, wt]);
  const $n = c.useCallback(
    (m) => {
      const M = m && m > 0 ? m : bt.current?.getBoundingClientRect().width || 960, R = Math.max(1, ye / Math.max(1, ge));
      return Math.max(10, M / R);
    },
    [ye, ge]
  ), En = c.useCallback(
    (m) => {
      const M = [];
      for (const R of r)
        for (const P of R.clips) {
          if (m && P.id === m) continue;
          const ae = P.timelineStart.value, se = ae + Jn(P, ge);
          M.push(ae, se);
        }
      return M;
    },
    [r, ge]
  ), Mt = c.useCallback(
    (m, M) => vo({
      rawFrame: m,
      snappingEnabled: mt,
      snapTolerancePx: il,
      zoomPxPerSec: $n(M?.laneWidthPx),
      fps: ge,
      playheadFrame: M?.excludePlayhead ? -1 : It().value,
      clipEdgeFrames: En(M?.excludeClipId),
      downbeatFrames: sn
    }),
    [
      mt,
      $n,
      ge,
      It,
      En,
      sn
    ]
  ), Kt = c.useCallback(
    (m) => m ? r.find((M) => M.clips.some((R) => R.id === m)) ?? null : null,
    [r]
  ), Ae = c.useCallback(
    (m) => {
      if (!m || !m.locked) return !1;
      const R = Rn.get(m.id)?.shortLabel ?? m.name;
      return nt(
        a === "zh-CN" ? `「${R}」轨道已锁定，请先解锁后再编辑` : `Track "${R}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Rn, nt, a]
  ), vn = c.useCallback(() => {
    if (!v) return;
    const m = Kt(v);
    Ae(m) || J(v);
  }, [v, Kt, Ae, J]), xn = c.useCallback(() => {
    if (!v || !w) return;
    const m = Kt(v);
    Ae(m) || (w(v), nt(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    v,
    w,
    Kt,
    Ae,
    nt,
    a
  ]), va = c.useCallback(() => {
    const m = Kt(v), M = m && m.kind === "video" ? m : r.find((R) => R.kind === "video") ?? r[0];
    M && (Ae(M) || G(M.id));
  }, [v, Kt, r, Ae, G]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const m = (M) => {
      if (ol(M.target)) return;
      const R = M.key.toLowerCase();
      if ((M.metaKey || M.ctrlKey) && R === "b") {
        M.preventDefault(), vn();
        return;
      }
      if (!(M.metaKey || M.ctrlKey || M.altKey)) {
        if (M.shiftKey && R === "z") {
          M.preventDefault(), Tn(1);
          return;
        }
        if (R === "a" || R === "v") {
          M.preventDefault(), kt("select"), nn(null);
          return;
        }
        if (R === "b") {
          M.preventDefault(), kt("blade");
          return;
        }
        if (R === "n") {
          M.preventDefault(), Qt((P) => !P);
          return;
        }
        (M.key === "Delete" || M.key === "Backspace") && v && w && (M.preventDefault(), xn());
      }
    };
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    vn,
    xn,
    v,
    w
  ]);
  const An = c.useCallback(
    (m, M) => {
      const R = Math.max(1, M.width), P = Math.min(1, Math.max(0, (m - M.left) / R)), ae = Math.min(St, Math.round(P * ye)), se = Mt(ae, {
        excludePlayhead: !0,
        laneWidthPx: R
      });
      Zt(se.guideFrame), B(un(se.frame, ge));
    },
    [St, ye, Mt, B, ge]
  ), aa = (m) => {
    if (m.button !== 0) return;
    const M = bt.current;
    if (!M) return;
    m.preventDefault(), ot.current?.dispose(), ot.current = null;
    let R = null;
    const P = () => {
      Ot.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ot.current), Ot.current = null), R = null;
    }, ae = () => {
      Ot.current = null, !(R === null || !bt.current) && (An(R, bt.current.getBoundingClientRect()), R = null);
    }, se = nr({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        ot.current = null, Me?.();
      },
      onMove: (X) => {
        R = X.clientX, typeof requestAnimationFrame == "function" ? Ot.current === null && (Ot.current = requestAnimationFrame(ae)) : ae();
      },
      onCommit: () => {
        const X = R;
        P(), X !== null && bt.current && An(X, bt.current.getBoundingClientRect()), Zt(null);
      },
      onAbort: () => {
        P(), Zt(null);
      },
      onCommitError: (X) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", X);
      }
    });
    ot.current = se;
    try {
      const X = M.getBoundingClientRect();
      An(m.clientX, X);
    } catch (X) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", X), se.dispose();
    }
  }, ct = (m, M, R, P) => {
    if (m.button !== 0 || ze === "blade" && M === "move" || (m.stopPropagation(), Ae(R))) return;
    ot.current?.dispose(), ot.current = null;
    const se = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), X = Math.max(1, se?.width ?? 960), me = P.timelineStart.value, Y = Math.max(1, Jn(P, ge)), pe = me + Y, _e = Math.max(0, P.sourceRange.startTime.value), Ye = dl(P, ge);
    let Gt = 0, _t;
    if (R.kind === "video" || R.kind === "subtitle")
      for (const he of R.clips) {
        if (he.id === P.id) continue;
        const oe = he.timelineStart.value, de = oe + Jn(he, ge);
        de <= me && de > Gt && (Gt = de), oe >= pe && (_t === void 0 || oe < _t) && (_t = oe);
      }
    z(P.id);
    const Xt = {
      kind: M,
      clipId: P.id,
      sourceTrackId: R.id,
      sourceTrackKind: R.kind,
      startClientX: m.clientX,
      origStartFrame: me,
      origDurationFrames: Y,
      origSourceInFrame: _e,
      mediaDurationFrames: Ye,
      minNeighborStartFrame: Gt,
      maxNeighborEndFrame: _t,
      laneWidthPx: X,
      currentStartFrame: me,
      currentDurationFrames: Y,
      targetTrackId: R.id,
      targetTrackKind: R.kind,
      deltaFrames: 0
    };
    Ve(Xt), Ue.current = Xt;
    const xt = (he) => {
      const oe = Ue.current;
      if (!oe) return;
      const de = he.clientX - oe.startClientX, De = Math.round(de / oe.laneWidthPx * ye);
      if (oe.kind === "move") {
        const Fe = Math.max(0, oe.origStartFrame + De), je = Mt(Fe, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        });
        Zt(je.guideFrame);
        let Le = oe.targetTrackId, Qe = oe.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const xa = document.elementsFromPoint(
            he.clientX,
            he.clientY
          );
          for (const Dn of xa) {
            const ya = Dn.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ya) {
              const sa = r.find((ka) => ka.id === ya);
              sa && (Le = sa.id, Qe = sa.kind);
              break;
            }
          }
        }
        const kn = {
          ...oe,
          currentStartFrame: je.frame,
          targetTrackId: Le,
          targetTrackKind: Qe,
          deltaFrames: je.frame - oe.origStartFrame
        };
        Ue.current = kn, Ve(kn);
      } else if (oe.kind === "trim-in") {
        const Fe = oe.origStartFrame + De, je = Mt(Fe, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Le = ji({
          edge: "in",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: oe.origStartFrame + oe.origDurationFrames,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: je.frame,
          fps: ge,
          minStartFrame: oe.minNeighborStartFrame
        });
        Zt(je.snapped ? Le.clampedFrame : null);
        const Qe = {
          ...oe,
          currentStartFrame: Le.nextStartFrame,
          currentDurationFrames: Le.nextEndFrame - Le.nextStartFrame,
          deltaFrames: Le.nextStartFrame - oe.origStartFrame
        };
        Ue.current = Qe, Ve(Qe);
      } else {
        const Fe = oe.origStartFrame + oe.origDurationFrames, je = Fe + De, Le = Mt(je, {
          excludeClipId: oe.clipId,
          laneWidthPx: oe.laneWidthPx
        }), Qe = ji({
          edge: "out",
          currentStartFrame: oe.origStartFrame,
          currentEndFrame: Fe,
          currentSourceInFrame: oe.origSourceInFrame,
          currentSourceOutFrame: oe.origSourceInFrame + oe.origDurationFrames,
          mediaDurationFrames: oe.mediaDurationFrames,
          requestedFrame: Le.frame,
          fps: ge,
          maxEndFrame: oe.maxNeighborEndFrame
        });
        Zt(Le.snapped ? Qe.clampedFrame : null);
        const kn = {
          ...oe,
          currentDurationFrames: Qe.nextEndFrame - Qe.nextStartFrame,
          deltaFrames: Qe.nextEndFrame - Fe
        };
        Ue.current = kn, Ve(kn);
      }
    }, st = nr({
      windowTarget: window,
      captureTarget: m.currentTarget,
      onBeginTransaction: be,
      onEndTransaction: () => {
        ot.current = null, Me?.();
      },
      onMove: xt,
      onAbort: () => {
        Ue.current = null, Ve(null), Zt(null);
      },
      onCommit: () => {
        const he = Ue.current;
        if (Ue.current = null, Ve(null), Zt(null), !!he)
          if (he.kind === "move") {
            const oe = r.find(
              (de) => de.id === he.targetTrackId
            );
            oe && oe.kind !== he.sourceTrackKind ? nt(
              a === "zh-CN" ? `「${ar(he.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${he.sourceTrackKind} clip onto ${oe.kind} track`
            ) : oe && oe.locked ? Ae(oe) : x && (he.currentStartFrame !== he.origStartFrame || he.targetTrackId !== he.sourceTrackId) && x(
              he.clipId,
              he.targetTrackId,
              un(he.currentStartFrame, ge)
            );
          } else he.kind === "trim-in" && A ? he.deltaFrames !== 0 && A(
            he.clipId,
            "in",
            un(he.deltaFrames, ge)
          ) : he.kind === "trim-out" && A && he.deltaFrames !== 0 && A(
            he.clipId,
            "out",
            un(he.deltaFrames, ge)
          );
      },
      onCommitError: (he) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", he), nt(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ot.current = st;
  }, jt = (m, M) => {
    const R = M.timelineStart.value, P = Math.max(1, Jn(M, ge)), ae = R + P, X = m.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let me;
    if (X && X.width > 0) {
      const _e = Math.min(
        1,
        Math.max(0, (m.clientX - X.left) / X.width)
      );
      me = Math.round(_e * ye);
    } else
      me = Math.round(R + P / 2);
    const Y = Mt(me, {
      excludeClipId: M.id,
      laneWidthPx: X?.width
    }), pe = Mi(ge);
    return P >= pe * 2 ? Math.min(ae - pe, Math.max(R + pe, Y.frame)) : Math.min(ae - 1, Math.max(R + 1, Y.frame));
  }, Tt = (m, M, R) => {
    if (ze === "blade") {
      if (m.stopPropagation(), Ae(M)) return;
      const P = R.timelineStart.value, ae = Math.max(1, Jn(R, ge)), se = P + ae, X = Mi(ge), me = Ut && Ut.clipId === R.id ? Ut.frame : jt(m, R);
      if (ae < X * 2 || me - P < X || se - me < X) {
        nt(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${X} 帧` : `Cannot split: both resulting segments must be at least ${X} frames`
        ), nn(null);
        return;
      }
      S ? S(R.id, me) : (B(un(me, ge)), J(R.id)), nn(null);
      return;
    }
    z(R.id);
  }, gt = (m, M, R) => {
    if (!Q) return;
    const P = m.kind === "audio" ? "audio" : "video", ae = M ? r.find((X) => X.id === M) : (() => {
      const X = r.filter((Y) => Y.kind === P);
      return X.find((Y) => !Y.locked) ?? X[0];
    })();
    if (!ae) return;
    if (ae.kind !== P) {
      nt(
        a === "zh-CN" ? `「${m.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${ar(ae.kind)}」轨道` : `Incompatible track kind for ${m.label}`
      );
      return;
    }
    if (Ae(ae)) return;
    Q(ae.id, {
      mediaAssetId: m.mediaAssetId,
      label: m.label,
      kind: m.kind,
      atFrame: R ?? It().value,
      durationFrames: Math.min(m.durationFrames, Math.round(ge * 4)),
      mode: "insert"
    });
    const se = Rn.get(ae.id);
    nt(
      a === "zh-CN" ? `已将素材插入到 ${se?.shortLabel ?? ae.name}` : `Inserted media onto ${se?.shortLabel ?? ae.name}`
    );
  }, H = (m, M) => {
    m.preventDefault();
    const R = m.dataTransfer?.getData("application/x-ovs-media");
    if (R)
      try {
        const P = JSON.parse(R), ae = m.currentTarget.getBoundingClientRect(), se = ae.width > 0 ? Math.min(1, Math.max(0, (m.clientX - ae.left) / ae.width)) : 0, X = Math.round(se * ye);
        gt(P, M.id, X);
      } catch {
      }
  }, Ze = c.useCallback(() => {
    const m = Je.current;
    if (!m || !te) {
      Je.current = null, qe(null);
      return;
    }
    const M = m.text.trim();
    if (!M) {
      Je.current = null, qe(null);
      return;
    }
    const R = Math.max(0, Math.round(m.startFrame)), P = Math.max(R + 1, Math.round(m.endFrame));
    Je.current = null, qe(null), te(m.trackId, m.clipId, {
      id: m.cueId,
      range: wi(
        un(R, ge),
        un(P - R, ge)
      ),
      text: M
    });
  }, [te, ge]), zt = c.useCallback(() => {
    Je.current = null, qe(null);
  }, []), Un = (m) => {
    if (Ae(m) || !te) return;
    const M = m.clips[0];
    if (!M) return;
    const R = Math.max(0, It().value), P = Math.max(12, Math.round(ge * 2)), ae = `cue_custom_${Date.now().toString(36).slice(-5)}`, se = {
      id: ae,
      range: wi(
        un(R, ge),
        un(P, ge)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    te(m.id, M.id, se), tt.current.open();
    const X = {
      trackId: m.id,
      clipId: M.id,
      cueId: ae,
      text: se.text,
      startFrame: R,
      endFrame: R + P
    };
    Je.current = X, qe(X);
  }, yn = p.filter(
    (m) => $r(m, ba)
  ), rn = c.useMemo(
    () => new Set(b ?? []),
    [b]
  ), Be = c.useMemo(
    () => new Set(N ?? []),
    [N]
  ), Lt = (m, M) => {
    if (F)
      return {
        choreoState: void 0,
        choreoClass: "",
        isMaskedPending: !1
      };
    const R = rn.has(m), P = k === m, ae = Be.has(m);
    return R && !P && !ae ? {
      choreoState: "pending",
      choreoClass: "ovs-choreo-pending",
      isMaskedPending: !0
    } : P ? {
      choreoState: "active",
      choreoClass: M ? "ovs-choreo-enter ovs-choreo-active" : "ovs-choreo-pulse",
      isMaskedPending: !1
    } : ae ? {
      choreoState: "revealed",
      choreoClass: "ovs-choreo-revealed",
      isMaskedPending: !1
    } : M ? {
      choreoState: void 0,
      choreoClass: "ovs-choreo-enter",
      isMaskedPending: !1
    } : {
      choreoState: void 0,
      choreoClass: "",
      isMaskedPending: !1
    };
  }, on = k ? k.startsWith("clip:") || k.startsWith("track:") || k.startsWith("zone:") ? k : `clip:${k}` : yn.find((m) => m.targetAnchor.startsWith("clip:"))?.targetAnchor;
  c.useEffect(() => {
    if (F || C || I || We !== null)
      return;
    const m = we.current;
    if (!m || !on || !on.startsWith("clip:")) return;
    const M = on.replace(/"/g, '\\"'), R = m.querySelector(
      `[data-ovs-target="${M}"]`
    );
    if (!R) return;
    const P = m.getBoundingClientRect(), ae = R.getBoundingClientRect();
    if (P.width <= 0 || ae.width <= 0) return;
    const se = P.left + Bs + 12, X = P.right - 12;
    if (ae.left >= se && ae.right <= X)
      return;
    const me = Math.max(
      80,
      P.width - Bs
    ), Y = ae.left < se ? ae.left - se - me * 0.2 : ae.right - X + me * 0.2, pe = Math.max(0, m.scrollLeft + Y);
    if (typeof m.scrollTo == "function") {
      const _e = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      m.scrollTo({
        left: pe,
        behavior: _e ? "auto" : "smooth"
      });
    } else
      m.scrollLeft = pe;
  }, [
    on,
    F,
    C,
    I,
    We
  ]);
  const Ke = h.slice(-3).reverse(), lt = Ke.length > 0 ? Ke.map((m) => ({
    id: m.id,
    name: ha[m.role].displayNameZh,
    color: ha[m.role].colorHex,
    text: m.summaryZh
  })) : yn.map((m) => ({
    id: m.botId,
    name: m.displayNameZh,
    color: m.colorHex,
    text: m.actionBubbleZh
  })), vt = (m) => yn.find((M) => M.targetAnchor === m) ?? null, cn = (m) => {
    const M = lc(m.id, 36), R = M.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${R} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: M.map((P, ae) => {
          const se = Math.max(2, P * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: ae * 4 + 0.5,
              y: (14 - se) / 2,
              width: 2.5,
              height: se,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ae
          );
        })
      }
    );
  }, ke = c.useCallback(() => {
    (rn.size > 0 || k !== null || Be.size > 0 || Object.keys(g ?? {}).length > 0) && D?.();
  }, [
    rn,
    k,
    Be,
    g,
    D
  ]);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ze === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ze,
      "data-snapping-enabled": mt ? "true" : "false",
      "data-track-density": en,
      onPointerDownCapture: ke,
      onMouseDownCapture: ke,
      style: {
        "--aio-track-row-height": `${Br[en]}px`
      },
      children: [
        /* @__PURE__ */ e.jsx(
          sl,
          {
            locale: a,
            project: i,
            importingProject: Qn,
            onSwitchTimeline: mn,
            onCreateTimeline: Mn,
            onDuplicateTimeline: pa,
            onRenameTimeline: Pn,
            onDeleteTimeline: et,
            onImportProjectAsTimeline: zn,
            onMultiAspectReframe: hn,
            reframingTimeline: Ln,
            onScoreTimelineSfx: pn,
            scoringTimelineSfx: fn
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: a === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: lt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : lt.map((m) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: m.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                /* @__PURE__ */ e.jsx("span", { children: m.text })
              ] }, m.id)) }),
              Ft && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Ft
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            n && /* @__PURE__ */ e.jsx(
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
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ze === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ze === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    kt("select"), nn(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ze === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ze === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => kt("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${mt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": mt,
                title: "磁吸对齐开关 (N)",
                onClick: () => Qt((m) => !m),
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
                disabled: an || !v,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: vn,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: an || !v || !w,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: xn,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: an,
                onClick: va,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: an,
                onClick: E,
                children: a === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-cut-dead-air-btn",
                disabled: !!jn || !ea || !r.some(
                  (m) => (m.kind === "audio" || m.kind === "video") && m.clips.some(
                    (M) => M.enabled && M.mediaRef.kind !== "missing" && !/^ovs:\/\//i.test(M.mediaRef.uri)
                  )
                ),
                title: a === "zh-CN" ? "1.0x 原速去气口并可选挂字幕" : "1.0x Cut Dead Air & Captions",
                onClick: () => ea?.(),
                children: jn ? a === "zh-CN" ? "处理中…" : "Cutting…" : a === "zh-CN" ? "去气口/字幕" : "Cut Dead Air"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !Z || !fe,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => fe?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !V || !K,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => K?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${bn ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": bn,
                onClick: () => $a((m) => !m),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              hl,
              {
                fallbackPlayhead: o,
                subscribePlayhead: l,
                getPlayhead: f,
                totalFrames: St,
                fps: ge,
                onScrubPlayhead: B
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
                ].map((m) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${en === m.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${m.id}`,
                    "aria-pressed": en === m.id,
                    title: `${a === "zh-CN" ? m.zh : m.en} (${m.px}px)`,
                    onClick: () => fa(m.id),
                    children: a === "zh-CN" ? m.zh : m.en
                  },
                  m.id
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
                  disabled: Xe <= wa,
                  onClick: () => wt((m) => zi(m, "out")),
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
                  min: wa,
                  max: Ma,
                  step: Wa,
                  value: Xe,
                  onChange: (m) => wt(Number(m.target.value))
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
                  disabled: Xe >= Ma,
                  onClick: () => wt((m) => zi(m, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(Xe * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Tn(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Re ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Re,
                title: Re ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Wt?.(),
                children: Re ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        bn && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Hn.map((m) => {
            const M = ms(m.label), R = (m.durationFrames / Math.max(1, ge)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (P) => {
                  P.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(m)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: M }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    R,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${m.mediaAssetId}`,
                      onClick: () => gt(m),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              m.mediaAssetId
            );
          }) })
        ] }),
        an && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: we, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: Xe > 1 ? `${Math.round(Xe * 100)}%` : "100%" },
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
                      disabled: !re,
                      onClick: () => re?.(),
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
                      disabled: !ne,
                      onClick: () => ne?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: bt,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": St,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: aa,
                    children: [
                      qt.map((m) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${m.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${m.pct}%` },
                          children: m.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: m.label })
                        },
                        m.frame
                      )),
                      Nt !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Nt / Math.max(1, ye) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        pl,
                        {
                          fallbackPlayhead: o,
                          subscribePlayhead: l,
                          getPlayhead: f,
                          displayTotalFrames: ye,
                          rulerRef: bt
                        }
                      )
                    ]
                  }
                )
              ] }),
              r.map((m) => {
                const M = Rn.get(m.id), R = M?.anchor ?? `track:${m.id}`, P = M?.shortLabel ?? m.name, ae = vt(R), se = We !== null && We.kind === "move" && We.targetTrackId === m.id && We.sourceTrackId !== m.id, X = g?.[m.id], me = Lt(
                  m.id,
                  X !== void 0
                );
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${m.locked ? "aio-track-locked" : ""} ${se ? "aio-track-drop-target" : ""} ${me.choreoClass}`,
                    "data-testid": `track-row-${m.id}`,
                    "data-track-id": m.id,
                    "data-track-kind": m.kind,
                    "data-track-locked": m.locked ? "true" : "false",
                    "data-ovs-target": R,
                    "data-choreo-state": me.choreoState,
                    "data-ovs-choreo-entering": X !== void 0 ? "true" : void 0,
                    style: ae || X !== void 0 || me.isMaskedPending ? {
                      ...me.isMaskedPending ? {
                        opacity: 0,
                        transform: "translateY(-10px) scale(0.94)"
                      } : {},
                      ...ae ? {
                        boxShadow: `inset 0 0 0 1.5px ${ae.colorHex}`,
                        background: `${ae.colorHex}12`
                      } : {},
                      ...X !== void 0 ? { "--stagger-index": X } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: P }),
                          ae && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${R}`,
                              style: { background: ae.colorHex },
                              children: ae.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          m.kind === "subtitle" && te && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Un(m),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${m.id}`,
                              "aria-pressed": m.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => L?.(m.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${m.id}`,
                              "aria-pressed": m.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => T(m.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${m.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${m.id}`,
                              "aria-pressed": m.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => q(m.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${m.id}`,
                          onDragOver: (Y) => Y.preventDefault(),
                          onDrop: (Y) => H(Y, m),
                          onMouseLeave: () => {
                            Ut?.trackId === m.id && nn(null);
                          },
                          children: [
                            m.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${m.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            at.filter((Y) => Y.isDownbeat).map((Y) => {
                              const pe = Math.min(
                                100,
                                Y.frame / Math.max(1, ye) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${pe}%` },
                                  "aria-hidden": "true"
                                },
                                `${m.id}-${Y.id}`
                              );
                            }),
                            Nt !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Nt / Math.max(1, ye) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ut && Ut.trackId === m.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ut.frame / Math.max(1, ye) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              fl,
                              {
                                fallbackPlayhead: o,
                                subscribePlayhead: l,
                                getPlayhead: f,
                                displayTotalFrames: ye
                              }
                            ),
                            m.kind === "subtitle" ? m.clips.flatMap(
                              (Y) => Y.subtitleCues.map((pe) => {
                                const _e = pe.range.startTime.value, Ye = Math.max(1, pe.range.duration.value), Gt = _e / Math.max(1, ye) * 100, _t = Math.max(
                                  8,
                                  Ye / Math.max(1, ye) * 100
                                ), Xt = Vt !== null && Vt.cueId === pe.id, xt = g?.[pe.id], st = `clip:${pe.id}`, he = vt(st), oe = Lt(
                                  pe.id,
                                  xt !== void 0
                                );
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Xt ? "aio-subtitle-editing" : ""} ${oe.choreoClass}`,
                                    "data-testid": `subtitle-cue-${pe.id}`,
                                    "data-ovs-target": st,
                                    "data-choreo-state": oe.choreoState,
                                    "data-ovs-choreo-entering": xt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Gt}%`,
                                      width: `${_t}%`,
                                      opacity: oe.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                      ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                      ...he ? {
                                        borderColor: he.colorHex,
                                        boxShadow: `0 0 0 1.5px ${he.colorHex}`
                                      } : {},
                                      ...xt !== void 0 ? { "--stagger-index": xt } : {}
                                    },
                                    onClick: () => z(Y.id),
                                    onDoubleClick: (de) => {
                                      if (de.stopPropagation(), Ae(m)) return;
                                      tt.current.open();
                                      const De = {
                                        trackId: m.id,
                                        clipId: Y.id,
                                        cueId: pe.id,
                                        text: pe.text,
                                        startFrame: _e,
                                        endFrame: _e + Ye
                                      };
                                      Je.current = De, qe(De);
                                    },
                                    children: Xt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (de) => de.stopPropagation(),
                                        onPointerDown: (de) => de.stopPropagation(),
                                        onBlur: (de) => {
                                          const De = de.relatedTarget, Fe = !!(De && de.currentTarget.contains(De));
                                          tt.current.handleBlur(
                                            Fe,
                                            Ze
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
                                              value: Vt.text,
                                              onChange: (de) => {
                                                const De = de.target.value;
                                                qe((Fe) => {
                                                  const je = Fe ? { ...Fe, text: De } : null;
                                                  return Je.current = je, je;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), tt.current.handleKeyDown(
                                                  de.key,
                                                  Ze,
                                                  zt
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
                                              value: Vt.startFrame,
                                              onChange: (de) => {
                                                const De = Number(de.target.value);
                                                qe((Fe) => {
                                                  const je = Fe ? { ...Fe, startFrame: De } : null;
                                                  return Je.current = je, je;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), tt.current.handleKeyDown(
                                                  de.key,
                                                  Ze,
                                                  zt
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
                                              value: Vt.endFrame,
                                              onChange: (de) => {
                                                const De = Number(de.target.value);
                                                qe((Fe) => {
                                                  const je = Fe ? { ...Fe, endFrame: De } : null;
                                                  return Je.current = je, je;
                                                });
                                              },
                                              onKeyDown: (de) => {
                                                (de.key === "Enter" || de.key === "Escape") && (de.preventDefault(), tt.current.handleKeyDown(
                                                  de.key,
                                                  Ze,
                                                  zt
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
                                                tt.current.handleExplicitSave(
                                                  Ze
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
                                        children: pe.text
                                      }
                                    )
                                  },
                                  pe.id
                                );
                              })
                            ) : m.clips.map((Y) => {
                              const pe = We?.clipId === Y.id, _e = pe ? We.currentStartFrame : Y.timelineStart.value, Ye = pe ? We.currentDurationFrames : Math.max(1, Jn(Y, ge)), Gt = _e / Math.max(1, ye) * 100, _t = Math.max(
                                4,
                                Ye / Math.max(1, ye) * 100
                              ), Xt = Y.id === v, xt = `clip:${Y.id}`, st = vt(xt), he = g?.[Y.id], oe = Lt(
                                Y.id,
                                he !== void 0
                              );
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Xt,
                                  "data-testid": `timeline-clip-${Y.id}`,
                                  "data-clip-start-frame": _e,
                                  "data-clip-duration-frames": Ye,
                                  "data-ovs-target": xt,
                                  "data-choreo-state": oe.choreoState,
                                  "data-ovs-choreo-entering": he !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${ll(m.kind)} ${Xt ? "clip-selected" : ""} ${pe ? "clip-dragging" : ""} ${oe.choreoClass}`,
                                  style: {
                                    left: `${Gt}%`,
                                    width: `${_t}%`,
                                    opacity: oe.isMaskedPending ? 0 : m.muted ? 0.45 : 1,
                                    ...oe.isMaskedPending ? { transform: "translateY(-10px) scale(0.94)" } : {},
                                    ...st ? {
                                      borderColor: st.colorHex,
                                      boxShadow: `0 0 0 1.5px ${st.colorHex}`
                                    } : {},
                                    ...he !== void 0 ? { "--stagger-index": he } : {}
                                  },
                                  onPointerDown: (de) => ct(de, "move", m, Y),
                                  onMouseMove: (de) => {
                                    if (ze !== "blade" || m.locked) return;
                                    const De = jt(de, Y);
                                    nn({
                                      trackId: m.id,
                                      clipId: Y.id,
                                      frame: De
                                    });
                                  },
                                  onClick: (de) => Tt(de, m, Y),
                                  onKeyDown: (de) => {
                                    (de.key === "Enter" || de.key === " ") && (de.preventDefault(), z(Y.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${Y.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (de) => ct(de, "trim-in", m, Y)
                                      }
                                    ),
                                    Y.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${Y.id}`,
                                        title: `入场转场 · ${Y.transitionIn.presetId} (${Y.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          Y.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: Y.name }),
                                      Y.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${Y.id}`,
                                          title: `公式与架构动效 · ${Y.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      Y.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${Y.id}`,
                                          title: `3D 动效 · ${Y.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!Y.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${Y.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      st && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${Y.id}`,
                                          style: { background: st.colorHex },
                                          children: st.displayNameZh
                                        }
                                      )
                                    ] }),
                                    m.kind === "audio" && cn(Y),
                                    Y.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${Y.id}`,
                                        title: `出场转场 · ${Y.transitionOut.presetId} (${Y.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          Y.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    pe && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: ul(We.deltaFrames, ge)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${Y.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (de) => ct(de, "trim-out", m, Y)
                                      }
                                    )
                                  ]
                                },
                                Y.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  m.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}), bl = [0.5, 1, 1.5];
function gl({
  locale: t,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const i = t === "zh-CN", r = n.recommendedCeilingUsd || 0.5, o = Number.isFinite(s) && s > 0 ? s : r, [l, f] = c.useState(() => o.toFixed(2)), [v, p] = c.useState(!1);
  return c.useEffect(() => {
    v || f(o.toFixed(2));
  }, [o, v]), /* @__PURE__ */ e.jsxs(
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
                value: l,
                onFocus: () => p(!0),
                onChange: (h) => {
                  const g = h.target.value;
                  f(g);
                  const b = Number.parseFloat(g);
                  Number.isFinite(b) && b > 0 && a(b);
                },
                onBlur: () => {
                  p(!1);
                  const h = Number.parseFloat(l);
                  if (Number.isFinite(h) && h > 0) {
                    const g = Math.min(1e3, Math.max(0.01, h));
                    a(g), f(g.toFixed(2));
                  } else
                    f(o.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "provider-budget-presets", children: bl.map((h) => {
            const g = Math.abs(o - h) < 1e-3, b = Math.abs(h - r) < 1e-3;
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${g ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  p(!1), f(h.toFixed(2)), a(h);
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
const vl = {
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
function xl(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function yl({
  locale: t,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: o = [],
  activeCompareCandidateId: l,
  errorMessage: f,
  actionPending: v = !1,
  onSelectOption: p,
  onFreeformReply: h,
  onToggleSplitComparePatch: g,
  onToggleAutoApprovePolicy: b,
  onRollbackConflictAudit: k
}) {
  const [N, C] = c.useState(""), [I, F] = c.useState({}), [D, Z] = c.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), V = c.useRef(!0), y = c.useRef(!1), [O, z] = c.useState(!1);
  c.useEffect(() => (V.current = !0, () => {
    V.current = !1;
  }), []);
  const B = vl[n.triggerKind], J = i ?? xo, S = [...n.options].sort((T, q) => T.recommended && !q.recommended ? -1 : !T.recommended && q.recommended ? 1 : 0), x = s ? Math.round(
    s.steps.reduce((T, q) => {
      const re = I[q.stepId], ne = re?.enabledByUser ?? q.enabledByUser, Q = !!re?.downgradeToLocal;
      return !ne || Q || q.routeTier !== "external_paid_hero" ? T : T + q.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, A = (T) => {
    T.preventDefault();
    const q = N.trim();
    q && (h(n, q), C(""));
  }, w = a?.candidates[0] ?? null, G = ms(n.pausedNodeId), E = new Set(o), L = (r ?? []).filter(
    (T) => !E.has(T.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${B.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": B.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? B.badgeZh : B.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${G}` : `Paused: ${G}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        !n.providerBudgetRequest && n.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ e.jsxs(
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
                    (x ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((T) => {
                const q = I[T.stepId], re = q?.enabledByUser ?? T.enabledByUser, ne = !!q?.downgradeToLocal, Q = xl(T, ne);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${re ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${T.stepId}`,
                    "data-route-tier": ne ? "local_zero_cost" : T.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: re,
                            onChange: (te) => F((fe) => ({
                              ...fe,
                              [T.stepId]: {
                                ...fe[T.stepId],
                                enabledByUser: te.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: T.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Q.cls}`, children: Q.label }),
                        T.routeTier === "external_paid_hero" && !ne && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${T.stepId}`,
                            onClick: () => F((te) => ({
                              ...te,
                              [T.stepId]: {
                                ...te[T.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  T.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ e.jsx(
          gl,
          {
            locale: t,
            request: n.providerBudgetRequest,
            ceilingUsd: D,
            onChangeCeilingUsd: Z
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
        n.triggerKind === "multi_bot_conflict_decision" && a && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              a.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                a.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              a.status === "all_fail_qc" && a.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: a.failingQcItemsZh.map((T) => /* @__PURE__ */ e.jsx("li", { children: T }, T)) })
              ] }),
              w && a.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    w.score.weightedTotal,
                    " 分"
                  ] }),
                  g && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${l === w.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => g(
                        w.candidateId,
                        w.patchPayload
                      ),
                      children: l === w.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: w.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: w.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: w.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: w.score.narrativeIntegrityScore
                  }
                ].map((T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: T.label }),
                    /* @__PURE__ */ e.jsx("span", { children: T.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${T.val}%` }
                    }
                  ) })
                ] }, T.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((T, q) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${T.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      q + 1,
                      " ",
                      T.origin === "hybrid_merged" ? "融合最优" : T.authorBotIds.map((re) => ms(re)).join(" + "),
                      " · ",
                      T.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      T.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                T.candidateId
              )) }),
              b && /* @__PURE__ */ e.jsx(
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
                        checked: J.mode === "authorized_bot_auto",
                        onChange: (T) => b(T.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      J.mode === "authorized_bot_auto" ? `开启 · >=${J.minOutcomeScore}分且领先+${J.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              L.length > 0 && k && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: L.slice(-2).map((T, q) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  q + 1,
                  " · ",
                  T.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${T.auditId}`,
                    onClick: () => k(T.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, T.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `needs-me-error-${n.decisionId}`,
            children: f
          }
        ),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: S.map((T) => {
          const q = n.providerBudgetRequest, ne = !!q && T.actionType === "approve_plan" ? q?.pricingUnknown ? `允许并预留 $${D.toFixed(2)} 上限${T.recommended ? "（推荐）" : ""}` : Math.abs(D - (q?.recommendedCeilingUsd ?? 0)) < 1e-3 ? T.labelZh : `确认生成（上限 $${D.toFixed(2)}）${T.recommended ? "（推荐）" : ""}` : T.labelZh;
          return /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${T.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${T.optionId}`,
              "data-action-type": T.actionType,
              disabled: !!(v || O),
              "aria-busy": !!(v || O),
              onClick: () => {
                if (v || y.current) return;
                const Q = n.providerBudgetRequest && T.actionType === "approve_plan" ? {
                  ...T,
                  payload: {
                    ...T.payload,
                    maxBudgetCeilingUsd: D
                  }
                } : T;
                y.current = !0;
                const te = p(
                  n,
                  Q,
                  I
                );
                te && typeof te.then == "function" ? (z(!0), te.finally(() => {
                  y.current = !1, V.current && z(!1);
                }).catch(() => {
                })) : y.current = !1;
              },
              children: ne
            },
            T.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: A, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: N,
              onChange: (T) => C(T.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function kl(t) {
  if (!t) return "";
  const n = Date.parse(t);
  if (!Number.isFinite(n)) return t;
  try {
    return new Date(n).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch {
    return t;
  }
}
const Ps = {
  orca_bot_item: "Needs you · Orca 协同决策",
  orca_gate: "Needs you · 流程门控",
  orca_permission: "Needs you · 工具权限",
  orca_waiting_reply: "Needs you · 等待回复",
  local_mcp: "Need Me · 引擎确认"
};
function sr({
  locale: t,
  snapshot: n,
  pending: s = !1,
  errorMessage: a,
  onResolve: i
}) {
  const [r, o] = c.useState([]), [l, f] = c.useState(""), [v, p] = c.useState(!1), h = n.snapshotId ?? n.itemId ?? n.gateId ?? n.approvalId ?? n.sessionId ?? "native", g = s || v;
  if (n.status === "resolved") {
    const N = kl(n.resolvedAtIso), C = n.selectedSummary || "已确认";
    return /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "needs-me-card needs-me-card-resolved",
        "data-testid": `native-needs-me-resolved-${h}`,
        "data-needme-source": n.source,
        children: [
          /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
            /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge needs-me-badge-resolved", children: Ps[n.source] }),
            n.itemId && /* @__PURE__ */ e.jsxs("span", { className: "needs-me-paused-pill", children: [
              "#",
              n.itemId
            ] })
          ] }),
          n.context && /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", children: n.context }),
          /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", children: n.question }),
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "needs-me-resolved-pill",
              "data-testid": `native-needs-me-lock-${h}`,
              children: [
                "✓ 已确认：",
                C,
                N ? ` · ${N}` : ""
              ]
            }
          )
        ]
      }
    );
  }
  const b = async (N, C) => {
    const I = N.trim();
    if (!(!I || g || !i)) {
      p(!0);
      try {
        await i(n, I, C);
      } finally {
        p(!1);
      }
    }
  }, k = [...n.options ?? []].sort((N, C) => N.recommended && !C.recommended ? -1 : !N.recommended && C.recommended ? 1 : 0);
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "needs-me-card needs-me-tone-native",
      "data-testid": `native-needs-me-card-${h}`,
      "data-needme-source": n.source,
      "aria-label": Ps[n.source],
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: Ps[n.source] }),
          (n.botName || n.botId || n.itemId) && /* @__PURE__ */ e.jsxs("span", { className: "needs-me-paused-pill", children: [
            [n.botName ?? n.botId, n.itemId ? `#${n.itemId}` : ""].filter(Boolean).join(" · "),
            n.version !== void 0 ? ` v${n.version}` : ""
          ] })
        ] }),
        n.title && /* @__PURE__ */ e.jsx("div", { className: "needs-me-native-title", children: n.title }),
        n.context && /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": `native-needs-me-context-${h}`, children: n.context }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": `native-needs-me-question-${h}`, children: n.question }),
        a && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-guardrail-alert",
            role: "alert",
            "data-testid": `native-needs-me-error-${h}`,
            children: a
          }
        ),
        k.length > 0 && n.multiSelect ? /* @__PURE__ */ e.jsxs("div", { className: "needs-me-multi-options", "data-testid": `native-needs-me-multi-${h}`, children: [
          k.map((N) => {
            const C = r.includes(N.optionId);
            return /* @__PURE__ */ e.jsxs("label", { className: "needs-me-multi-option-row", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: C,
                  disabled: g,
                  "data-testid": `native-needs-me-checkbox-${N.optionId}`,
                  onChange: (I) => {
                    const F = I.target.checked;
                    o(
                      (D) => F ? [...D, N.optionId] : D.filter((Z) => Z !== N.optionId)
                    );
                  }
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: N.label }),
                N.recommended ? "（推荐）" : "",
                N.detail ? /* @__PURE__ */ e.jsxs("small", { children: [
                  " — ",
                  N.detail
                ] }) : null
              ] })
            ] }, N.optionId);
          }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": `native-needs-me-multi-submit-${h}`,
              disabled: g || r.length === 0,
              onClick: () => {
                const N = k.filter((C) => r.includes(C.optionId)).map((C) => C.label);
                N.length > 0 && b(N.join(" + "), N);
              },
              children: t === "zh-CN" ? `确认已选（${r.length} 项）` : `Confirm (${r.length})`
            }
          )
        ] }) : k.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: k.map((N) => /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${N.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `native-needs-me-option-${N.optionId}`,
            disabled: g,
            title: N.detail,
            onClick: () => void b(N.label, [N.label]),
            children: [
              N.label,
              N.recommended ? "（推荐）" : ""
            ]
          },
          N.optionId
        )) }) : null,
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "needs-me-reply-form",
            onSubmit: (N) => {
              N.preventDefault();
              const C = l.trim();
              C && (f(""), b(C));
            },
            children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "text",
                  className: "aio-chat-input",
                  "data-testid": `native-needs-me-freeform-${h}`,
                  placeholder: t === "zh-CN" ? "输入自定义确认意见…" : "Enter custom decision…",
                  value: l,
                  disabled: g,
                  onChange: (N) => f(N.target.value)
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "submit",
                  className: "btn btn-secondary btn-compact",
                  disabled: g || !l.trim(),
                  children: t === "zh-CN" ? "确认发送" : "Submit"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Nl(t) {
  const n = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Hr(t) {
  const n = t.trim();
  if (!(!n || /[\s\u0000-\u001f\u007f\\]/u.test(n))) {
    if (/^ovs-media:\/\/local\/[a-f0-9]{48}$/.test(n)) return n;
    if (/^https:\/\//i.test(n))
      try {
        const s = new URL(n);
        return s.protocol !== "https:" || s.username || s.password ? void 0 : s.href;
      } catch {
        return;
      }
  }
}
function _a(t, n = 0, s) {
  if (n >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const a = new Uint8Array(t.length), i = new Int32Array(t.length), r = [];
  for (let h = 0; h < t.length; h++)
    t[h] === "\\" && /[\\`*_[\]()]/.test(t[h + 1] ?? "") ? a[++h] = 1 : t[h] === "(" ? r.push(h) : t[h] === ")" && r.length && (i[r.pop()] = h);
  const o = new Int32Array(t.length + 1), l = new Int32Array(t.length + 1), f = new Int32Array(t.length + 1);
  for (let h = t.length - 1; h >= 0; h--)
    o[h] = t[h] === "`" ? h : o[h + 1], l[h] = !a[h] && t[h] === "*" ? h : l[h + 1], f[h] = !a[h] && t[h] === "]" ? h : f[h + 1];
  const v = [];
  let p = 0;
  for (let h = 0; h < t.length; h++) {
    let g, b;
    if (a[h + 1])
      b = h + 1, g = t[b];
    else if (t[h] === "`" && o[h + 1] > h + 1)
      b = o[h + 1], g = /* @__PURE__ */ e.jsx("code", { children: t.slice(h + 1, b) }, h);
    else if (t[h] === "!" && t[h + 1] === "[") {
      const k = f[h + 2];
      if (k <= h + 1 || t[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const N = t.slice(h + 2, k).trim();
      let C = t.slice(k + 2, b).trim();
      if (C.startsWith("<") && C.includes(">"))
        C = C.slice(1, C.indexOf(">")).trim();
      else {
        const F = /\s+["']/.exec(C);
        F && (C = C.slice(0, F.index).trim());
      }
      const I = Hr(C);
      g = I ? /* @__PURE__ */ e.jsx(
        "img",
        {
          className: "ovs-chat-md-image",
          src: I,
          alt: N,
          loading: "lazy",
          onClick: s?.onImageClick ? () => s.onImageClick(I, N) : void 0
        },
        h
      ) : /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-md-blocked-img", children: N || "未授权媒体" }, h);
    } else if (t[h] === "[") {
      const k = f[h + 1];
      if (k <= h + 1 || t[k + 1] !== "(" || (b = i[k + 1], b <= k + 2)) continue;
      const N = Nl(t.slice(k + 2, b)), C = _a(t.slice(h + 1, k), n + 1, s);
      g = N ? /* @__PURE__ */ e.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: C }, h) : /* @__PURE__ */ e.jsx(c.Fragment, { children: C }, h);
    } else if (t[h] === "*") {
      const k = t[h + 1] === "*", N = h + (k ? 2 : 1), C = l[N] ?? 0;
      if (C <= N || k && t[C + 1] !== "*") continue;
      const I = _a(t.slice(N, C), n + 1, s);
      b = C + (k ? 1 : 0), g = k ? /* @__PURE__ */ e.jsx("strong", { children: I }, h) : /* @__PURE__ */ e.jsx("em", { children: I }, h);
    } else continue;
    v.push(t.slice(p, h), g), p = b + 1, h = b;
  }
  return v.push(t.slice(p)), v;
}
const Wr = /^\s*```/, Ur = /^\s*(#{1,6})\s+(.+)$/, ei = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ua = /^\s*>\s?/, ir = (t) => Wr.test(t) || Ur.test(t) || ei.test(t) || Ua.test(t);
function ti(t) {
  const n = t.trim(), s = [];
  let a = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && s.push(n.slice(a, i).trim()), a = i + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Cl(t, n) {
  if (!t.includes("|") || !n?.includes("-")) return;
  const s = ti(t), a = ti(n);
  if (!s.length || s.length !== a.length || !a.every((r) => /^:?-+:?$/.test(r))) return;
  const i = a.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const rr = (t, n) => _a(t.replace(/\\\\|\\\|/g, (s) => s === "\\|" ? "|" : s), 0, n);
function or(t, n) {
  return t.map((s, a) => /* @__PURE__ */ e.jsxs(c.Fragment, { children: [
    a > 0 && /* @__PURE__ */ e.jsx("br", {}),
    _a(s, 0, n)
  ] }, a));
}
function ni({
  text: t,
  onImageClick: n,
  className: s
}) {
  const a = n ? { onImageClick: n } : void 0, i = t.split(/\r\n?|\n/), r = [];
  let o = 0;
  for (; o < i.length; ) {
    const l = o, f = i[o++];
    if (!f.trim()) continue;
    const v = f.match(Ur), p = f.match(ei), h = Cl(f, i[o]);
    if (Wr.test(f)) {
      const g = [];
      for (; o < i.length && !/^\s*```\s*$/.test(i[o]); ) g.push(i[o++]);
      o < i.length && o++, r.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: g.join(`
`) }) }, l));
    } else if (v) {
      const g = v[1].length === 1 ? "h1" : v[1].length === 2 ? "h2" : "h3";
      r.push(/* @__PURE__ */ e.jsx(g, { children: _a(v[2], 0, a) }, l));
    } else if (p) {
      const g = p[2] !== void 0, b = [p[3]];
      for (; ; ) {
        const N = i[o]?.match(ei);
        if (!N || g !== (N[2] !== void 0)) break;
        b.push(N[3]), o++;
      }
      const k = g ? "ol" : "ul";
      r.push(/* @__PURE__ */ e.jsx(k, { start: g ? Number(p[2]) : void 0, children: b.map((N, C) => /* @__PURE__ */ e.jsx("li", { children: _a(N, 0, a) }, C)) }, l));
    } else if (Ua.test(f)) {
      const g = [f.replace(Ua, "")];
      for (; o < i.length && Ua.test(i[o]); ) g.push(i[o++].replace(Ua, ""));
      r.push(/* @__PURE__ */ e.jsx("blockquote", { children: or(g, a) }, l));
    } else if (h) {
      o++;
      const g = [];
      for (; o < i.length && i[o].trim() && !ir(i[o]); )
        g.push(ti(i[o++]));
      r.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: h.cells.map((b, k) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: h.align[k] }, children: rr(b, a) }, k)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: g.map((b, k) => /* @__PURE__ */ e.jsx("tr", { children: h.cells.map((N, C) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: h.align[C] }, children: rr(b[C] ?? "", a) }, C)) }, k)) })
      ] }) }, l));
    } else {
      const g = [f];
      for (; o < i.length && i[o].trim() && !ir(i[o]); ) g.push(i[o++]);
      r.push(/* @__PURE__ */ e.jsx("p", { children: or(g, a) }, l));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: `ovs-room-bubble-content ovs-chat-markdown${s ? ` ${s}` : ""}`, children: r });
}
function Il({
  data: t,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: i,
  onLocalizedClipRedo: r
}) {
  const { report: o } = t, [l, f] = c.useState(!1), [v, p] = c.useState(!1), [h, g] = c.useState(
    t.contactSheetPreviewDataUrl
  ), [b, k] = c.useState(!1), [N, C] = c.useState(null), I = h ?? t.contactSheetPreviewDataUrl, F = async () => {
    const y = !l;
    if (f(y), C(null), y && !I && s && (t.videoPath || t.contactSheetPngPath)) {
      k(!0);
      try {
        const O = await s({
          videoPath: t.videoPath,
          contactSheetPngPath: t.contactSheetPngPath
        });
        O && O.startsWith("data:image/png;base64,") && g(O);
      } catch (O) {
        C(
          O instanceof Error ? O.message : "接触表预览加载失败。"
        );
      } finally {
        k(!1);
      }
    }
  }, D = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", Z = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", V = t.contactSheetPngPath ? t.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${D}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-gate-label", children: Z })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ e.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-aesthetic-dim-grid", children: yo.map((y) => {
          const O = ko[y], z = o.dimensions[y];
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${z.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-dim-name", children: O.labelZh }),
                /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  z.earnedPoints,
                  "/",
                  z.maxPoints
                ] })
              ]
            },
            y
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((y, O) => /* @__PURE__ */ e.jsx("li", { children: y }, O)) }),
        (o.telemetry.plasticAiLookDetected || o.telemetry.collageStyleMismatchDetected || o.continuityWarningsZh && o.continuityWarningsZh.length > 0) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-veto-badges", children: [
          o.telemetry.plasticAiLookDetected && /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "PLASTIC_AI_LOOK_VETO" }),
          o.telemetry.collageStyleMismatchDetected && /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-veto-pill", "data-testid": "aesthetic-hard-veto-badge", children: "COLLAGE_STYLE_MISMATCH_VETO" }),
          o.continuityWarningsZh?.map((y, O) => /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-continuity-warn", children: y }, O))
        ] }),
        o.surgicalCritiques.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-aesthetic-critique-list", children: o.surgicalCritiques.map((y, O) => /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-critique-row", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-critique-meta", children: [
            /* @__PURE__ */ e.jsx("code", { children: y.clipId }),
            /* @__PURE__ */ e.jsx("span", { children: y.timecode ?? y.timecodeRange })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "ovs-aesthetic-critique-issue", children: y.issueZh }),
          r && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "aesthetic-localized-redo-btn",
              onClick: () => r(y),
              children: "局部重做该镜头"
            }
          )
        ] }, `${y.clipId}_${O}`)) }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void F(),
              children: l ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": v,
              onClick: () => p((y) => !y),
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
              b && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              N && /* @__PURE__ */ e.jsx("div", { className: "ovs-taste-error", role: "alert", children: N }),
              I ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: I,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !b && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: V ? `已生成本地 1920x1080 接触表（${V}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ e.jsx(
          Fo,
          {
            open: v,
            report: o,
            defaultScopeTag: t.scopeTag ?? n,
            onClose: () => p(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Sl({
  data: t,
  onStartShoot: n,
  onSwitchLook: s
}) {
  const a = t.lutLabel ?? t.lutId, i = [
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
        (a || i || t.budgetLabel) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-treatment-meta", children: [
          a && /* @__PURE__ */ e.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            a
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
          /* @__PURE__ */ e.jsx("ul", { className: "ovs-treatment-beat-list", children: t.midBeats.map((r, o) => {
            const l = typeof r == "string" ? r : r.timecode ? `${r.timecode} · ${r.label}` : r.label;
            return /* @__PURE__ */ e.jsx("li", { children: l }, o);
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
              /* @__PURE__ */ e.jsx("ul", { className: "ovs-treatment-pref-list", children: t.activeSimPreferences.map((r, o) => /* @__PURE__ */ e.jsx("li", { children: r }, o)) })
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
              onClick: () => s?.(t),
              children: "换一套影调"
            }
          )
        ] })
      ]
    }
  );
}
function wl({
  visibleMembers: t,
  totalMessageCount: n,
  botMessageCountById: s,
  liveByBot: a,
  selectedBotId: i,
  sessionsForSelectedBot: r,
  loadingSessions: o = !1,
  activeInspectSessionId: l,
  activeInspectSessionTitle: f,
  onSelectAll: v,
  onSelectBot: p,
  onOpenBotSessions: h,
  onSelectInspectSession: g,
  onQuickMentionBot: b
}) {
  const [k, N] = c.useState(!1), C = i ? t.find((D) => D.botId === i) ?? null : null, I = l ? r.find((D) => D.sessionId === l) ?? null : null, F = l ? I?.title || f || l : "当前项目合并流";
  return /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-filter-wrap", children: [
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "ovs-bots-filter-bar",
        "data-testid": "bots-history-filter-bar",
        role: "tablist",
        "aria-label": "成员对话过滤",
        children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": i === null,
              className: `ovs-filter-pill ${i === null ? "ovs-filter-pill-active" : ""}`,
              "data-testid": "bots-filter-all-btn",
              onClick: () => {
                N(!1), v();
              },
              children: [
                /* @__PURE__ */ e.jsx("span", { children: "全部成员" }),
                /* @__PURE__ */ e.jsxs("span", { className: "ovs-filter-count", children: [
                  "(",
                  n,
                  ")"
                ] })
              ]
            }
          ),
          t.map((D) => {
            const Z = i === D.botId, V = a.get(D.botId), y = s.get(D.botId) ?? 0, O = V?.state === "working" ? "dot-working" : V?.state === "waiting" ? "dot-warn" : V?.state === "offline" || D.paused ? "dot-muted" : "dot-ok";
            return /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": Z,
                className: `ovs-filter-pill ${Z ? "ovs-filter-pill-active" : ""}`,
                "data-testid": `bots-filter-member-${D.botId}`,
                title: `${D.displayName} (${y})`,
                onClick: () => {
                  N(!1), Z ? v() : p(D.botId);
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${O}`, "aria-hidden": "true" }),
                  /* @__PURE__ */ e.jsx("span", { className: "ovs-filter-name", children: D.displayName }),
                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-filter-count", children: [
                    "(",
                    y,
                    ")"
                  ] })
                ]
              },
              D.botId
            );
          })
        ]
      }
    ),
    C && /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "ovs-single-bot-session-bar",
        "data-testid": "bots-single-bot-session-bar",
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-session-picker", children: [
            /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: "ovs-inline-session-trigger",
                "data-testid": "inline-session-switcher-btn",
                "aria-expanded": k,
                onClick: () => {
                  const D = !k;
                  N(D), D && h?.(C.botId);
                },
                children: [
                  /* @__PURE__ */ e.jsxs("span", { className: "ovs-inline-session-label", children: [
                    "当前会话: ",
                    F
                  ] }),
                  /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "▾" })
                ]
              }
            ),
            k && /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "ovs-inline-session-dropdown",
                "data-testid": "inline-session-dropdown",
                role: "listbox",
                "aria-label": `${C.displayName} 会话列表`,
                children: [
                  /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "option",
                      "aria-selected": l === null,
                      className: `ovs-inline-session-option ${l === null ? "ovs-inline-session-option-active" : ""}`,
                      "data-testid": "inline-session-option-project-merged",
                      onClick: () => {
                        N(!1), g(C.botId, null);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("span", { children: "当前项目合并流" }),
                        /* @__PURE__ */ e.jsx("small", { children: "默认" })
                      ]
                    }
                  ),
                  o && r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-session-empty", children: "正在读取会话列表…" }) : r.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-session-empty", children: "暂无其他会话" }) : r.map((D) => {
                    const Z = l === D.sessionId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        "aria-selected": Z,
                        className: `ovs-inline-session-option ${Z ? "ovs-inline-session-option-active" : ""}`,
                        "data-testid": `inline-session-option-${D.sessionId}`,
                        onClick: () => {
                          N(!1), g(C.botId, D.sessionId);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-inline-session-opt-title", children: D.title }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-inline-session-opt-badges", children: [
                            D.isHome && /* @__PURE__ */ e.jsx("small", { children: "Home" }),
                            !D.isHome && !D.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "协作" }),
                            D.isGroupReadonlyProxy && /* @__PURE__ */ e.jsx("small", { children: "群只读" }),
                            D.state === "closed" && /* @__PURE__ */ e.jsx("small", { children: "历史" }),
                            D.modelId && /* @__PURE__ */ e.jsx("small", { children: D.modelId })
                          ] })
                        ]
                      },
                      D.sessionId
                    );
                  })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-single-bot-session-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "ovs-inline-action-pill",
                "data-testid": "back-to-unified-stream-btn",
                onClick: () => {
                  N(!1), v();
                },
                children: "返回当前项目合并流"
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                className: "ovs-inline-action-pill ovs-inline-action-primary",
                "data-testid": "quick-mention-bot-btn",
                onClick: () => b(C),
                children: [
                  "发消息给 ",
                  C.displayName
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
const Ml = /(https?:\/\/)[^/@\s]+@/gi, jl = /\b(?:sk|pk|rk|ghp|gho|ghu|ghs|ghr|xoxb|xoxp|xoxa|xoxr|xoxs|AIza)[-_A-Za-z0-9]{4,}|\bgithub_pat_[A-Za-z0-9_]{6,}|\bfal_[A-Za-z0-9._:-]{4,}|\bAKIA[0-9A-Z]{16}\b|\bya29\.[0-9A-Za-z._-]{8,}|\b(?:Bearer|Key)\s+[A-Za-z0-9._~+/=-]{4,}/gi, zs = /["']?\b(?:api[_-]?key|apikey|token|secret|password|passwd|auth(?:orization)?|cookie|private[_-]?key|client[_-]?secret|access[_-]?key|credential)\b["']?\s*[:=]\s*/gi, Tl = /(?:file:\/\/|\/(?:private\/)?(?:Users|home|var|etc|tmp|opt|Volumes|root)\/|~\/|[A-Za-z]:[\\/]|\\\\[A-Za-z0-9._-]+\\)[^\s"',;)}\]]+/g;
function Ta(t) {
  if (!t) return;
  let n = t.replace(Ml, "$1[redacted]@").replace(jl, "[redacted]");
  zs.lastIndex = 0;
  let s;
  const a = [];
  for (; (s = zs.exec(n)) !== null; ) {
    const r = s.index;
    let o = r + s[0].length;
    if (o < n.length) {
      const l = n[o];
      if (l === '"' || l === "'")
        for (o += 1; o < n.length; ) {
          const f = n[o];
          if (f === "\r" || f === `
`) break;
          if (f === "\\") {
            o += o + 1 < n.length && n[o + 1] !== "\r" && n[o + 1] !== `
` ? 2 : 1;
            continue;
          }
          if (o += 1, f === l) break;
        }
      else
        for (; o < n.length && !/[\s,;}\]"']/.test(n[o]); ) o += 1;
    }
    a.push({ start: r, end: o }), zs.lastIndex = o;
  }
  if (a.length > 0) {
    const r = [];
    let o = 0;
    for (const l of a)
      l.start > o && r.push(n.slice(o, l.start)), r.push("[redacted]"), o = l.end;
    o < n.length && r.push(n.slice(o)), n = r.join("");
  }
  return n.replace(Tl, "[path]").replace(/\0/g, "").trim() || void 0;
}
function Sa(t) {
  return t.snapshotId ?? `${t.source}:${t.itemId ?? t.gateId ?? t.approvalId ?? t.sessionId ?? t.question}`;
}
function cr(t) {
  return t.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Zr(t, n) {
  if (!(t === void 0 || n === void 0 || !Number.isFinite(t) || !Number.isFinite(n) || t < 0 || n < t))
    return Math.floor((n - t) / 1e3);
}
const _l = c.memo(function({
  startedAtMs: n
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const r = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [n]);
  const i = Zr(n, Math.max(s, n));
  return i !== void 0 ? /* @__PURE__ */ e.jsx(e.Fragment, { children: ` · ${i}s` }) : null;
});
function Rl(t) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? null : t < 1e3 ? `${Math.round(t)}ms` : `${(t / 1e3).toFixed(1)}s`;
}
function $l({ messageId: t, steps: n, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ e.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: n.map((i) => {
    const r = Rl(i.durationMs), o = Ta(i.argsPreview), l = Ta(
      i.detail && i.detail !== i.label ? i.detail : void 0
    ), f = (o && o !== "[path]" ? o : l) || o, v = Ta(i.outputPreview);
    return /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
      /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        i.kind === "assistant_note" ? /* @__PURE__ */ e.jsx(ni, { text: i.label, className: "ovs-tool-step-note-md" }) : /* @__PURE__ */ e.jsxs("span", { children: [
          Ta(i.label) ?? i.label,
          " ",
          i.toolName && i.toolName !== i.label && /* @__PURE__ */ e.jsx("code", { children: i.toolName }),
          r && /* @__PURE__ */ e.jsxs("small", { className: "ovs-tool-call-duration", children: [
            " · ",
            r
          ] })
        ] }),
        f && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-args", "data-testid": `tool-step-args-${i.stepId}`, children: f }),
        v && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail ovs-tool-call-output", "data-testid": `tool-step-output-${i.stepId}`, children: v })
      ] })
    ] }, i.stepId);
  }) });
}
function El(t, n) {
  const s = /* @__PURE__ */ new Map(), a = (i) => {
    const r = s.get(i.sourceUriOrPath);
    if (!r) {
      s.set(i.sourceUriOrPath, i);
      return;
    }
    s.set(i.sourceUriOrPath, {
      ...r,
      authorized: r.authorized || i.authorized,
      playbackUrl: r.playbackUrl ?? i.playbackUrl,
      caption: r.caption ?? i.caption,
      mimeType: r.mimeType ?? i.mimeType,
      sizeBytes: r.sizeBytes ?? i.sizeBytes
    });
  };
  for (const i of t?.intermediateMedia ?? []) a(i);
  for (const i of n)
    for (const r of i.mediaItems ?? []) a(r);
  return [...s.values()];
}
function Al({
  messageId: t,
  items: n,
  onOpenLightbox: s,
  onAuthorizeMedia: a,
  onAddToTimeline: i
}) {
  return n.length === 0 ? null : /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-intermediate-media-gallery",
      "data-testid": `intermediate-media-gallery-${t}`,
      children: n.map((r) => {
        const o = r.authorized && r.playbackUrl ? Hr(r.playbackUrl) : void 0;
        return !r.authorized || !o ? /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-unauth",
            "data-testid": `intermediate-media-unauth-${r.mediaId}`,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-intermediate-media-meta", children: [
                /* @__PURE__ */ e.jsx("strong", { children: r.displayName }),
                r.caption && /* @__PURE__ */ e.jsx("small", { children: r.caption }),
                /* @__PURE__ */ e.jsxs("small", { title: r.sourceUriOrPath, children: [
                  "待用户确认访问本机素材：",
                  r.sourceUriOrPath
                ] })
              ] }),
              a && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-primary btn-compact",
                  "data-testid": `authorize-intermediate-media-${r.mediaId}`,
                  onClick: () => void a(t, r),
                  children: "授权并预览"
                }
              )
            ]
          },
          r.mediaId
        ) : /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-intermediate-media-card",
            "data-testid": `intermediate-media-card-${r.mediaId}`,
            children: [
              r.kind === "image" ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  src: o,
                  alt: r.caption || r.displayName,
                  className: "ovs-intermediate-media-thumb",
                  loading: "lazy",
                  onClick: () => s(o, r.caption || r.displayName, r)
                }
              ) : r.kind === "video" ? /* @__PURE__ */ e.jsx(
                "video",
                {
                  src: o,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-video"
                }
              ) : r.kind === "audio" ? /* @__PURE__ */ e.jsx(
                "audio",
                {
                  src: o,
                  controls: !0,
                  preload: "metadata",
                  className: "ovs-intermediate-media-audio"
                }
              ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-intermediate-media-file", children: [
                "📄 ",
                r.displayName
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-intermediate-media-footer", children: [
                /* @__PURE__ */ e.jsx("span", { className: "ovs-intermediate-media-name", title: r.caption || r.displayName, children: r.caption || r.displayName }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-intermediate-media-actions", children: [
                  (r.kind === "image" || r.kind === "video") && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `preview-intermediate-media-${r.mediaId}`,
                      onClick: () => s(o, r.caption || r.displayName, r),
                      children: "放大预览"
                    }
                  ),
                  i && (r.kind === "image" || r.kind === "video" || r.kind === "audio") && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `add-intermediate-media-timeline-${r.mediaId}`,
                      onClick: () => void i(r),
                      children: "添加到时间轴"
                    }
                  )
                ] })
              ] })
            ]
          },
          r.mediaId
        );
      })
    }
  );
}
function Dl(t, n) {
  const s = /* @__PURE__ */ new Map();
  for (const r of t)
    r.kind === "tool" && s.set(r.label, (s.get(r.label) ?? 0) + 1);
  const i = [Array.from(s, ([r, o]) => o > 1 ? `${r} ×${o}` : r).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Fl = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ls = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Ol = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Bl(t) {
  return ha[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Pl(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
const gd = c.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: i,
  takeProposals: r,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: f,
  permissionMode: v = "ask_before_generating",
  budgetGuard: p = wo,
  costLedger: h = [],
  vaultRecords: g = [],
  onRefreshProviderBalance: b,
  activeExecutionPlan: k = null,
  pendingNeedsMeCards: N = [],
  conflictSessions: C = [],
  autoApprovePolicy: I,
  conflictAuditLog: F = [],
  rolledBackAuditIds: D = [],
  initialCostLedgerOpen: Z = !1,
  roomTitle: V = null,
  roomMode: y = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: z = !1,
  discoveredBots: B,
  defaultResponderBotId: J = "director-bot",
  roomMessages: S = [],
  harnessManifest: x,
  continueInOrcaNote: A = null,
  orcaDispatchFeedback: w,
  projectName: G = "未命名工程",
  environments: E = [],
  activeEnvironmentId: L = "local",
  onSelectEnvironment: T,
  installedEngines: q = [],
  loadingEngines: re = !1,
  engineModels: ne = [],
  loadingModels: Q = !1,
  selectedAgentId: te = null,
  selectedModelId: fe = null,
  selectedEffort: K = null,
  onSelectEngine: be,
  onSelectModel: Me,
  onSelectEffort: Ce,
  memberSessions: ve = [],
  memberSessionsByBot: Re,
  inspectedSessionBotId: Wt = null,
  activeSessionId: mn = null,
  loadingSessions: Mn = !1,
  onOpenSessionsPopover: pa,
  onSelectSessionMember: Pn,
  onLoadMemberSessions: et,
  onReadMemberSessionHistory: zn,
  onSelectSession: Qn,
  onCreateNewSession: ea,
  onRenameSession: jn,
  mentionOnlyMode: hn = !1,
  onToggleMentionOnlyMode: Ln,
  onSteerNowMessage: pn,
  onResolveRuntimeApproval: fn,
  onRecoverFailedMessage: ze,
  onOpenRoleSoulEditor: kt,
  queuedFollowUps: mt = [],
  nativeFollowUp: Qt = !1,
  canRetryOrcaReply: Xe,
  onRetryOrcaReply: Tn,
  canUndoChatActions: Dt,
  onUndoChatActions: Ra,
  onAdoptChatActions: en,
  onConfirmChatMedia: fa,
  onConfirmAllChatMedia: tn,
  teamLiveStatus: bn = [],
  initialTeamMenuOpen: $a = !1,
  initialMoreMenuOpen: Ut = !1,
  initialMembersPopoverOpen: nn = !1,
  onSetDefaultResponderBotId: Nt,
  onOpenManageBotsDrawer: Zt,
  onOpenImportOrcaGroupWizard: We,
  onOpenCreateTeamTemplateWizard: Ve,
  onRetryOrcaDispatch: Vt,
  onPickAttachments: qe,
  onDropAttachments: Ft,
  onSendRoomMessage: Oe,
  onInterruptTurn: Ct,
  onQueueFollowUp: ta,
  onRunFourBotDemo: bt,
  onSendInstruction: we,
  onAcceptPatch: _n,
  onRetryPatch: It,
  onRejectPatch: na,
  onToggleComparePatch: gn,
  onPromoteTakeProposal: Ot,
  onChangePermissionMode: Ue,
  onUpdateBudgetCap: Je,
  onSelectNeedsMeOption: tt,
  onFreeformNeedsMeReply: ot,
  onToggleSplitCompareCandidate: Bt,
  onToggleAutoApprovePolicy: ba,
  onRollbackConflictAudit: nt,
  shotRoutingPreview: ge = null,
  onOpenModelSettings: St,
  virtualGroupRelayStatus: ye = null,
  onStopTeamCollaboration: ga,
  defaultAestheticScopeTag: an,
  onLoadContactSheetPreview: Rn,
  onSubmitTasteCorrection: at,
  onDirectExportFromAesthetic: sn,
  onLocalizedClipRedo: Hn,
  hostAdapter: qt,
  onProviderNeedsMeCard: Pt,
  onApproveUniversalProviderBudget: Wn,
  onRejectUniversalProviderBudget: wt,
  onUpsertNeedsMeCard: $n,
  onDismissNeedsMeCard: En,
  disableProviderNeedsMeSubscription: Mt = !1,
  pendingNeedsMeDecisionIds: Kt,
  onResumeApprovedProviderTurn: Ae,
  nativeNeedMeSnapshots: vn = [],
  nativeNeedMeErrors: xn,
  onResolveNativeNeedMe: va,
  onAuthorizeIntermediateMedia: An,
  onAddIntermediateMediaToTimeline: aa
}) {
  const ct = c.useRef(0);
  c.useEffect(() => {
    ct.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = ct.current);
  });
  const [jt, Tt] = c.useState(""), [gt, H] = c.useState($a), [Ze, zt] = c.useState(Ut), [Un, yn] = c.useState(
    nn
  ), [rn, Be] = c.useState(Z), [Lt, on] = c.useState(!1), [Ke, lt] = c.useState(!1), [vt, cn] = c.useState(!1), [ke, m] = c.useState(!1), [M, R] = c.useState(null), [P, ae] = c.useState({}), [se, X] = c.useState(null), me = c.useRef(0), [Y, pe] = c.useState({}), [_e, Ye] = c.useState([]), [Gt, _t] = c.useState(null), [Xt, xt] = c.useState(!1), [st, he] = c.useState(!1), [oe, de] = c.useState(!1), [De, Fe] = c.useState(null), [je, Le] = c.useState(), [Qe, kn] = c.useState(-1), [xa, Dn] = c.useState([]), ht = c.useRef(), [ya, sa] = c.useState({}), [ka, Ea] = c.useState({}), [Ge, it] = c.useState(null);
  c.useEffect(() => {
    if (!Ge) return;
    const d = (j) => {
      j.key === "Escape" && it(null);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [Ge]);
  const [Jt, Rt] = c.useState([]), [ln, Nn] = c.useState(null), [Fn, ia] = c.useState({}), dt = c.useRef(/* @__PURE__ */ new Set()), [Ka, Zn] = c.useState(() => /* @__PURE__ */ new Set()), Aa = c.useRef($n);
  Aa.current = $n;
  const Na = Mt ? void 0 : qt?.onProviderNeedsMeCard ?? Pt;
  c.useEffect(() => {
    if (!Na) return;
    const d = Na((j) => {
      if (Aa.current) {
        Aa.current(j);
        return;
      }
      Rt((U) => {
        const ue = U.findIndex(($) => $.decisionId === j.decisionId);
        return ue >= 0 ? U.map(($, ie) => ie === ue ? j : $) : [...U, j];
      });
    });
    return () => {
      d?.();
    };
  }, [Na]);
  const Vn = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const j of N)
      d.set(j.decisionId, j);
    for (const j of Jt)
      d.has(j.decisionId) || d.set(j.decisionId, j);
    return Array.from(d.values());
  }, [N, Jt]), On = async (d, j, U) => {
    if (dt.current.has(d.decisionId))
      return;
    if (Nn(null), tt) {
      dt.current.add(d.decisionId), Zn(new Set(dt.current));
      try {
        await tt(d, j, U);
      } finally {
        dt.current.delete(d.decisionId), Zn(new Set(dt.current));
      }
      return;
    }
    if (!d.providerBudgetRequest) return;
    const ue = d.providerBudgetRequest;
    if (j.actionType === "cancel") {
      const $ = qt?.rejectUniversalProviderBudget ?? wt;
      dt.current.add(d.decisionId), Zn(new Set(dt.current));
      try {
        $ && await Promise.resolve($({ decisionId: d.decisionId })).catch(
          () => {
          }
        );
      } finally {
        dt.current.delete(d.decisionId), Zn(new Set(dt.current)), Rt(
          (ie) => ie.filter((Pe) => Pe.decisionId !== d.decisionId)
        ), En?.(d.decisionId);
      }
      return;
    }
    if (j.actionType === "approve_plan" || j.actionType === "raise_cap") {
      const $ = qt?.approveUniversalProviderBudget ?? Wn;
      if (!$) {
        Nn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ie = j.payload?.maxBudgetCeilingUsd, Pe = typeof ie == "number" && Number.isFinite(ie) && ie > 0 ? ie : ue.recommendedCeilingUsd;
      dt.current.add(d.decisionId), Zn(new Set(dt.current));
      try {
        const Te = await $({
          projectId: ue.projectId,
          providerId: ue.providerId,
          modelId: ue.modelId,
          inputSha256: ue.inputSha256,
          maxBudgetCeilingUsd: Pe,
          decisionId: d.decisionId
        });
        if (!Te.ok) {
          Nn(Te.messageZh);
          return;
        }
        Rt((rt) => rt.filter((ft) => ft.decisionId !== d.decisionId)), En?.(d.decisionId), Ae?.({
          card: d,
          approvalToken: Te.approvalToken,
          maxBudgetCeilingUsd: Te.maxBudgetCeilingUsd
        }), Oe?.({
          content: `已批准 ${ue.modelId} 单次预算上限 $${Te.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${Te.approvalToken} 继续执行。`
        });
      } catch (Te) {
        Nn(
          Te instanceof Error ? Te.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        dt.current.delete(d.decisionId), Zn(new Set(dt.current));
      }
    }
  }, Da = c.useRef(null), Ga = c.useRef(null), Xa = c.useRef(null), qn = c.useRef(null), Ca = c.useRef(!0), Ja = c.useRef(0), $t = c.useRef(null), ra = c.useRef(null), Ya = No(h);
  c.useEffect(() => {
    const d = qn.current;
    d && Ca.current && d.scrollTo({ top: d.scrollHeight, behavior: "smooth" });
  }, [S]), c.useEffect(() => {
    const d = qn.current;
    if (!d || typeof ResizeObserver > "u") return;
    const j = new ResizeObserver(() => {
      Ca.current && (d.scrollTop = d.scrollHeight);
    });
    return j.observe(d), () => j.disconnect();
  }, []);
  const Fa = B?.filter((d) => d.origin === "orca_real_bot") ?? [], Kn = y === "orca_linked_group" ? Fa.filter(Ti) : [], u = Kn.length > 0 ? Kn : Co(J), _ = je?.query ?? "", W = Kn.filter(({ displayName: d }) => d.toLowerCase().includes(_)), ee = /* @__PURE__ */ new Set([...xa, ...[...S].reverse().flatMap((d) => d.senderType === "bot" ? [d.senderId] : d.mentions)]), $e = [
    ...Io.some((d) => d.includes(_)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(ee).flatMap((d) => W.filter(({ botId: j }) => j === d))
  ], Ie = W.filter(({ botId: d }) => !ee.has(d)), Ne = [...$e, ...Ie], Ee = !!(je && Ne.length);
  c.useEffect(() => {
    if (ht.current === void 0 || !$t.current) return;
    const d = ht.current;
    ht.current = void 0, $t.current.focus(), $t.current.setSelectionRange(d, d);
  }, [jt]);
  const yt = Kn.filter((d) => !d.paused).length, pt = Kn.length > 0 ? "orca_linked_group" : "local_builtin_studio", Bn = pt === "local_builtin_studio" && Fa.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Fa.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: We, children: "导入已有团队" })
  ] }), Cn = u.find((d) => d.botId === J) ?? u[0] ?? null, oa = x ?? So({
    roomMode: pt,
    orcaConnected: z,
    linkedBotCount: yt
  }), Ia = [...S].reverse().find(
    (d) => !d.readOnlySideChat && d.turnTrace && (d.turnTrace.state === "working" || d.turnTrace.state === "thinking" || d.turnTrace.state === "queued")
  ), ca = () => {
    H(!1), zt(!1), yn(!1);
  }, ut = () => {
    Le(void 0), he(!1), de(!1), Be(!1), on(!1), lt(!1), cn(!1), m(!1);
  }, hi = gt || Ze || Un || Ee || st || oe || rn || Lt || Ke || vt || ke;
  c.useEffect(() => {
    if (!hi) return;
    const d = (U) => {
      U.key === "Escape" && (ca(), ut());
    }, j = (U) => {
      const ue = U.target;
      if (ue instanceof Node) {
        if (!Da.current?.contains(ue)) {
          ca(), ut();
          return;
        }
        Ga.current?.contains(ue) || ca(), Xa.current?.contains(ue) || ut();
      }
    };
    return document.addEventListener("keydown", d), document.addEventListener("mousedown", j), () => {
      document.removeEventListener("keydown", d), document.removeEventListener("mousedown", j);
    };
  }, [hi]);
  const Jr = (d) => {
    d && (d.style.height = "auto", d.style.height = `${Math.min(120, Math.max(40, d.scrollHeight))}px`);
  }, bs = (d, j) => {
    const U = d.slice(0, j), ue = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(U), $ = ue?.[1]?.toLowerCase();
    if ($ === void 0 || $.includes(" ") && !Kn.some(({ displayName: Te }) => Te.toLowerCase().startsWith($))) {
      Le(void 0);
      return;
    }
    const ie = j - (ue?.[1]?.length ?? 0) - 1, Pe = d[ie - 1];
    if (Pe && /[._%+@-]/.test(Pe)) {
      Le(void 0);
      return;
    }
    je?.start === ie && je.end === j && je.query === $ || (Le({ start: ie, end: j, query: $ }), kn(-1), de(!1), Be(!1));
  }, Yr = (d, j) => {
    Tt(d), d.startsWith("/") ? (he(!0), Le(void 0), de(!1), Be(!1)) : (he(!1), bs(d, j));
  }, gs = async (d) => {
    _t(null);
    try {
      const j = await d();
      Ye((U) => [...new Map(
        [...U, ...j].map((ue) => [ue.filePath, ue])
      ).values()].slice(0, 16));
    } catch (j) {
      _t(j instanceof Error ? j.message : String(j));
    }
  }, pi = (d) => gs(
    async () => d.map((j) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: jo(j.name),
      filePath: j.name,
      displayName: j.name,
      ...j.type ? { mimeType: j.type } : {},
      sizeBytes: j.size
    }))
  ), Qr = (d) => {
    d.preventDefault(), xt(!1);
    const j = Array.from(d.dataTransfer.files);
    j.length && (Ft ? gs(() => Ft(j)) : pi(j));
  }, Qa = (d = "idle") => {
    const j = jt.trim();
    if (!(!j && _e.length === 0)) {
      if (d === "steer_now" && pn) {
        pn({
          content: j,
          ..._e.length > 0 ? { attachments: _e } : {},
          ...De ? { selectedSkillId: De } : {}
        }), Tt(""), Ye([]), Fe(null), ut(), $t.current && ($t.current.style.height = "auto");
        return;
      }
      if (d === "queue" && !Qt && ta) {
        ta(j), Tt(""), Fe(null), $t.current && ($t.current.style.height = "auto");
        return;
      }
      Oe ? Oe({
        content: j,
        ..._e.length > 0 ? { attachments: _e } : {},
        ...De ? { selectedSkillId: De } : {}
      }) : we(j), Tt(""), Ye([]), Fe(null), ut(), $t.current && ($t.current.style.height = "auto");
    }
  }, eo = (d) => {
    d.preventDefault(), Qa(Ia ? "queue" : "idle");
  }, to = (d) => {
    if (!d.nativeEvent.isComposing) {
      if (Ee) {
        if (d.key === "Escape") {
          d.preventDefault(), Le(void 0);
          return;
        }
        if (d.key === "ArrowDown" || d.key === "ArrowUp") {
          d.preventDefault();
          const j = Ne.length, U = Qe < 0 ? d.key === "ArrowDown" ? 0 : j - 1 : (Qe + (d.key === "ArrowDown" ? 1 : -1) + j) % j;
          kn(U), document.getElementById(`mention-option-${Ne[U]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (d.key === "Enter" && !d.shiftKey || d.key === "Tab") {
          d.preventDefault();
          const j = Ne[Math.max(Qe, 0)];
          j && fi(j);
          return;
        }
      }
      d.key === "Enter" && !d.shiftKey && !d.nativeEvent.isComposing && (d.preventDefault(), Qa(Ia ? "queue" : "idle"));
    }
  }, fi = (d) => {
    if (!je) return;
    const j = `@${d.displayName} `, U = jt.slice(je.end).replace(/^ +/, "");
    ht.current = je.start + j.length, Tt(jt.slice(0, je.start) + j + U), d.botId !== "everyone" && Dn((ue) => [d.botId, ...ue.filter(($) => $ !== d.botId)]), Le(void 0);
  }, no = (d) => {
    sa((j) => ({
      ...j,
      [d]: !j[d]
    }));
  }, Gn = Cn ? Cn.displayName : "分镜导演", vs = q.find((d) => d.agentId === te) ?? q.find((d) => d.isDefault) ?? q[0] ?? null, la = ne.find((d) => d.modelId === fe) ?? ne.find((d) => d.isDefault) ?? ne[0] ?? null, ao = E.find((d) => d.id === L) ?? E[0] ?? { label: "本机" }, es = ve.find((d) => d.sessionId === mn) ?? null, ts = z && q.length > 0, bi = ts ? [
    vs?.displayName ?? vs?.agentId,
    la?.label ?? la?.modelId,
    la && la.effortsKnown !== !1 && la.efforts.length > 0 ? K ?? la.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", ns = new Map(bn.map((d) => [d.botId, d])), so = bn.filter(({ state: d }) => d === "working").length, io = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const j of S)
      j.senderType === "bot" && d.set(j.senderId, (d.get(j.senderId) ?? 0) + 1);
    return d;
  }, [S]), as = c.useMemo(
    () => new Map(u.map((d) => [d.botId, d.displayName])),
    [u]
  ), gi = c.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const j of ve)
      j.title && d.set(j.sessionId, j.title);
    if (Re)
      for (const j of Object.values(Re))
        for (const U of j)
          U.title && d.set(U.sessionId, U.title);
    return d;
  }, [ve, Re]), xs = M ? P[M] ?? null : null, ro = M ? Re?.[M] ?? (Wt === M ? ve : []) : [], vi = () => {
    R(null), X(null);
  }, xi = (d) => {
    R(d), Pn?.(d), et?.(d);
    const j = P[d] ?? null;
    j ? (se?.botId !== d || se?.sessionId !== j) && ys(d, j) : X(null);
  }, ys = async (d, j) => {
    if (ae(($) => ({ ...$, [d]: j })), !j) {
      X(null);
      return;
    }
    if (!zn) {
      X(null);
      return;
    }
    const U = ++me.current, ue = Re?.[d]?.find(($) => $.sessionId === j)?.title ?? gi.get(j);
    X({
      botId: d,
      sessionId: j,
      sessionTitle: ue,
      loading: !0,
      messages: []
    });
    try {
      const $ = await zn({
        memberId: d,
        sessionId: j,
        limit: 60
      });
      if (me.current !== U) return;
      if (!$.ok) {
        X({
          botId: d,
          sessionId: j,
          sessionTitle: ue,
          loading: !1,
          error: $.error ?? "读取会话记录失败。",
          messages: []
        });
        return;
      }
      const ie = as.get(d), Pe = $.messages.map(
        (Te) => Te.senderType === "bot" && Te.senderId === d && ie ? { ...Te, senderName: ie } : Te
      );
      X({
        botId: d,
        sessionId: j,
        sessionTitle: $.sessionTitle ?? ue,
        loading: !1,
        messages: Pe
      });
    } catch ($) {
      if (me.current !== U) return;
      X({
        botId: d,
        sessionId: j,
        sessionTitle: ue,
        loading: !1,
        error: $ instanceof Error ? $.message : "读取会话记录失败。",
        messages: []
      });
    }
  }, oo = (d) => {
    const j = `@${d.displayName} `;
    Tt((U) => U.trimStart().startsWith(`@${d.displayName}`) ? U : `${j}${U}`), Dn((U) => [d.botId, ...U.filter((ue) => ue !== d.botId)]), $t.current?.focus();
  }, ss = !!(M && xs && se && se.botId === M && se.sessionId === xs), is = c.useMemo(() => M ? ss && se ? se.messages : S.filter(
    (d) => d.senderType === "bot" && d.senderId === M
  ) : S, [M, S, ss, se]), Oa = oa.mcpServers[0], ks = V?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ba = pt === "orca_linked_group" ? `${yt} 位真实 Bot 已连接 · ${so} 位工作中 · 默认负责人：${Gn}` : `本地协作模式 · 默认负责人：${Gn}（连接 Orca 后可切换真实团队）`, co = new Set(D), Pa = [...F].reverse().find((d) => !co.has(d.auditId)), lo = i.length > 0 || r.length > 0, yi = M !== null || S.length > 0 || Vn.length > 0 || !!(ge && ge.length > 0) || !!(Pa && nt), rs = p.projectCostCapUsd <= 0 || p.runCostCapUsd <= 0, za = rs ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Ya.toFixed(2)}/$${Pl(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Da,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": pt,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Ga,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${yt > 0 && z ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": yt > 0 && z ? "green" : "muted",
                    title: O ? `${O} · ${Ba}` : Ba,
                    "aria-label": O ? `${O} · ${Ba}` : Ba
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? ks, children: O ? `Orca Group · ${O}` : ks }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Un,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Gn}）`,
                    onClick: () => {
                      const d = !Un;
                      ca(), yn(d);
                    },
                    children: [
                      pt === "local_builtin_studio" ? "内置预览 · " : "",
                      u.length,
                      " 人"
                    ]
                  }
                ),
                Vn.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      Vn.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${gt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": gt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !gt;
                      ca(), H(d);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${Ze ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": Ze,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const d = !Ze;
                      ca(), zt(d);
                    },
                    children: "···"
                  }
                )
              ] }),
              Un && /* @__PURE__ */ e.jsxs(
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
                        Gn,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: pt === "orca_linked_group" ? `${yt} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    u.map((d) => {
                      const j = d.botId === Cn?.botId, U = z && d.origin === "orca_real_bot" && Ti(d) && !d.paused, ue = ns.get(d.botId), $ = ue?.state === "waiting" ? "dot-warn" : ue?.state === "offline" ? "dot-muted" : U ? "dot-ok" : d.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${j ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${d.botId}`,
                          "data-origin": d.origin,
                          "data-link-state": d.linkState,
                          "data-default-lead": String(j),
                          "data-online-dot": U ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${$}`,
                                  "data-testid": `member-dot-${d.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", title: d.displayName, children: d.displayName }),
                              d.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { className: "ovs-member-popover-status-chip", children: [
                                d.isRemoteHost ? `远端${d.hostLabel ? ` · ${d.hostLabel}` : ""}` : "本机",
                                " · ",
                                d.paused ? "暂停" : ue ? Ls[ue.state] : U ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${j ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${d.botId}`,
                                title: j ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${d.displayName}）`,
                                "aria-label": `设 ${d.displayName} 为默认负责人`,
                                "aria-pressed": j,
                                onClick: () => {
                                  Nt?.(d.botId), yn(!1);
                                },
                                children: j ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        d.botId
                      );
                    })
                  ]
                }
              ),
              gt && /* @__PURE__ */ e.jsxs(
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
                          H(!1), We?.();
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
                          H(!1), Ve?.();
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
                          H(!1), Zt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    kt && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          H(!1), kt(Cn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Oa && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Oa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: Oa.status === "ready" ? "视频工具 MCP 已自动就绪" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              Ze && /* @__PURE__ */ e.jsxs(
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
                        disabled: s,
                        onClick: () => {
                          zt(!1), bt("brand-15s-flagship");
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
                        disabled: s,
                        onClick: () => {
                          zt(!1), bt("tech-unboxing-15s");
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
                        disabled: s,
                        onClick: () => {
                          zt(!1), bt("mood-color-demo");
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
                          zt(!1), ut(), Be((d) => !d);
                        },
                        children: [
                          "费用账本（",
                          za,
                          "）"
                        ]
                      }
                    ),
                    St && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          zt(!1), St();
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
        bn.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: u.map(({ botId: d, displayName: j }) => {
          const U = ns.get(d), ue = U ? `${j} · ${Ls[U.state]}` : "", $ = M === d;
          return U && /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `ovs-team-live-item ${$ ? "ovs-team-live-item-active" : ""}`,
              "data-testid": `team-live-pill-${d}`,
              "data-state": U.state,
              "data-active-chat-id": U.activeChatId,
              "aria-pressed": $,
              title: `${ue}${U.activeSummary ? ` — ${U.activeSummary}` : ""}`,
              onClick: () => {
                $ ? vi() : xi(d);
              },
              children: [
                /* @__PURE__ */ e.jsxs("span", { className: "ovs-team-live-head", title: ue, children: [
                  /* @__PURE__ */ e.jsx("strong", { className: "ovs-team-live-label", children: j }),
                  " ",
                  /* @__PURE__ */ e.jsx("span", { className: "ovs-team-live-status", children: `· ${Ls[U.state]}` })
                ] }),
                U.activeSummary && /* @__PURE__ */ e.jsx("small", { className: "ovs-team-live-summary", children: U.activeSummary })
              ]
            },
            d
          );
        }) }),
        u.length > 0 && (pt === "orca_linked_group" || S.length > 0 || bn.length > 0) && /* @__PURE__ */ e.jsx(
          wl,
          {
            visibleMembers: u,
            totalMessageCount: S.length,
            botMessageCountById: io,
            liveByBot: ns,
            selectedBotId: M,
            sessionsForSelectedBot: ro,
            loadingSessions: Mn,
            activeInspectSessionId: xs,
            activeInspectSessionTitle: se?.sessionTitle,
            onSelectAll: vi,
            onSelectBot: xi,
            onOpenBotSessions: (d) => {
              Pn?.(d), et?.(d);
            },
            onSelectInspectSession: (d, j) => {
              ys(d, j);
            },
            onQuickMentionBot: oo
          }
        ),
        Bn,
        ye && !ye.cancelled && (ye.activeRelays.length > 0 || ye.queuedTargets.length > 0) && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, ye.hopCount)}/${ye.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, ye.hopCount)}/${ye.maxHops})`,
                ye.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${ye.queuedTargets.length} 项` : ` · ${ye.queuedTargets.length} queued`)
              ] }),
              ga && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: ga,
                  children: n === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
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
            ref: qn,
            onScroll: ({ currentTarget: d }) => {
              d.scrollHeight - d.scrollTop - d.clientHeight <= 64 ? Ca.current = !0 : d.scrollTop < Ja.current && (Ca.current = !1), Ja.current = d.scrollTop;
            },
            onClick: ca,
            children: [
              O && /* @__PURE__ */ e.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${O}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${O}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              A && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: A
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
              f && !Vn.some(
                (d) => !!d.providerBudgetRequest
              ) && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: f
                }
              ),
              !yi && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Bn,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Fl.map((d) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Oe ? Oe({ content: d }) : we(d);
                    },
                    children: d
                  },
                  d
                )) })
              ] }),
              ss && se?.loading && /* @__PURE__ */ e.jsx("div", { className: "aio-hub-banner aio-hub-banner-info", "data-testid": "inspected-session-loading", children: "正在读取该会话历史记录…" }),
              ss && se?.error && /* @__PURE__ */ e.jsx("div", { className: "aio-guardrail-alert", role: "alert", "data-testid": "inspected-session-error", children: se.error }),
              M && !se?.loading && !se?.error && is.length === 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-single-bot-empty-hint", "data-testid": "single-bot-empty-hint", children: [
                "暂无「",
                as.get(M) ?? M,
                "」在当前筛选范围的对话记录；可切换上方「当前会话」查看其历史/协作会话，或点击「发消息给 ",
                as.get(M) ?? M,
                "」。"
              ] }),
              (() => {
                const d = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Map();
                for (const $ of is)
                  $.senderType === "bot" && j.set($.senderId, $.messageId);
                const U = /* @__PURE__ */ new Map();
                for (const $ of is) {
                  const ie = $.turnTrace, Pe = ie?.activitySteps?.length ? ie.activitySteps : ie ? cr(ie) : [], Te = /* @__PURE__ */ new Map();
                  for (const rt of Pe)
                    if (rt.kind === "need_me" && rt.needMeSnapshot) {
                      const ft = Sa(rt.needMeSnapshot);
                      Te.set(ft, rt.needMeSnapshot), d.add(ft);
                    }
                  for (const rt of ie?.needMeSnapshots ?? []) {
                    const ft = Sa(rt);
                    Te.set(ft, rt), d.add(ft);
                  }
                  if ($.senderType === "bot" && j.get($.senderId) === $.messageId) {
                    for (const rt of vn)
                      if (rt.botId && rt.botId === $.senderId) {
                        const ft = Sa(rt);
                        !d.has(ft) && !Te.has(ft) && (Te.set(ft, rt), d.add(ft));
                      }
                  }
                  Te.size > 0 && U.set($.messageId, [...Te.values()]);
                }
                const ue = [];
                for (const $ of vn) {
                  const ie = Sa($);
                  d.has(ie) || (d.add(ie), ue.push($));
                }
                return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  is.map(($) => {
                    const ie = $.turnTrace, Pe = ie?.actionExecution, Te = w?.[$.messageId], rt = !!ya[$.messageId], ft = !!ka[$.messageId], In = ie?.state === "working", dn = ie?.activitySteps?.length ? ie.activitySteps : ie ? cr(ie) : [], ki = [...dn].reverse().find((ce) => ce.kind === "tool" && ce.state === "running"), Ni = [...dn].reverse().find((ce) => ce.kind === "assistant_note"), Ns = In && ie.agentStatusDetail === "waiting_approval", uo = In ? void 0 : Zr(ie?.startedAtMs, ie?.completedAtMs), mo = Ns ? "等待确认中" : ki ? `正在执行：${ki.label}` : "思考中", Ci = $.orcaChatId ?? ie?.orcaChatId, Cs = $.readOnlySideChat && $.senderType === "bot" ? ie?.orcaChatTitle ?? (Ci ? gi.get(Ci) : void 0) ?? ns.get($.senderId)?.activeSummary ?? "侧聊协同" : void 0, Ii = !In || $.content !== Ni?.label && $.content !== Ni?.detail && !(ie.orcaChatId && dn.length && $.content.startsWith("已发送给「")), os = dn.filter(
                      (ce) => ce.kind === "assistant_note" && (In || !Ii || ce.label.trim() !== $.content.trim())
                    ), ho = !In && os.length > 0 && (os.length > 1 || os.some(
                      (ce) => ce.state === "info" || !!ce.timestampIso || !!ce.mediaItems?.length || /[#*\n`![|]/.test(ce.label)
                    )), La = dn.filter((ce) => ce.kind === "thinking"), po = El(ie, dn), Si = U.get($.messageId) ?? [];
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: `ovs-room-bubble ${$.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                        "data-testid": `room-msg-${$.messageId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: $.senderName }),
                            Cs && /* @__PURE__ */ e.jsxs(
                              "span",
                              {
                                className: "ovs-peer-session-badge",
                                "data-testid": `peer-session-badge-${$.messageId}`,
                                title: Cs,
                                children: [
                                  "协作会话 · ",
                                  Cs
                                ]
                              }
                            ),
                            ie && /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: `ovs-turn-state-pill ovs-turn-state-${ie.state}`,
                                "data-testid": `turn-state-pill-${$.messageId}`,
                                children: Ol[ie.state]
                              }
                            )
                          ] }),
                          In && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live-row", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${$.messageId}`, title: ie.thinkingSummary, children: [
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                              mo,
                              dn.length > 0 && ` · ${dn.length} 步`,
                              ie?.startedAtMs !== void 0 && /* @__PURE__ */ e.jsx(_l, { startedAtMs: ie.startedAtMs })
                            ] }),
                            Ct && /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact ovs-turn-cancel-inline",
                                "data-testid": `turn-cancel-working-${$.messageId}`,
                                onClick: () => Ct($.messageId),
                                children: "中止"
                              }
                            )
                          ] }),
                          dn.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                            !In && /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-tool-calls-toggle",
                                "data-testid": `turn-tool-calls-toggle-${$.messageId}`,
                                "aria-expanded": rt,
                                onClick: () => no($.messageId),
                                children: [
                                  /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: rt ? "▾" : "▸" }),
                                  /* @__PURE__ */ e.jsx("span", { children: Dl(dn, uo) })
                                ]
                              }
                            ),
                            (In || rt) && /* @__PURE__ */ e.jsx($l, { messageId: $.messageId, steps: dn, live: In })
                          ] }),
                          ho && /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "ovs-intermediate-notes",
                              "data-testid": `intermediate-notes-${$.messageId}`,
                              children: os.map((ce, He) => /* @__PURE__ */ e.jsx(
                                "div",
                                {
                                  className: "ovs-intermediate-note-card",
                                  "data-testid": `intermediate-note-${$.messageId}-${He}`,
                                  children: /* @__PURE__ */ e.jsx(
                                    ni,
                                    {
                                      text: ce.label,
                                      onImageClick: (Et, Sn) => it({ src: Et, alt: Sn })
                                    }
                                  )
                                },
                                ce.stepId
                              ))
                            }
                          ),
                          Si.length > 0 && /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "ovs-inline-needme-list",
                              "data-testid": `inline-needme-list-${$.messageId}`,
                              children: Si.map((ce) => {
                                const He = Sa(ce);
                                return /* @__PURE__ */ e.jsx(
                                  sr,
                                  {
                                    locale: n,
                                    snapshot: ce,
                                    errorMessage: xn?.[He] ?? null,
                                    onResolve: va
                                  },
                                  He
                                );
                              })
                            }
                          ),
                          Ii && ($.senderType === "bot" && (ie?.state === "done" || !ie) ? Oo($.content).map((ce, He) => {
                            if (ce.kind === "treatment") {
                              const Et = (Sn) => {
                                Oe ? Oe({ content: Sn }) : we(Sn);
                              };
                              return /* @__PURE__ */ e.jsx(
                                Sl,
                                {
                                  data: ce.data,
                                  onStartShoot: (Sn) => Et(`按视觉方案「${Sn.title}」立即按此开拍执行`),
                                  onSwitchLook: (Sn) => Et(`保留「${Sn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                                },
                                `${$.messageId}_t_${He}`
                              );
                            }
                            return ce.kind === "aesthetic-report" ? /* @__PURE__ */ e.jsx(
                              Il,
                              {
                                data: ce.data,
                                defaultScopeTag: an,
                                onLoadContactSheetPreview: Rn,
                                onSubmitTasteCorrection: at,
                                onDirectExport: sn,
                                onLocalizedClipRedo: Hn
                              },
                              `${$.messageId}_r_${He}`
                            ) : /* @__PURE__ */ e.jsx(
                              ni,
                              {
                                text: ce.text,
                                onImageClick: (Et, Sn) => it({ src: Et, alt: Sn })
                              },
                              `${$.messageId}_m_${He}`
                            );
                          }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: $.content })),
                          /* @__PURE__ */ e.jsx(
                            Al,
                            {
                              messageId: $.messageId,
                              items: po,
                              onOpenLightbox: (ce, He, Et) => it({ src: ce, alt: He, media: Et }),
                              onAuthorizeMedia: An,
                              onAddToTimeline: aa
                            }
                          ),
                          Pe && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                            /* @__PURE__ */ e.jsx("span", { children: Pe.summaryZh }),
                            Pe.status === "applied" && Dt?.(Pe.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ra?.($.messageId), children: "撤销" }),
                            Pe.pendingActions?.some((ce) => ce.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => en?.($.messageId), children: "采纳到时间轴" }),
                            Pe.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                              "已跳过 ",
                              Pe.skippedCount,
                              " 项：",
                              Pe.warnings?.at(-1)
                            ] }),
                            Pe.pendingMediaAuthorizations && Pe.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "checkbox",
                                    checked: !!Fn[$.messageId],
                                    onChange: (ce) => {
                                      const He = ce.currentTarget.checked;
                                      ia((Et) => ({ ...Et, [$.messageId]: He }));
                                    }
                                  }
                                ),
                                " ",
                                "同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "confirm-all-pending-media-btn",
                                  disabled: !tn,
                                  onClick: () => tn?.($.messageId, !!Fn[$.messageId]),
                                  children: `全部上轨（共 ${Pe.pendingMediaAuthorizations.length} 项）`
                                }
                              )
                            ] }),
                            Pe.pendingMediaAuthorizations?.map((ce) => /* @__PURE__ */ e.jsxs(
                              "form",
                              {
                                className: "ovs-chat-media-card",
                                "data-testid": "pending-media-authorization",
                                onSubmit: (He) => {
                                  He.preventDefault(), fa?.($.messageId, ce.requestId, new FormData(He.currentTarget).has("directory"));
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx("strong", { children: ce.title ?? ce.fileName }),
                                  /* @__PURE__ */ e.jsx("small", { title: ce.filePath, children: ce.filePath }),
                                  /* @__PURE__ */ e.jsxs("small", { children: [
                                    { video: "视频", audio: "音频", image: "图片" }[ce.mediaKind],
                                    " · ",
                                    ce.sizeBytes.toLocaleString(),
                                    " B · ",
                                    ce.targetTrack ?? (ce.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                    " · ",
                                    ce.startFrame !== void 0 ? `${ce.startFrame} 帧` : ce.startSec !== void 0 ? `${ce.startSec} 秒` : "轨道末尾"
                                  ] }),
                                  /* @__PURE__ */ e.jsxs("label", { children: [
                                    /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                    " 同时授权所在输出目录"
                                  ] }),
                                  /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !fa, children: "确认授权并导入时间轴" })
                                ]
                              },
                              ce.requestId
                            )),
                            Pe.pendingActions?.map((ce, He) => ce.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                              "待确认提案 · $0.00 · ",
                              ce.prompt
                            ] }, He))
                          ] }),
                          $.senderType === "system" && $.content === Mo && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": "unbound-chat-import",
                              onClick: We,
                              children: "导入已有团队"
                            }
                          ),
                          ($.orcaChatId ?? ie?.orcaChatId) && (Ns || ie?.state === "blocked" && Xe?.($.messageId)) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                            Ns && /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                              /* @__PURE__ */ e.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input",
                                    "data-testid": `inline-approval-input-${$.messageId}`,
                                    placeholder: "输入确认回复（如：同意继续）",
                                    value: Y[$.messageId] ?? "",
                                    onChange: (ce) => {
                                      const He = ce.target.value;
                                      pe((Et) => ({ ...Et, [$.messageId]: He }));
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
                                      const ce = $.orcaChatId ?? ie?.orcaChatId ?? "", He = (Y[$.messageId] ?? "").trim() || "同意继续";
                                      fn && ce ? fn({
                                        kind: "chat_waiting_reply",
                                        environmentId: ie?.orcaChatEnvironment ?? L,
                                        sessionId: ce,
                                        replyText: He
                                      }) : Oe && Oe({ content: He }), pe((Et) => ({ ...Et, [$.messageId]: "" }));
                                    },
                                    children: "回复并继续"
                                  }
                                )
                              ] })
                            ] }),
                            ie?.state === "blocked" && Xe?.($.messageId) && /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                onClick: () => Tn?.($.messageId),
                                children: "重试获取回复"
                              }
                            )
                          ] }),
                          Te && /* @__PURE__ */ e.jsxs("div", { role: "error" in Te ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                            "error" in Te ? `未能投递至执行引擎：${Te.error}` : `已投递 · 回执：${Te.messageId}`,
                            "error" in Te && /* @__PURE__ */ e.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                              /* @__PURE__ */ e.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "btn btn-primary btn-compact",
                                  "data-testid": "recovery-retry-btn",
                                  onClick: () => {
                                    ze ? ze($, { kind: "retry", labelZh: "一键重试投递" }) : Vt?.($);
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
                                    ze ? ze($, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Vt?.($);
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
                                    ze ? ze($, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (ut(), cn(!0));
                                  },
                                  children: "切换同级备用模型重跑"
                                }
                              )
                            ] })
                          ] }),
                          $.attachments && $.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: $.attachments.map((ce) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                            "📎 ",
                            ce.displayName
                          ] }, ce.attachmentId)) }),
                          (ie?.thinkingSummary || La.length > 0) && !In && /* @__PURE__ */ e.jsxs("div", { className: "ovs-thinking-summary-box", children: [
                            /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-thinking-toggle",
                                "data-testid": `turn-thinking-toggle-${$.messageId}`,
                                "aria-expanded": ft,
                                onClick: () => Ea((ce) => ({
                                  ...ce,
                                  [$.messageId]: !ce[$.messageId]
                                })),
                                children: [
                                  /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: ft ? "▾" : "▸" }),
                                  /* @__PURE__ */ e.jsxs(
                                    "span",
                                    {
                                      className: "ovs-thinking-summary",
                                      "data-testid": `turn-thinking-${$.messageId}`,
                                      children: [
                                        "💭 思考过程",
                                        La.length > 0 ? `（${La.length} 段）` : ""
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            ft && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "ovs-thinking-detail-list",
                                "data-testid": `turn-thinking-drawer-${$.messageId}`,
                                children: La.length > 0 ? La.map((ce) => /* @__PURE__ */ e.jsx("div", { className: "ovs-thinking-detail-item", children: Ta(ce.label) ?? ce.label }, ce.stepId)) : /* @__PURE__ */ e.jsx("div", { className: "ovs-thinking-detail-item", children: Ta(ie?.thinkingSummary) ?? ie?.thinkingSummary })
                              }
                            )
                          ] }),
                          ie?.artifactLinks && ie.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "ovs-artifact-links-row",
                              "data-testid": `turn-artifacts-${$.messageId}`,
                              children: ie.artifactLinks.map((ce) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                                ce.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                                ce.labelZh
                              ] }, ce.artifactId))
                            }
                          ),
                          ie && !ie.orcaChatId && (ie.state === "working" || ie.state === "thinking" || ie.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `turn-stop-btn-${$.messageId}`,
                              onClick: () => Ct?.($.messageId),
                              children: "中断本次执行"
                            }
                          ) })
                        ]
                      },
                      $.messageId
                    );
                  }),
                  ue.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "native-needs-me-unmatched-stack", children: ue.map(($) => {
                    const ie = Sa($);
                    return /* @__PURE__ */ e.jsx(
                      sr,
                      {
                        locale: n,
                        snapshot: $,
                        errorMessage: xn?.[ie] ?? null,
                        onResolve: va
                      },
                      ie
                    );
                  }) })
                ] });
              })(),
              ge && ge.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ge.reduce((d, j) => d + j.estimatedCostUsd, 0).toFixed(2),
                        ge.some((d) => d.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: ge.map((d, j) => {
                      const U = d.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${j + 1}`,
                          "data-channel": d.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              j + 1,
                              " 镜 ·",
                              " ",
                              d.shotSemanticClass === "title_typography" ? "标题字卡" : d.shotSemanticClass === "infographic_motion" ? "数据动效" : d.shotSemanticClass === "brand_endcard" ? "品牌落版" : d.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: U ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: U ? "本地动效 / AE · $0.00" : `${d.selectedModelIds.map((ue) => ms(ue)).join(" + ")} · $${d.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        d.shotId
                      );
                    }) })
                  ]
                }
              ),
              Vn.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: Vn.map((d) => {
                const j = d.conflictId ? C.find(
                  (ue) => ue.conflictId === d.conflictId
                ) ?? null : null, U = (d.planId && k?.planId === d.planId, k);
                return /* @__PURE__ */ e.jsx(
                  yl,
                  {
                    locale: n,
                    card: d,
                    activePlan: U,
                    conflictSession: j,
                    autoApprovePolicy: I,
                    conflictAuditLog: F,
                    rolledBackAuditIds: D,
                    activeCompareCandidateId: l,
                    errorMessage: d.providerBudgetRequest ? ln ?? f : null,
                    actionPending: !!(Kt?.has(d.decisionId) || Ka.has(d.decisionId)),
                    onSelectOption: (ue, $, ie) => On(ue, $, ie),
                    onFreeformReply: (ue, $) => ot?.(ue, $),
                    onToggleSplitComparePatch: Bt,
                    onToggleAutoApprovePolicy: ba,
                    onRollbackConflictAudit: nt
                  },
                  d.decisionId
                );
              }) }),
              Pa && nt && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Pa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Pa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => nt(Pa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              yi && lo && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: i.length + r.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  i.map((d) => {
                    const j = Bl(d.authorBotId), U = o === d.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${d.patchId}`,
                        style: { borderLeftColor: j.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${j.colorHex}26`,
                                  color: j.colorHex,
                                  borderColor: `${j.colorHex}66`
                                },
                                children: j.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: d.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${d.patchId}`,
                                onClick: () => _n(d.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${U ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${d.patchId}`,
                                onClick: () => gn(d.patchId),
                                children: U ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${d.patchId}`,
                                onClick: () => It(d.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${d.patchId}`,
                                onClick: () => na(d.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      d.patchId
                    );
                  }),
                  r.slice(0, 3).map((d) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${d.takeId}`,
                      style: {
                        borderLeftColor: ha["director-bot"].colorHex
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
                              children: ha["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: d.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${d.takeId}`,
                            onClick: () => Ot(d.clipId, d.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    d.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: Xa,
            className: `ovs-composer-dock${Xt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: eo,
            onDragOver: (d) => {
              d.dataTransfer.types.includes("Files") && (d.preventDefault(), xt(!0));
            },
            onDragLeave: (d) => {
              (!(d.relatedTarget instanceof Node) || !d.currentTarget.contains(d.relatedTarget)) && xt(!1);
            },
            onDrop: Qr,
            children: [
              /* @__PURE__ */ e.jsx(
                Bo,
                {
                  open: rn,
                  locale: n,
                  permissionMode: v,
                  budgetGuard: p,
                  projectSpentUsd: Ya,
                  costLedger: h,
                  vaultRecords: g,
                  onRefreshProviderBalance: b,
                  onChangePermissionMode: Ue,
                  onUpdateBudgetCap: Je,
                  onOpenModelSettings: St
                }
              ),
              /* @__PURE__ */ e.jsx(
                Po,
                {
                  open: Lt,
                  locale: n,
                  onPickAttachment: () => {
                    ut(), qe ? gs(qe) : ra.current?.click();
                  },
                  onTriggerMention: () => {
                    const d = $t.current;
                    if (ut(), !d) return;
                    d.focus();
                    const { selectionStart: j, selectionEnd: U } = d, ue = jt.slice(0, j), $ = ue + (ue && !/[\s\p{P}]$/u.test(ue) ? " @" : "@"), ie = $ + jt.slice(U);
                    ht.current = $.length, Tt(ie), bs(ie, $.length);
                  },
                  onTriggerSlash: () => {
                    ut(), he(!0);
                  },
                  onTriggerSkills: () => {
                    ut(), de(!0);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                zo,
                {
                  open: Ke,
                  locale: n,
                  members: u,
                  defaultResponderBotId: Cn?.botId ?? null,
                  mentionOnly: hn,
                  onSelectResponder: (d) => {
                    Ln?.(!1), Nt?.(d), lt(!1);
                  },
                  onSelectMentionOnly: () => {
                    Ln?.(!0), lt(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                Lo,
                {
                  open: vt,
                  locale: n,
                  orcaConnected: z,
                  loadingEngines: re,
                  loadingModels: Q,
                  engines: q,
                  models: ne,
                  selectedAgentId: vs?.agentId ?? null,
                  selectedModelId: la?.modelId ?? null,
                  selectedEffort: K,
                  hasActiveSession: !!(mn || S.some((d) => d.orcaChatId || d.turnTrace?.orcaChatId)),
                  onSelectEngine: (d) => be?.(d),
                  onSelectModel: (d, j) => {
                    Me?.(d, j), cn(!1);
                  },
                  onSelectEffort: (d) => {
                    Ce?.(d), cn(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                Ho,
                {
                  open: ke,
                  locale: n,
                  memberName: as.get(Wt ?? Cn?.botId ?? "") ?? Gn,
                  members: u,
                  selectedMemberId: Wt ?? Cn?.botId ?? null,
                  onSelectMember: (d) => {
                    Pn?.(d), et?.(d);
                  },
                  environments: E,
                  activeEnvironmentId: L,
                  sessions: Wt && Re ? Re[Wt] ?? [] : ve,
                  activeSessionId: mn,
                  loading: Mn,
                  onClose: () => m(!1),
                  onSelectEnvironment: T,
                  onSelectSession: (d) => {
                    Qn?.(d), m(!1);
                  },
                  onInspectSession: zn ? (d) => {
                    const j = Wt ?? Cn?.botId ?? null;
                    m(!1), j && (R(j), ys(j, d));
                  } : void 0,
                  onCreateNewSession: () => {
                    ea?.(), m(!1);
                  },
                  onRenameSession: (d, j) => jn?.(d, j)
                }
              ),
              !qe && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: ra,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (d) => {
                    pi(Array.from(d.currentTarget.files ?? [])), d.currentTarget.value = "";
                  }
                }
              ),
              Gt && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Gt
              ] }),
              Ee && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", $e], ["BOTS", Ie]].map(([d, j]) => j.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": d, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: d }),
                    j.map((U, ue) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${U.botId}`,
                        "data-testid": `mention-option-${U.botId}`,
                        "aria-selected": Ne[Math.max(Qe, 0)]?.botId === U.botId,
                        onMouseDown: ($) => $.preventDefault(),
                        onClick: () => fi(U),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ue % 3}`, children: U.botId === "everyone" ? "👥" : U.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: U.displayName }),
                          U.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      U.botId
                    ))
                  ] }, d))
                }
              ),
              st && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: oa.slashCommands.map((d) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${d.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${d.command.slice(1)}`,
                      disabled: !d.available,
                      onClick: () => {
                        Tt(`${d.command} `), he(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: d.command }),
                          /* @__PURE__ */ e.jsx("span", { children: d.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: d.available ? d.descriptionZh : d.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    d.command
                  ))
                }
              ),
              oe && (() => {
                const d = oa.installedSkills.filter(
                  (U) => U.category !== "director" && !_i(U.skillId)
                ), j = oa.installedSkills.filter(
                  (U) => U.category === "director" || _i(U.skillId)
                );
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      d.length > 0 && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            d.map((U) => /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${U.skillId}`,
                                onClick: () => {
                                  Tt(U.triggerPromptZh), Fe(null), de(!1);
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx("strong", { children: U.labelZh }),
                                  /* @__PURE__ */ e.jsx("span", { children: U.descriptionZh })
                                ]
                              },
                              U.skillId
                            ))
                          ]
                        }
                      ),
                      j.length > 0 && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            j.map((U) => /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${U.skillId}`,
                                onClick: () => {
                                  Tt(U.triggerPromptZh), Fe(U.skillId), de(!1);
                                },
                                children: [
                                  /* @__PURE__ */ e.jsx("strong", { children: U.labelZh }),
                                  /* @__PURE__ */ e.jsx("span", { children: U.descriptionZh })
                                ]
                              },
                              U.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                De && (() => {
                  const d = oa.installedSkills.find(
                    (j) => j.skillId === De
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
                              d?.labelZh ?? De
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Fe(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                _e.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: _e.map((d) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${d.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            d.kind === "image" ? "🖼️" : d.kind === "video" ? "🎞️" : d.kind === "audio" ? "🎵" : "📄",
                            " ",
                            d.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${d.displayName}`,
                              onClick: () => Ye(
                                (j) => j.filter(
                                  (U) => U.attachmentId !== d.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      d.attachmentId
                    ))
                  }
                ),
                mt.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      mt.length,
                      "）：",
                      mt[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: $t,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Gn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: jt,
                    "aria-autocomplete": "list",
                    "aria-controls": Ee ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ee && Qe >= 0 ? `mention-option-${Ne[Qe]?.botId}` : void 0,
                    onChange: (d) => {
                      Yr(d.target.value, d.target.selectionStart), Jr(d.target);
                    },
                    onSelect: (d) => {
                      const j = d.currentTarget;
                      j.selectionStart === j.selectionEnd && !j.value.startsWith("/") ? bs(j.value, j.selectionStart) : Le(void 0);
                    },
                    onKeyDown: to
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
                            className: `ovs-composer-icon-btn ${Lt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Lt,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const d = !Lt;
                              ut(), on(d);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ke ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ke,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const d = !Ke;
                              ut(), lt(d);
                            },
                            children: n === "zh-CN" ? `回复：${hn ? "仅 @" : Gn} ▾` : `Replies: ${hn ? "Mentions" : Gn} ▾`
                          }
                        ),
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${rs ? "ovs-composer-budget-local" : ""} ${rn ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "data-local-only": rs ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${za}` : `Guardrail & budget: ${za}`,
                            "aria-expanded": rn,
                            title: rs ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${p.runCostCapUsd.toFixed(2)} · 工程 ${za}）`,
                            onClick: () => {
                              const d = !rn;
                              ut(), Be(d);
                            },
                            children: [
                              "🛡 ",
                              za
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${vt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ts,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": vt,
                            title: bi,
                            onClick: () => {
                              if (!ts) return;
                              const d = !vt;
                              ut(), cn(d);
                            },
                            children: [
                              bi,
                              ts ? " ▾" : ""
                            ]
                          }
                        ),
                        Ia ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!Ia.turnTrace?.workerLinks?.length || !Ia.turnTrace?.orcaChatId) && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ct?.(Ia.messageId),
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
                              onClick: () => Qa("queue"),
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
                              onClick: () => Qa("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ e.jsx(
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
                        "aria-expanded": ke,
                        onClick: () => {
                          const d = !ke;
                          ut(), d && pa?.(), m(d);
                        },
                        children: [
                          "🖥 ",
                          ao.label,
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
                        "aria-expanded": ke,
                        onClick: () => {
                          const d = !ke;
                          ut(), d && pa?.(), m(d);
                        },
                        children: [
                          "👥 ",
                          O || G || ks,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: es ? es.title : Ba,
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Oa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-footer-status-text", children: es ? es.title : Oa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        Ge && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "ovs-media-lightbox-backdrop",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": Ge.alt,
            "data-testid": "intermediate-media-lightbox",
            onClick: () => it(null),
            children: /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "ovs-media-lightbox-dialog",
                onClick: (d) => d.stopPropagation(),
                children: [
                  /* @__PURE__ */ e.jsxs("header", { className: "ovs-media-lightbox-head", children: [
                    /* @__PURE__ */ e.jsx("strong", { children: Ge.alt }),
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-media-lightbox-actions", children: [
                      Ge.media && aa && (Ge.media.kind === "image" || Ge.media.kind === "video" || Ge.media.kind === "audio") && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "lightbox-add-timeline-btn",
                          onClick: () => {
                            aa(Ge.media), it(null);
                          },
                          children: "添加到时间轴"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "lightbox-close-btn",
                          "aria-label": "关闭预览",
                          onClick: () => it(null),
                          children: "关闭 (Esc)"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-media-lightbox-body", children: Ge.media?.kind === "video" ? /* @__PURE__ */ e.jsx(
                    "video",
                    {
                      src: Ge.src,
                      controls: !0,
                      autoPlay: !0,
                      playsInline: !0,
                      "aria-label": Ge.alt
                    }
                  ) : /* @__PURE__ */ e.jsx("img", { src: Ge.src, alt: Ge.alt }) })
                ]
              }
            )
          }
        )
      ]
    }
  );
}), Vr = [400, 1200, 2500], ds = Vr.length;
function zl(t) {
  switch (t) {
    case "missing_file":
      return "文件不存在";
    case "unauthorized":
      return "无权访问或符号链接被拦截";
    case "transcoding":
      return "代理转码中";
    case "decode_failed":
      return "媒体解码失败";
    case "expired":
      return "链接已过期";
    default:
      return "媒体加载失败";
  }
}
function Ll(t) {
  const s = (t.split(/[?#]/)[0] ?? t).split(/[\\/]/).filter(Boolean);
  return s[s.length - 1] ?? t;
}
const ui = 0.25, mi = 4, Hs = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], lr = [0.5, 1, 1.5, 2, 3], Hl = 960, Wl = 540, qr = 480, Kr = 270, dr = qr, ur = Kr, Gr = 4;
function Ul(t) {
  if (!t) return !0;
  if (t.domainMin[0] !== 0 || t.domainMin[1] !== 0 || t.domainMin[2] !== 0 || t.domainMax[0] !== 1 || t.domainMax[1] !== 1 || t.domainMax[2] !== 1)
    return !1;
  const n = t.size, s = Math.max(1, n - 1);
  let a = 0;
  for (let i = 0; i < n; i++)
    for (let r = 0; r < n; r++)
      for (let o = 0; o < n; o++)
        if (Math.abs((t.data[a++] ?? 0) - o / s) > 1e-4 || Math.abs((t.data[a++] ?? 0) - r / s) > 1e-4 || Math.abs((t.data[a++] ?? 0) - i / s) > 1e-4)
          return !1;
  return !0;
}
function Zl(t, n) {
  if (!t) return !0;
  for (const s of t.nodes)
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
            if (!Ul(a)) return !1;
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
function Vl(t, n, s = Gr) {
  const a = [], i = n + Math.max(0, s);
  for (const r of t)
    if (!(r.kind !== "video" && r.kind !== "audio" || !Yt(r)))
      for (const o of r.clips) {
        if (!o.enabled || o.mediaRef.kind === "missing" || o.mediaRef.kind === "image" || o.metadata?.storyboard === !0)
          continue;
        const l = xe(o.timelineStart);
        l > n && l <= i && a.push({
          pinId: `${r.id}:${o.id}`,
          uri: o.mediaRef.uri,
          kind: r.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, xe(o.sourceRange.startTime)),
          timelineStartSec: l
        });
      }
  return a.sort((r, o) => r.timelineStartSec - o.timelineStartSec), a;
}
function ql(t, n, s, a, i) {
  const r = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, o = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!r || !o) return !1;
  const l = Math.min(s / r, a / o), f = r * l, v = o * l, p = (s - f) / 2, h = (a - v) / 2;
  return i ? t.clearRect(0, 0, s, a) : (t.fillStyle = "#000", t.fillRect(0, 0, s, a)), t.drawImage(n, p, h, f, v), !0;
}
function Kl({
  subscribePlayhead: t,
  getPlayhead: n,
  fallbackPlayhead: s
}) {
  const a = c.useCallback((r) => () => {
  }, []), i = c.useSyncExternalStore(
    t ?? a,
    n ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: qa(t && n ? i : s) });
}
function mr(t) {
  if (!Number.isFinite(t)) return 1;
  const n = Math.max(ui, Math.min(mi, t));
  return Math.round(n * 100) / 100;
}
function hr(t, n) {
  if (n === "in")
    return Hs.find((a) => a > t + 1e-4) ?? mi;
  for (let s = Hs.length - 1; s >= 0; s -= 1) {
    const a = Hs[s];
    if (a < t - 1e-4)
      return a;
  }
  return ui;
}
function Gl(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Xl(t, n) {
  const s = us(t.rate), a = us(n);
  return s.num === a.num && s.den === a.den ? t.value : Ir(t, n, "nearest").value;
}
function pr(t, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Xl(n, a));
  return Ro(t, a).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Jl(t) {
  return !!(t.mediaRef.kind === "generated" && t.mediaRef.uri.startsWith("ovs://motion/") && (t.motion3D || t.mathExplainer || t.metadata?.commercialMotion || t.metadata?.programmaticMotion));
}
function fr(t, n) {
  const s = Math.max(0, xe(n)), a = t.tracks.filter(
    (l) => l.kind === "video" && Yt(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !i || l.solo), o = [];
  for (const l of r) {
    const f = l.clips.find((v) => {
      if (!v.enabled || Jl(v)) return !1;
      const p = s - xe(v.timelineStart);
      return p >= 0 && p < xe(v.sourceRange.duration);
    });
    f && o.push({
      track: l,
      clip: f,
      sourceOffset: s - xe(f.timelineStart)
    });
  }
  return o;
}
function Yl(t, n, s) {
  const a = s.filter((r) => !!(r && r.width === t && r.height === n));
  if (a.length === 0) return;
  const i = new Uint8ClampedArray(t * n * 4);
  for (const r of a) {
    const o = r.data;
    for (let l = 0; l < i.length; l += 4) {
      const f = o[l + 3] ?? 0;
      if (f === 0) continue;
      if (f === 255) {
        i[l] = o[l], i[l + 1] = o[l + 1], i[l + 2] = o[l + 2], i[l + 3] = 255;
        continue;
      }
      const v = f / 255, p = (i[l + 3] ?? 0) / 255, h = v + p * (1 - v);
      h <= 0 || (i[l] = Math.round((o[l] * v + i[l] * p * (1 - v)) / h), i[l + 1] = Math.round((o[l + 1] * v + i[l + 1] * p * (1 - v)) / h), i[l + 2] = Math.round((o[l + 2] * v + i[l + 2] * p * (1 - v)) / h), i[l + 3] = Math.round(h * 255));
    }
  }
  return { width: t, height: n, data: i };
}
function Xr(t) {
  return t === -1 / 0 ? 0 : t === void 0 || !Number.isFinite(t) ? 1 : t <= -120 ? 0 : Math.pow(10, t / 20);
}
function br(t, n) {
  const s = Math.max(0, xe(n)), a = t.filter(
    (l) => l.kind === "audio" && Yt(l)
  ), i = a.some((l) => l.solo), r = a.filter((l) => !l.muted && (!i || l.solo)), o = [];
  for (const l of r) {
    const f = typeof l.volumeDb == "number" ? l.volumeDb : typeof l.metadata?.volumeDb == "number" ? l.metadata.volumeDb : void 0, v = Xr(f), p = Math.max(0, Math.min(1, v));
    for (const h of l.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const g = xe(h.timelineStart), b = xe(h.sourceRange.duration), k = s - g;
      if (k < 0 || k >= b) continue;
      const N = xe(h.sourceRange.startTime) + Math.min(Math.max(0, b - 1e-3), Math.max(0, k));
      o.push({
        track: l,
        clip: h,
        sourceTimeSec: N,
        gain: v,
        elementVolume: p
      });
    }
  }
  return o;
}
function gr(t, n, s) {
  const a = Math.max(0, xe(s));
  let i = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !Yt(b))) {
      for (const k of b.clips) {
        if (!k.enabled) continue;
        const N = xe(k.timelineStart), C = N + Math.max(0.04, xe(k.sourceRange.duration));
        if (a >= N - 1e-4 && a <= C + 1e-4) {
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
  const r = xe(i.timelineStart), o = Math.max(0.04, xe(i.sourceRange.duration)), l = r + o;
  if (a < r - 1e-4 || a > l + 1e-4)
    return null;
  const f = t.tracks.find(
    (b) => b.clips.some((k) => k.id === i.id)
  ), v = f ? [...f.clips].sort(
    (b, k) => xe(b.timelineStart) - xe(k.timelineStart)
  ) : [], p = v.findIndex((b) => b.id === i.id), h = p > 0 ? v[p - 1] ?? null : null, g = p >= 0 && p < v.length - 1 ? v[p + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), N = a - r;
    if (N >= -1e-4 && N <= k + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, N / k)), I = Ri(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: C,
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
    const b = i.transitionOut, k = Math.max(0.04, Math.min(b.durationSec, o * 0.5)), N = l - k;
    if (a >= N - 1e-4 && a <= l + 1e-4) {
      const C = Math.max(0.02, Math.min(0.98, (a - N) / k)), I = Ri(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: C,
        displayNameZh: I.displayNameZh,
        displayNameEn: I.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: C,
          easing: b.easing,
          smoothness: b.params?.smoothness,
          strength: b.params?.strength,
          squaresX: b.params?.squaresX,
          squaresY: b.params?.squaresY,
          fromSeed: i.id,
          toSeed: g?.id,
          fadeToBlack: g === null
        }
      };
    }
  }
  return null;
}
function vr(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = Qo.safeParse(s.templateId);
  if (!a.success) return null;
  const i = ec(a.data), r = tc.safeParse({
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
function xr(t, n, s, a) {
  const i = Math.max(0, xe(s));
  let r = null, o = null;
  for (const v of t.tracks)
    if (!(v.kind !== "video" || !Yt(v))) {
      for (const p of v.clips) {
        if (!p.enabled) continue;
        const h = xe(p.timelineStart), g = Math.max(0.04, xe(p.sourceRange.duration)), b = h + g;
        if (i >= h - 1e-4 && i <= b + 1e-4) {
          const k = vr(p);
          if (k) {
            r = p, o = k;
            break;
          }
        }
      }
      if (r && o)
        break;
    }
  if (r && o) {
    const v = xe(r.timelineStart), p = Math.max(0, i - v), h = Math.min(o.params.durationSec, p);
    return {
      ...o,
      clipId: r.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (a)
    return null;
  const l = vr(n);
  if (!n || !l)
    return null;
  const f = Math.min(
    l.params.durationSec,
    Math.max(0.35, l.params.durationSec * 0.35)
  );
  return {
    ...l,
    clipId: n.id,
    mode: "audition",
    localTimeSec: f
  };
}
function yr(t) {
  const n = t?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = $o.safeParse(s.templateId);
  if (!a.success) return null;
  const i = nc(a.data), r = Eo.safeParse({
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
function kr(t, n, s, a) {
  const i = Math.max(0, xe(s));
  for (const o of t.tracks)
    if (!(o.kind !== "video" || !Yt(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.mathExplainer) continue;
        const f = xe(l.timelineStart), v = Math.max(0.04, xe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = $i(l.mathExplainer.templateId);
          return {
            clipId: l.id,
            scene: l.mathExplainer,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              l.mathExplainer.durationSec,
              Math.max(0, i - f)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const r = $i(n.mathExplainer.templateId);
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
function Nr(t, n, s, a) {
  const i = Math.max(0, xe(s));
  for (const o of t.tracks)
    if (!(o.kind !== "video" || !Yt(o)))
      for (const l of o.clips) {
        if (!l.enabled || !l.motion3D) continue;
        const f = xe(l.timelineStart), v = Math.max(0.04, xe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = Di(l.motion3D.presetId);
          return {
            clipId: l.id,
            scene: l.motion3D,
            titleZh: p.title,
            titleEn: p.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(l.motion3D.durationSec, Math.max(0, i - f))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const r = Di(n.motion3D.presetId);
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
function Cr(t, n, s, a) {
  const i = Math.max(0, xe(s));
  for (const o of t.tracks)
    if (!(o.kind !== "video" || !Yt(o)))
      for (const l of o.clips) {
        if (!l.enabled) continue;
        const f = xe(l.timelineStart), v = Math.max(0.04, xe(l.sourceRange.duration));
        if (i >= f - 1e-4 && i <= f + v + 1e-4) {
          const p = yr(l);
          if (p)
            return {
              clipId: l.id,
              ...p,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(p.params.durationSec, Math.max(0, i - f))
            };
        }
      }
  if (a) return null;
  const r = yr(n);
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
const vd = c.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: i,
  auditioning: r = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: f,
  resolveMediaPlaybackUrlDetail: v,
  onInvalidatePlaybackUrl: p,
  previewProxyStatusByUri: h,
  projectFilePath: g,
  luts: b,
  playhead: k,
  subscribePlayhead: N,
  getPlayhead: C,
  isPlaying: I,
  canUndo: F,
  canRedo: D,
  cursorsHidden: Z,
  splitCompareOpen: V,
  splitPositionPct: y,
  comparePatch: O,
  isExpanded: z = !1,
  onToggleExpand: B,
  onImportMedia: J,
  onOpenProject: S,
  onGenerateFirstShot: x,
  onTogglePlay: A,
  onUndo: w,
  onRedo: G,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: L,
  onChangeSplitPosition: T,
  onOpenEditingRoom: q,
  viralityReport: re = null,
  viralityOverlayOpen: ne,
  onToggleViralityOverlay: Q
}) {
  const te = i?.enabled && !a.tracks.some((u) => !Yt(u) && u.clips.some((_) => _.id === i.id)) ? i : null, [fe, K] = c.useState("16:9"), [be, Me] = c.useState(!1), [Ce, ve] = c.useState("fit"), [Re, Wt] = c.useState(1), [mn, Mn] = c.useState({
    x: 0,
    y: 0
  }), [pa, Pn] = c.useState(!1), [et, zn] = c.useState({ width: 0, height: 0 }), Qn = c.useRef(null), ea = c.useRef(null), jn = c.useRef(null), hn = c.useRef(null), Ln = c.useRef(null), pn = c.useRef(null), fn = c.useRef(null), ze = c.useRef(null), kt = c.useRef(null), mt = c.useRef(null), Qt = c.useRef(null), [Xe, Tn] = c.useState(!1), [Dt, Ra] = c.useState(!1), [en, fa] = c.useState({ status: "idle" }), [tn, bn] = c.useState(0), [$a, Ut] = c.useState(0), [nn, Nt] = c.useState({}), [Zt, We] = c.useState({}), [Ve, Vt] = c.useState({ clipId: "", uri: "", phase: "idle", attempt: 0 }), qe = c.useRef(null), Ft = c.useRef(0), Oe = c.useMemo(() => {
    const u = Object.entries(nn);
    if (u.length === 0) return l;
    const _ = { ...l ?? {} };
    for (const [W, ee] of u) {
      const le = l?.[W];
      le && le !== ee.baseUrl || (ee.url ? _[W] = ee.url : delete _[W]);
    }
    return _;
  }, [l, nn]), Ct = c.useRef({
    key: "",
    time: k
  }), ta = c.useCallback((u) => () => {
  }, []), bt = c.useCallback(() => {
    const u = C ? C() : k;
    if (!I) {
      const Ee = `paused:${u.value}:${u.rate}`;
      return Ct.current.key !== Ee && (Ct.current = { key: Ee, time: u }), Ct.current.time;
    }
    const _ = Math.max(0, xe(u)), W = fr(a, u).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), ee = br(a.tracks, u).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), le = pr(a.tracks, u, a.settings.fps).map((Ee) => Ee.id).join(","), $e = gr(a, te, u), Ie = !!(xr(a, te, u, !0) || Nr(a, te, u, !0) || kr(a, te, u, !0) || Cr(a, te, u, !0)), Ne = $e || Ie ? `dyn:${u.value}:${u.rate}` : `play:${W}|${ee}|${le}|${Math.floor(_)}`;
    return Ct.current.key !== Ne && (Ct.current = { key: Ne, time: u }), Ct.current.time;
  }, [C, k, I, a, te]), we = c.useSyncExternalStore(
    N ?? ta,
    bt,
    () => k
  ), _n = c.useRef(we);
  _n.current = C ? C() : k;
  const It = c.useRef(null), [na, gn] = c.useState(!1), [Ot, Ue] = c.useState(null), Je = c.useRef(!1), tt = c.useRef(null), ot = c.useRef(void 0), Bt = `${a.id}\0${g ?? ""}\0${a.activeTimelineId ?? ""}`, ba = c.useRef(Bt), [nt, ge] = c.useState(0), St = c.useRef(I);
  St.current = I;
  const ye = c.useRef(() => {
  }), ga = c.useRef(() => {
  }), an = c.useRef(!0), Rn = c.useRef(!0);
  ba.current !== Bt && (ba.current = Bt, Je.current = !1, It.current = null, tt.current = null, ot.current = void 0, Ct.current = { key: "", time: k });
  const at = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const u = Qn.current;
    if (!u) return;
    (() => {
      const ee = u.getBoundingClientRect();
      if (ee.width > 0 && ee.height > 0) {
        const le = Math.floor(ee.width), $e = Math.floor(ee.height);
        zn(
          (Ie) => Ie.width === le && Ie.height === $e ? Ie : { width: le, height: $e }
        );
      }
    })();
    let W = null;
    return typeof ResizeObserver < "u" && (W = new ResizeObserver((ee) => {
      const le = ee[0];
      if (!le) return;
      const $e = Math.floor(le.contentRect.width), Ie = Math.floor(le.contentRect.height);
      $e > 0 && Ie > 0 && zn(
        (Ne) => Ne.width === $e && Ne.height === Ie ? Ne : { width: $e, height: Ie }
      );
    }), W.observe(u)), () => {
      W?.disconnect();
    };
  }, []);
  const sn = c.useMemo(() => {
    if (et.width <= 0 || et.height <= 0) return null;
    const u = Gl(fe), _ = Math.max(1, et.width - 4), W = Math.max(1, et.height - 4), ee = Math.max(1, Math.floor(Math.min(_, W * u))), le = Math.max(1, Math.floor(ee / u));
    return { width: ee, height: le };
  }, [et.width, et.height, fe]), Hn = Ce === "fit" ? 1 : Re, qt = Ce === "custom" && Re > 1, Pt = c.useMemo(() => {
    if (!qt) return { maxX: 0, maxY: 0 };
    const u = sn?.width ?? dr, _ = sn?.height ?? ur, W = et.width > 0 ? et.width : u, ee = et.height > 0 ? et.height : _;
    return {
      maxX: Math.max(0, Math.round((u * Re - W) / 2)),
      maxY: Math.max(0, Math.round((_ * Re - ee) / 2))
    };
  }, [qt, sn, et.width, et.height, Re]), Wn = c.useCallback(
    (u, _) => ({
      x: Math.max(-Pt.maxX, Math.min(Pt.maxX, Math.round(u))),
      y: Math.max(-Pt.maxY, Math.min(Pt.maxY, Math.round(_)))
    }),
    [Pt.maxX, Pt.maxY]
  ), wt = c.useMemo(
    () => qt ? Wn(mn.x, mn.y) : { x: 0, y: 0 },
    [qt, Wn, mn.x, mn.y]
  ), $n = c.useCallback(() => {
    ve("fit"), Wt(1), Mn({ x: 0, y: 0 });
  }, []), En = c.useCallback((u) => {
    const _ = mr(u);
    ve("custom"), Wt(_), _ <= 1 && Mn({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const u = Qn.current;
    if (!u) return;
    const _ = (W) => {
      if (!(W.ctrlKey || W.metaKey)) return;
      W.preventDefault();
      const ee = W.deltaY < 0 ? 1.2 : 1 / 1.2;
      ve("custom"), Wt((le) => {
        const $e = mr(le * ee);
        return $e <= 1 && Mn({ x: 0, y: 0 }), $e;
      });
    };
    return u.addEventListener("wheel", _, { passive: !1 }), () => {
      u.removeEventListener("wheel", _);
    };
  }, []), c.useEffect(() => () => {
    kt.current?.(), kt.current = null;
  }, []);
  const Mt = c.useMemo(() => hs(b), [b]), Kt = c.useMemo(
    () => pr(
      a.tracks,
      we,
      a.settings.fps
    ),
    [a.tracks, we, a.settings.fps]
  ), Ae = c.useMemo(
    () => gr(a, te, we),
    [a, te, we]
  ), vn = Math.max(2, Kt.reduce((u, _) => u + _.text.split(/\r?\n/).length, 0)), xn = xe(we), va = (u) => u ? a.tracks.filter(Yt).flatMap((_) => _.clips).find((_) => _.id === u && _.enabled) : void 0, An = c.useMemo(
    () => fr(a, we),
    [a, we]
  ), aa = An[0]?.clip, ct = c.useMemo(
    () => r && !I ? [] : An.slice(1),
    [r, I, An]
  ), jt = c.useMemo(
    () => r && !I ? [] : br(a.tracks, we),
    [r, I, a.tracks, we]
  ), Tt = c.useMemo(
    () => Dt ? jt.map((u) => ({ ...u, elementVolume: 0 })) : jt,
    [jt, Dt]
  ), gt = qc(
    Tt,
    I,
    Oe,
    f,
    g,
    p,
    Bt
  ), H = r && !I ? te : aa, Ze = c.useMemo(
    () => H ? a.tracks.find((u) => u.clips.some((_) => _.id === H.id)) : void 0,
    [a.tracks, H]
  ), zt = c.useMemo(
    () => a.tracks.some((u) => u.kind === "audio" && Yt(u) && u.solo),
    [a.tracks]
  ), Un = Ze ? typeof Ze.volumeDb == "number" ? Ze.volumeDb : typeof Ze.metadata?.volumeDb == "number" ? Ze.metadata.volumeDb : void 0 : void 0, yn = Math.max(0, Math.min(1, Xr(Un))), rn = Dt || !Ze || Ze.muted || !Yt(Ze) || zt && !Ze.solo || yn <= 0, Be = !!H, Lt = !!(H && !To(H) && ct.length === 0), on = Ae?.blendOptions, Ke = H && (H.id === on?.fromSeed || H.id === on?.toSeed) ? on : void 0, lt = Ke ? va(H?.id === Ke.fromSeed ? Ke.toSeed : Ke.fromSeed) : void 0, vt = c.useMemo(
    () => a.nodeGraphs.find((u) => u.id === H?.nodeGraphId) ?? o,
    [a.nodeGraphs, H?.nodeGraphId, o]
  ), cn = H?.metadata?.storyboard === !0, ke = !!(!V && !Ke && Zl(vt, Mt) && (!H || !cn && H.mediaRef.kind !== "missing")), m = !V;
  an.current = ke, Rn.current = m;
  const M = ke ? Hl : qr, R = ke ? Wl : Kr, P = H?.mediaRef.uri, ae = P ? Oe?.[P] : void 0, se = c.useRef(Ve);
  se.current = Ve;
  const X = c.useCallback(() => {
    qe.current !== null && (clearTimeout(qe.current), qe.current = null), Ft.current += 1;
  }, []);
  c.useEffect(() => () => {
    X();
  }, [X]), c.useEffect(() => {
    X(), Je.current = !1, It.current = null, gn(!1), Ue(null), Nt({}), We({}), Vt({ clipId: "", uri: "", phase: "idle", attempt: 0 });
    for (const u of [
      jn.current,
      hn.current,
      Ln.current,
      pn.current
    ]) {
      const _ = u?.getContext("2d");
      u && _ && _.clearRect(0, 0, u.width, u.height);
    }
    Se.syncLookaheadPins([]);
  }, [Bt, X]);
  const me = c.useCallback(
    (u) => {
      se.current = u, Vt(u);
    },
    []
  ), Y = c.useRef({
    clipId: "",
    uri: "",
    url: void 0
  }), pe = c.useRef(null);
  c.useEffect(() => {
    X(), pe.current = null, Ue(null), me({ clipId: H?.id ?? "", uri: P ?? "", phase: "idle", attempt: 0 }), Y.current = {
      clipId: H?.id ?? "",
      uri: P ?? "",
      url: P ? l?.[P] : void 0
    };
  }, [H?.id, P, X, me]), c.useEffect(() => {
    const u = H?.id ?? "", _ = P ?? "", W = _ ? l?.[_] : void 0, ee = Y.current;
    if (ee.clipId !== u || ee.uri !== _) {
      Y.current = { clipId: u, uri: _, url: W };
      return;
    }
    if (W && W !== ee.url) {
      Y.current = { clipId: u, uri: _, url: W }, _ && (We((Ie) => {
        if (!Ie[_]) return Ie;
        const Ne = { ...Ie };
        return delete Ne[_], Ne;
      }), Nt((Ie) => {
        if (!(_ in Ie)) return Ie;
        const Ne = { ...Ie };
        return delete Ne[_], Ne;
      }));
      const le = pe.current;
      if (!!(le && le.clipId === u && le.uri === _ && le.gen === Ft.current && (le.resolvedUrl === void 0 || le.resolvedUrl === W))) {
        le?.resolvedUrl === W && (pe.current = null);
        return;
      }
      X(), pe.current = null, Ue(null), me({ clipId: u, uri: _, phase: "idle", attempt: 0 });
    }
  }, [H?.id, P, l, X, me]), ot.current !== H?.id && (ot.current && H?.id && H.mediaRef.kind !== "missing" && !cn ? tt.current = {
    clipId: H.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : tt.current = null, ot.current = H?.id), (!H || H.mediaRef.kind === "missing" || Ot === H.id) && (Je.current = !1);
  const _e = c.useCallback(
    async (u, _ = !0) => {
      if (p)
        return await p(u, { forceRefresh: _ });
      if (v)
        return await v(u, { forceRefresh: _ });
      if (f)
        try {
          const W = await f(u);
          return W ? { uri: u, playbackUrl: W } : { uri: u, playbackUrl: null, cause: "missing_file", message: "文件不存在" };
        } catch (W) {
          const ee = (W instanceof Error ? W.message : String(W ?? "")).toUpperCase(), le = ee.includes("UNAUTHORIZED") || ee.includes("SANDBOX_VIOLATION") || ee.includes("INVALID_FILE_PATH") ? "unauthorized" : ee.includes("ENOENT") ? "missing_file" : "decode_failed";
          return { uri: u, playbackUrl: null, cause: le, message: W instanceof Error ? W.message : String(W) };
        }
      return { uri: u, playbackUrl: null, cause: "unknown" };
    },
    [p, v, f]
  ), Ye = c.useCallback(
    (u, _, W, ee = "decode_failed") => {
      if (W >= ds) {
        pe.current = null, me({
          clipId: u.id,
          uri: _,
          phase: "failed",
          attempt: ds,
          cause: ee
        });
        return;
      }
      X();
      const le = Ft.current, $e = W + 1;
      me({
        clipId: u.id,
        uri: _,
        phase: "retrying",
        attempt: $e,
        cause: ee
      });
      const Ie = Vr[W];
      qe.current = setTimeout(() => {
        qe.current = null, Ft.current === le && (pe.current = { clipId: u.id, uri: _, gen: le }, _e(_, !0).then((Ne) => {
          if (Ft.current === le) {
            if (Ne.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(Ne.playbackUrl)) {
              pe.current?.gen === le && (pe.current.resolvedUrl = Ne.playbackUrl), p || Nt((Ee) => ({
                ...Ee,
                [_]: { url: Ne.playbackUrl, baseUrl: l?.[_] }
              })), Ue(null), Ut((Ee) => Ee + 1);
              return;
            }
            if (pe.current = null, Ne.cause === "transcoding") {
              We((Ee) => ({ ...Ee, [_]: !0 })), me({
                clipId: u.id,
                uri: _,
                phase: "idle",
                attempt: 0
              });
              return;
            }
            if (Ne.cause === "unauthorized") {
              me({
                clipId: u.id,
                uri: _,
                phase: "failed",
                attempt: $e,
                cause: "unauthorized"
              });
              return;
            }
            Ye(u, _, $e, Ne.cause ?? ee);
          }
        }));
      }, Ie);
    },
    [X, _e, p, l, me]
  ), Gt = c.useCallback(
    (u) => {
      gn(u), u && (X(), pe.current = null, Ue(null), me({ clipId: H?.id ?? "", uri: P ?? "", phase: "idle", attempt: 0 }), P && We((_) => {
        if (!_[P]) return _;
        const W = { ..._ };
        return delete W[P], W;
      }));
    },
    [X, H?.id, P, me]
  ), _t = c.useCallback(() => {
    St.current || ((an.current || Rn.current) && ye.current(), an.current || ga.current());
  }, []), Xt = c.useCallback(
    (u) => {
      if (!H?.id) return;
      const _ = u?.uri ?? H.mediaRef.uri, W = u?.url ?? ae;
      if (W && Se.evictByUrl(W), Ue(H.id), H.mediaRef.kind === "missing") return;
      if (!!!(p || v || f)) {
        me({ clipId: H.id, uri: _, phase: "idle", attempt: 0 });
        return;
      }
      if (!p && _ && Nt((Ie) => ({
        ...Ie,
        [_]: { url: null, baseUrl: l?.[_] }
      })), u?.cause === "unauthorized") {
        X(), pe.current = null, me({
          clipId: H.id,
          uri: _,
          phase: "failed",
          attempt: 0,
          cause: "unauthorized"
        });
        return;
      }
      const le = se.current;
      if (le.clipId === H.id && le.uri === _ && le.phase === "retrying" && qe.current !== null)
        return;
      pe.current = null;
      const $e = le.clipId === H.id && le.uri === _ ? le.attempt : 0;
      Ye(H, _, $e, u?.cause ?? "decode_failed");
    },
    [
      H,
      ae,
      p,
      v,
      f,
      l,
      X,
      Ye,
      me
    ]
  ), xt = c.useCallback(() => {
    if (!H || H.mediaRef.kind === "missing") return;
    const u = H.mediaRef.uri;
    X(), pe.current = null;
    const _ = Ft.current;
    ae && Se.evictByUrl(ae), Ue(null), me({ clipId: H.id, uri: u, phase: "retrying", attempt: 0 }), p || Nt((W) => ({
      ...W,
      [u]: { url: null, baseUrl: l?.[u] }
    })), _e(u, !0).then((W) => {
      Ft.current === _ && (W.playbackUrl && /^ovs-media:\/\/local\/[a-f0-9]+$/.test(W.playbackUrl) ? (p || Nt((ee) => ({
        ...ee,
        [u]: { url: W.playbackUrl, baseUrl: l?.[u] }
      })), Ue(null), me({ clipId: H.id, uri: u, phase: "idle", attempt: 0 }), Ut((ee) => ee + 1)) : W.cause === "transcoding" ? (We((ee) => ({ ...ee, [u]: !0 })), me({ clipId: H.id, uri: u, phase: "idle", attempt: 0 })) : (Ue(H.id), me({
        clipId: H.id,
        uri: u,
        phase: "failed",
        attempt: ds,
        cause: W.cause ?? "missing_file"
      })));
    });
  }, [
    H,
    ae,
    X,
    p,
    l,
    _e,
    me
  ]), st = c.useCallback(() => {
    at.current.getImageDataCallCount += 1;
  }, []), he = tr(
    H,
    H ? xn - xe(H.timelineStart) : 0,
    I,
    rn,
    M,
    R,
    Oe,
    f,
    g,
    Lt,
    {
      volume: yn,
      onAudioStatus: fa,
      retrySignal: tn,
      mediaReloadSignal: $a,
      suppressAutoResolve: !!(H?.id && Ve.clipId === H.id && Ve.phase !== "idle"),
      zeroCopy: ke,
      liveHandleRef: It,
      onReadyChange: Gt,
      onFrameAvailable: _t,
      onError: Xt,
      onGetImageDataCall: st
    }
  ), oe = gt.status === "error" ? gt : en.status === "error" ? en : gt.status === "blocked" ? gt : en.status === "blocked" ? en : { status: "idle" }, de = c.useCallback(() => {
    gt.retryAudioPlayback(), bn((u) => u + 1);
  }, [gt.retryAudioPlayback]), De = c.useCallback(() => {
    ge((u) => u + 1);
  }, []), Fe = Zc(
    m ? ct : [],
    I,
    Oe,
    f,
    g,
    m,
    De,
    _t,
    p,
    Bt
  ), je = Vc(
    m ? [] : ct,
    I,
    M,
    R,
    Oe,
    f,
    g,
    st,
    p,
    Bt
  ), Le = Ae?.transition.durationSec ?? 0, Qe = lt ? xe(lt.sourceRange.duration) : 0, kn = (lt?.id === Ke?.fromSeed ? Qe - Le : 0) + Le * (Ke?.progress ?? 0), xa = tr(
    lt?.id !== H?.id ? lt : null,
    kn,
    !1,
    !0,
    M,
    R,
    Oe,
    f,
    g,
    !1,
    {
      onGetImageDataCall: st
    }
  ), Dn = c.useMemo(() => ({
    ...H && !ke ? { [H.id]: he ?? Vs(H, M, R) } : {},
    ...lt && !ke ? { [lt.id]: xa ?? Vs(lt, M, R) } : {}
  }), [H, he, lt, xa, ke, M, R]), ht = ke ? !!(H && Ot !== H.id && (na || Je.current)) : !!(wr(H?.id, Dn, Ke) || cn), ya = ke ? ht ? "true" : void 0 : he ? "true" : void 0;
  c.useEffect(() => {
    const u = ke && !!It.current?.ready;
    I && Be && !ht && !u && H?.mediaRef.kind !== "missing" && (at.current.notReadyFlashCount += 1);
  }, [I, Be, ht, ke, H?.mediaRef.kind]);
  const sa = !!(P && (h?.[P] === "pending" || Zt[P]) && !ht), ka = !!(H && Ve.clipId === H.id && Ve.phase === "retrying"), Ea = c.useMemo(() => {
    if (!H || H.mediaRef.kind === "missing" || Ve.clipId !== H.id || Ve.phase !== "failed") return null;
    const u = Ve.cause ?? "decode_failed", _ = zl(u), W = Ll(H.mediaRef.uri);
    return {
      clipId: H.id,
      clipName: H.name,
      fileName: W,
      uri: H.mediaRef.uri,
      cause: u,
      causeLabelZh: _,
      messageZh: `素材「${H.name}」(${W}) 加载失败：${_}`
    };
  }, [H, Ve]);
  c.useEffect(() => {
    const u = /* @__PURE__ */ new Set();
    if (Oe) {
      const _ = [
        ...a.tracks,
        ...(a.timelines ?? []).flatMap((W) => W.tracks)
      ];
      for (const W of _)
        for (const ee of W.clips) {
          const le = Oe[ee.mediaRef.uri];
          le && u.add(le);
          for (const $e of ee.takes) {
            const Ie = Oe[$e.mediaRef.uri];
            Ie && u.add(Ie);
          }
        }
    }
    Se.pruneUnusedUrls(u);
  }, [a.tracks, a.timelines, Oe]);
  const Ge = c.useCallback(
    (u) => {
      if (!Oe) return;
      const _ = Vl(a.tracks, u, Gr), W = [];
      for (const ee of _) {
        const le = Oe[ee.uri];
        !le || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(le) || W.push({
          pinId: ee.pinId,
          url: le,
          kind: ee.kind,
          seekTimeSec: ee.sourceStartSec
        });
      }
      Se.syncLookaheadPins(W);
    },
    [a.tracks, Oe]
  );
  c.useEffect(() => {
    Ge(xn);
  }, [Ge, xn]);
  const it = c.useMemo(
    () => xr(
      a,
      te,
      we,
      I
    ),
    [a, te, we, I]
  ), Jt = c.useMemo(
    () => Nr(a, te, we, I),
    [a, te, we, I]
  ), Rt = c.useMemo(
    () => kr(
      a,
      te,
      we,
      I
    ),
    [a, te, we, I]
  ), ln = c.useMemo(
    () => Cr(
      a,
      te,
      we,
      I
    ),
    [a, te, we, I]
  ), Nn = c.useMemo(() => {
    if (!V || !o)
      return null;
    const u = O ?? {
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
      const _ = _o(a, {
        ...u,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: _.nodeGraphs.find((ee) => ee.id === o.id) ?? _.nodeGraphs[0] ?? o,
        luts: hs(_.luts),
        label: u.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Mt,
        label: u.summaryZh ?? "Bot 新方案"
      };
    }
  }, [V, o, O, a, Mt]);
  c.useEffect(() => {
    if (ke) {
      Tn(!1), fn.current?.dispose(), ze.current?.dispose(), fn.current = null, ze.current = null;
      return;
    }
    let u = !1;
    Tn(!1);
    const _ = Oi(), W = Oi();
    return fn.current = _, ze.current = W, Promise.all([
      _.initialize(jn.current),
      W.initialize(pn.current)
    ]).then(() => {
      u || Tn(!0);
    }), () => {
      u = !0, _.dispose(), W.dispose(), fn.current = null, ze.current = null;
    };
  }, [ke]);
  const Fn = c.useCallback(() => {
    if (typeof window > "u") return;
    const u = Se.getStats(), _ = {
      zeroCopyDrawCount: at.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: at.current.rgbaFallbackDrawCount,
      getImageDataCallCount: at.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: at.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: at.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...at.current.cutTransitionLatenciesMs],
      poolHits: u.hits,
      poolMisses: u.misses,
      videoPoolSize: u.videoPoolSize,
      audioPoolSize: u.audioPoolSize,
      canvasWidth: M,
      canvasHeight: R,
      zeroCopyActive: ke
    };
    window.__OVS_PREVIEW_PERF__ = _;
  }, [M, R, ke]), ia = c.useCallback(() => {
    if (ke && H) {
      const u = jn.current, _ = It.current;
      if (u && _ && _.ready && (_.kind === "image" || _.element.readyState >= 2 && !_.element.seeking)) {
        const ee = u.getContext("2d");
        if (ee && ql(ee, _.element, M, R, Lt) && (Je.current = !0, at.current.zeroCopyDrawCount += 1, tt.current && tt.current.clipId === H.id)) {
          const le = typeof performance < "u" ? performance.now() : Date.now();
          at.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, le - tt.current.startMs).toFixed(2))
          ), tt.current = null;
        }
      }
    }
    if (m) {
      const u = hn.current;
      if (u) {
        const _ = u.getContext("2d");
        if (_) {
          _.clearRect(0, 0, M, R);
          const W = Fe.current;
          if (W.length > 0) {
            let ee = !1;
            for (const le of W) {
              if (!(le.ready && (le.kind === "image" || le.element.readyState >= 2 && !le.element.seeking))) continue;
              const Ie = le.kind === "video" ? le.element.videoWidth : le.element.naturalWidth, Ne = le.kind === "video" ? le.element.videoHeight : le.element.naturalHeight;
              if (!Ie || !Ne) continue;
              const Ee = Math.min(M / Ie, R / Ne), yt = Ie * Ee, pt = Ne * Ee;
              _.drawImage(
                le.element,
                (M - yt) / 2,
                (R - pt) / 2,
                yt,
                pt
              ), ee = !0;
            }
            ee && (at.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    Fn();
  }, [
    ke,
    m,
    H,
    M,
    R,
    Lt,
    Fn
  ]);
  ye.current = ia, c.useEffect(() => {
    if (!ke && !m) {
      Fn();
      return;
    }
    ia();
  }, [
    ke,
    m,
    na,
    nt,
    ct,
    H?.id,
    we,
    ia,
    Fn
  ]), c.useEffect(() => {
    if (!I || !ke && !m) return;
    let u = !1, _ = 0, W = 0;
    const ee = (le) => {
      u || (ia(), le - W >= 250 && (W = le, Ge(xe(_n.current))), _ = requestAnimationFrame(ee));
    };
    return _ = requestAnimationFrame(ee), () => {
      u = !0, cancelAnimationFrame(_);
    };
  }, [I, ke, m, ia, Ge]);
  const dt = c.useCallback(() => {
    ke || !Xe || !vt || !ht || !Fi(vt)?.ok || (Bi({
      graph: vt,
      luts: Mt,
      activeClip: H ?? null,
      width: M,
      height: R,
      renderer: fn.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: Dn
    }), at.current.rgbaFallbackDrawCount += 1, V && Nn && pn.current && (ze.current?.attachFallbackCanvas(pn.current), Fi(Nn.graph)?.ok && Bi({
      graph: Nn.graph,
      luts: Nn.luts,
      activeClip: H ?? null,
      width: M,
      height: R,
      renderer: ze.current ?? void 0,
      transitionBlend: Ke,
      decodedFrames: Dn
    })), Fn());
  }, [
    ke,
    Xe,
    ht,
    vt,
    Mt,
    H,
    Dn,
    we,
    M,
    R,
    V,
    Nn,
    Ke,
    Fn
  ]);
  ga.current = dt, c.useEffect(() => {
    dt();
  }, [dt]), c.useEffect(() => {
    if (m) return;
    const u = hn.current;
    if (!u) return;
    const _ = u.getContext("2d");
    if (!_) return;
    if (ct.length === 0) {
      _.clearRect(0, 0, M, R);
      return;
    }
    const W = ct.map(($e) => je[$e.clip.id]), ee = Yl(M, R, W);
    if (_.clearRect(0, 0, M, R), !ee) return;
    const le = typeof _.createImageData == "function" ? _.createImageData(M, R) : new ImageData(M, R);
    le.data.set(ee.data), _.putImageData(le, 0, 0);
  }, [m, ct, je, M, R]), c.useEffect(() => {
    const u = Ln.current;
    if (!u) return;
    const _ = u.getContext("2d");
    if (!_) return;
    if (Rt) {
      const ee = Go({
        scene: Rt.scene,
        timeSec: Rt.localTimeSec,
        width: M,
        height: R
      });
      cs(_, ee);
      return;
    }
    if (Jt) {
      const ee = Xo({
        scene: Jt.scene,
        timeSec: Jt.localTimeSec,
        width: M,
        height: R
      });
      cs(_, ee);
      return;
    }
    if (ln) {
      const ee = Jo({
        templateId: ln.templateId,
        timeSec: ln.localTimeSec,
        params: ln.params,
        width: M,
        height: R
      });
      cs(_, ee);
      return;
    }
    if (!it) {
      _.clearRect(0, 0, M, R);
      return;
    }
    const W = Yo({
      templateId: it.templateId,
      timeSec: it.localTimeSec,
      params: it.params,
      width: M,
      height: R
    });
    cs(_, W);
  }, [Rt, Jt, ln, it, M, R]);
  const Ka = (u) => {
    const _ = ea.current;
    if (!_) return;
    const W = _.getBoundingClientRect();
    if (W.width <= 0) return;
    const ee = Math.round(
      Math.max(0, Math.min(100, (u - W.left) / W.width * 100))
    );
    T(ee);
  }, Zn = (u) => {
    if (u.stopPropagation(), u.preventDefault(), Qt.current = u.pointerId, Me(!0), typeof u.currentTarget.setPointerCapture == "function")
      try {
        u.currentTarget.setPointerCapture(u.pointerId);
      } catch {
      }
    Ka(u.clientX);
  }, Aa = (u) => {
    be && (Qt.current !== null && typeof u.pointerId == "number" && u.pointerId !== Qt.current || (u.stopPropagation(), Ka(u.clientX)));
  }, Na = (u) => {
    if (be && !(Qt.current !== null && typeof u.pointerId == "number" && u.pointerId !== Qt.current) && (u.stopPropagation(), Qt.current = null, Me(!1), typeof u.currentTarget.releasePointerCapture == "function"))
      try {
        u.currentTarget.releasePointerCapture(u.pointerId);
      } catch {
      }
  }, Vn = (u) => {
    if (!qt || typeof u.button == "number" && u.button !== 0 || u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]'))
      return;
    u.preventDefault(), kt.current?.(), kt.current = null;
    const _ = u.currentTarget, W = u.pointerId;
    if (mt.current = W, typeof _.setPointerCapture == "function")
      try {
        _.setPointerCapture(W);
      } catch {
      }
    const ee = u.clientX, le = u.clientY, $e = wt.x, Ie = wt.y, Ne = (pt) => {
      const Bn = pt;
      if (mt.current !== null && typeof Bn.pointerId == "number" && Bn.pointerId !== mt.current || !Number.isFinite(Bn.clientX) || !Number.isFinite(Bn.clientY))
        return;
      const Cn = Bn.clientX - ee, oa = Bn.clientY - le;
      Mn(Wn($e + Cn, Ie + oa));
    }, Ee = () => {
      if (mt.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ne), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), window.removeEventListener("blur", yt)), typeof _.releasePointerCapture == "function")
        try {
          _.releasePointerCapture(W);
        } catch {
        }
    }, yt = (pt) => {
      pt.type !== "blur" && mt.current !== null && typeof pt.pointerId == "number" && pt.pointerId !== mt.current || (kt.current = null, Ee(), Pn(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ne), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt), window.addEventListener("blur", yt)), kt.current = Ee, Pn(!0);
  }, On = Math.max(0, Math.min(100, y)), Da = Mr(a).length, Ga = Ce === "custom" && lr.some((u) => Math.abs(u - Re) < 1e-4), Xa = Ce === "fit" ? "fit" : String(Re), [qn, Ca] = c.useState(!1), [Ja, $t] = c.useState(!1), ra = ne ?? Ja, Ya = I === !0 && !qn && !ra, Fa = () => {
    Q ? Q() : $t((u) => !u);
  }, Kn = {
    ...sn ? {
      width: `${sn.width}px`,
      height: `${sn.height}px`
    } : {},
    ...Ce === "custom" ? {
      transform: `translate3d(${wt.x}px, ${wt.y}px, 0) scale(${Hn})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: te?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": n === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": n === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: n === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: Ce === "custom" && Re <= ui,
                  onClick: () => En(hr(Hn, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Xa,
                  onChange: (u) => {
                    const _ = u.target.value;
                    _ === "fit" ? $n() : En(Number(_));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    Ce === "custom" && !Ga && /* @__PURE__ */ e.jsxs("option", { value: String(Re), children: [
                      Math.round(Re * 100),
                      "%"
                    ] }),
                    lr.map((u) => /* @__PURE__ */ e.jsxs("option", { value: String(u), children: [
                      Math.round(u * 100),
                      "%"
                    ] }, u))
                  ]
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: n === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: Ce === "custom" && Re >= mi,
                  onClick: () => En(hr(Hn, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${Ce === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: $n,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${V ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": V,
                onClick: L,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !Z,
                onClick: E,
                children: Z ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": z,
                title: z ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => B?.(),
                children: z ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Da && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => J?.(),
            children: [
              "含未绑定占位分镜 (",
              Da,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: Qn,
              className: `aio-viewport-stage-box ${qt ? "aio-viewport-pannable" : ""} ${pa ? "aio-viewport-panning" : ""} ${Ya ? "aio-viewport-stage-playing-clean" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-layer-mask-pill aio-virality-pill ${ra ? "aio-layer-mask-pill-active" : ""}`,
                    "data-testid": "preview-virality-overlay-toggle",
                    "aria-pressed": ra,
                    style: { position: "absolute", top: 10, right: 10, zIndex: 7 },
                    onPointerDown: (u) => u.stopPropagation(),
                    onDoubleClick: (u) => u.stopPropagation(),
                    onClick: (u) => {
                      u.stopPropagation(), Fa();
                    },
                    children: n === "zh-CN" ? "热力/安全区" : "Heatmap/Safe"
                  }
                ),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: ea,
                    className: `aio-viewport-frame aio-aspect-${fe.replace(":", "-")}`,
                    "data-testid": "preview-viewport-frame",
                    "data-preview-zoom-mode": Ce,
                    "data-preview-zoom-scale": Hn.toFixed(2),
                    "data-preview-pan-x": String(wt.x),
                    "data-preview-pan-y": String(wt.y),
                    style: Kn,
                    onDragOver: (u) => {
                      !Be && J && u.dataTransfer.types.includes("Files") && u.preventDefault();
                    },
                    onDrop: (u) => {
                      !Be && J && u.dataTransfer.files.length && (u.preventDefault(), J(Array.from(u.dataTransfer.files)));
                    },
                    onPointerDown: Vn,
                    onDoubleClick: (u) => {
                      u.target instanceof Element && u.target.closest('[data-testid="split-compare-divider"]') || $n();
                    },
                    children: [
                      !Be && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary",
                              "data-testid": "blank-import-media",
                              disabled: !J,
                              onClick: () => J?.(),
                              children: "+ 导入本地素材"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: x, children: "AI 生成首镜" }),
                          S && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                      ] }),
                      Be && !ht && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: H?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : sa ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                        "素材未就绪或待解码 · ",
                        /* @__PURE__ */ e.jsx("span", { "data-testid": "preview-proxy-pending-status", children: "正在生成预览代理…" })
                      ] }) : ka ? "素材未就绪或待解码 · 正在重新加载素材…" : "素材未就绪或待解码" }),
                      /* @__PURE__ */ e.jsx(
                        "canvas",
                        {
                          ref: jn,
                          width: M,
                          height: R,
                          className: "aio-preview-canvas",
                          "data-testid": "compositor-preview-canvas",
                          "data-storyboard": H?.metadata?.storyboard === !0 ? H.name : void 0,
                          "data-decoded-media": ya,
                          "data-active-transition-preset": Ae?.transition.presetId ?? "",
                          hidden: !ht,
                          "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                        },
                        ke ? "zero-copy-2d" : "rgba-compositor"
                      ),
                      /* @__PURE__ */ e.jsx(
                        "canvas",
                        {
                          ref: hn,
                          width: M,
                          height: R,
                          className: "aio-preview-video-overlay-canvas",
                          "data-testid": "preview-video-overlay-canvas",
                          "data-overlay-count": ct.length,
                          "data-overlay-clip-ids": ct.map((u) => u.clip.id).join(","),
                          hidden: !Be || ct.length === 0,
                          "aria-hidden": "true"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "canvas",
                        {
                          ref: Ln,
                          width: M,
                          height: R,
                          className: "aio-preview-motion-canvas",
                          "data-testid": "preview-motion-overlay-canvas",
                          "data-motion-template": it?.templateId ?? "",
                          "data-motion-window-mode": it?.mode ?? "",
                          hidden: !Be,
                          "aria-hidden": "true"
                        }
                      ),
                      Be && Ae && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill",
                          "data-testid": "preview-live-transition-badge",
                          children: n === "zh-CN" ? `转场 · ${Ae.displayNameZh} ${Math.round(Ae.progress * 100)}%` : `Transition · ${Ae.displayNameEn} ${Math.round(Ae.progress * 100)}%`
                        }
                      ),
                      Be && !Ae && Rt && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-math-explainer-badge",
                          children: n === "zh-CN" ? `公式动效 · ${Rt.titleZh}` : `Math Motion · ${Rt.titleEn}`
                        }
                      ),
                      Be && !Ae && !Rt && Jt && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-3d-badge",
                          children: n === "zh-CN" ? `3D · ${Jt.titleZh}` : `3D · ${Jt.titleEn}`
                        }
                      ),
                      Be && !Ae && !Rt && !Jt && ln && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-programmatic-badge",
                          children: n === "zh-CN" ? `编程动效 · ${ln.titleZh}` : `Motion Canvas · ${ln.titleEn}`
                        }
                      ),
                      Be && !Ae && !Rt && !Jt && !ln && it && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-transition-pill aio-preview-motion-pill",
                          "data-testid": "preview-live-motion-badge",
                          children: n === "zh-CN" ? `动效 · ${it.nameZh}` : `Motion · ${it.nameEn}`
                        }
                      ),
                      Be && Kt.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-preview-subtitle-overlay",
                          "data-testid": "preview-subtitle-overlay",
                          "aria-live": "polite",
                          children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: vn > 2 ? {
                            WebkitLineClamp: vn,
                            fontSize: `${10.5 / vn}cqh`
                          } : void 0, children: Kt.map((u, _) => /* @__PURE__ */ e.jsxs(
                            "span",
                            {
                              className: "aio-preview-subtitle-line",
                              style: { whiteSpace: "pre-line", color: u.style && /^#[0-9a-f]{6}$/i.test(u.style.color) ? u.style.color : void 0 },
                              "data-testid": `preview-subtitle-cue-${u.id}`,
                              children: [
                                _ > 0 && /* @__PURE__ */ e.jsx("br", {}),
                                u.text
                              ]
                            },
                            u.id
                          )) })
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-preview-top-left-pills",
                          "data-testid": "preview-top-left-pills",
                          children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `aio-layer-mask-pill ${qn ? "aio-layer-mask-pill-active" : ""}`,
                                "data-testid": "preview-layer-mask-toggle",
                                "aria-pressed": qn,
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), Ca((_) => !_);
                                },
                                children: n === "zh-CN" ? "分层/遮罩" : "Layers/Mask"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "aio-layer-mask-pill aio-editing-room-pill",
                                "data-testid": "preview-editing-room-btn",
                                onPointerDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onClick: (u) => {
                                  u.stopPropagation(), q?.();
                                },
                                children: n === "zh-CN" ? "局部改片" : "Editing Room"
                              }
                            )
                          ]
                        }
                      ),
                      qn && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-layer-mask-overlay",
                          "data-testid": "preview-layer-mask-overlay",
                          "aria-hidden": "true",
                          children: /* @__PURE__ */ e.jsx("span", { className: "aio-layer-mask-badge", children: n === "zh-CN" ? `图层/遮罩叠层 · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length} 项` : `Layers/Mask · ${(a.assetReferences ?? []).filter((u) => u.metadata?.layerRole || u.metadata?.maskJsonPath).length}` })
                        }
                      ),
                      ra && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          "data-testid": "preview-virality-overlay",
                          "aria-hidden": "true",
                          style: {
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            zIndex: 6
                          },
                          children: [
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  background: re?.attentionHeatmap?.peakHotspots?.length ? `radial-gradient(circle at ${Math.round(re.attentionHeatmap.peakHotspots[0].xNorm * 100)}% ${Math.round(re.attentionHeatmap.peakHotspots[0].yNorm * 100)}%, rgba(239, 68, 68, 0.30), rgba(245, 158, 11, 0.18) 32%, rgba(56, 189, 248, 0.10) 64%, transparent 86%)` : "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.12) 45%, transparent 78%)"
                                }
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  top: 0,
                                  left: 0,
                                  right: 0,
                                  height: "11%",
                                  borderBottom: "1.5px dashed rgba(251, 191, 36, 0.72)",
                                  background: "rgba(251, 191, 36, 0.06)"
                                }
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  left: "82%",
                                  right: 0,
                                  top: "42%",
                                  bottom: "12%",
                                  border: "1.5px dashed rgba(248, 113, 113, 0.85)",
                                  background: "rgba(239, 68, 68, 0.14)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: "#fecaca"
                                },
                                children: n === "zh-CN" ? "交互禁区" : "UI Rail"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  left: 0,
                                  right: 0,
                                  bottom: 0,
                                  height: "20%",
                                  borderTop: "1.5px dashed rgba(248, 113, 113, 0.85)",
                                  background: "rgba(239, 68, 68, 0.12)",
                                  display: "flex",
                                  alignItems: "flex-end",
                                  justifyContent: "flex-end",
                                  padding: "4px 8px",
                                  fontSize: 10,
                                  fontWeight: 700,
                                  color: "#fecaca"
                                },
                                children: re?.dualBrainGate ? `${re.dualBrainGate.releaseVerdict} · Hook ${re.hookScore ?? 0}` : n === "zh-CN" ? "底部文案/安全区" : "Safe-Zone Bottom"
                              }
                            )
                          ]
                        }
                      ),
                      Be && V && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-split-compare-overlay",
                          "data-testid": "split-compare-overlay",
                          children: [
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-split-after-clip",
                                style: { clipPath: `inset(0 0 0 ${On}%)` },
                                children: /* @__PURE__ */ e.jsx(
                                  "canvas",
                                  {
                                    ref: pn,
                                    width: dr,
                                    height: ur,
                                    className: "aio-preview-canvas aio-preview-canvas-after",
                                    "data-testid": "split-compare-after-canvas",
                                    hidden: !ht
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: n === "zh-CN" ? "修改前" : "Before" }),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: n === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-split-divider",
                                "data-testid": "split-compare-divider",
                                role: "separator",
                                "aria-orientation": "vertical",
                                "aria-label": n === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                                "aria-valuemin": 0,
                                "aria-valuemax": 100,
                                "aria-valuenow": On,
                                tabIndex: 0,
                                style: { left: `${On}%` },
                                onMouseDown: (u) => u.stopPropagation(),
                                onDoubleClick: (u) => u.stopPropagation(),
                                onPointerDown: Zn,
                                onPointerMove: Aa,
                                onPointerUp: Na,
                                onPointerCancel: Na,
                                onKeyDown: (u) => {
                                  u.key === "ArrowLeft" ? (u.preventDefault(), T(Math.max(0, On - 5))) : u.key === "ArrowRight" && (u.preventDefault(), T(Math.min(100, On + 5)));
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
              ]
            }
          ),
          Be && V && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: On,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (u) => T(Number(u.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              On,
              "%）"
            ] })
          ] })
        ] }),
        ka && !Ea && /* @__PURE__ */ e.jsx(
          "div",
          {
            role: "status",
            "data-testid": "preview-media-recovering-banner",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              background: "rgba(56, 189, 248, 0.14)",
              color: "#7dd3fc"
            },
            children: /* @__PURE__ */ e.jsxs("span", { children: [
              "正在重新加载素材…（第 ",
              Math.max(1, Ve.attempt),
              "/",
              ds,
              " 次）"
            ] })
          }
        ),
        Ea && /* @__PURE__ */ e.jsxs(
          "div",
          {
            role: "alert",
            "data-testid": "preview-video-error-banner",
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 6,
              fontSize: 12,
              background: "rgba(248, 113, 113, 0.15)",
              color: "#f87171"
            },
            children: [
              /* @__PURE__ */ e.jsx("span", { children: Ea.messageZh }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-reload-media-btn",
                  onClick: xt,
                  children: "重新加载素材"
                }
              )
            ]
          }
        ),
        !Dt && (oe.status === "blocked" || oe.status === "error") && /* @__PURE__ */ e.jsxs(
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
              background: oe.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: oe.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ e.jsx("span", { children: oe.message ?? (oe.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: de,
                  children: oe.status === "blocked" ? "启用音频" : "重试音频"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !F,
                title: "撤销 (Cmd+Z)",
                onClick: w,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !D,
                title: "重做 (Cmd+Shift+Z)",
                onClick: G,
                children: n === "zh-CN" ? "重做" : "Redo"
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
                onClick: A,
                children: I ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Dt ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Dt,
                "aria-label": Dt ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: Dt ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => Ra((u) => !u),
                children: Dt ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ e.jsx(
              Kl,
              {
                subscribePlayhead: N,
                getPlayhead: C,
                fallbackPlayhead: we
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((u) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${fe === u ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${u}`,
              onClick: () => K(u),
              children: u
            },
            u
          )) })
        ] })
      ]
    }
  );
}), Ql = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function xd({ project: t, clip: n, queueAvailable: s, ready: a, quote: i, run: r, adopt: o, audition: l, openSettings: f, focusPrompt: v }) {
  const [p, h] = c.useState(!1), [g, b] = c.useState([]), [k, N] = c.useState(""), C = c.useRef(null);
  c.useEffect(() => {
    v && C.current?.focus();
  }, [v]);
  const [I, F] = c.useState(5), [D, Z] = c.useState("480p"), [V, y] = c.useState("16:9"), [O, z] = c.useState(!1), [B, J] = c.useState({}), [S, x] = c.useState(), [A, w] = c.useState(!1), [G, E] = c.useState(), L = t.modelPoolConfig ?? Ao, T = c.useMemo(() => Do(L.customFalEndpoints).filter((K) => K.modality === "video" && L.enabledModelIds.includes(K.modelId)), [L]), q = n?.id ?? "new-shot", re = c.useMemo(() => {
    const K = g.filter((Me) => T.some((Ce) => Ce.modelId === Me)), be = (Me) => B[Me]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: q,
      prompt: k.trim(),
      endpointIds: (K.length ? K : T.slice(0, 1).map((Me) => Me.modelId)).slice(0, p ? 3 : 1),
      dispatchMode: p ? "multi_model" : "single",
      durationSec: I,
      resolution: D,
      aspectRatio: V,
      audio: O,
      startImageUrl: B.startImageUrl?.trim() || void 0,
      endImageUrl: B.endImageUrl?.trim() || void 0,
      videoUrl: B.videoUrl?.trim() || void 0,
      referenceImageUrls: be("referenceImageUrls"),
      referenceVideoUrls: be("referenceVideoUrls"),
      referenceAudioUrls: be("referenceAudioUrls")
    };
  }, [k, T, g, p, q, t.id, I, D, V, O, B]);
  c.useEffect(() => {
    if (!s || !a || !i || !re.prompt || !re.endpointIds.length || !re.durationSec || re.durationSec < 2 || re.durationSec > 45) return;
    let K = !0;
    const be = setTimeout(() => {
      i(re).then((Me) => {
        K && x({ request: re, quote: Me });
      }).catch(() => {
        K && x({ request: re, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(be);
    };
  }, [s, a, i, re, t.costLedger, t.budgetGuard]);
  const ne = S?.request === re ? S.quote : void 0, Q = ne?.ok ? ne.reservedCostUsd : ne?.estimatedCostUsd, te = t.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((be) => be.takes.filter((Me) => Me.mediaRef.metadata?.gatewayProviderId === "fal").map((Me) => ({ carrier: be, take: Me })))), fe = async () => {
    if (!(A || !ne?.ok)) {
      w(!0), E(void 0);
      try {
        E(await r({ ...re, confirmedMaxCostUsd: ne.reservedCostUsd }));
      } catch {
        E({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: C, value: k, maxLength: 4e3, disabled: A, onChange: (K) => N(K.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: A, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: p, onChange: (K) => h(K.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: p,
            value: p ? [...re.endpointIds] : re.endpointIds[0] ?? "",
            onChange: (K) => b(Array.from(K.target.selectedOptions, (be) => be.value).slice(0, 3)),
            children: [
              !T.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              T.map((K) => /* @__PURE__ */ e.jsx("option", { value: K.modelId, children: K.displayName }, K.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: I, onChange: (K) => F(Number(K.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (K) => Z(Ei.parse(K.target.value)), children: Ei.options.map((K) => /* @__PURE__ */ e.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: V, onChange: (K) => y(Ai.parse(K.target.value)), children: Ai.options.map((K) => /* @__PURE__ */ e.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: O, onChange: (K) => z(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ql.map(([K, be]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          be,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: B[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : ("https:"+"//"),
              onChange: (Me) => J({ ...B, [K]: Me.target.value })
            }
          )
        ] }, K))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        Q !== void 0 && `预占 $${Q.toFixed(2)} · `,
        ne?.ok ? "预算充足" : ne?.messageZh ?? "填写生成参数后显示预算与费用。",
        ne?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void fe(), disabled: !ne?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (A || G) && /* @__PURE__ */ e.jsx("p", { role: "status", children: A ? "正在生成并下载候选镜头…" : G?.messageZh }),
    G?.lanes?.filter((K) => !K.ok).map((K) => /* @__PURE__ */ e.jsxs("small", { children: [
      K.endpointId,
      "：",
      K.errorMessage ?? "生成失败"
    ] }, K.endpointId)),
    te.map(({ carrier: K, take: be }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: be.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(K.id, be.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => o(be.id), children: "采用到主轨 V1" })
    ] }, be.id))
  ] });
}
export {
  pd as A,
  ud as B,
  xd as F,
  el as G,
  fd as M,
  yl as N,
  vd as P,
  rd as S,
  Sl as V,
  od as a,
  Ms as b,
  al as c,
  dd as d,
  ac as e,
  nl as f,
  hs as g,
  cd as h,
  Pi as i,
  $s as j,
  md as k,
  Se as l,
  ld as m,
  $r as n,
  gd as o,
  sd as p,
  hd as q,
  Bi as r,
  bd as s,
  rc as t,
  id as u,
  Ys as v,
  Il as w,
  gr as x,
  vr as y
};
