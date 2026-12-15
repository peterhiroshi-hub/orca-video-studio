/* Bundled offline from IcestoneTech/video-studio-core@2fae202eb28e354f46c483d01b07a3c4f75d9f9a (@ovs/workbench-ui) */
import { a1 as ca, J as Le, a2 as Ma, E as La, u as ln, z as dn, i as At, K as $s, B as ya, a3 as cn, a4 as un, a5 as mn, a6 as pn, h as es, a7 as ea, a8 as Qt, a9 as ts, aa as as, ab as hn, ac as Fs, ad as ss, ae as bn, BROADCAST_MENTION_ALIASES as fn, af as xn, ag as Ds, ah as vn, ai as gn, I as Ut, N as ns, aj as Nn, ak as yn, al as jn, getMathExplainerTemplate as ja, e as kn, d as Cn, MATH_EXPLAINER_TEMPLATES as is, am as wn, D as Sn, an as In, ao as Mn, ap as _n, aq as Za, ar as En, as as _a, at as Rs, au as Tn, av as $n, aw as Fn, ax as As, ay as Os, az as Dn, aA as Rn, aB as An, aC as On, aD as fa, H as os, k as rs } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Pn, a as zn, e as Ps, N as Ln, r as Ea, C as Bn, b as Ta, W as Hn, p as Wn, d as Un, g as zs, f as Vn, h as Zn, i as xa, j as Kn, k as Gn, l as qn, m as ka, n as Ls, o as $a, M as ls, P as ds } from "./ovs-engines.js";
const Xn = Pn();
function ua(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Xn])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function cs(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Ps(t) };
  } catch (a) {
    return a instanceof Ln ? {
      ok: !1,
      errorCode: a.code,
      errorMessage: a.message,
      nodeIds: a.nodeIds
    } : {
      ok: !1,
      errorCode: "UNKNOWN_ERROR",
      errorMessage: a instanceof Error ? a.message : String(a),
      nodeIds: []
    };
  }
}
function us() {
  return new Hn();
}
function go(t) {
  return Wn(t);
}
function Bs(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function Ba(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = zn(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const m = o.createImageData(a, s);
  m.data.set(n.data), o.putImageData(m, 0, 0);
  const b = a * 0.075, N = a - 2 * b, p = Math.min(a, s);
  o.save(), o.beginPath(), o.rect(b, 0, N, s * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${p * 0.036}px monospace`, o.fillText(`STORYBOARD · ${ca(t.timelineStart)} · ${Le(t.sourceRange.duration).toFixed(2)}s`, b, s * 0.14, N), o.fillStyle = "#f1ede7", o.font = `600 ${p * 0.08}px system-ui`;
  const c = [""];
  for (const { segment: x } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const h = c.length - 1, g = c[h] + x;
    if (o.measureText(g).width <= N) c[h] = g;
    else if (h === 0 && c[h] && o.measureText(x).width <= N) c.push(x.trimStart());
    else {
      let w = c[h].trimEnd();
      for (; w.includes(" ") && o.measureText(w + "…").width > N; )
        w = w.slice(0, w.lastIndexOf(" ")).trimEnd();
      const S = Array.from(new Intl.Segmenter().segment(w || g.trimEnd()), (P) => P.segment);
      for (; S.length && o.measureText(S.join("") + "…").width > N; ) S.pop();
      c[h] = S.join("") + "…";
      break;
    }
  }
  return c.forEach((x, h) => o.fillText(x, b, s * (0.25 + h * 0.092), N)), o.fillStyle = "#c3bbb1", o.font = `${p * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", b, s * (0.26 + c.length * 0.092), N), o.restore(), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function ms(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Bs(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : Ba(t.activeClip, a, s);
  if (o) {
    const N = { graph: t.graph, sourceFrame: o, luts: ua(t.luts) };
    return t.renderer?.renderFrame(N) ?? Ea(N, t.capability);
  }
  if (!i)
    return {
      frame: Ta(a, s, [10, 14, 24, 255]),
      plan: Ps(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Bn,
      renderTimeMs: 0
    };
  const { source: m } = i, b = ua(t.luts);
  if (n) {
    const N = i.from && !n.fadeFromBlack ? i.from : Ta(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : Ta(a, s, [10, 14, 24, 255]), c = t.graph.nodes.find((h) => h.kind === "output"), x = c ? t.graph.edges.find((h) => h.toNodeId === c.id) : void 0;
    if (c && x) {
      const h = {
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
            label: `Transition (${n.presetId})`,
            position: { x: c.position.x - 120, y: c.position.y },
            enabled: !0,
            params: {
              presetId: n.presetId,
              progress: Math.max(0, Math.min(1, n.progress)),
              easing: n.easing ?? "easeInOut",
              smoothness: n.smoothness ?? 0.25,
              strength: n.strength ?? 0.4,
              squaresX: n.squaresX ?? 16,
              squaresY: n.squaresY ?? 10
            }
          }
        ],
        edges: [
          ...t.graph.edges.filter((g) => g.id !== x.id),
          {
            id: "__tr_e_primary",
            fromNodeId: x.fromNodeId,
            fromPort: x.fromPort,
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
            toNodeId: c.id,
            toPort: x.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: h,
        sourceFrame: N,
        secondarySources: { secondary: p },
        luts: b
      }) : Ea(
        {
          graph: h,
          sourceFrame: N,
          secondarySources: { secondary: p },
          luts: b
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: m,
    luts: b
  }) : Ea(
    {
      graph: t.graph,
      sourceFrame: m,
      luts: b
    },
    t.capability
  );
}
function Hs(t) {
  return La(t.tracks).all.filter((a) => a.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(a.mediaRef.uri));
}
function Yn(t, a) {
  const [s, n] = r.useState();
  r.useEffect(() => {
    if (!a) {
      n(void 0);
      return;
    }
    let b = !0;
    const N = La(t.tracks).all, p = /* @__PURE__ */ new Set();
    return Promise.all(N.map(async (c) => {
      if (c.mediaRef.kind === "missing") p.add(c.id);
      else try {
        await a(c.mediaRef.uri);
      } catch {
        p.add(c.id);
      }
    })).then(() => {
      b && n({ project: t, ids: p });
    }), () => {
      b = !1;
    };
  }, [t, a]);
  const { video: i, all: o } = La(t.tracks), m = a && s?.project === t ? o.filter((b) => s.ids.has(b.id)) : Hs(t);
  return {
    pending: !!a && s?.project !== t,
    empty: !i.length,
    missing: m,
    draftLabel: m.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Jn = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ka = null;
function Ga(t, a = {}) {
  const s = a.videoCodec ?? "h264_videotoolbox", n = a.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: n,
    videoCodec: s,
    audioCodec: a.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${n}`
  };
}
function Qn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (x) => x.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, m = i.reduce(
    (x, h) => x + h.clips.length,
    0
  ), b = t.tracks.reduce((x, h) => x + h.clips.length, 0);
  if (a === "otio") {
    const x = ps(t, "otio", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${n}.otio`,
      mimeType: "application/json",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: x,
          summary: {
            projectId: t.id,
            revision: t.revision,
            tracks: t.tracks.length,
            clips: b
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
        { label: "Clips", value: String(b) },
        { label: "Schema", value: `OTIO ${x.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = ps(t, "fcpxml", s);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${n}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: x,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: m,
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
        { label: "Committed Clips", value: String(m) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const N = Ga(t, s.localRender), p = s.alphaMode ?? "none", c = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: N.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: c,
        alphaMode: p,
        localRender: N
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
      { label: "Codec", value: N.videoCodec },
      { label: "Container", value: N.container },
      { label: "Alpha", value: p }
    ]
  };
}
function Na(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Ka;
  if (!n)
    return Qn(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const x = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), h = n.validateOtioDocument(x.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: x.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Tracks", value: String(h.summary.trackCount) },
        { label: "Clips", value: String(h.summary.clipCount) },
        { label: "Gaps", value: String(h.summary.gapCount) },
        { label: "Markers", value: String(h.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const x = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), h = n.validateFcpxmlDocument(
      x.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: x.xml,
      validationValid: h.valid,
      validationIssues: h.issues.map((g) => `${g.path}: ${g.message}`),
      warnings: x.warnings,
      metrics: [
        { label: "Resources", value: String(x.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            x.summary.committedVideoClips + x.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(x.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(x.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const o = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), m = s.outputDir ?? ".work/renders";
  let b = s.overlayAssets;
  if (!b && s.captureOverlayAssets) {
    const x = s.captureOverlayAssets(t, o, { outputDir: m });
    x && typeof x == "object" && !("then" in x && typeof x.then == "function") && (b = x);
  }
  const N = b !== void 0 && Object.keys(b).length > 0, p = n.planFfmpegRender(t, o, {
    outputDir: m,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...N ? { commercialMotionOverlayMap: b } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), c = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${p.outputPath}`,
    `# Codec: ${p.videoCodec} (${p.pixelFormat}, alpha=${p.alphaMode}) + ${p.audioCodec}`,
    `# Duration: ${p.durationSeconds.toFixed(2)}s @ ${p.fps} fps (${p.width}x${p.height})`,
    "",
    p.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(p.args, null, 2)
  ];
  return {
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: c.join(`
`),
    validationValid: p.args.length > 0 && p.executable === "ffmpeg",
    validationIssues: [],
    warnings: p.warnings,
    metrics: [
      { label: "Codec", value: p.videoCodec },
      { label: "Pixel Format", value: p.pixelFormat },
      { label: "Alpha", value: p.alphaMode },
      { label: "argv Tokens", value: String(p.args.length) }
    ]
  };
}
async function ei(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return Na(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Ka, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Ga(t, s.localRender), o = s.outputDir ?? ".work/renders", b = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return Na(t, a, {
      ...s,
      overlayAssets: b
    });
  }
  return Na(t, a, s);
}
function ps(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ma.parse({
      id: n,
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
  if (a === "fcpxml")
    return Ma.parse({
      id: n,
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
  const o = s.provider !== void 0 ? s.provider : Ka, m = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Ga(t, s.localRender);
  return Ma.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: m,
    createdAt: i
  });
}
const Yt = 0.25, Jt = 8, Fa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function ti(t, a) {
  const s = ya(t), n = ya(a);
  return s.num === n.num && s.den === n.den;
}
function Ha(t, a) {
  return ti(t.rate, a) ? { value: t.value, rate: a } : $s(t, a, "nearest");
}
function No(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Wt(t, a) {
  return Ha(t.sourceRange.duration, a).value;
}
function ai(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const m of o.clips) {
      const b = m.timelineStart.value + Wt(m, s);
      b > i && (i = b);
    }
  return Math.max(n, i);
}
function hs(t, a) {
  if (a === "in")
    return Fa.find((n) => n > t + 1e-6) ?? Jt;
  for (let s = Fa.length - 1; s >= 0; s--) {
    const n = Fa[s];
    if (n < t - 1e-6)
      return n;
  }
  return Yt;
}
function si(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Ha(i.time, a);
          o.value >= 0 && s.push({
            id: i.beat.id,
            frame: o.value,
            time: o,
            isDownbeat: i.beat.isDownbeat,
            strength: i.beat.strength,
            barIndex: i.beat.barIndex,
            beatIndex: i.beat.beatIndex,
            trackId: n.id,
            clipId: null
          });
        }
      for (const i of n.clips) {
        if (!i.enabled) continue;
        const o = Ha(i.sourceRange.duration, a);
        for (const m of i.beatMarkers) {
          if (m.time.value < 0 || ln(m.time, o) > 0) continue;
          const b = dn(i.timelineStart, m.time, a);
          b.value >= 0 && s.push({
            id: m.id,
            frame: b.value,
            time: b,
            isDownbeat: m.isDownbeat,
            strength: m.strength,
            barIndex: m.barIndex,
            beatIndex: m.beatIndex,
            trackId: n.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((n, i) => n.frame !== i.frame ? n.frame - i.frame : n.isDownbeat !== i.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== i.strength ? i.strength - n.strength : n.id.localeCompare(i.id)), s;
}
function ni(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), m = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(o * m)), N = [4, 5, 3, 2].find(
    (h) => b >= h && b % h === 0
  ), p = N ?? (b >= 4 ? 4 : Math.max(1, b)), c = [];
  let x = -1;
  for (let h = 0; h <= n; h += b) {
    h !== x && (c.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: ca(At(h, a)),
      isMajor: !0
    }), x = h);
    for (let g = 1; g < p; g += 1) {
      const w = N ? h + b / N * g : h + Math.round(b * g / p);
      w <= x || w >= h + b || w > n || (c.push({
        frame: w,
        pct: Math.min(100, w / i * 100),
        label: "",
        isMajor: !1
      }), x = w);
    }
  }
  return c;
}
function ii(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const m = (s >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), N = 0.2 + (0.45 * m + 0.3 * b);
    n.push(Number(Math.min(0.95, Math.max(0.18, N)).toFixed(3)));
  }
  return n;
}
function yo(t) {
  return cn(t);
}
function jo(t, a) {
  return un(t, a);
}
const bs = Object.freeze([
  {
    id: "ovs_tpl_kinetic_title",
    name: "Kinetic Title Reveal",
    format: "ovs_native_template",
    category: "typography",
    description: "Animated commercial headline + Straight-Alpha accent bar.",
    requiredPlugins: [],
    params: [
      { id: "headline", name: "Headline Text", kind: "text", defaultValue: "BUILT FOR SPEED", required: !0 },
      { id: "subheadline", name: "Subheadline Text", kind: "text", defaultValue: "ORCA VIDEO STUDIO" },
      { id: "primaryColor", name: "Headline Color", kind: "color", defaultValue: "#F8FAFC" },
      { id: "accentColor", name: "Accent Bar Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "fontSize", name: "Headline Size (px)", kind: "number", defaultValue: 92, min: 24, max: 240 },
      { id: "transparentBg", name: "Transparent Background", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_lower_third",
    name: "Brand Lower Third",
    format: "ovs_native_template",
    category: "lower-third",
    description: "Broadcast speaker lower-third card with accent rail.",
    requiredPlugins: [],
    params: [
      { id: "speakerName", name: "Speaker Name", kind: "text", defaultValue: "ALEX CHEN", required: !0 },
      { id: "speakerRole", name: "Title / Role", kind: "text", defaultValue: "HEAD OF PRODUCT DESIGN" },
      { id: "brandColor", name: "Brand Accent Color", kind: "color", defaultValue: "#A78BFA" },
      { id: "textColor", name: "Text Color", kind: "color", defaultValue: "#EEF2FF" },
      { id: "offsetX", name: "Horizontal Inset (px)", kind: "number", defaultValue: 96, min: 0, max: 600 },
      { id: "showAccentRail", name: "Show Accent Rail", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_product_callout",
    name: "Product Feature Callout",
    format: "ovs_native_template",
    category: "callout",
    description: "Spec callout badge with animated target pulse dot.",
    requiredPlugins: [],
    params: [
      { id: "featureTitle", name: "Feature Title", kind: "text", defaultValue: "ANODIZED TITANIUM SHELL", required: !0 },
      { id: "badgeLabel", name: "Badge Tag", kind: "text", defaultValue: "NEW" },
      { id: "accentColor", name: "Callout Accent Color", kind: "color", defaultValue: "#34D399" },
      { id: "anchorX", name: "Target X (0-1)", kind: "number", defaultValue: 0.62, min: 0.05, max: 0.95 },
      { id: "anchorY", name: "Target Y (0-1)", kind: "number", defaultValue: 0.42, min: 0.05, max: 0.95 },
      { id: "showPulse", name: "Animate Target Pulse", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_kpi_badge",
    name: "Commercial KPI Badge",
    format: "ovs_native_template",
    category: "data-badge",
    description: "Animated count-up KPI metric pill for commercial decks.",
    requiredPlugins: [],
    params: [
      { id: "metricTarget", name: "Metric Value", kind: "number", defaultValue: 10, required: !0, min: 0, max: 1e6 },
      { id: "metricSuffix", name: "Metric Suffix", kind: "text", defaultValue: "x FASTER" },
      { id: "metricLabel", name: "Metric Subtitle", kind: "text", defaultValue: "REAL-TIME WEBGPU RENDER" },
      { id: "accentColor", name: "Badge Accent Color", kind: "color", defaultValue: "#FBBF24" },
      { id: "animateCountUp", name: "Animate Count-Up", kind: "boolean", defaultValue: !0 }
    ]
  },
  {
    id: "ovs_tpl_brand_wipe",
    name: "Branded Directional Wipe",
    format: "ovs_native_template",
    category: "transition",
    description: "Two-tone branded transition wipe with Straight-Alpha edges.",
    requiredPlugins: [],
    params: [
      { id: "primaryColor", name: "Primary Sweep Color", kind: "color", defaultValue: "#38BDF8", required: !0 },
      { id: "secondaryColor", name: "Secondary Sweep Color", kind: "color", defaultValue: "#0F172A" },
      { id: "brandMarkText", name: "Center Sweep Label", kind: "text", defaultValue: "ORCA" },
      { id: "stripeWidthRatio", name: "Lead Stripe Ratio", kind: "number", defaultValue: 0.18, min: 0.05, max: 0.5 },
      { id: "reverseDirection", name: "Reverse Sweep Direction", kind: "boolean", defaultValue: !1 }
    ]
  },
  {
    id: "ovs_tpl_logo_endcard",
    name: "Logo Lockup & CTA Endcard",
    format: "ovs_native_template",
    category: "endcard",
    description: "Closing brand slate with logo media slot and CTA button.",
    requiredPlugins: [],
    params: [
      { id: "brandName", name: "Brand Wordmark", kind: "text", defaultValue: "ORCA VIDEO STUDIO", required: !0 },
      { id: "ctaText", name: "Call To Action", kind: "text", defaultValue: "START CREATING TODAY" },
      { id: "primaryColor", name: "Primary Brand Color", kind: "color", defaultValue: "#38BDF8" },
      { id: "backgroundColor", name: "Slate Backdrop Color", kind: "color", defaultValue: "#0C0E13" },
      { id: "logoMediaUri", name: "Logo Asset URI", kind: "media", defaultValue: "ovs://media/brand-logo.png" },
      { id: "solidBackdrop", name: "Opaque Endcard Backdrop", kind: "boolean", defaultValue: !0 }
    ]
  }
]), ko = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Co = Object.freeze([
  {
    id: "pack_orca_hardware_launch",
    label: "Orca Titanium Launch Pack (SKU + Brand Palette)",
    summary: "Strict Product SKU + Brand Cyan/Slate Palette Lock",
    assets: [
      {
        id: "asset_orca_chassis_sku",
        kind: "product_sku",
        name: "Orca Studio Chassis SKU",
        description: "Anodized titanium studio hardware unit with cyan status ring",
        canonicalTraitTokens: [
          "anodized titanium shell",
          "chamfered bevels",
          "subtle cyan rim glow"
        ],
        referenceUris: ["ovs://assets/orca-chassis-hero.png"],
        framingAnchor: "product_hero",
        seedAnchor: 4201
      },
      {
        id: "asset_orca_brand_palette",
        kind: "brand_palette",
        name: "Orca Dark Studio Palette",
        description: "Primary dark obsidian and cyan studio lighting palette",
        canonicalTraitTokens: ["dark cyclorama", "clean specular highlights"],
        referenceUris: [],
        brandHexColors: ["#0C0E13", "#38BDF8", "#EEF2FF"]
      }
    ],
    locks: [
      {
        id: "lock_project_orca_sku",
        assetId: "asset_orca_chassis_sku",
        scope: "project",
        strength: "strict",
        weight: 0.92,
        enabled: !0
      },
      {
        id: "lock_project_orca_palette",
        assetId: "asset_orca_brand_palette",
        scope: "project",
        strength: "guided",
        weight: 0.85,
        enabled: !0
      }
    ]
  },
  {
    id: "pack_creator_host_portrait",
    label: "Brand Spokesperson Pack (Character + Warm Studio)",
    summary: "Strict Character Identity + Warm Editorial Look",
    assets: [
      {
        id: "asset_host_maya",
        kind: "character",
        name: "Maya — Brand Host",
        description: "Editorial host in tailored navy jacket, soft key light",
        canonicalTraitTokens: [
          "tailored navy blazer",
          "warm key light",
          "natural confident expression"
        ],
        referenceUris: ["ovs://assets/host-maya-front.png"],
        framingAnchor: "medium",
        seedAnchor: 7104
      },
      {
        id: "asset_warm_studio_palette",
        kind: "brand_palette",
        name: "Warm Editorial Palette",
        description: "Amber highlight and charcoal shadow brand palette",
        canonicalTraitTokens: ["warm tungsten accent", "matte film blacks"],
        referenceUris: [],
        brandHexColors: ["#181412", "#F59E0B", "#F8FAFC"]
      }
    ],
    locks: [
      {
        id: "lock_project_host_maya",
        assetId: "asset_host_maya",
        scope: "project",
        strength: "strict",
        weight: 0.95,
        enabled: !0
      },
      {
        id: "lock_project_warm_palette",
        assetId: "asset_warm_studio_palette",
        scope: "project",
        strength: "guided",
        weight: 0.8,
        enabled: !0
      }
    ]
  }
]);
function wo(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), m = new Float32Array(o), b = Math.round(60 / i * s), N = Math.round(0.025 * s);
  for (let p = 0; p < o; p += b) {
    const c = Math.min(o, p + N);
    for (let x = p; x < c; x += 1) {
      const h = 1 - (x - p) / N, g = (x - p) / s;
      m[x] = 0.85 * h * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return m;
}
const Ws = "ovs.workbench.layout.v1", Us = 356, Zt = 304, oi = 580, Vs = 312, Kt = 240, ri = 540, Zs = 260, Da = 168, li = 52, da = 8, Ks = 42, di = 360, ci = 260, ui = 300, Gs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function It(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function qs(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function mi(t, a, s) {
  const n = (a ? da : 0) + (s ? da : 0), m = (a ? Zt : 0) + (s ? Kt : Ks) + n, b = Math.min(
    di,
    Math.max(ci, t - m)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function Ra(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, m = n?.leftHubActive ?? !0, b = n?.rightDrawerOpen ?? !0, N = (m ? da : 0) + (b ? da : 0), p = mi(
    i,
    m,
    b
  ), c = Math.max(
    180,
    Math.min(oi, Math.floor(i * 0.45))
  ), x = Math.max(
    180,
    Math.min(ri, Math.floor(i * 0.4))
  );
  let h, g, w, S, P, B;
  if (m && b) {
    const ee = Math.max(
      0,
      Math.floor(i - N - p)
    ), V = Math.min(Zt, c), E = Math.min(Kt, x);
    h = It(s.leftHubWidth, V, c), g = It(
      s.rightDrawerWidth,
      E,
      x
    );
    let k = h + g - ee;
    if (k > 0) {
      const K = Math.max(0, g - E), Z = Math.min(k, K);
      g -= Z, k -= Z;
    }
    if (k > 0) {
      const K = Math.max(0, h - V), Z = Math.min(k, K);
      h -= Z, k -= Z;
    }
    if (k > 0) {
      const K = Math.min(k, Math.max(0, g - 160));
      g -= K, k -= K;
    }
    if (k > 0) {
      const K = Math.min(k, Math.max(0, h - 180));
      h -= K, k -= K;
    }
    if (k > 0) {
      const K = Math.min(k, g);
      g -= K, k -= K, h = Math.max(0, h - k);
    }
    const Y = Math.max(
      0,
      Math.floor(i - g - N - p)
    ), J = Math.max(
      0,
      Math.floor(i - h - N - p)
    );
    S = Math.max(h, Math.min(c, Y)), w = Math.min(Zt, S), B = Math.max(g, Math.min(x, J)), P = Math.min(Kt, B);
  } else if (m) {
    const ee = Math.max(
      0,
      Math.floor(
        i - Ks - N - p
      )
    );
    S = Math.max(
      Math.min(Zt, ee),
      Math.min(c, ee)
    ), w = Math.min(Zt, S), h = It(s.leftHubWidth, w, S), B = x, P = Math.min(Kt, B), g = It(s.rightDrawerWidth, P, B);
  } else if (b) {
    const ee = Math.max(
      0,
      Math.floor(i - N - p)
    );
    B = Math.max(
      Math.min(Kt, ee),
      Math.min(x, ee)
    ), P = Math.min(Kt, B), g = It(s.rightDrawerWidth, P, B), S = c, w = Math.min(Zt, S), h = It(s.leftHubWidth, w, S);
  } else
    S = c, w = Math.min(Zt, S), h = It(s.leftHubWidth, w, S), B = x, P = Math.min(Kt, B), g = It(s.rightDrawerWidth, P, B);
  const X = li + da, F = Math.max(
    0,
    Math.floor(o - X - Da)
  ), O = Math.min(
    ui,
    F
  ), _ = Math.max(
    Da,
    Math.floor(o - X - O)
  ), D = Math.min(Da, _), A = It(
    s.timelineHeight,
    D,
    _
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: g,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: S,
      rightMin: P,
      rightMax: B,
      timelineMin: D,
      timelineMax: _
    }
  };
}
function pi() {
  const t = {
    leftHubWidth: Us,
    rightDrawerWidth: Vs,
    timelineHeight: Zs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Ws);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, m = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, b = qs(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: m,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function hi(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Ws,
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
function fs() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function So(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => pi()
  ), [m, b] = r.useState(() => fs()), [N, p] = r.useState("none"), [c, x] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const q = t.current?.getBoundingClientRect(), le = fs(), G = q && Number.isFinite(q.width) && q.width > 0 ? Math.round(q.width) : le.width, ue = q && Number.isFinite(q.height) && q.height > 0 ? Math.round(q.height) : le.height;
      b(
        (he) => he.width === G && he.height === ue ? he : { width: G, height: ue }
      );
    };
    Z(), window.addEventListener("resize", Z);
    let W = null;
    return typeof ResizeObserver < "u" && t.current && (W = new ResizeObserver((Q) => {
      const q = Q[0];
      if (!q) return;
      const { width: le, height: G } = q.contentRect;
      if (le > 0 && G > 0) {
        const ue = Math.round(le), he = Math.round(G);
        b(
          (C) => C.width === ue && C.height === he ? C : { width: ue, height: he }
        );
      }
    }), W.observe(t.current)), () => {
      window.removeEventListener("resize", Z), W?.disconnect();
    };
  }, [t]);
  const h = r.useMemo(
    () => Ra(
      m.width,
      m.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      m.width,
      m.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      n
    ]
  ), { bounds: g, leftHubWidth: w, rightDrawerWidth: S, timelineHeight: P } = h, B = i.trackDensity, X = Gs[B], F = r.useCallback(
    (Z) => {
      o((W) => {
        const Q = Z(W);
        return hi(Q), Q;
      });
    },
    []
  ), O = r.useCallback(
    (Z) => {
      Number.isFinite(Z) && F((W) => {
        const Q = Ra(
          m.width,
          m.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), q = It(
          Z,
          Q.bounds.leftMin,
          Q.bounds.leftMax
        ), le = s && n && W.rightDrawerWidth > Q.rightDrawerWidth ? Q.rightDrawerWidth : W.rightDrawerWidth;
        return W.leftHubWidth === q && W.rightDrawerWidth === le ? W : { ...W, leftHubWidth: q, rightDrawerWidth: le };
      });
    },
    [m.width, m.height, s, n, F]
  ), _ = r.useCallback(() => {
    O(Us);
  }, [O]), D = r.useCallback(
    (Z) => {
      Number.isFinite(Z) && F((W) => {
        const Q = Ra(
          m.width,
          m.height,
          {
            leftHubWidth: W.leftHubWidth,
            rightDrawerWidth: W.rightDrawerWidth,
            timelineHeight: W.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), q = It(
          Z,
          Q.bounds.rightMin,
          Q.bounds.rightMax
        ), le = s && n && W.leftHubWidth > Q.leftHubWidth ? Q.leftHubWidth : W.leftHubWidth;
        return W.rightDrawerWidth === q && W.leftHubWidth === le ? W : { ...W, leftHubWidth: le, rightDrawerWidth: q };
      });
    },
    [m.width, m.height, s, n, F]
  ), A = r.useCallback(() => {
    D(Vs);
  }, [D]), ee = r.useCallback(
    (Z) => {
      if (!Number.isFinite(Z)) return;
      const W = It(
        Z,
        g.timelineMin,
        g.timelineMax
      );
      F(
        (Q) => Q.timelineHeight === W ? Q : { ...Q, timelineHeight: W }
      );
    },
    [g.timelineMin, g.timelineMax, F]
  ), V = r.useCallback(() => {
    const Z = It(
      Zs,
      g.timelineMin,
      g.timelineMax
    );
    F((W) => ({ ...W, timelineHeight: Z }));
  }, [g.timelineMin, g.timelineMax, F]), E = r.useCallback(
    (Z) => {
      qs(Z) && F(
        (W) => W.trackDensity === Z ? W : { ...W, trackDensity: Z }
      );
    },
    [F]
  ), k = r.useCallback(() => {
    p((Z) => Z === "preview" ? "none" : "preview");
  }, []), Y = r.useCallback(() => {
    p((Z) => Z === "timeline" ? "none" : "timeline");
  }, []), J = r.useCallback(() => {
    p("none");
  }, []), K = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${S}px`,
      "--aio-timeline-height": `${P}px`,
      "--aio-track-row-height": `${X}px`
    }),
    [w, S, P, X]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: S,
    timelineHeight: P,
    trackDensity: B,
    trackRowHeight: X,
    bounds: g,
    expandedZone: N,
    isResizing: c,
    layoutStyle: K,
    setLeftHubWidth: O,
    resetLeftHubWidth: _,
    setRightDrawerWidth: D,
    resetRightDrawerWidth: A,
    setTimelineHeight: ee,
    resetTimelineHeight: V,
    setTrackDensity: E,
    toggleExpandPreview: k,
    toggleExpandTimeline: Y,
    restoreExpandedZone: J,
    setIsResizing: x
  };
}
const bi = 16;
function Io({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: m = !1,
  stepPx: b = bi,
  title: N,
  onResizeStart: p,
  onResize: c,
  onResizeEnd: x,
  onReset: h
}) {
  const [g, w] = r.useState(!1), S = r.useRef(null), P = r.useRef(null), B = r.useRef({
    min: i,
    max: o,
    reverseDelta: m,
    orientation: a,
    onResize: c,
    onResizeEnd: x
  });
  B.current = {
    min: i,
    max: o,
    reverseDelta: m,
    orientation: a,
    onResize: c,
    onResizeEnd: x
  };
  const X = r.useCallback(() => {
    const _ = S.current;
    if (_) {
      if (S.current = null, P.current = null, _.cleanup(), _.captureElement && typeof _.captureElement.releasePointerCapture == "function")
        try {
          _.captureElement.releasePointerCapture(_.pointerId);
        } catch {
        }
      w(!1), B.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    X();
  }, [X]);
  const F = (_) => {
    if (typeof _.button == "number" && _.button !== 0) return;
    _.preventDefault(), _.stopPropagation(), X();
    const D = _.currentTarget, A = _.pointerId;
    if (P.current = A, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(A);
      } catch {
      }
    const ee = a === "vertical" ? _.clientX : _.clientY, V = n, E = (Y) => {
      const J = Y;
      if (P.current !== null && typeof J.pointerId == "number" && J.pointerId !== P.current)
        return;
      const K = B.current, Z = K.orientation === "vertical" ? J.clientX : J.clientY;
      if (!Number.isFinite(Z)) return;
      const W = Z - ee, Q = K.reverseDelta ? -W : W, q = Math.max(
        K.min,
        Math.min(Math.max(K.min, K.max), Math.round(V + Q))
      );
      K.onResize(q);
    }, k = (Y) => {
      Y.type !== "blur" && P.current !== null && typeof Y.pointerId == "number" && Y.pointerId !== P.current || X();
    };
    typeof window < "u" && (window.addEventListener("pointermove", E), window.addEventListener("pointerup", k), window.addEventListener("pointercancel", k), window.addEventListener("blur", k)), S.current = {
      startPos: ee,
      startValue: V,
      pointerId: _.pointerId,
      captureElement: D,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), window.removeEventListener("blur", k));
      }
    }, w(!0), p?.();
  }, O = (_) => {
    let D = 0;
    if (a === "vertical" ? _.key === "ArrowRight" ? D = 1 : _.key === "ArrowLeft" && (D = -1) : _.key === "ArrowDown" ? D = 1 : _.key === "ArrowUp" && (D = -1), D === 0) return;
    _.preventDefault();
    const A = (m ? -D : D) * b, ee = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    c(ee);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": s,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, o),
      "aria-valuenow": Math.round(n),
      tabIndex: 0,
      title: N ?? s,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: F,
      onKeyDown: O,
      onDoubleClick: (_) => {
        _.preventDefault(), _.stopPropagation(), h();
      }
    }
  );
}
function fi(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function xi(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const m = s?.liveSyncPhase;
  return m === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : m === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : m === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function vi(t, a) {
  const s = a?.status ?? "not_connected", n = a?.branch ? ` · ${a.branch}` : "", i = a?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${n || (t === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: i > 0 ? `GitHub${n} · ${i}` : `GitHub${n || (t === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
function Mo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: m = !1,
  orcaConnection: b,
  orcaHostProbe: N,
  activeBotCount: p,
  pendingProposalCount: c,
  pendingNeedsMeCount: x = 0,
  githubBinding: h,
  orcaPopoverOpen: g,
  githubPopoverOpen: w,
  systemPopoverOpen: S,
  onRenameProject: P,
  onToggleOrcaPopover: B,
  onToggleGitHubPopover: X,
  onToggleSplitCompare: F,
  onTogglePluginProposals: O,
  onOpenExportModal: _,
  onToggleLocale: D,
  onToggleSystemPopover: A
}) {
  const [ee, V] = r.useState(!1), [E, k] = r.useState(t), Y = () => {
    V(!1);
    const Q = E.trim();
    Q && Q !== t ? P(Q) : k(t);
  }, J = fi(N, b), K = xi(
    a,
    N,
    b,
    p,
    c,
    x
  ), Z = vi(a, h), W = c + x;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ee ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: E,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (Q) => k(Q.target.value),
              onBlur: Y,
              onKeyDown: (Q) => {
                Q.key === "Enter" && Y(), Q.key === "Escape" && (k(t), V(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: a === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                k(t), V(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        s === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${J}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { children: [
                  n ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${m ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": m,
              "aria-haspopup": "dialog",
              onClick: O,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${W})` : `Proposals / Needs Me (${W})` })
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
              onClick: F,
              children: a === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: _,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: A,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: B,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${J}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: K })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${w ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": w,
              "aria-haspopup": "dialog",
              onClick: X,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Z.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Z.label })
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
              onClick: _,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": a === "zh-CN" ? "切换语言" : "Switch language",
              onClick: D,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${S ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": S,
              "aria-haspopup": "dialog",
              title: a === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: A,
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
const gi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function Ni(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = gi[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function yi(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), m = i.getBoundingClientRect();
      if (m.width > 0 && m.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, N = a.relativeOffset?.y ?? 0.5, p = m.left - o.left + m.width * b, c = m.top - o.top + m.height * N, x = Math.max(24, o.width - 320), h = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(x, p))),
          y: Math.round(Math.max(12, Math.min(h, c)))
        };
      }
    }
  }
  return Ni(a.targetAnchor, s, a.relativeOffset);
}
function Xs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function _o({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, o] = r.useState(
    () => n ?? Date.now()
  ), [m, b] = r.useState(0), N = n ?? i;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    o(Date.now());
    const c = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const c = () => b((h) => h + 1);
    window.addEventListener("resize", c);
    const x = typeof requestAnimationFrame == "function" ? requestAnimationFrame(c) : null;
    return () => {
      window.removeEventListener("resize", c), x !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(x);
    };
  }, [t, s]);
  const p = r.useMemo(
    () => t.filter((c) => Xs(c, N)).map((c, x) => ({
      bot: c,
      point: yi(a?.current, c, x)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, N, a, m]
  );
  return s || p.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: p.map(({ bot: c, point: x }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${c.status}`,
          "data-testid": `bot-cursor-${c.botId}`,
          "data-bot-role": c.role,
          "data-target-anchor": c.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${x.x}px, ${x.y}px, 0)`,
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
            willChange: "transform"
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
                    fill: c.colorHex,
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
                  background: c.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: c.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: c.actionBubbleZh })
                ]
              }
            )
          ]
        },
        c.botId
      ))
    }
  );
}
const ji = 8, oa = 0.05, ki = 184;
function xs(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (N) => {
    a && t.onMove(N);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", m), t.windowTarget.removeEventListener("blur", m), t.windowTarget.removeEventListener("lostpointercapture", m), t.captureTarget?.removeEventListener("lostpointercapture", m);
  }, m = () => {
    if (a) {
      a = !1, o();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, b = () => {
    if (a) {
      a = !1, o();
      try {
        t.onCommit();
      } catch (N) {
        t.onCommitError?.(N);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", b), t.windowTarget.addEventListener("pointercancel", m), t.windowTarget.addEventListener("blur", m), t.windowTarget.addEventListener("lostpointercapture", m), t.captureTarget?.addEventListener("lostpointercapture", m), {
    isActive: () => a,
    dispose: () => {
      m();
    }
  };
}
function Ci() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, s, n) => a === "Enter" ? t ? !1 : (t = !0, s(), !0) : a === "Escape" ? t ? !1 : (t = !0, n(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, s) => t || a ? !1 : (t = !0, s(), !0)
  };
}
function wi(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Si(t, a) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, n = /* @__PURE__ */ new Map();
  for (const i of t) {
    s[i.kind] += 1;
    const o = s[i.kind];
    if (i.kind === "video") {
      const m = `V${o}`;
      n.set(i.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? o === 1 ? "V1 主画面" : `${m} 叠加画面` : `${m} Video`
      });
    } else if (i.kind === "take-candidates") {
      const m = `T${o}`;
      n.set(i.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? `${m} 候选镜头` : `${m} Takes`
      });
    } else if (i.kind === "audio") {
      const m = `A${o}`;
      n.set(i.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? o === 1 ? i.markers.some((b) => b.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${m} 辅助音频` : `${m} Audio`
      });
    } else {
      const m = `S${o}`;
      n.set(i.id, {
        anchor: `track:${m}`,
        code: m,
        shortLabel: a === "zh-CN" ? `${m} 字幕` : `${m} Captions`
      });
    }
  }
  return n;
}
function Ii(t) {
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
function Mi(t, a) {
  const s = Math.max(1, Wt(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const m = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, m);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function _i(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function vs(t) {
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
function Eo({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: m,
  botPresence: b,
  botActions: N,
  canUndo: p = !1,
  canRedo: c = !1,
  lastTimelineError: x = null,
  nowMs: h,
  onSelectClip: g,
  onScrubPlayhead: w,
  onSplitAtPlayhead: S,
  onSplitClipAtFrame: P,
  onMoveClip: B,
  onTrimClip: X,
  onRippleDeleteClip: F,
  onCloseTrackGaps: O,
  onSnapCutsToBeats: _,
  onToggleTrackSolo: D,
  onToggleTrackMute: A,
  onToggleTrackLock: ee,
  onAddVideoTrack: V,
  onAddAudioTrack: E,
  onInsertMediaClip: k,
  onUpsertSubtitleCue: Y,
  onUndo: J,
  onRedo: K,
  onBeginTimelineTransaction: Z,
  onEndTimelineTransaction: W,
  trackDensity: Q,
  onChangeTrackDensity: q,
  isExpanded: le = !1,
  onToggleExpand: G
}) {
  const [ue, he] = r.useState("select"), [C, Ve] = r.useState(!0), [R, de] = r.useState(1), [me, _e] = r.useState("standard"), Ue = Q ?? me, Ke = r.useCallback(
    (u) => {
      q ? q(u) : _e(u);
    },
    [q]
  ), et = r.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const $ = Math.max(Yt, Math.min(Jt, u)), T = Math.round($ / oa) * oa, H = Math.max(Yt, Math.min(Jt, T));
    return Number(H.toFixed(2));
  }, []), [Be, tt] = r.useState(!1), [Pe, Te] = r.useState(null), [fe, $e] = r.useState(
    null
  ), [ce, Fe] = r.useState(null), [z, pe] = r.useState(null), [ke, He] = r.useState(null), [lt, nt] = r.useState(
    () => h ?? Date.now()
  ), it = r.useRef(null), mt = r.useRef(null), at = r.useRef(null), qe = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), we = r.useRef(null), Se = r.useRef(null), Re = r.useRef(null);
  Re.current = ce;
  const ze = r.useRef(null);
  ze.current = z;
  const y = r.useRef(
    Ci()
  ), U = r.useRef(null), ie = r.useRef(null), Ne = h ?? lt;
  r.useEffect(() => {
    if (h !== void 0 || b.length === 0) return;
    nt(Date.now());
    const u = setInterval(() => {
      nt(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [h, b]), r.useEffect(() => () => {
    U.current?.dispose(), U.current = null, we.current && clearTimeout(we.current), Se.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Se.current);
  }, []);
  const Ce = r.useCallback((u) => {
    He(u), we.current && clearTimeout(we.current), we.current = setTimeout(() => {
      He(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!x) {
      ie.current = null;
      return;
    }
    x !== ie.current && (ie.current = x, Ce(x));
  }, [x, Ce]);
  const te = n.settings.fps, Xe = ai(n, 15), xe = R < 1 ? Math.max(Xe, Math.round(Xe / R)) : Xe, Nt = r.useMemo(
    () => i.reduce((u, $) => u + $.clips.length, 0),
    [i]
  ) === 0, yt = r.useMemo(
    () => Si(i, s),
    [i, s]
  ), jt = r.useMemo(() => si(n), [n]), st = r.useMemo(
    () => jt.filter((u) => u.isDownbeat).map((u) => u.frame),
    [jt]
  ), Ae = r.useMemo(
    () => mn(n),
    [n]
  ), Ie = r.useMemo(
    () => ni(xe, te, R),
    [xe, te, R]
  ), Ye = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, xe) * 100)
  );
  qe.current = { zoom: R, displayTotalFrames: xe, playheadPct: Ye };
  const We = r.useCallback(
    (u, $) => {
      const T = u.getBoundingClientRect(), H = it.current?.getBoundingClientRect() ?? null, se = u.scrollLeft, ne = u.clientWidth > 0 ? u.clientWidth : T.width, I = H && H.width > 0 ? Math.max(0, H.left - T.left + se) : ki, ve = H && H.width > 0 ? H.width : u.scrollWidth > I ? u.scrollWidth - I : ne > I ? Math.max(
        1,
        ($ > 1 ? ne * $ : ne) - I
      ) : 0, De = u.scrollWidth > ne ? u.scrollWidth - ne : $ > 1 && ne > 0 ? Math.max(0, Math.round(ne * $) - ne) : 0;
      return {
        scrollRect: T,
        rulerRect: H,
        oldScrollLeft: se,
        viewportWidth: ne,
        gutterWidth: I,
        trackWidth: ve,
        maxScrollLeft: De
      };
    },
    []
  ), Ze = r.useCallback(
    (u) => {
      const $ = mt.current;
      if (!$) return;
      const T = qe.current, H = We($, T.zoom);
      if (H.trackWidth <= 0) return;
      let se;
      if (typeof u == "number" && Number.isFinite(u))
        se = u;
      else {
        const De = H.scrollRect.left + H.gutterWidth - H.oldScrollLeft + T.playheadPct / 100 * H.trackWidth, ut = H.scrollRect.left + H.gutterWidth, kt = H.scrollRect.left + H.viewportWidth;
        De >= ut && De <= kt ? se = De : se = ut + Math.max(0, kt - ut) / 2;
      }
      const ne = se - H.scrollRect.left - H.gutterWidth, ve = (H.oldScrollLeft + ne) / H.trackWidth * Math.max(1, T.displayTotalFrames);
      at.current = {
        anchorFrame: ve,
        anchorViewportOffset: ne,
        gutterWidth: H.gutterWidth
      };
    },
    [We]
  ), Je = r.useCallback(
    (u, $) => {
      at.current || Ze($), de((T) => {
        const H = typeof u == "function" ? u(T) : u;
        return et(H);
      });
    },
    [Ze, et]
  );
  r.useLayoutEffect(() => {
    const u = at.current;
    if (!u) return;
    at.current = null;
    const $ = mt.current;
    if (!$) return;
    const T = We($, R);
    if (T.trackWidth <= 0) return;
    const se = u.anchorFrame / Math.max(1, xe) * T.trackWidth - u.anchorViewportOffset, ne = Math.max(
      0,
      Math.min(T.maxScrollLeft, Math.round(se))
    );
    $.scrollLeft = ne;
  }, [R, xe, We]), r.useEffect(() => {
    const u = mt.current;
    if (!u) return;
    const $ = (T) => {
      if (!(T.ctrlKey || T.metaKey)) return;
      T.preventDefault();
      const H = T.deltaY < 0, se = H ? 1.2 : 1 / 1.2;
      Je((ne) => {
        let I = et(ne * se);
        return H && I <= ne && ne < Jt ? I = et(ne + oa) : !H && I >= ne && ne > Yt && (I = et(ne - oa)), I;
      }, T.clientX);
    };
    return u.addEventListener("wheel", $, { passive: !1 }), () => {
      u.removeEventListener("wheel", $);
    };
  }, [et, Je]);
  const dt = r.useCallback(
    (u) => {
      const $ = u && u > 0 ? u : it.current?.getBoundingClientRect().width || 960, T = Math.max(1, xe / Math.max(1, te));
      return Math.max(10, $ / T);
    },
    [xe, te]
  ), bt = r.useCallback(
    (u) => {
      const $ = [];
      for (const T of i)
        for (const H of T.clips) {
          if (u && H.id === u) continue;
          const se = H.timelineStart.value, ne = se + Wt(H, te);
          $.push(se, ne);
        }
      return $;
    },
    [i, te]
  ), pt = r.useCallback(
    (u, $) => pn({
      rawFrame: u,
      snappingEnabled: C,
      snapTolerancePx: ji,
      zoomPxPerSec: dt($?.laneWidthPx),
      fps: te,
      playheadFrame: $?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: bt($?.excludeClipId),
      downbeatFrames: st
    }),
    [
      C,
      dt,
      te,
      o.value,
      bt,
      st
    ]
  ), rt = r.useCallback(
    (u) => u ? i.find(($) => $.clips.some((T) => T.id === u)) ?? null : null,
    [i]
  ), ye = r.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const T = yt.get(u.id)?.shortLabel ?? u.name;
      return Ce(
        s === "zh-CN" ? `「${T}」轨道已锁定，请先解锁后再编辑` : `Track "${T}" is locked. Unlock it before editing.`
      ), !0;
    },
    [yt, Ce, s]
  ), v = r.useCallback(() => {
    if (!m) return;
    const u = rt(m);
    ye(u) || S(m);
  }, [m, rt, ye, S]), L = r.useCallback(() => {
    if (!m || !F) return;
    const u = rt(m);
    ye(u) || (F(m), Ce(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    m,
    F,
    rt,
    ye,
    Ce,
    s
  ]), Tt = r.useCallback(() => {
    const u = rt(m), $ = u && u.kind === "video" ? u : i.find((T) => T.kind === "video") ?? i[0];
    $ && (ye($) || O($.id));
  }, [m, rt, i, ye, O]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const u = ($) => {
      if (wi($.target)) return;
      const T = $.key.toLowerCase();
      if (($.metaKey || $.ctrlKey) && T === "b") {
        $.preventDefault(), v();
        return;
      }
      if (!($.metaKey || $.ctrlKey || $.altKey)) {
        if ($.shiftKey && T === "z") {
          $.preventDefault(), de(1);
          return;
        }
        if (T === "a" || T === "v") {
          $.preventDefault(), he("select"), Te(null);
          return;
        }
        if (T === "b") {
          $.preventDefault(), he("blade");
          return;
        }
        if (T === "n") {
          $.preventDefault(), Ve((H) => !H);
          return;
        }
        ($.key === "Delete" || $.key === "Backspace") && m && F && ($.preventDefault(), L());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    v,
    L,
    m,
    F
  ]);
  const $t = r.useCallback(
    (u, $) => {
      const T = Math.max(1, $.width), H = Math.min(1, Math.max(0, (u - $.left) / T)), se = Math.min(Xe, Math.round(H * xe)), ne = pt(se, {
        excludePlayhead: !0,
        laneWidthPx: T
      });
      $e(ne.guideFrame), w(At(ne.frame, te));
    },
    [Xe, xe, pt, w, te]
  ), d = (u) => {
    if (u.button !== 0) return;
    const $ = it.current;
    if (!$) return;
    u.preventDefault(), U.current?.dispose(), U.current = null;
    let T = null;
    const H = () => {
      Se.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Se.current), Se.current = null), T = null;
    }, se = () => {
      Se.current = null, !(T === null || !it.current) && ($t(T, it.current.getBoundingClientRect()), T = null);
    }, ne = xs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Z,
      onEndTransaction: () => {
        U.current = null, W?.();
      },
      onMove: (I) => {
        T = I.clientX, typeof requestAnimationFrame == "function" ? Se.current === null && (Se.current = requestAnimationFrame(se)) : se();
      },
      onCommit: () => {
        const I = T;
        H(), I !== null && it.current && $t(I, it.current.getBoundingClientRect()), $e(null);
      },
      onAbort: () => {
        H(), $e(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    U.current = ne;
    try {
      const I = $.getBoundingClientRect();
      $t(u.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ne.dispose();
    }
  }, f = (u, $, T, H) => {
    if (u.button !== 0 || ue === "blade" && $ === "move" || (u.stopPropagation(), ye(T))) return;
    U.current?.dispose(), U.current = null;
    const ne = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ne?.width ?? 960), ve = H.timelineStart.value, De = Math.max(1, Wt(H, te)), ut = ve + De, kt = Math.max(0, H.sourceRange.startTime.value), zt = Mi(H, te);
    let wt = 0, be;
    if (T.kind === "video" || T.kind === "subtitle")
      for (const je of T.clips) {
        if (je.id === H.id) continue;
        const re = je.timelineStart.value, Dt = re + Wt(je, te);
        Dt <= ve && Dt > wt && (wt = Dt), re >= ut && (be === void 0 || re < be) && (be = re);
      }
    g(H.id);
    const Me = {
      kind: $,
      clipId: H.id,
      sourceTrackId: T.id,
      sourceTrackKind: T.kind,
      startClientX: u.clientX,
      origStartFrame: ve,
      origDurationFrames: De,
      origSourceInFrame: kt,
      mediaDurationFrames: zt,
      minNeighborStartFrame: wt,
      maxNeighborEndFrame: be,
      laneWidthPx: I,
      currentStartFrame: ve,
      currentDurationFrames: De,
      targetTrackId: T.id,
      targetTrackKind: T.kind,
      deltaFrames: 0
    };
    Fe(Me), Re.current = Me;
    const Oe = (je) => {
      const re = Re.current;
      if (!re) return;
      const Dt = je.clientX - re.startClientX, qt = Math.round(Dt / re.laneWidthPx * xe);
      if (re.kind === "move") {
        const Lt = Math.max(0, re.origStartFrame + qt), _t = pt(Lt, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        });
        $e(_t.guideFrame);
        let St = re.targetTrackId, Et = re.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ca = document.elementsFromPoint(
            je.clientX,
            je.clientY
          );
          for (const wa of Ca) {
            const aa = wa.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (aa) {
              const sa = i.find((na) => na.id === aa);
              sa && (St = sa.id, Et = sa.kind);
              break;
            }
          }
        }
        const Ht = {
          ...re,
          currentStartFrame: _t.frame,
          targetTrackId: St,
          targetTrackKind: Et,
          deltaFrames: _t.frame - re.origStartFrame
        };
        Re.current = Ht, Fe(Ht);
      } else if (re.kind === "trim-in") {
        const Lt = re.origStartFrame + qt, _t = pt(Lt, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), St = as({
          edge: "in",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: re.origStartFrame + re.origDurationFrames,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: _t.frame,
          fps: te,
          minStartFrame: re.minNeighborStartFrame
        });
        $e(_t.snapped ? St.clampedFrame : null);
        const Et = {
          ...re,
          currentStartFrame: St.nextStartFrame,
          currentDurationFrames: St.nextEndFrame - St.nextStartFrame,
          deltaFrames: St.nextStartFrame - re.origStartFrame
        };
        Re.current = Et, Fe(Et);
      } else {
        const Lt = re.origStartFrame + re.origDurationFrames, _t = Lt + qt, St = pt(_t, {
          excludeClipId: re.clipId,
          laneWidthPx: re.laneWidthPx
        }), Et = as({
          edge: "out",
          currentStartFrame: re.origStartFrame,
          currentEndFrame: Lt,
          currentSourceInFrame: re.origSourceInFrame,
          currentSourceOutFrame: re.origSourceInFrame + re.origDurationFrames,
          mediaDurationFrames: re.mediaDurationFrames,
          requestedFrame: St.frame,
          fps: te,
          maxEndFrame: re.maxNeighborEndFrame
        });
        $e(St.snapped ? Et.clampedFrame : null);
        const Ht = {
          ...re,
          currentDurationFrames: Et.nextEndFrame - Et.nextStartFrame,
          deltaFrames: Et.nextEndFrame - Lt
        };
        Re.current = Ht, Fe(Ht);
      }
    }, Ct = xs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: Z,
      onEndTransaction: () => {
        U.current = null, W?.();
      },
      onMove: Oe,
      onAbort: () => {
        Re.current = null, Fe(null), $e(null);
      },
      onCommit: () => {
        const je = Re.current;
        if (Re.current = null, Fe(null), $e(null), !!je)
          if (je.kind === "move") {
            const re = i.find(
              (Dt) => Dt.id === je.targetTrackId
            );
            re && re.kind !== je.sourceTrackKind ? Ce(
              s === "zh-CN" ? `「${vs(je.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${je.sourceTrackKind} clip onto ${re.kind} track`
            ) : re && re.locked ? ye(re) : B && (je.currentStartFrame !== je.origStartFrame || je.targetTrackId !== je.sourceTrackId) && B(
              je.clipId,
              je.targetTrackId,
              At(je.currentStartFrame, te)
            );
          } else je.kind === "trim-in" && X ? je.deltaFrames !== 0 && X(
            je.clipId,
            "in",
            At(je.deltaFrames, te)
          ) : je.kind === "trim-out" && X && je.deltaFrames !== 0 && X(
            je.clipId,
            "out",
            At(je.deltaFrames, te)
          );
      },
      onCommitError: (je) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", je), Ce(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    U.current = Ct;
  }, M = (u, $) => {
    const T = $.timelineStart.value, H = Math.max(1, Wt($, te)), se = T + H, I = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let ve;
    if (I && I.width > 0) {
      const kt = Math.min(
        1,
        Math.max(0, (u.clientX - I.left) / I.width)
      );
      ve = Math.round(kt * xe);
    } else
      ve = Math.round(T + H / 2);
    const De = pt(ve, {
      excludeClipId: $.id,
      laneWidthPx: I?.width
    }), ut = ts(te);
    return H >= ut * 2 ? Math.min(se - ut, Math.max(T + ut, De.frame)) : Math.min(se - 1, Math.max(T + 1, De.frame));
  }, oe = (u, $, T) => {
    if (ue === "blade") {
      if (u.stopPropagation(), ye($)) return;
      const H = T.timelineStart.value, se = Math.max(1, Wt(T, te)), ne = H + se, I = ts(te), ve = Pe && Pe.clipId === T.id ? Pe.frame : M(u, T);
      if (se < I * 2 || ve - H < I || ne - ve < I) {
        Ce(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), Te(null);
        return;
      }
      P ? P(T.id, ve) : (w(At(ve, te)), S(T.id)), Te(null);
      return;
    }
    g(T.id);
  }, Ge = (u, $, T) => {
    if (!k) return;
    const H = u.kind === "audio" ? "audio" : "video", se = $ ? i.find((I) => I.id === $) : (() => {
      const I = i.filter((De) => De.kind === H);
      return I.find((De) => !De.locked) ?? I[0];
    })();
    if (!se) return;
    if (se.kind !== H) {
      Ce(
        s === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${vs(se.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (ye(se)) return;
    k(se.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: T ?? o.value,
      durationFrames: Math.min(u.durationFrames, Math.round(te * 4)),
      mode: "insert"
    });
    const ne = yt.get(se.id);
    Ce(
      s === "zh-CN" ? `已将素材插入到 ${ne?.shortLabel ?? se.name}` : `Inserted media onto ${ne?.shortLabel ?? se.name}`
    );
  }, xt = (u, $) => {
    u.preventDefault();
    const T = u.dataTransfer?.getData("application/x-ovs-media");
    if (T)
      try {
        const H = JSON.parse(T), se = u.currentTarget.getBoundingClientRect(), ne = se.width > 0 ? Math.min(1, Math.max(0, (u.clientX - se.left) / se.width)) : 0, I = Math.round(ne * xe);
        Ge(H, $.id, I);
      } catch {
      }
  }, ct = r.useCallback(() => {
    const u = ze.current;
    if (!u || !Y) {
      ze.current = null, pe(null);
      return;
    }
    const $ = u.text.trim();
    if (!$) {
      ze.current = null, pe(null);
      return;
    }
    const T = Math.max(0, Math.round(u.startFrame)), H = Math.max(T + 1, Math.round(u.endFrame));
    ze.current = null, pe(null), Y(u.trackId, u.clipId, {
      id: u.cueId,
      range: es(
        At(T, te),
        At(H - T, te)
      ),
      text: $
    });
  }, [Y, te]), ot = r.useCallback(() => {
    ze.current = null, pe(null);
  }, []), Vt = (u) => {
    if (ye(u) || !Y) return;
    const $ = u.clips[0];
    if (!$) return;
    const T = Math.max(0, o.value), H = Math.max(12, Math.round(te * 2)), se = `cue_custom_${Date.now().toString(36).slice(-5)}`, ne = {
      id: se,
      range: es(
        At(T, te),
        At(H, te)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Y(u.id, $.id, ne), y.current.open();
    const I = {
      trackId: u.id,
      clipId: $.id,
      cueId: se,
      text: ne.text,
      startFrame: T,
      endFrame: T + H
    };
    ze.current = I, pe(I);
  }, Ft = b.filter(
    (u) => Xs(u, Ne)
  ), Mt = N.slice(-3).reverse(), ft = Mt.length > 0 ? Mt.map((u) => ({
    id: u.id,
    name: ea[u.role].displayNameZh,
    color: ea[u.role].colorHex,
    text: u.summaryZh
  })) : Ft.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), Pt = (u) => Ft.find(($) => $.targetAnchor === u) ?? null, Gt = (u) => {
    const $ = ii(u.id, 36), T = $.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${T} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: $.map((H, se) => {
          const ne = Math.max(2, H * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: se * 4 + 0.5,
              y: (14 - ne) / 2,
              width: 2.5,
              height: ne,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            se
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ue === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ue,
      "data-snapping-enabled": C ? "true" : "false",
      "data-track-density": Ue,
      style: {
        "--aio-track-row-height": `${Gs[Ue]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: s === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: ft.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : ft.map((u) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: u.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: u.name }),
                /* @__PURE__ */ e.jsx("span", { children: u.text })
              ] }, u.id)) }),
              ke && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: ke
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
                disabled: a,
                children: a ? "导入中…" : "导入素材"
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ue === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ue === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    he("select"), Te(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ue === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ue === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => he("blade"),
                  children: s === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${C ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": C,
                title: "磁吸对齐开关 (N)",
                onClick: () => Ve((u) => !u),
                children: s === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: Nt || !m,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: v,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: Nt || !m || !F,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: L,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: Nt,
                onClick: Tt,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: Nt,
                onClick: _,
                children: s === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !p || !J,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => J?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !c || !K,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => K?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Be ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Be,
                onClick: () => tt((u) => !u),
                children: s === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: ca(o)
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
                max: Xe,
                step: 1,
                value: o.value,
                onChange: (u) => w(At(Number(u.target.value), te))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": s === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((u) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Ue === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Ue === u.id,
                    title: `${s === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => Ke(u.id),
                    children: s === "zh-CN" ? u.zh : u.en
                  },
                  u.id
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
                  "aria-label": s === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: s === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: R <= Yt,
                  onClick: () => Je((u) => hs(u, "out")),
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
                  min: Yt,
                  max: Jt,
                  step: oa,
                  value: R,
                  onChange: (u) => Je(Number(u.target.value))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": s === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: s === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: R >= Jt,
                  onClick: () => Je((u) => hs(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(R * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => de(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${le ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": le,
                title: le ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => G?.(),
                children: le ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Be && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ae.map((u) => {
            const $ = Qt(u.label), T = (u.durationFrames / Math.max(1, te)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (H) => {
                  H.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: $ }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    T,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => Ge(u),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        Nt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: mt, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: R > 1 ? `${Math.round(R * 100)}%` : "100%" },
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
                      disabled: !V,
                      onClick: () => V?.(),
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
                    ref: it,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Xe,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: d,
                    children: [
                      Ie.map((u) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      fe !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, fe / Math.max(1, xe) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ye}%` },
                          title: ca(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((u) => {
                const $ = yt.get(u.id), T = $?.anchor ?? `track:${u.id}`, H = $?.shortLabel ?? u.name, se = Pt(T), ne = ce !== null && ce.kind === "move" && ce.targetTrackId === u.id && ce.sourceTrackId !== u.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ne ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": T,
                    style: se ? {
                      boxShadow: `inset 0 0 0 1.5px ${se.colorHex}`,
                      background: `${se.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: H }),
                          se && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${T}`,
                              style: { background: se.colorHex },
                              children: se.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && Y && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Vt(u),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${u.id}`,
                              "aria-pressed": u.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => D?.(u.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${u.id}`,
                              "aria-pressed": u.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => A(u.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${u.id}`,
                              "aria-pressed": u.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => ee(u.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${u.id}`,
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => xt(I, u),
                          onMouseLeave: () => {
                            Pe?.trackId === u.id && Te(null);
                          },
                          children: [
                            u.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${u.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            jt.filter((I) => I.isDownbeat).map((I) => {
                              const ve = Math.min(
                                100,
                                I.frame / Math.max(1, xe) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${ve}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${I.id}`
                              );
                            }),
                            fe !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, fe / Math.max(1, xe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Pe && Pe.trackId === u.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Pe.frame / Math.max(1, xe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ye}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (I) => I.subtitleCues.map((ve) => {
                                const De = ve.range.startTime.value, ut = Math.max(1, ve.range.duration.value), kt = De / Math.max(1, xe) * 100, zt = Math.max(
                                  8,
                                  ut / Math.max(1, xe) * 100
                                ), wt = z !== null && z.cueId === ve.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${wt ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${ve.id}`,
                                    style: {
                                      left: `${kt}%`,
                                      width: `${zt}%`,
                                      opacity: u.muted ? 0.45 : 1
                                    },
                                    onClick: () => g(I.id),
                                    onDoubleClick: (be) => {
                                      if (be.stopPropagation(), ye(u)) return;
                                      y.current.open();
                                      const Me = {
                                        trackId: u.id,
                                        clipId: I.id,
                                        cueId: ve.id,
                                        text: ve.text,
                                        startFrame: De,
                                        endFrame: De + ut
                                      };
                                      ze.current = Me, pe(Me);
                                    },
                                    children: wt ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (be) => be.stopPropagation(),
                                        onPointerDown: (be) => be.stopPropagation(),
                                        onBlur: (be) => {
                                          const Me = be.relatedTarget, Oe = !!(Me && be.currentTarget.contains(Me));
                                          y.current.handleBlur(
                                            Oe,
                                            ct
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
                                              value: z.text,
                                              onChange: (be) => {
                                                const Me = be.target.value;
                                                pe((Oe) => {
                                                  const Ct = Oe ? { ...Oe, text: Me } : null;
                                                  return ze.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (be) => {
                                                (be.key === "Enter" || be.key === "Escape") && (be.preventDefault(), y.current.handleKeyDown(
                                                  be.key,
                                                  ct,
                                                  ot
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
                                              value: z.startFrame,
                                              onChange: (be) => {
                                                const Me = Number(be.target.value);
                                                pe((Oe) => {
                                                  const Ct = Oe ? { ...Oe, startFrame: Me } : null;
                                                  return ze.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (be) => {
                                                (be.key === "Enter" || be.key === "Escape") && (be.preventDefault(), y.current.handleKeyDown(
                                                  be.key,
                                                  ct,
                                                  ot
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
                                              value: z.endFrame,
                                              onChange: (be) => {
                                                const Me = Number(be.target.value);
                                                pe((Oe) => {
                                                  const Ct = Oe ? { ...Oe, endFrame: Me } : null;
                                                  return ze.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (be) => {
                                                (be.key === "Enter" || be.key === "Escape") && (be.preventDefault(), y.current.handleKeyDown(
                                                  be.key,
                                                  ct,
                                                  ot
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
                                                y.current.handleExplicitSave(
                                                  ct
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
                                        children: ve.text
                                      }
                                    )
                                  },
                                  ve.id
                                );
                              })
                            ) : u.clips.map((I) => {
                              const ve = ce?.clipId === I.id, De = ve ? ce.currentStartFrame : I.timelineStart.value, ut = ve ? ce.currentDurationFrames : Math.max(1, Wt(I, te)), kt = De / Math.max(1, xe) * 100, zt = Math.max(
                                4,
                                ut / Math.max(1, xe) * 100
                              ), wt = I.id === m, be = `clip:${I.id}`, Me = Pt(be);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": wt,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": De,
                                  "data-clip-duration-frames": ut,
                                  "data-ovs-target": be,
                                  className: `timeline-clip ${Ii(u.kind)} ${wt ? "clip-selected" : ""} ${ve ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${kt}%`,
                                    width: `${zt}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Me ? {
                                      borderColor: Me.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Me.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Oe) => f(Oe, "move", u, I),
                                  onMouseMove: (Oe) => {
                                    if (ue !== "blade" || u.locked) return;
                                    const Ct = M(Oe, I);
                                    Te({
                                      trackId: u.id,
                                      clipId: I.id,
                                      frame: Ct
                                    });
                                  },
                                  onClick: (Oe) => oe(Oe, u, I),
                                  onKeyDown: (Oe) => {
                                    (Oe.key === "Enter" || Oe.key === " ") && (Oe.preventDefault(), g(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Oe) => f(Oe, "trim-in", u, I)
                                      }
                                    ),
                                    I.transitionIn && /* @__PURE__ */ e.jsxs(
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
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: I.name }),
                                      I.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${I.id}`,
                                          title: `公式与架构动效 · ${I.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      I.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${I.id}`,
                                          title: `3D 动效 · ${I.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!I.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${I.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Me && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: Me.colorHex },
                                          children: Me.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && Gt(I),
                                    I.transitionOut && /* @__PURE__ */ e.jsxs(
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
                                    ve && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: _i(ce.deltaFrames, te)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Oe) => f(Oe, "trim-out", u, I)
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
                  u.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Ei = {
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
function Ti(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Ys({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: m = [],
  activeCompareCandidateId: b,
  onSelectOption: N,
  onFreeformReply: p,
  onToggleSplitComparePatch: c,
  onToggleAutoApprovePolicy: x,
  onRollbackConflictAudit: h
}) {
  const [g, w] = r.useState(""), [S, P] = r.useState({}), B = Ei[a.triggerKind], X = i ?? hn, F = [...a.options].sort((E, k) => E.recommended && !k.recommended ? -1 : !E.recommended && k.recommended ? 1 : 0), O = s ? Math.round(
    s.steps.reduce((E, k) => {
      const Y = S[k.stepId], J = Y?.enabledByUser ?? k.enabledByUser, K = !!Y?.downgradeToLocal;
      return !J || K || k.routeTier !== "external_paid_hero" ? E : E + k.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, _ = (E) => {
    E.preventDefault();
    const k = g.trim();
    k && (p(a, k), w(""));
  }, D = n?.candidates[0] ?? null, A = Qt(a.pausedNodeId), ee = new Set(m), V = (o ?? []).filter(
    (E) => !ee.has(E.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${B.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": B.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? B.badgeZh : B.badgeEn }),
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${A}` : `Paused: ${A}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: a.contextSummaryZh }),
        a.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ e.jsxs(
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
                    (O ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((E) => {
                const k = S[E.stepId], Y = k?.enabledByUser ?? E.enabledByUser, J = !!k?.downgradeToLocal, K = Ti(E, J);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${E.stepId}`,
                    "data-route-tier": J ? "local_zero_cost" : E.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (Z) => P((W) => ({
                              ...W,
                              [E.stepId]: {
                                ...W[E.stepId],
                                enabledByUser: Z.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: E.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${K.cls}`, children: K.label }),
                        E.routeTier === "external_paid_hero" && !J && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${E.stepId}`,
                            onClick: () => P((Z) => ({
                              ...Z,
                              [E.stepId]: {
                                ...Z[E.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  E.stepId
                );
              }) })
            ]
          }
        ),
        a.triggerKind === "budget_cap_exceeded" && /* @__PURE__ */ e.jsxs(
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
        a.triggerKind === "multi_bot_conflict_decision" && n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              n.cascadingConflict && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                n.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              n.status === "all_fail_qc" && n.failingQcItemsZh && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((E) => /* @__PURE__ */ e.jsx("li", { children: E }, E)) })
              ] }),
              D && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    D.score.weightedTotal,
                    " 分"
                  ] }),
                  c && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === D.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => c(
                        D.candidateId,
                        D.patchPayload
                      ),
                      children: b === D.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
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
                ].map((E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: E.label }),
                    /* @__PURE__ */ e.jsx("span", { children: E.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${E.val}%` }
                    }
                  ) })
                ] }, E.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((E, k) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${E.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      k + 1,
                      " ",
                      E.origin === "hybrid_merged" ? "融合最优" : E.authorBotIds.map((Y) => Qt(Y)).join(" + "),
                      " · ",
                      E.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      E.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                E.candidateId
              )) }),
              x && /* @__PURE__ */ e.jsx(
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
                        checked: X.mode === "authorized_bot_auto",
                        onChange: (E) => x(E.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      X.mode === "authorized_bot_auto" ? `开启 · >=${X.minOutcomeScore}分且领先+${X.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              V.length > 0 && h && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: V.slice(-2).map((E, k) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  k + 1,
                  " · ",
                  E.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${E.auditId}`,
                    onClick: () => h(E.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, E.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: F.map((E) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${E.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${E.optionId}`,
            "data-action-type": E.actionType,
            onClick: () => N(a, E, S),
            children: E.labelZh
          },
          E.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: _, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: (E) => w(E.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function $i(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function ta(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let c = 0; c < t.length; c++)
    t[c] === "\\" && /[\\`*_[\]()]/.test(t[c + 1] ?? "") ? s[++c] = 1 : t[c] === "(" ? i.push(c) : t[c] === ")" && i.length && (n[i.pop()] = c);
  const o = new Int32Array(t.length + 1), m = new Int32Array(t.length + 1), b = new Int32Array(t.length + 1);
  for (let c = t.length - 1; c >= 0; c--)
    o[c] = t[c] === "`" ? c : o[c + 1], m[c] = !s[c] && t[c] === "*" ? c : m[c + 1], b[c] = !s[c] && t[c] === "]" ? c : b[c + 1];
  const N = [];
  let p = 0;
  for (let c = 0; c < t.length; c++) {
    let x, h;
    if (s[c + 1])
      h = c + 1, x = t[h];
    else if (t[c] === "`" && o[c + 1] > c + 1)
      h = o[c + 1], x = /* @__PURE__ */ e.jsx("code", { children: t.slice(c + 1, h) }, c);
    else if (t[c] === "[") {
      const g = b[c + 1];
      if (g <= c + 1 || t[g + 1] !== "(" || (h = n[g + 1], h <= g + 2)) continue;
      const w = $i(t.slice(g + 2, h)), S = ta(t.slice(c + 1, g), a + 1);
      x = w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: S }, c) : /* @__PURE__ */ e.jsx(r.Fragment, { children: S }, c);
    } else if (t[c] === "*") {
      const g = t[c + 1] === "*", w = c + (g ? 2 : 1), S = m[w] ?? 0;
      if (S <= w || g && t[S + 1] !== "*") continue;
      const P = ta(t.slice(w, S), a + 1);
      h = S + (g ? 1 : 0), x = g ? /* @__PURE__ */ e.jsx("strong", { children: P }, c) : /* @__PURE__ */ e.jsx("em", { children: P }, c);
    } else continue;
    N.push(t.slice(p, c), x), p = h + 1, c = h;
  }
  return N.push(t.slice(p)), N;
}
const Js = /^\s*```/, Qs = /^\s*(#{1,6})\s+(.+)$/, Wa = /^\s*([-*]|(\d+)\.)\s+(.+)$/, la = /^\s*>\s?/, gs = (t) => Js.test(t) || Qs.test(t) || Wa.test(t) || la.test(t);
function Ua(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function Fi(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = Ua(t), n = Ua(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const Ns = (t) => ta(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function ys(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    ta(a)
  ] }, s));
}
function Di({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const m = o.match(Qs), b = o.match(Wa), N = Fi(o, a[n]);
    if (Js.test(o)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (m) {
      const p = m[1].length === 1 ? "h1" : m[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: ta(m[2]) }, i));
    } else if (b) {
      const p = b[2] !== void 0, c = [b[3]];
      for (; ; ) {
        const h = a[n]?.match(Wa);
        if (!h || p !== (h[2] !== void 0)) break;
        c.push(h[3]), n++;
      }
      const x = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(x, { start: p ? Number(b[2]) : void 0, children: c.map((h, g) => /* @__PURE__ */ e.jsx("li", { children: ta(h) }, g)) }, i));
    } else if (la.test(o)) {
      const p = [o.replace(la, "")];
      for (; n < a.length && la.test(a[n]); ) p.push(a[n++].replace(la, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: ys(p) }, i));
    } else if (N) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !gs(a[n]); )
        p.push(Ua(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: N.cells.map((c, x) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: N.align[x] }, children: Ns(c) }, x)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((c, x) => /* @__PURE__ */ e.jsx("tr", { children: N.cells.map((h, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: N.align[g] }, children: Ns(c[g] ?? "") }, g)) }, x)) })
      ] }) }, i));
    } else {
      const p = [o];
      for (; n < a.length && a[n].trim() && !gs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: ys(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Ri(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Ai(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function Oi({ messageId: t, steps: a, live: s }) {
  const n = r.useRef(null);
  return r.useEffect(() => {
    s && n.current && (n.current.scrollTop = n.current.scrollHeight);
  }, [s, a]), /* @__PURE__ */ e.jsx("ul", { ref: n, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: a.map((i) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ e.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function Pi(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, m]) => m > 1 ? `${o} ×${m}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const zi = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], js = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Li = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Bi(t) {
  return ea[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Hi(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function To({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: m = null,
  guardrailMessage: b,
  permissionMode: N = "ask_before_generating",
  budgetGuard: p = Ds,
  costLedger: c = [],
  activeExecutionPlan: x = null,
  pendingNeedsMeCards: h = [],
  conflictSessions: g = [],
  autoApprovePolicy: w,
  conflictAuditLog: S = [],
  rolledBackAuditIds: P = [],
  initialCostLedgerOpen: B = !1,
  roomTitle: X = null,
  roomMode: F = "local_builtin_studio",
  orcaGroupTitle: O,
  orcaConnected: _ = !1,
  discoveredBots: D,
  defaultResponderBotId: A = "director-bot",
  roomMessages: ee = [],
  harnessManifest: V,
  continueInOrcaNote: E = null,
  orcaDispatchFeedback: k,
  queuedFollowUps: Y = [],
  nativeFollowUp: J = !1,
  canRetryOrcaReply: K,
  onRetryOrcaReply: Z,
  canUndoChatActions: W,
  onUndoChatActions: Q,
  onAdoptChatActions: q,
  onConfirmChatMedia: le,
  teamLiveStatus: G = [],
  initialTeamMenuOpen: ue = !1,
  initialMoreMenuOpen: he = !1,
  initialMembersPopoverOpen: C = !1,
  onSetDefaultResponderBotId: Ve,
  onOpenManageBotsDrawer: R,
  onOpenImportOrcaGroupWizard: de,
  onOpenCreateTeamTemplateWizard: me,
  onContinueInOrca: _e,
  onRetryOrcaDispatch: Ue,
  onPickAttachments: Ke,
  onDropAttachments: et,
  onSendRoomMessage: Be,
  onInterruptTurn: tt,
  onQueueFollowUp: Pe,
  onRunFourBotDemo: Te,
  onSendInstruction: fe,
  onAcceptPatch: $e,
  onRetryPatch: ce,
  onRejectPatch: Fe,
  onToggleComparePatch: z,
  onPromoteTakeProposal: pe,
  onChangePermissionMode: ke,
  onUpdateBudgetCap: He,
  onSelectNeedsMeOption: lt,
  onFreeformNeedsMeReply: nt,
  onToggleSplitCompareCandidate: it,
  onToggleAutoApprovePolicy: mt,
  onRollbackConflictAudit: at,
  shotRoutingPreview: qe = null,
  onOpenModelSettings: we
}) {
  const [Se, Re] = r.useState(""), [ze, y] = r.useState(ue), [U, ie] = r.useState(he), [Ne, Ce] = r.useState(
    C
  ), [te, Xe] = r.useState(B), [xe, Ot] = r.useState([]), [Nt, yt] = r.useState(null), [jt, st] = r.useState(!1), [Ae, Ie] = r.useState(!1), [Ye, We] = r.useState(!1), [Ze, Je] = r.useState(), [dt, bt] = r.useState(-1), [pt, rt] = r.useState([]), ye = r.useRef(), [v, L] = r.useState({}), Tt = r.useRef(null), $t = r.useRef(null), d = r.useRef(null), f = r.useRef(null), M = r.useRef(!0), oe = r.useRef(0), Ge = ee.some((l) => l.turnTrace?.state === "working"), [xt, ct] = r.useState(Date.now), ot = r.useRef(null), Vt = r.useRef(null), Ft = Fs(c);
  r.useEffect(() => {
    const l = f.current;
    l && M.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [ee]), r.useEffect(() => {
    const l = f.current;
    if (!l || typeof ResizeObserver > "u") return;
    const j = new ResizeObserver(() => {
      M.current && (l.scrollTop = l.scrollHeight);
    });
    return j.observe(l), () => j.disconnect();
  }, []), r.useEffect(() => {
    if (!Ge) return;
    ct(Date.now());
    const l = setInterval(() => ct(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [Ge]);
  const Mt = D?.filter((l) => l.origin === "orca_real_bot") ?? [], ft = F === "orca_linked_group" ? Mt.filter(ss) : [], Pt = ft.length > 0 ? ft : bn(A), Gt = Ze?.query ?? "", u = ft.filter(({ displayName: l }) => l.toLowerCase().includes(Gt)), $ = /* @__PURE__ */ new Set([...pt, ...[...ee].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), H = [
    ...fn.some((l) => l.includes(Gt)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from($).flatMap((l) => u.filter(({ botId: j }) => j === l))
  ], se = u.filter(({ botId: l }) => !$.has(l)), ne = [...H, ...se], I = !!(Ze && ne.length);
  r.useEffect(() => {
    if (ye.current === void 0 || !ot.current) return;
    const l = ye.current;
    ye.current = void 0, ot.current.focus(), ot.current.setSelectionRange(l, l);
  }, [Se]);
  const ve = ft.filter((l) => !l.paused).length, De = ft.length > 0 ? "orca_linked_group" : "local_builtin_studio", ut = De === "local_builtin_studio" && Mt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Mt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: de, children: "导入已有团队" })
  ] }), kt = Pt.find((l) => l.botId === A) ?? Pt[0] ?? null, zt = V ?? xn({
    roomMode: De,
    orcaConnected: _,
    linkedBotCount: ve
  }), wt = [...ee].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), be = () => {
    y(!1), ie(!1), Ce(!1);
  }, Me = () => {
    Je(void 0), Ie(!1), We(!1), Xe(!1);
  }, Oe = ze || U || Ne || I || Ae || Ye || te;
  r.useEffect(() => {
    if (!Oe) return;
    const l = (ae) => {
      ae.key === "Escape" && (be(), Me());
    }, j = (ae) => {
      const ge = ae.target;
      if (ge instanceof Node) {
        if (!Tt.current?.contains(ge)) {
          be(), Me();
          return;
        }
        $t.current?.contains(ge) || be(), d.current?.contains(ge) || Me();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", j), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", j);
    };
  }, [Oe]);
  const Ct = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, je = (l, j) => {
    const ae = l.slice(0, j), ge = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(ae), Qe = ge?.[1]?.toLowerCase();
    if (Qe === void 0 || Qe.includes(" ") && !ft.some(({ displayName: pa }) => pa.toLowerCase().startsWith(Qe))) {
      Je(void 0);
      return;
    }
    const ht = j - (ge?.[1]?.length ?? 0) - 1, Rt = l[ht - 1];
    if (Rt && /[._%+@-]/.test(Rt)) {
      Je(void 0);
      return;
    }
    Ze?.start === ht && Ze.end === j && Ze.query === Qe || (Je({ start: ht, end: j, query: Qe }), bt(-1), We(!1), Xe(!1));
  }, re = (l, j) => {
    Re(l), l.startsWith("/") ? (Ie(!0), Je(void 0), We(!1), Xe(!1)) : (Ie(!1), je(l, j));
  }, Dt = async (l) => {
    yt(null);
    try {
      const j = await l();
      Ot((ae) => [...new Map(
        [...ae, ...j].map((ge) => [ge.filePath, ge])
      ).values()].slice(0, 16));
    } catch (j) {
      yt(j instanceof Error ? j.message : String(j));
    }
  }, qt = (l) => Dt(
    async () => l.map((j) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: gn(j.name),
      filePath: j.name,
      displayName: j.name,
      ...j.type ? { mimeType: j.type } : {},
      sizeBytes: j.size
    }))
  ), Lt = (l) => {
    l.preventDefault(), st(!1);
    const j = Array.from(l.dataTransfer.files);
    j.length && (et ? Dt(() => et(j)) : qt(j));
  }, _t = (l = !1) => {
    const j = Se.trim();
    if (!(!j && xe.length === 0)) {
      if (l && !J && Pe) {
        Pe(j), Re(""), ot.current && (ot.current.style.height = "auto");
        return;
      }
      Be ? Be({
        content: j,
        ...xe.length > 0 ? { attachments: xe } : {}
      }) : fe(j), Re(""), Ot([]), Me(), ot.current && (ot.current.style.height = "auto");
    }
  }, St = (l) => {
    l.preventDefault(), _t(!1);
  }, Et = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (I) {
        if (l.key === "Escape") {
          l.preventDefault(), Je(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const j = ne.length, ae = dt < 0 ? l.key === "ArrowDown" ? 0 : j - 1 : (dt + (l.key === "ArrowDown" ? 1 : -1) + j) % j;
          bt(ae), document.getElementById(`mention-option-${ne[ae]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const j = ne[Math.max(dt, 0)];
          j && Ht(j);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), _t(!!wt));
    }
  }, Ht = (l) => {
    if (!Ze) return;
    const j = `@${l.displayName} `, ae = Se.slice(Ze.end).replace(/^ +/, "");
    ye.current = Ze.start + j.length, Re(Se.slice(0, Ze.start) + j + ae), l.botId !== "everyone" && rt((ge) => [l.botId, ...ge.filter((Qe) => Qe !== l.botId)]), Je(void 0);
  }, Ca = (l) => {
    L((j) => ({
      ...j,
      [l]: !j[l]
    }));
  }, wa = () => {
    ke?.(N === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Xt = kt ? kt.displayName : "分镜导演", aa = new Map(G.map((l) => [l.botId, l])), sa = G.filter(({ state: l }) => l === "working").length, na = zt.mcpServers[0], Ya = X?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ma = De === "orca_linked_group" ? `${ve} 位真实 Bot 已连接 · ${sa} 位工作中 · 默认负责人：${Xt}` : `本地协作模式 · 默认负责人：${Xt}（连接 Orca 后可切换真实团队）`, sn = new Set(P), ia = [...S].reverse().find((l) => !sn.has(l.auditId)), nn = n.length > 0 || i.length > 0, Ja = ee.length > 0 || h.length > 0 || !!(qe && qe.length > 0) || !!(ia && at), Sa = `$${Ft.toFixed(2)}/$${Hi(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Tt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": De,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: $t,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ve > 0 && _ ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ve > 0 && _ ? "green" : "muted",
                    title: O ? `${O} · ${ma}` : ma,
                    "aria-label": O ? `${O} · ${ma}` : ma
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": O ? !0 : void 0, title: O ?? Ya, children: O ? `Orca Group · ${O}` : Ya }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": Ne,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Xt}）`,
                    onClick: () => {
                      const l = !Ne;
                      be(), Ce(l);
                    },
                    children: [
                      De === "local_builtin_studio" ? "内置预览 · " : "",
                      Pt.length,
                      " 人"
                    ]
                  }
                ),
                h.length > 0 && /* @__PURE__ */ e.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      h.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${ze ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": ze,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !ze;
                      be(), y(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${U ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": U,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !U;
                      be(), ie(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              Ne && /* @__PURE__ */ e.jsxs(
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
                        Xt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: De === "orca_linked_group" ? `${ve} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Pt.map((l) => {
                      const j = l.botId === kt?.botId, ae = _ && l.origin === "orca_real_bot" && ss(l) && !l.paused, ge = aa.get(l.botId), Qe = ge?.state === "waiting" ? "dot-warn" : ge?.state === "offline" ? "dot-muted" : ae ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${j ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(j),
                          "data-online-dot": ae ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Qe}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : ge ? js[ge.state] : ae ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${j ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: j ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": j,
                                onClick: () => {
                                  Ve?.(l.botId), Ce(!1);
                                },
                                children: j ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        l.botId
                      );
                    })
                  ]
                }
              ),
              ze && /* @__PURE__ */ e.jsxs(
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
                          y(!1), de?.();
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
                          y(!1), me?.();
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
                          y(!1), R?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "continue-in-orca-btn",
                        onClick: () => {
                          y(!1), _e?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    na && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${na.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: na.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              U && /* @__PURE__ */ e.jsxs(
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
                        disabled: a,
                        onClick: () => {
                          ie(!1), Te("brand-15s-flagship");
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
                        disabled: a,
                        onClick: () => {
                          ie(!1), Te("tech-unboxing-15s");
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
                        disabled: a,
                        onClick: () => {
                          ie(!1), Te("mood-color-demo");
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
                          ie(!1), Me(), Xe((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Sa,
                          "）"
                        ]
                      }
                    ),
                    we && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ie(!1), we();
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
        G.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Pt.map(({ botId: l, displayName: j }) => {
          const ae = aa.get(l);
          return ae && /* @__PURE__ */ e.jsxs("div", { "data-state": ae.state, title: ae.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              j,
              " · ",
              js[ae.state]
            ] }),
            ae.activeSummary && /* @__PURE__ */ e.jsx("small", { children: ae.activeSummary })
          ] }, l);
        }) }),
        ut,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: f,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? M.current = !0 : l.scrollTop < oe.current && (M.current = !1), oe.current = l.scrollTop;
            },
            onClick: be,
            children: [
              O && /* @__PURE__ */ e.jsx("small", { role: "note", children: "受 Orca CLI 限制，指令通过各成员直连会话协同驱动" }),
              E && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: E
                }
              ),
              s && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: s
                }
              ),
              b && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: b
                }
              ),
              !Ja && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                ut,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: zi.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Be ? Be({ content: l }) : fe(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              ee.map((l) => {
                const j = l.turnTrace, ae = j?.actionExecution, ge = k?.[l.messageId], Qe = !!v[l.messageId], ht = j?.state === "working", Rt = j?.activitySteps?.length ? j.activitySteps : j ? Ri(j) : [], pa = [...Rt].reverse().find((Ee) => Ee.kind === "tool" && Ee.state === "running"), Qa = [...Rt].reverse().find((Ee) => Ee.kind === "assistant_note"), ha = ht && j.agentStatusDetail === "waiting_approval", Ia = Ai(j?.startedAtMs, ht ? Math.max(xt, j.startedAtMs ?? 0) : j?.completedAtMs), on = ha ? "等待确认中" : pa ? `正在执行：${pa.label}` : "思考中", rn = !ht || l.content !== Qa?.label && l.content !== Qa?.detail && !(j.orcaChatId && Rt.length && l.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${l.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${l.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.senderName }),
                        j && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${j.state}`,
                            "data-testid": `turn-state-pill-${l.messageId}`,
                            children: Li[j.state]
                          }
                        )
                      ] }),
                      ht && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: j.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        on,
                        Rt.length > 0 && ` · ${Rt.length} 步`,
                        Ia !== void 0 && ` · ${Ia}s`
                      ] }),
                      Rt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ht && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": Qe,
                            onClick: () => Ca(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Qe ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Pi(Rt, Ia) })
                            ]
                          }
                        ),
                        (ht || Qe) && /* @__PURE__ */ e.jsx(Oi, { messageId: l.messageId, steps: Rt, live: ht })
                      ] }),
                      rn && (j?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(Di, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      ae && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: ae.summaryZh }),
                        ae.status === "applied" && W?.(ae.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Q?.(l.messageId), children: "撤销" }),
                        ae.pendingActions?.some((Ee) => Ee.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => q?.(l.messageId), children: "采纳到时间轴" }),
                        ae.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          ae.skippedCount,
                          " 项：",
                          ae.warnings?.at(-1)
                        ] }),
                        ae.pendingMediaAuthorizations?.map((Ee) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ba) => {
                              ba.preventDefault(), le?.(l.messageId, Ee.requestId, new FormData(ba.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: Ee.title ?? Ee.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: Ee.filePath, children: Ee.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[Ee.mediaKind],
                                " · ",
                                Ee.sizeBytes.toLocaleString(),
                                " B · ",
                                Ee.targetTrack ?? (Ee.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                Ee.startFrame !== void 0 ? `${Ee.startFrame} 帧` : Ee.startSec !== void 0 ? `${Ee.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !le, children: "确认授权并导入时间轴" })
                            ]
                          },
                          Ee.requestId
                        )),
                        ae.pendingActions?.map((Ee, ba) => Ee.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          Ee.prompt
                        ] }, ba))
                      ] }),
                      l.senderType === "system" && l.content === vn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: de,
                          children: "导入已有团队"
                        }
                      ),
                      j?.orcaChatId && (j.state === "blocked" || ha) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        ha && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        j.state === "blocked" && K?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Z?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => _e?.({
                          botId: l.senderId,
                          chatId: j.orcaChatId,
                          environment: j.orcaChatEnvironment
                        }), children: ha ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ge && /* @__PURE__ */ e.jsxs("div", { role: "error" in ge ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ge ? `未能派单到 Orca：${ge.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ge.messageId}`,
                        "error" in ge && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ue?.(l), children: "重试" }),
                        "error" in ge && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => _e?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((Ee) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Ee.displayName
                      ] }, Ee.attachmentId)) }),
                      j?.thinkingSummary && !ht && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${l.messageId}`,
                          children: [
                            "💭 ",
                            j.thinkingSummary
                          ]
                        }
                      ),
                      j?.artifactLinks && j.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${l.messageId}`,
                          children: j.artifactLinks.map((Ee) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Ee.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Ee.labelZh
                          ] }, Ee.artifactId))
                        }
                      ),
                      j && !j.orcaChatId && (j.state === "working" || j.state === "thinking" || j.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => tt?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              qe && qe.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        qe.reduce((l, j) => l + j.estimatedCostUsd, 0).toFixed(2),
                        qe.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: qe.map((l, j) => {
                      const ae = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${j + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              j + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: ae ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: ae ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ge) => Qt(ge)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        l.shotId
                      );
                    }) })
                  ]
                }
              ),
              h.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: h.map((l) => {
                const j = l.conflictId ? g.find(
                  (ge) => ge.conflictId === l.conflictId
                ) ?? null : null, ae = (l.planId && x?.planId === l.planId, x);
                return /* @__PURE__ */ e.jsx(
                  Ys,
                  {
                    locale: t,
                    card: l,
                    activePlan: ae,
                    conflictSession: j,
                    autoApprovePolicy: w,
                    conflictAuditLog: S,
                    rolledBackAuditIds: P,
                    activeCompareCandidateId: m,
                    onSelectOption: (ge, Qe, ht) => lt?.(ge, Qe, ht),
                    onFreeformReply: (ge, Qe) => nt?.(ge, Qe),
                    onToggleSplitComparePatch: it,
                    onToggleAutoApprovePolicy: mt,
                    onRollbackConflictAudit: at
                  },
                  l.decisionId
                );
              }) }),
              ia && at && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ia.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ia.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => at(ia.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ja && nn && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const j = Bi(l.authorBotId), ae = o === l.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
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
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: l.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${l.patchId}`,
                                onClick: () => $e(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => z(l.patchId),
                                children: ae ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => ce(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => Fe(l.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      l.patchId
                    );
                  }),
                  i.slice(0, 3).map((l) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${l.takeId}`,
                      style: {
                        borderLeftColor: ea["director-bot"].colorHex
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
                              children: ea["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: l.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${l.takeId}`,
                            onClick: () => pe(l.clipId, l.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    l.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: d,
            className: `ovs-composer-dock${jt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: St,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), st(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && st(!1);
            },
            onDrop: Lt,
            children: [
              te && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        p.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Sa
                      ] })
                    ] }),
                    He && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${p.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => He(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      we && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: we,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    c.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: c.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Qt(l.stepId),
                        " ·",
                        " ",
                        Qt(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !Ke && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: Vt,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    qt(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              Nt && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Nt
              ] }),
              I && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", H], ["BOTS", se]].map(([l, j]) => j.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    j.map((ae, ge) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${ae.botId}`,
                        "data-testid": `mention-option-${ae.botId}`,
                        "aria-selected": ne[Math.max(dt, 0)]?.botId === ae.botId,
                        onMouseDown: (Qe) => Qe.preventDefault(),
                        onClick: () => Ht(ae),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ge % 3}`, children: ae.botId === "everyone" ? "👥" : ae.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: ae.displayName }),
                          ae.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      ae.botId
                    ))
                  ] }, l))
                }
              ),
              Ae && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: zt.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        Re(`${l.command} `), Ie(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: l.command }),
                          /* @__PURE__ */ e.jsx("span", { children: l.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: l.available ? l.descriptionZh : l.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    l.command
                  ))
                }
              ),
              Ye && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: zt.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        Re(l.triggerPromptZh), We(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: l.descriptionZh })
                      ]
                    },
                    l.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                xe.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: xe.map((l) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${l.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            l.kind === "image" ? "🖼️" : l.kind === "video" ? "🎞️" : l.kind === "audio" ? "🎵" : "📄",
                            " ",
                            l.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${l.displayName}`,
                              onClick: () => Ot(
                                (j) => j.filter(
                                  (ae) => ae.attachmentId !== l.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      l.attachmentId
                    ))
                  }
                ),
                Y.length > 0 && /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: ot,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Xt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Se,
                    "aria-autocomplete": "list",
                    "aria-controls": I ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": I && dt >= 0 ? `mention-option-${ne[dt]?.botId}` : void 0,
                    onChange: (l) => {
                      re(l.target.value, l.target.selectionStart), Ct(l.target);
                    },
                    onSelect: (l) => {
                      const j = l.currentTarget;
                      j.selectionStart === j.selectionEnd && !j.value.startsWith("/") ? je(j.value, j.selectionStart) : Je(void 0);
                    },
                    onKeyDown: Et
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
                            className: "ovs-composer-icon-btn",
                            "data-testid": "harness-attach-file-btn",
                            "aria-label": "添加附件",
                            title: "添加素材附件",
                            onClick: () => {
                              Me(), Ke ? Dt(Ke) : Vt.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${I ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = ot.current;
                              if (!l || (l.focus(), I)) return;
                              Me();
                              const { selectionStart: j, selectionEnd: ae } = l, ge = Se.slice(0, j), Qe = ge + (ge && !/[\s\p{P}]$/u.test(ge) ? " @" : "@"), ht = Qe + Se.slice(ae);
                              ye.current = Qe.length, Re(ht), je(ht, Qe.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ae ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !Ae;
                              Me(), Ie(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ye ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !Ye;
                              Me(), We(l);
                            },
                            children: "✦"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${N === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": N,
                            "aria-pressed": N === "generate_without_asking",
                            title: N === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: wa,
                            children: N === "plan_only" ? "仅计划" : N === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        ke && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": N === "plan_only",
                            onClick: () => ke(N === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${te ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": te,
                            title: `点击展开费用账本（单次上限 $${p.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !te;
                              Me(), Xe(l);
                            },
                            children: Sa
                          }
                        ),
                        wt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => tt?.(wt.messageId),
                              children: "■"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-send-btn",
                              "data-testid": "harness-queue-followup-btn",
                              "aria-label": "队列追问",
                              title: "加入追问队列",
                              onClick: () => _t(!0),
                              children: "↵"
                            }
                          )
                        ] }) : /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "submit",
                            className: "ovs-composer-send-btn",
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
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Wi(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function ks(t, a, s, n, i, o, m, b, N) {
  const p = Wi(t) ? t.mediaRef.uri : void 0, c = t?.mediaRef.kind === "image", x = p ? m?.[p] : void 0, [h, g] = r.useState(), w = x ?? (h?.uri === p && h?.projectFilePath === N ? h?.url : void 0), [S, P] = r.useState(), B = r.useRef(null), X = t ? Le(t.sourceRange.startTime) + Math.min(Math.max(0, Le(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, F = r.useRef({ sourceTime: X, playing: s, muted: n });
  return F.current = { sourceTime: X, playing: s, muted: n }, r.useEffect(() => {
    if (!p || x || !b) return;
    let O = !0;
    return b(p).then((_) => {
      O && g({ uri: p, url: _, projectFilePath: N });
    }).catch(() => {
    }), () => {
      O = !1;
    };
  }, [p, x, b, N]), r.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const O = document.createElement("canvas");
    O.width = i, O.height = o;
    const _ = O.getContext("2d", { willReadFrequently: !0 });
    if (!_) return;
    const D = (k, Y, J) => {
      if (!Y || !J) return;
      const K = Math.min(i / Y, o / J);
      _.fillStyle = "#000", _.fillRect(0, 0, i, o), _.drawImage(k, (i - Y * K) / 2, (o - J * K) / 2, Y * K, J * K), P({ url: w, frame: _.getImageData(0, 0, i, o) });
    };
    if (c) {
      const k = new Image();
      return k.crossOrigin = "anonymous", k.onload = () => D(k, k.naturalWidth, k.naturalHeight), k.src = w, () => {
        k.onload = null, k.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    B.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let ee;
    const V = () => {
      !A.seeking && A.readyState >= 2 && D(A, A.videoWidth, A.videoHeight);
    }, E = () => {
      B.current === A && (V(), ee = A.requestVideoFrameCallback(E));
    };
    return A.onloadedmetadata = () => Cs(A, F.current, !0), A.onloadeddata = V, A.onseeked = V, A.requestVideoFrameCallback ? ee = A.requestVideoFrameCallback(E) : A.ontimeupdate = V, A.src = w, () => {
      B.current = null, ee !== void 0 && A.cancelVideoFrameCallback(ee), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, c, i, o]), r.useEffect(() => {
    B.current && Cs(B.current, F.current);
  }, [w, t?.id, X, s, n]), S?.url === w ? S?.frame : void 0;
}
function Cs(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const qa = 0.25, Xa = 4, Aa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ws = [0.5, 1, 1.5, 2, 3], vt = 480, gt = 270;
function Ss(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(qa, Math.min(Xa, t));
  return Math.round(a * 100) / 100;
}
function Is(t, a) {
  if (a === "in")
    return Aa.find((n) => n > t + 1e-4) ?? Xa;
  for (let s = Aa.length - 1; s >= 0; s -= 1) {
    const n = Aa[s];
    if (n < t - 1e-4)
      return n;
  }
  return qa;
}
function Ui(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Vi(t, a) {
  const s = ya(t.rate), n = ya(a);
  return s.num === n.num && s.den === n.den ? t.value : $s(t, a, "nearest").value;
}
function Zi(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Vi(a, n));
  return jn(t, n).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Ki(t, a, s) {
  const n = Math.max(0, Le(s));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || !Ut(g))) {
      for (const w of g.clips) {
        if (!w.enabled) continue;
        const S = Le(w.timelineStart), P = S + Math.max(0.04, Le(w.sourceRange.duration));
        if (n >= S - 1e-4 && n <= P + 1e-4) {
          if (w.transitionIn || w.transitionOut) {
            i = w;
            break;
          }
          i || (i = w);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = a), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const o = Le(i.timelineStart), m = Math.max(0.04, Le(i.sourceRange.duration)), b = o + m;
  if (n < o - 1e-4 || n > b + 1e-4)
    return null;
  const N = t.tracks.find(
    (g) => g.clips.some((w) => w.id === i.id)
  ), p = N ? [...N.clips].sort(
    (g, w) => Le(g.timelineStart) - Le(w.timelineStart)
  ) : [], c = p.findIndex((g) => g.id === i.id), x = c > 0 ? p[c - 1] ?? null : null, h = c >= 0 && c < p.length - 1 ? p[c + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, w = Math.max(0.04, Math.min(g.durationSec, m * 0.5)), S = n - o;
    if (S >= -1e-4 && S <= w + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, S / w)), B = ns(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: P,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: P,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: x?.id,
          toSeed: i.id,
          fadeFromBlack: x === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, w = Math.max(0.04, Math.min(g.durationSec, m * 0.5)), S = b - w;
    if (n >= S - 1e-4 && n <= b + 1e-4) {
      const P = Math.max(0.02, Math.min(0.98, (n - S) / w)), B = ns(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: P,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: P,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: i.id,
          toSeed: h?.id,
          fadeToBlack: h === null
        }
      };
    }
  }
  return null;
}
function Ms(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Un.safeParse(s.templateId);
  if (!n.success) return null;
  const i = zs(n.data), o = Vn.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function Gi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  let o = null, m = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || !Ut(p))) {
      for (const c of p.clips) {
        if (!c.enabled) continue;
        const x = Le(c.timelineStart), h = Math.max(0.04, Le(c.sourceRange.duration)), g = x + h;
        if (i >= x - 1e-4 && i <= g + 1e-4) {
          const w = Ms(c);
          if (w) {
            o = c, m = w;
            break;
          }
        }
      }
      if (o && m)
        break;
    }
  if (o && m) {
    const p = Le(o.timelineStart), c = Math.max(0, i - p), x = Math.min(m.params.durationSec, c);
    return {
      ...m,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: x
    };
  }
  if (n)
    return null;
  const b = Ms(a);
  if (!a || !b)
    return null;
  const N = Math.min(
    b.params.durationSec,
    Math.max(0.35, b.params.durationSec * 0.35)
  );
  return {
    ...b,
    clipId: a.id,
    mode: "audition",
    localTimeSec: N
  };
}
function _s(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = kn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ls(n.data), o = Cn.safeParse({
    ...i.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: n.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: o.success ? o.data : i.defaultParams
  };
}
function qi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const m of t.tracks)
    if (!(m.kind !== "video" || !Ut(m)))
      for (const b of m.clips) {
        if (!b.enabled || !b.mathExplainer) continue;
        const N = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const c = ja(b.mathExplainer.templateId);
          return {
            clipId: b.id,
            scene: b.mathExplainer,
            titleZh: c.title,
            titleEn: c.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              b.mathExplainer.durationSec,
              Math.max(0, i - N)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const o = ja(a.mathExplainer.templateId);
  return {
    clipId: a.id,
    scene: a.mathExplainer,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.mathExplainer.durationSec,
      Math.max(0.45, a.mathExplainer.durationSec * 0.45)
    )
  };
}
function Xi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const m of t.tracks)
    if (!(m.kind !== "video" || !Ut(m)))
      for (const b of m.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const N = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const c = ka(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: c.title,
            titleEn: c.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, i - N))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const o = ka(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: o.title,
    titleEn: o.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function Yi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const m of t.tracks)
    if (!(m.kind !== "video" || !Ut(m)))
      for (const b of m.clips) {
        if (!b.enabled) continue;
        const N = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= N - 1e-4 && i <= N + p + 1e-4) {
          const c = _s(b);
          if (c)
            return {
              clipId: b.id,
              ...c,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(c.params.durationSec, Math.max(0, i - N))
            };
        }
      }
  if (n) return null;
  const o = _s(a);
  return !a || !o ? null : {
    clipId: a.id,
    ...o,
    mode: "audition",
    localTimeSec: Math.min(
      o.params.durationSec,
      Math.max(0.45, o.params.durationSec * 0.45)
    )
  };
}
function $o({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: m,
  resolveMediaPlaybackUrl: b,
  projectFilePath: N,
  luts: p,
  playhead: c,
  isPlaying: x,
  canUndo: h,
  canRedo: g,
  cursorsHidden: w,
  splitCompareOpen: S,
  splitPositionPct: P,
  comparePatch: B,
  isExpanded: X = !1,
  onToggleExpand: F,
  onImportMedia: O,
  onOpenProject: _,
  onGenerateFirstShot: D,
  onTogglePlay: A,
  onUndo: ee,
  onRedo: V,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: k,
  onChangeSplitPosition: Y
}) {
  const J = n?.enabled && !s.tracks.some((d) => !Ut(d) && d.clips.some((f) => f.id === n.id)) ? n : null, [K, Z] = r.useState("16:9"), [W, Q] = r.useState(!1), [q, le] = r.useState("fit"), [G, ue] = r.useState(1), [he, C] = r.useState({
    x: 0,
    y: 0
  }), [Ve, R] = r.useState(!1), [de, me] = r.useState({ width: 0, height: 0 }), _e = r.useRef(null), Ue = r.useRef(null), Ke = r.useRef(null), et = r.useRef(null), Be = r.useRef(null), tt = r.useRef(null), Pe = r.useRef(null), Te = r.useRef(null), fe = r.useRef(null), $e = r.useRef(null), [ce, Fe] = r.useState(!1);
  r.useEffect(() => {
    const d = _e.current;
    if (!d) return;
    (() => {
      const oe = d.getBoundingClientRect();
      if (oe.width > 0 && oe.height > 0) {
        const Ge = Math.floor(oe.width), xt = Math.floor(oe.height);
        me(
          (ct) => ct.width === Ge && ct.height === xt ? ct : { width: Ge, height: xt }
        );
      }
    })();
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver((oe) => {
      const Ge = oe[0];
      if (!Ge) return;
      const xt = Math.floor(Ge.contentRect.width), ct = Math.floor(Ge.contentRect.height);
      xt > 0 && ct > 0 && me(
        (ot) => ot.width === xt && ot.height === ct ? ot : { width: xt, height: ct }
      );
    }), M.observe(d)), () => {
      M?.disconnect();
    };
  }, []);
  const z = r.useMemo(() => {
    if (de.width <= 0 || de.height <= 0) return null;
    const d = Ui(K), f = Math.max(1, de.width - 4), M = Math.max(1, de.height - 4), oe = Math.max(1, Math.floor(Math.min(f, M * d))), Ge = Math.max(1, Math.floor(oe / d));
    return { width: oe, height: Ge };
  }, [de.width, de.height, K]), pe = q === "fit" ? 1 : G, ke = q === "custom" && G > 1, He = r.useMemo(() => {
    if (!ke) return { maxX: 0, maxY: 0 };
    const d = z?.width ?? vt, f = z?.height ?? gt, M = de.width > 0 ? de.width : d, oe = de.height > 0 ? de.height : f;
    return {
      maxX: Math.max(0, Math.round((d * G - M) / 2)),
      maxY: Math.max(0, Math.round((f * G - oe) / 2))
    };
  }, [ke, z, de.width, de.height, G]), lt = r.useCallback(
    (d, f) => ({
      x: Math.max(-He.maxX, Math.min(He.maxX, Math.round(d))),
      y: Math.max(-He.maxY, Math.min(He.maxY, Math.round(f)))
    }),
    [He.maxX, He.maxY]
  ), nt = r.useMemo(
    () => ke ? lt(he.x, he.y) : { x: 0, y: 0 },
    [ke, lt, he.x, he.y]
  ), it = r.useCallback(() => {
    le("fit"), ue(1), C({ x: 0, y: 0 });
  }, []), mt = r.useCallback((d) => {
    const f = Ss(d);
    le("custom"), ue(f), f <= 1 && C({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const d = _e.current;
    if (!d) return;
    const f = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const oe = M.deltaY < 0 ? 1.2 : 1 / 1.2;
      le("custom"), ue((Ge) => {
        const xt = Ss(Ge * oe);
        return xt <= 1 && C({ x: 0, y: 0 }), xt;
      });
    };
    return d.addEventListener("wheel", f, { passive: !1 }), () => {
      d.removeEventListener("wheel", f);
    };
  }, []), r.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const at = r.useMemo(() => ua(p), [p]), qe = r.useMemo(
    () => Zi(
      s.tracks,
      c,
      s.settings.fps
    ),
    [s.tracks, c, s.settings.fps]
  ), we = r.useMemo(
    () => Ki(s, J, c),
    [s, J, c]
  ), Se = Math.max(2, qe.reduce((d, f) => d + f.text.split(/\r?\n/).length, 0)), Re = Le(c), ze = (d) => d ? s.tracks.filter(Ut).flatMap((f) => f.clips).find((f) => f.id === d && f.enabled) : void 0, y = s.tracks.filter((d) => d.kind === "video" && Ut(d)).reverse().flatMap((d) => d.clips).find((d) => {
    const f = Re - Le(d.timelineStart);
    return Nn(d) && f >= 0 && f < Le(d.sourceRange.duration);
  }), U = i && !x ? J : y, ie = !!U, Ne = we?.blendOptions, Ce = U && (U.id === Ne?.fromSeed || U.id === Ne?.toSeed) ? Ne : void 0, te = Ce ? ze(U?.id === Ce.fromSeed ? Ce.toSeed : Ce.fromSeed) : void 0, Xe = ks(
    U,
    U ? Re - Le(U.timelineStart) : 0,
    x,
    !1,
    vt,
    gt,
    m,
    b,
    N
  ), xe = we?.transition.durationSec ?? 0, Ot = te ? Le(te.sourceRange.duration) : 0, Nt = (te?.id === Ce?.fromSeed ? Ot - xe : 0) + xe * (Ce?.progress ?? 0), yt = ks(
    te?.id !== U?.id ? te : null,
    Nt,
    !1,
    !0,
    vt,
    gt,
    m,
    b,
    N
  ), jt = r.useMemo(() => ({
    ...U ? { [U.id]: Xe ?? Ba(U, vt, gt) } : {},
    ...te ? { [te.id]: yt ?? Ba(te, vt, gt) } : {}
  }), [U, Xe, te, yt]), st = !!(Bs(U?.id, jt, Ce) || U?.metadata?.storyboard === !0), Ae = r.useMemo(
    () => Gi(
      s,
      J,
      c,
      x
    ),
    [s, J, c, x]
  ), Ie = r.useMemo(
    () => Xi(s, J, c, x),
    [s, J, c, x]
  ), Ye = r.useMemo(
    () => qi(
      s,
      J,
      c,
      x
    ),
    [s, J, c, x]
  ), We = r.useMemo(
    () => Yi(
      s,
      J,
      c,
      x
    ),
    [s, J, c, x]
  ), Ze = r.useMemo(() => {
    if (!S || !o)
      return null;
    const d = B ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: s.revision,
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
      const f = yn(s, {
        ...d,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: f.nodeGraphs.find((oe) => oe.id === o.id) ?? f.nodeGraphs[0] ?? o,
        luts: ua(f.luts),
        label: d.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: at,
        label: d.summaryZh ?? "Bot 新方案"
      };
    }
  }, [S, o, B, s, at]);
  r.useEffect(() => {
    let d = !1;
    const f = us(), M = us();
    return tt.current = f, Pe.current = M, Promise.all([
      f.initialize(Ke.current),
      M.initialize(Be.current)
    ]).then(() => {
      d || Fe(!0);
    }), () => {
      d = !0, f.dispose(), M.dispose(), tt.current = null, Pe.current = null;
    };
  }, []), r.useEffect(() => {
    const d = s.nodeGraphs.find((M) => M.id === U?.nodeGraphId) ?? o;
    !ce || !d || !st || !cs(d)?.ok || (ms({
      graph: d,
      luts: at,
      activeClip: U ?? null,
      width: vt,
      height: gt,
      renderer: tt.current ?? void 0,
      transitionBlend: Ce,
      decodedFrames: jt
    }), S && Ze && Be.current && (Pe.current?.attachFallbackCanvas(Be.current), cs(Ze.graph)?.ok && ms({
      graph: Ze.graph,
      luts: Ze.luts,
      activeClip: U ?? null,
      width: vt,
      height: gt,
      renderer: Pe.current ?? void 0,
      transitionBlend: Ce,
      decodedFrames: jt
    })));
  }, [
    ce,
    st,
    o,
    at,
    U,
    s.nodeGraphs,
    jt,
    c,
    S,
    Ze,
    Ce
  ]), r.useEffect(() => {
    const d = et.current;
    if (!d) return;
    const f = d.getContext("2d");
    if (!f) return;
    if (Ye) {
      const oe = Zn({
        scene: Ye.scene,
        timeSec: Ye.localTimeSec,
        width: vt,
        height: gt
      });
      xa(f, oe);
      return;
    }
    if (Ie) {
      const oe = Kn({
        scene: Ie.scene,
        timeSec: Ie.localTimeSec,
        width: vt,
        height: gt
      });
      xa(f, oe);
      return;
    }
    if (We) {
      const oe = Gn({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: vt,
        height: gt
      });
      xa(f, oe);
      return;
    }
    if (!Ae) {
      f.clearRect(0, 0, vt, gt);
      return;
    }
    const M = qn({
      templateId: Ae.templateId,
      timeSec: Ae.localTimeSec,
      params: Ae.params,
      width: vt,
      height: gt
    });
    xa(f, M);
  }, [Ye, Ie, We, Ae]);
  const Je = (d) => {
    const f = Ue.current;
    if (!f) return;
    const M = f.getBoundingClientRect();
    if (M.width <= 0) return;
    const oe = Math.round(
      Math.max(0, Math.min(100, (d - M.left) / M.width * 100))
    );
    Y(oe);
  }, dt = (d) => {
    if (d.stopPropagation(), d.preventDefault(), $e.current = d.pointerId, Q(!0), typeof d.currentTarget.setPointerCapture == "function")
      try {
        d.currentTarget.setPointerCapture(d.pointerId);
      } catch {
      }
    Je(d.clientX);
  }, bt = (d) => {
    W && ($e.current !== null && typeof d.pointerId == "number" && d.pointerId !== $e.current || (d.stopPropagation(), Je(d.clientX)));
  }, pt = (d) => {
    if (W && !($e.current !== null && typeof d.pointerId == "number" && d.pointerId !== $e.current) && (d.stopPropagation(), $e.current = null, Q(!1), typeof d.currentTarget.releasePointerCapture == "function"))
      try {
        d.currentTarget.releasePointerCapture(d.pointerId);
      } catch {
      }
  }, rt = (d) => {
    if (!ke || typeof d.button == "number" && d.button !== 0 || d.target instanceof Element && d.target.closest('[data-testid="split-compare-divider"]'))
      return;
    d.preventDefault(), Te.current?.(), Te.current = null;
    const f = d.currentTarget, M = d.pointerId;
    if (fe.current = M, typeof f.setPointerCapture == "function")
      try {
        f.setPointerCapture(M);
      } catch {
      }
    const oe = d.clientX, Ge = d.clientY, xt = nt.x, ct = nt.y, ot = (Mt) => {
      const ft = Mt;
      if (fe.current !== null && typeof ft.pointerId == "number" && ft.pointerId !== fe.current || !Number.isFinite(ft.clientX) || !Number.isFinite(ft.clientY))
        return;
      const Pt = ft.clientX - oe, Gt = ft.clientY - Ge;
      C(lt(xt + Pt, ct + Gt));
    }, Vt = () => {
      if (fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", Ft), window.removeEventListener("pointercancel", Ft), window.removeEventListener("blur", Ft)), typeof f.releasePointerCapture == "function")
        try {
          f.releasePointerCapture(M);
        } catch {
        }
    }, Ft = (Mt) => {
      Mt.type !== "blur" && fe.current !== null && typeof Mt.pointerId == "number" && Mt.pointerId !== fe.current || (Te.current = null, Vt(), R(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", ot), window.addEventListener("pointerup", Ft), window.addEventListener("pointercancel", Ft), window.addEventListener("blur", Ft)), Te.current = Vt, R(!0);
  }, ye = Math.max(0, Math.min(100, P)), v = Hs(s).length, L = q === "custom" && ws.some((d) => Math.abs(d - G) < 1e-4), Tt = q === "fit" ? "fit" : String(G), $t = {
    ...z ? {
      width: `${z.width}px`,
      height: `${z.height}px`
    } : {},
    ...q === "custom" ? {
      transform: `translate3d(${nt.x}px, ${nt.y}px, 0) scale(${pe})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: J?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: q === "custom" && G <= qa,
                  onClick: () => mt(Is(pe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Tt,
                  onChange: (d) => {
                    const f = d.target.value;
                    f === "fit" ? it() : mt(Number(f));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    q === "custom" && !L && /* @__PURE__ */ e.jsxs("option", { value: String(G), children: [
                      Math.round(G * 100),
                      "%"
                    ] }),
                    ws.map((d) => /* @__PURE__ */ e.jsxs("option", { value: String(d), children: [
                      Math.round(d * 100),
                      "%"
                    ] }, d))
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
                  disabled: q === "custom" && G >= Xa,
                  onClick: () => mt(Is(pe, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${q === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: it,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${S ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": S,
                onClick: k,
                children: t === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !w,
                onClick: E,
                children: w ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${X ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": X,
                title: X ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => F?.(),
                children: X ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!v && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => O?.(),
            children: [
              "含未绑定占位分镜 (",
              v,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: _e,
              className: `aio-viewport-stage-box ${ke ? "aio-viewport-pannable" : ""} ${Ve ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Ue,
                  className: `aio-viewport-frame aio-aspect-${K.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": q,
                  "data-preview-zoom-scale": pe.toFixed(2),
                  "data-preview-pan-x": String(nt.x),
                  "data-preview-pan-y": String(nt.y),
                  style: $t,
                  onDragOver: (d) => {
                    !ie && O && d.dataTransfer.types.includes("Files") && d.preventDefault();
                  },
                  onDrop: (d) => {
                    !ie && O && d.dataTransfer.files.length && (d.preventDefault(), O(Array.from(d.dataTransfer.files)));
                  },
                  onPointerDown: rt,
                  onDoubleClick: (d) => {
                    d.target instanceof Element && d.target.closest('[data-testid="split-compare-divider"]') || it();
                  },
                  children: [
                    !ie && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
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
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: D, children: "AI 生成首镜" }),
                        _ && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: _, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    ie && !st && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: U?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Ke,
                        width: vt,
                        height: gt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": U?.metadata?.storyboard === !0 ? U.name : void 0,
                        "data-decoded-media": Xe ? "true" : void 0,
                        "data-active-transition-preset": we?.transition.presetId ?? "",
                        hidden: !st,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: et,
                        width: vt,
                        height: gt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ae?.templateId ?? "",
                        "data-motion-window-mode": Ae?.mode ?? "",
                        hidden: !ie,
                        "aria-hidden": "true"
                      }
                    ),
                    ie && we && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${we.displayNameZh} ${Math.round(we.progress * 100)}%` : `Transition · ${we.displayNameEn} ${Math.round(we.progress * 100)}%`
                      }
                    ),
                    ie && !we && Ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ye.titleZh}` : `Math Motion · ${Ye.titleEn}`
                      }
                    ),
                    ie && !we && !Ye && Ie && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ie.titleZh}` : `3D · ${Ie.titleEn}`
                      }
                    ),
                    ie && !we && !Ye && !Ie && We && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    ie && !we && !Ye && !Ie && !We && Ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${Ae.nameZh}` : `Motion · ${Ae.nameEn}`
                      }
                    ),
                    ie && qe.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: Se > 2 ? {
                          WebkitLineClamp: Se,
                          fontSize: `${10.5 / Se}cqh`
                        } : void 0, children: qe.map((d, f) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: d.style && /^#[0-9a-f]{6}$/i.test(d.style.color) ? d.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${d.id}`,
                            children: [
                              f > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              d.text
                            ]
                          },
                          d.id
                        )) })
                      }
                    ),
                    ie && S && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${ye}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Be,
                                  width: vt,
                                  height: gt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !st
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
                              "aria-valuenow": ye,
                              tabIndex: 0,
                              style: { left: `${ye}%` },
                              onMouseDown: (d) => d.stopPropagation(),
                              onDoubleClick: (d) => d.stopPropagation(),
                              onPointerDown: dt,
                              onPointerMove: bt,
                              onPointerUp: pt,
                              onPointerCancel: pt,
                              onKeyDown: (d) => {
                                d.key === "ArrowLeft" ? (d.preventDefault(), Y(Math.max(0, ye - 5))) : d.key === "ArrowRight" && (d.preventDefault(), Y(Math.min(100, ye + 5)));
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
          ie && S && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: ye,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (d) => Y(Number(d.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              ye,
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
                disabled: !h,
                title: "撤销 (Cmd+Z)",
                onClick: ee,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !g,
                title: "重做 (Cmd+Shift+Z)",
                onClick: V,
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
                onClick: A,
                children: x ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: ca(c) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((d) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${K === d ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${d}`,
              onClick: () => Z(d),
              children: d
            },
            d
          )) })
        ] })
      ]
    }
  );
}
function Fo({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: m,
  luts: b,
  onToggleOpen: N,
  onUpdateColorGrade: p,
  onUpdateLut3d: c,
  onUpdateAudioMix: x,
  onSnapCutsToBeats: h,
  onApplyMotionTemplate: g,
  onSetClipTransition: w,
  onApplyCommercialMotion: S,
  onClearCommercialMotion: P,
  onApplyMotion3D: B,
  onClearMotion3D: X,
  onApplyProgrammaticMotion: F,
  onClearProgrammaticMotion: O,
  manimProbe: _ = null,
  onApplyMathExplainer: D,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: ee
}) {
  const [V, E] = r.useState(
    bs[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [k, Y] = r.useState("in"), [J, K] = r.useState("circleopen"), [Z, W] = r.useState(0.6), [Q, q] = r.useState("kinetic_title"), [le, G] = r.useState(
    $a[0].defaultParams.title
  ), [ue, he] = r.useState(
    $a[0].defaultParams.subtitle
  ), [C, Ve] = r.useState(320), [R, de] = r.useState("#38BDF8"), me = ls[0], [_e, Ue] = r.useState(me.id), [Ke, et] = r.useState(
    me.defaultScene.headline
  ), [Be, tt] = r.useState(
    me.defaultScene.subtitle
  ), [Pe, Te] = r.useState(
    me.defaultScene.accentColor
  ), [fe, $e] = r.useState(
    me.defaultScene.cameraOrbitDeg
  ), [ce, Fe] = r.useState(
    me.defaultPostprocessing
  ), z = ds[0], [pe, ke] = r.useState(z.id), [He, lt] = r.useState(
    z.defaultParams.title
  ), [nt, it] = r.useState(
    z.defaultParams.subtitle
  ), [mt, at] = r.useState(z.defaultParams.bpm), [qe, we] = r.useState(
    z.defaultParams.accentColor
  ), Se = is[0], [Re, ze] = r.useState(Se.id), [y, U] = r.useState(
    Se.defaultScene.title
  ), [ie, Ne] = r.useState(
    Se.defaultScene.subtitle
  ), [Ce, te] = r.useState(
    Se.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [Xe, xe] = r.useState(
    Se.defaultScene.accentColor
  ), Ot = (v) => {
    ze(v);
    const L = ja(v);
    U(L.defaultScene.title), Ne(L.defaultScene.subtitle), te(
      L.defaultScene.equations[0] ?? L.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), xe(L.defaultScene.accentColor);
  }, Nt = (v) => {
    Ue(v);
    const L = ka(v);
    et(L.defaultScene.headline), tt(L.defaultScene.subtitle), Te(L.defaultScene.accentColor), $e(L.defaultScene.cameraOrbitDeg), Fe(L.defaultPostprocessing);
  }, yt = (v) => {
    ke(v);
    const L = Ls(v);
    lt(L.defaultParams.title), it(L.defaultParams.subtitle), at(L.defaultParams.bpm), we(L.defaultParams.accentColor);
  }, jt = (v) => {
    q(v);
    const L = zs(v);
    G(L.defaultParams.title), he(L.defaultParams.subtitle), Ve(L.defaultParams.kpiValue), de(L.defaultParams.accentColor);
  }, st = m?.nodes.find((v) => v.kind === "color_grade"), Ae = m?.nodes.find((v) => v.kind === "lut_3d"), Ie = st && st.kind === "color_grade" ? st.params : wn, Ye = ua(b), We = i.audioMixSpec, Ze = We && We.targetLufs <= -15 ? -16 : -14, Je = We?.ducking.enabled ?? !0, dt = We?.ducking.attenuationDb ?? -8, bt = i.tracks.find((v) => v.kind === "subtitle"), pt = bt?.clips[0] ?? null, rt = pt?.subtitleCues[0] ?? null, ye = (v) => {
    !m || !st || st.kind !== "color_grade" || p(m.id, st.id, {
      ...Ie,
      ...v
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${s ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": s,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: N,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: s ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: a === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: a === "zh-CN" ? n > 0 ? `已绑定 ${n} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : n > 0 ? `${n} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              t,
              o?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((v) => typeof o.metadata?.[v] == "string" ? /* @__PURE__ */ e.jsx("p", { children: o.metadata[v] }, v) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Ie.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ie.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (v) => ye({ exposure: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ie.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ie.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (v) => ye({ contrast: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ie.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ie.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (v) => ye({ saturation: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ie.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ie.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (v) => ye({ temperature: Number(v.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ie.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ie.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (v) => {
                        const L = Number(v.target.value);
                        ye({ lift: [L, L, L] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ie.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ie.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (v) => {
                        const L = Number(v.target.value);
                        ye({ gamma: [L, L, L] });
                      }
                    }
                  )
                ] }),
                Ae && Ae.kind === "lut_3d" && m && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ae.params.lutId ?? "__none__",
                        onChange: (v) => c(
                          m.id,
                          Ae.id,
                          v.target.value === "__none__" ? null : v.target.value,
                          Ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ye.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.title }, v.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(Ae.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: Ae.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (v) => c(
                          m.id,
                          Ae.id,
                          Ae.params.lutId,
                          Number(v.target.value)
                        )
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "音频响度与节拍" : "Audio & Beats" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-14, Je, dt),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Ze === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => x(-16, Je, dt),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Je,
                      onChange: (v) => x(
                        Ze,
                        v.target.checked,
                        dt
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    dt,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: h,
                    children: "重新对齐音频节拍点"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "aio-pro-group",
                  "data-testid": "pro-drawer-motion-transitions",
                  children: [
                    /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "动效与转场" : "Motion & Transitions" }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${k === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => Y("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${k === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => Y("out"),
                            children: a === "zh-CN" ? "出场转场" : "Transition Out"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "转场预设（14 种）" : "Transition Preset (14)" }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            className: "aio-text-input",
                            "data-testid": "pro-transition-preset-select",
                            value: J,
                            onChange: (v) => K(
                              v.target.value
                            ),
                            children: Sn.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.presetId, children: a === "zh-CN" ? `${v.displayNameZh} (${v.presetId})` : v.displayNameEn }, v.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          Z.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: Z,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (v) => W(Number(v.target.value))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-transition-apply-btn",
                            disabled: !o,
                            onClick: () => {
                              o && w?.(o.id, k, {
                                id: `tr_${o.id}_${k}`,
                                presetId: J,
                                durationSec: Z,
                                easing: "easeInOut"
                              });
                            },
                            children: a === "zh-CN" ? "应用转场" : "Apply"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-transition-clear-btn",
                            disabled: !o || !(k === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && w?.(o.id, k, null);
                            },
                            children: a === "zh-CN" ? "清除转场" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-subblock", children: [
                      /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "商业动效模板库（8 套）" : "Commercial Motion Templates (8)" }),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-pro-motion-gallery",
                          "data-testid": "pro-motion-template-gallery",
                          children: $a.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Q === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${v.id}`,
                              onClick: () => jt(v.id),
                              children: a === "zh-CN" ? v.nameZh : v.nameEn
                            },
                            v.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题 / 文案" : "Headline" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-title",
                            value: le,
                            onChange: (v) => G(v.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "副标题 / 说明" : "Subtitle" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "pro-motion-param-subtitle",
                            value: ue,
                            onChange: (v) => he(v.target.value)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "KPI 数值" : "KPI Value" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "number",
                              className: "aio-text-input",
                              "data-testid": "pro-motion-param-kpi",
                              min: 0,
                              max: 1e6,
                              value: C,
                              onChange: (v) => Ve(Math.max(0, Number(v.target.value) || 0))
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "78px" }, children: [
                          /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "强调色" : "Accent" }),
                          /* @__PURE__ */ e.jsx(
                            "input",
                            {
                              type: "color",
                              className: "aio-color-input",
                              "data-testid": "pro-motion-param-accent",
                              value: R,
                              onChange: (v) => de(v.target.value)
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": "pro-motion-apply-btn",
                            disabled: !o,
                            onClick: () => {
                              o && S?.(o.id, Q, {
                                title: le.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ue,
                                kpiValue: C,
                                accentColor: R
                              });
                            },
                            children: a === "zh-CN" ? "应用商业动效" : "Apply Motion"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            "data-testid": "pro-motion-clear-btn",
                            disabled: !o || !o.metadata?.commercialMotion,
                            onClick: () => {
                              o && P?.(o.id);
                            },
                            children: a === "zh-CN" ? "移除动效" : "Clear"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-3d-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "3D 动效与后处理（4 套）" : "3D Motion & Postprocessing (4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ls.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${_e === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${v.id}`,
                              onClick: () => Nt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: Ke,
                                onChange: (v) => et(v.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 副标题" : "3D Subtitle" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-3d-subtitle",
                                  value: Be,
                                  onChange: (v) => tt(v.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "光色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-3d-accent",
                                  value: Pe,
                                  onChange: (v) => Te(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              fe,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: fe,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (v) => $e(Number(v.target.value))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-pro-pp-grid", "data-testid": "pro-3d-postprocessing-controls", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-bloom-toggle",
                                  checked: ce.bloom.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    bloom: { ...L.bloom, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ce.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ce.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ce.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  bloom: { ...L.bloom, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: ce.glitch.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    glitch: { ...L.glitch, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ce.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ce.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  glitch: { ...L.glitch, intensity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: ce.noise.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    noise: { ...L.noise, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ce.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ce.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  noise: { ...L.noise, opacity: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: ce.depthOfField.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    depthOfField: {
                                      ...L.depthOfField,
                                      enabled: v.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                ce.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ce.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ce.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  depthOfField: {
                                    ...L.depthOfField,
                                    bokehScale: Number(v.target.value)
                                  }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-vignette-toggle",
                                  checked: ce.vignette.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    vignette: { ...L.vignette, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ce.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ce.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ce.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  vignette: { ...L.vignette, darkness: Number(v.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: ce.godRays.enabled,
                                  onChange: (v) => Fe((L) => ({
                                    ...L,
                                    godRays: { ...L.godRays, enabled: v.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ce.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ce.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ce.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (v) => Fe((L) => ({
                                  ...L,
                                  godRays: { ...L.godRays, exposure: Number(v.target.value) }
                                }))
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-3d-apply-btn",
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const v = ka(_e);
                                  B?.(o.id, {
                                    ...v.defaultScene,
                                    presetId: _e,
                                    headline: Ke.trim() || "ORCA STUDIO 3D",
                                    subtitle: Be,
                                    accentColor: Pe,
                                    cameraOrbitDeg: fe,
                                    postprocessing: ce
                                  });
                                },
                                children: a === "zh-CN" ? "应用 3D 动效" : "Apply 3D Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-3d-clear-btn",
                                disabled: !o || !o.motion3D,
                                onClick: () => {
                                  o && X?.(o.id);
                                },
                                children: a === "zh-CN" ? "移除 3D" : "Clear 3D"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-programmatic-motion",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "编程动效 (Motion Canvas · 4 套)" : "Programmatic Motion (Motion Canvas · 4)" }),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ds.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${pe === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${v.id}`,
                              onClick: () => yt(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: He,
                                onChange: (v) => lt(v.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "节拍 BPM" : "Beat BPM" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "number",
                                  className: "aio-text-input",
                                  "data-testid": "pro-programmatic-bpm",
                                  min: 40,
                                  max: 240,
                                  value: mt,
                                  onChange: (v) => at(Math.max(40, Math.min(240, Number(v.target.value) || 120)))
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-programmatic-accent",
                                  value: qe,
                                  onChange: (v) => we(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-programmatic-apply-btn",
                                disabled: !o,
                                onClick: () => {
                                  o && F?.(o.id, pe, {
                                    title: He.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: nt,
                                    bpm: mt,
                                    accentColor: qe
                                  });
                                },
                                children: a === "zh-CN" ? "应用编程动效" : "Apply Programmatic"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-programmatic-clear-btn",
                                disabled: !o || !o.metadata?.programmaticMotion,
                                onClick: () => {
                                  o && O?.(o.id);
                                },
                                children: a === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-pro-subblock",
                        "data-testid": "pro-drawer-math-explainer",
                        children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-pro-subhead", children: a === "zh-CN" ? "公式与架构动效（4 套）" : "Formula & Architecture Motion (4)" }),
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: `aio-manim-readiness-badge ${_?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": _?.healthy ? "true" : "false",
                              title: _?.healthy ? `Manim ${_.version ?? ""} (${_.binaryPath ?? "manim"})` : _?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: _?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: is.map((v) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Re === v.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${v.id}`,
                              onClick: () => Ot(v.id),
                              children: a === "zh-CN" ? v.title : v.titleEn
                            },
                            v.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: y,
                                onChange: (v) => U(v.target.value)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { flex: 1 }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "核心公式 / 节点说明" : "Equation / Note" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "text",
                                  className: "aio-text-input",
                                  "data-testid": "pro-math-explainer-equation",
                                  value: Ce,
                                  onChange: (v) => te(v.target.value)
                                }
                              )
                            ] }),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", style: { width: "68px" }, children: [
                              /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主色" : "Accent" }),
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "color",
                                  className: "aio-color-input",
                                  "data-testid": "pro-math-explainer-accent",
                                  value: Xe,
                                  onChange: (v) => xe(v.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-btn-pair", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": "pro-math-explainer-apply-btn",
                                disabled: !o,
                                onClick: () => {
                                  if (!o) return;
                                  const v = ja(Re), L = Ce.trim(), Tt = L ? [L, ...v.defaultScene.equations.slice(1)] : [...v.defaultScene.equations];
                                  D?.(o.id, {
                                    ...v.defaultScene,
                                    templateId: Re,
                                    title: y.trim() || v.defaultScene.title,
                                    subtitle: ie,
                                    equations: Tt,
                                    accentColor: Xe,
                                    preferManim: !0
                                  });
                                },
                                children: a === "zh-CN" ? "应用公式/架构动效" : "Apply Formula Motion"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": "pro-math-explainer-clear-btn",
                                disabled: !o || !o.mathExplainer,
                                onClick: () => {
                                  o && A?.(o.id);
                                },
                                children: a === "zh-CN" ? "移除" : "Clear"
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-inline-row", children: [
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          className: "aio-text-input",
                          "data-testid": "pro-ae-template-select",
                          value: V,
                          onChange: (v) => E(v.target.value),
                          children: bs.map((v) => /* @__PURE__ */ e.jsx("option", { value: v.id, children: v.name }, v.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && g(o.id, V);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    bt && pt && rt && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: rt.text,
                          onChange: (v) => ee(bt.id, pt.id, {
                            ...rt,
                            text: v.target.value
                          })
                        }
                      )
                    ] })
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
const Ji = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function Do({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: m,
  probing: b,
  onClose: N,
  onRecheckHost: p,
  onOpenOrcaApp: c,
  onImportTeam: x,
  onBindAndWatchProject: h,
  onCopyText: g
}) {
  const [w, S] = r.useState(null), [P, B] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const X = n?.status ?? "not_installed", F = n?.installPluginCommand ?? In, O = m ?? i?.boundProjectPath ?? null, _ = i?.liveSyncPhase ?? (O ? "watching" : "unbound"), D = o.filter((k) => k.origin === "orca_real_bot"), A = D.filter((k) => k.signals.explicitProjectBinding || k.linkState === "linked_ready"), ee = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void c().then(S),
      children: "在 Orca 中打开"
    }
  ), V = async () => {
    const k = await g(F);
    S(
      k ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${F}`
    );
  }, E = async () => {
    let k = O;
    if (k || (k = await h()), !k) return;
    const Y = k, J = Mn({
      projectFilePath: Y,
      projectName: s,
      userIntentZh: P.trim() || "请四位 Bot 协同优化当前视频工程"
    }), K = await g(J);
    S(
      K ? `已复制多 Bot 协作指令（已嵌入工程路径：${Y}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": X,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "Orca Bots 多智能体协同" : "Orca Bots Team" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: n?.recommendedActionZh ?? "检测本机 Orca 桌面端与多 Bot 实时协同状态" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: N,
              children: "×"
            }
          )
        ] }),
        X === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "安装 Orca 桌面端，解锁真实多 Bots 协同" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "当前未检测到本机 Orca 桌面端。",
            /* @__PURE__ */ e.jsx("strong", { children: "本地剪辑、调色、导出与 4 Bot 本地演示仍可 100% 离线使用" }),
            "，无需安装即可开始创作。"
          ] }),
          /* @__PURE__ */ e.jsxs("ol", { className: "aio-step-list", children: [
            /* @__PURE__ */ e.jsxs("li", { children: [
              "前往官方渠道安装并启动 Orca 桌面端（",
              /* @__PURE__ */ e.jsx("code", { children: "/Applications/Orca.app" }),
              "）"
            ] }),
            /* @__PURE__ */ e.jsxs("li", { children: [
              "安装视频工作台协同插件（保留 Orca 原生 ",
              /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
              " 权限确认）："
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: F }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void V(),
                children: "复制命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: b,
              onClick: p,
              children: b ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        X === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: b,
                onClick: p,
                children: b ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        X === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: F }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void V(),
                children: "复制安装命令"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-popover-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "orca-recheck-btn",
              disabled: b,
              onClick: p,
              children: b ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        X === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? Ji[_] ?? _ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${D.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((k) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: k.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: k.isRemoteHost ? `远端 · ${k.hostLabel ?? k.server?.name ?? k.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: k.paused ? "暂停" : k.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, k.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: O ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: P,
                onChange: (k) => B(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ee,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "导入 Orca 团队" }),
            !O && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  h().then((k) => {
                    k && S(`已绑定并开启 Live Sync：${k}`);
                  });
                },
                children: "保存并监听工程文件"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-collab-prompt-btn",
                onClick: () => void E(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        w && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: w })
      ]
    }
  );
}
const Qi = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, en = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function eo(t, a) {
  const s = t instanceof Error ? t.message : typeof t == "string" ? t : t != null ? String(t) : "", n = `${a ?? ""} ${s}`.replace(/`/g, "").trim(), i = n.toUpperCase(), o = n.toLowerCase();
  if (i.includes("UNSAFE_BROAD_ROOT_DIRECTORY"))
    return "当前工程直接位于系统或个人大目录（如文稿、桌面或下载）下，无法直接初始化 Git。请先将工程保存到独立项目子文件夹后再同步。";
  if (i.includes("UNTRUSTED_REPO_PATH") || i.includes("UNAUTHORIZED_PATH"))
    return "当前工程路径尚未完成本地授权。请先点击「第一步：保存独立工程目录」重新保存工程，再进行 GitHub 版本同步。";
  if (i.includes("SANDBOX_VIOLATION"))
    return "安全校验未通过：工程目录或 Git 配置包含不受信任的路径、符号链接或远程地址，已自动拦截。请使用独立工程文件夹与标准 GitHub HTTPS 仓库。";
  if (i.includes("MEDIA_BINARY_TOO_LARGE"))
    return "检测到超过 5 MiB 的大型媒体或二进制文件，已自动拦截并取消暂存，避免污染 Git 仓库。请将其保留在 .gitignore 忽略范围内。";
  if (i.includes("AUTH_REQUIRED") || o.includes("not logged into any github hosts") || o.includes("github cli not authenticated"))
    return "尚未完成本机 GitHub 登录认证。请在终端运行 gh auth login 后重试，工作台绝不采集任何明文 Token。";
  if (i.includes("REMOTE_CONFLICT") || o.includes("non-fast-forward") || o.includes("fetch first") || o.includes("updates were rejected") || o.includes("failed to push some refs"))
    return "远程仓库已有冲突提交，已安全中止推送（严禁强制覆盖）。请先拉取合并远端更新，或新建变体分支后再推送。";
  if (i.includes("INVALID_REPO_SLUG"))
    return "仓库标识格式不正确，请输入标准的 owner/repo（例如 IcestoneTech/brand-promo-project）。";
  if (i.includes("INVALID_BRANCH_NAME"))
    return o.includes("directly from") || o.includes("create a variant branch") ? "不能直接从主分支发起评审 PR，请先点击「新建剪辑变体分支」后再发起团队评审 PR。" : "分支名称不合法，请使用字母、数字、斜杠或连字符（例如 variant/warm-cut），勿以连字符开头或包含空格。";
  if (i.includes("NOTHING_TO_COMMIT"))
    return "当前工程与上次提交完全一致，暂时没有需要提交的新改动。";
  if (i.includes("NOT_A_GIT_REPO"))
    return "当前工程目录尚未初始化 Git 仓库，请先点击「初始化安全备份」或「绑定/创建远程仓库」。";
  if (i.includes("ETIMEDOUT") || i.includes("ECONNREFUSED") || o.includes("timed out") || o.includes("timeout") || o.includes("could not resolve host") || o.includes("failed to connect") || o.includes("network"))
    return "连接 GitHub 网络超时或暂时不可达，请检查网络连接或代理设置后重试。";
  if (i.includes("GH_COMMAND_FAILED") || i.includes("GIT_COMMAND_FAILED"))
    return o.includes("尚未绑定 github 远程仓库") ? "尚未绑定 GitHub 远程仓库，请先输入 owner/repo 并点击「绑定/创建远程仓库」后再发起评审 PR。" : "GitHub 版本同步未能完成，请确认本机已通过 gh auth login 登录且对目标仓库具备读写权限后重试。";
  const m = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !m || en.test(m) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : m;
}
function ra(t, a) {
  const s = a.repoSlug.trim(), n = a.commitMessage.trim(), i = a.branchName.trim();
  switch (t) {
    case "init_backup":
      return {
        ...n ? { commitMessage: n } : {},
        ...s ? { repoFullName: s } : {}
      };
    case "connect_repo":
      return {
        ...s ? { repoFullName: s } : {},
        ...n ? { commitMessage: n } : {}
      };
    case "commit_version":
      return {
        ...n ? { commitMessage: n } : {}
      };
    case "create_variant_branch":
      return {
        branchName: i || "variant/bot-cut"
      };
    case "open_review_pr":
      return {
        prTitle: n || "剪辑方案评审 PR"
      };
  }
}
function Ro({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: m,
  onBindProject: b,
  onRunAction: N
}) {
  const [p, c] = r.useState(s?.repoFullName ?? ""), [x, h] = r.useState("variant/warm-cut"), [g, w] = r.useState("保存当前剪辑版本"), S = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const _ = s?.repoFullName;
    _ && _ !== S.current && (S.current = _, c((D) => D.trim().length === 0 ? _ : D));
  }, [s?.repoFullName]), !t) return null;
  const P = s?.status ?? "not_connected", B = s?.pendingChangeSummary ?? [], X = {
    repoSlug: p,
    commitMessage: g,
    branchName: x
  }, F = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, O = o ? en.test(o) ? eo(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": P,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Qi[P] ?? P })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: m,
              children: "×"
            }
          )
        ] }),
        P === "auth_required" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-auth-guidance",
            "data-testid": "github-auth-required-banner",
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: "需要本机 GitHub CLI 认证" }),
              /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: s?.authGuidanceText ? s.authGuidanceText.replace(/`/g, "") : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                "请在终端运行 ",
                /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }),
                " ",
                "完成官方登录。工作台绝不采集、输入或保存任何明文 Token。"
              ] }) }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-cmd-box", children: /* @__PURE__ */ e.jsx("code", { children: "gh auth login" }) })
            ]
          }
        ),
        !n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-onboarding-card aio-github-guide",
            "data-testid": "github-two-step-guide",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第一步：保存独立工程目录" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "将工程保存到专属文件夹（默认位于",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: "~/Documents/OrcaVideoStudio/项目名/" }),
                  "），自动配置",
                  " ",
                  /* @__PURE__ */ e.jsx("code", { children: ".gitignore" }),
                  " 排除大型媒体文件并开启实时同步。"
                ] }),
                b && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void b(),
                    children: i ? "正在打开保存框…" : "保存独立工程目录"
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "aio-github-step", children: [
                /* @__PURE__ */ e.jsx("strong", { children: "第二步：连接或创建 GitHub 仓库" }),
                /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
                  "保存完成后，填写下方 ",
                  /* @__PURE__ */ e.jsx("code", { children: "owner/repo" }),
                  " ",
                  "即可绑定已有仓库或自动创建私有仓库并推送版本。"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          n && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程目录" }),
            /* @__PURE__ */ e.jsx(
              "code",
              {
                className: "aio-path-code",
                "data-testid": "github-bound-project-path",
                title: n,
                children: n
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-slug", children: s?.repoFullName ?? "未关联" })
          ] }),
          F && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: F })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              B.length,
              " 项"
            ] })
          ] }),
          s?.lastCommitSha && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "最新提交" }),
            /* @__PURE__ */ e.jsx("code", { "data-testid": "github-commit-sha", children: s.lastCommitSha.slice(0, 10) })
          ] }),
          s?.openPrUrl && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "评审 PR" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-pr-url", children: s.openPrUrl })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-form-stack", children: [
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "仓库标识（owner/repo，不存在将自动创建私有仓库）" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-repo-input",
                placeholder: "例如 IcestoneTech/brand-promo-project",
                value: p,
                onChange: (_) => c(_.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "提交说明" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-commit-msg-input",
                value: g,
                onChange: (_) => w(_.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "变体分支名" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                "data-testid": "github-branch-input",
                value: x,
                onChange: (_) => h(_.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-action-grid", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-init-backup",
              disabled: i,
              onClick: () => N(
                "init_backup",
                ra("init_backup", X)
              ),
              children: "初始化安全备份"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-connect-repo",
              disabled: i,
              onClick: () => N(
                "connect_repo",
                ra("connect_repo", X)
              ),
              children: "绑定/创建远程仓库"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "github-action-commit-version",
              disabled: i,
              onClick: () => N(
                "commit_version",
                ra("commit_version", X)
              ),
              children: "提交当前版本"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-create-branch",
              disabled: i,
              onClick: () => N(
                "create_variant_branch",
                ra("create_variant_branch", X)
              ),
              children: "新建剪辑变体分支"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "github-action-open-pr",
              disabled: i,
              onClick: () => N(
                "open_review_pr",
                ra("open_review_pr", X)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        O && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: O
          }
        )
      ]
    }
  );
}
function Ao({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: m,
  onClose: b,
  onOpenProjectFile: N,
  onNewProject: p,
  onSaveProjectFile: c,
  onSaveProjectFileAs: x,
  onOpenModelSettings: h
}) {
  return t ? /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-system-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "工程文件与运行状态" : "Project & Diagnostics",
      "data-testid": "system-status-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "工程文件与本地运行状态" : "Project & Diagnostics" }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: b,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          p && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: p,
              children: "新建工程"
            }
          ),
          N && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: N,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          c && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: c,
              children: "保存工程"
            }
          ),
          x && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: x,
              children: "另存为"
            }
          ),
          h && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                b(), h();
              },
              children: "模型与密钥设置"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-grid", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前工程路径" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "desktop-current-file", children: i ?? "未保存到磁盘" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修订版本" }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              "Rev ",
              s
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "工程结构校验" }),
            /* @__PURE__ */ e.jsx("span", { children: n ? "正常" : "需要修复" })
          ] }),
          o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本地视频渲染引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.ffmpegAvailable ? "已就绪" : "内置预览模式" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本机配音引擎" }),
              /* @__PURE__ */ e.jsx("span", { children: o.localTtsAvailable ? "系统语音已就绪" : "内置语音合成" })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "运行环境" }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                o.platform,
                " / ",
                o.arch
              ] })
            ] })
          ] })
        ] }),
        m && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: m })
      ]
    }
  ) : null;
}
const to = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Oa = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Oo({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: m,
  provider: b,
  onClose: N,
  onPlanExport: p,
  hostAdapter: c
}) {
  const [x, h] = r.useState(s), [g, w] = r.useState(!0), [S, P] = r.useState(!0), [B, X] = r.useState(
    "relative"
  ), [F, O] = r.useState("h264_videotoolbox"), [_, D] = r.useState(!1), [A, ee] = r.useState("mp4"), [V, E] = r.useState(null), [k, Y] = r.useState(!1), [J, K] = r.useState(!1), [Z, W] = r.useState(""), [Q, q] = r.useState(), le = r.useRef(), G = x === "local-render", ue = !!c?.runLocalFfmpegExport, he = G ? c?.runLocalFfmpegExport : void 0, C = Yn(t, a && he ? c?.resolveMediaPlaybackUrl : void 0), [Ve, R] = r.useState(), de = Ve === t.revision;
  r.useEffect(() => {
    R(void 0), q(void 0);
  }, [a, t.id, G]);
  const me = C.pending || C.empty || !!C.missing.length && !de, _e = F === "prores_ks" ? "mov" : A, Ue = r.useMemo(() => ({
    videoCodec: F,
    container: _e,
    audioCodec: F === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${_e}`
  }), [_e, t.revision, F]), Ke = F === "prores_ks" && _, et = r.useMemo(
    () => Na(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: S, mediaPathMode: B },
      localRender: Ue,
      alphaMode: Ke ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      // Only the main process can supply authorized media and temporary stills.
      provider: he ? null : b
    }),
    [
      t,
      x,
      he,
      g,
      S,
      B,
      Ue,
      Ke,
      i,
      o,
      b
    ]
  ), [Be, tt] = r.useState(
    null
  ), [Pe, Te] = r.useState(!1);
  r.useEffect(() => {
    if (!a || he || x !== "local-render" || !m || o) {
      tt(null), Te(!1);
      return;
    }
    let z = !1;
    const pe = typeof AbortController < "u" ? new AbortController() : null;
    return tt(null), Te(!0), ei(t, x, {
      otio: { includeTakeCandidates: g },
      fcpxml: { includeSubtitles: S, mediaPathMode: B },
      localRender: Ue,
      alphaMode: Ke ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: m,
      ...pe ? { signal: pe.signal } : {},
      provider: b
    }).then((ke) => {
      z || pe?.signal.aborted || tt(ke);
    }).catch(() => {
      z || pe?.signal.aborted || tt(null);
    }).finally(() => {
      z || pe?.signal.aborted || Te(!1);
    }), () => {
      z = !0, pe?.abort();
    };
  }, [
    a,
    t,
    x,
    g,
    S,
    B,
    Ue,
    he,
    Ke,
    i,
    o,
    m,
    b
  ]);
  const fe = Be ?? et;
  r.useEffect(() => c?.onLocalFfmpegExportProgress?.(({ jobId: z, percent: pe }) => {
    le.current?.id === z && Number.isFinite(pe) && E((ke) => ke === null ? null : Math.max(ke, Math.min(pe, 100)));
  }), [c]);
  const $e = async () => {
    if (!(!p || J)) {
      K(!0), W("");
      try {
        G ? (await p(x, {
          localRender: Ue,
          alphaMode: Ke ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), W("已生成离线导出方案。")) : await p(x);
      } catch {
        W("无法保存导出方案，请重试。");
      } finally {
        K(!1);
      }
    }
  }, ce = () => {
    le.current && (Y(!0), le.current.abort.abort(), c?.cancelLocalFfmpegExport?.(le.current.id).catch(() => {
    }));
  }, Fe = async () => {
    if (!he || le.current || me) return;
    const z = crypto.randomUUID(), pe = new AbortController();
    le.current = { id: z, abort: pe }, E(0), q(void 0);
    try {
      const ke = {
        ...Ue,
        container: _e,
        videoCodec: F,
        outputFileName: Ue.outputFileName,
        audioCodec: Ue.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, He = o ?? await m?.(t, ke, { outputDir: i, signal: pe.signal });
      pe.signal.throwIfAborted(), q(await he({
        jobId: z,
        project: t,
        spec: ke,
        overlayAssets: He,
        includeSubtitles: S,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: de && !!C.missing.length,
        alphaMode: Ke ? "straight" : "none"
      }));
    } catch (ke) {
      q(pe.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ke instanceof Error ? ke.message : "导出失败。" });
    } finally {
      le.current = void 0, E(null), Y(!1);
    }
  };
  return a ? /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "export-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "导出",
      "data-testid": "export-modal",
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(6, 9, 15, 0.72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        zIndex: 50
      },
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: "export-modal-card",
          style: {
            width: "min(860px, 100%)",
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background: "var(--bg-panel, #141821)",
            border: "1px solid var(--border-subtle, #283044)",
            borderRadius: 12,
            padding: 18,
            color: "var(--text-primary, #eef2ff)",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12
                },
                children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsxs("h2", { style: { margin: 0, fontSize: 16 }, children: [
                      "导出 — ",
                      t.name
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: [
                      t.settings.width,
                      " × ",
                      t.settings.height,
                      " ·",
                      " ",
                      t.settings.fps,
                      " 帧/秒 · 版本 ",
                      t.revision,
                      " ·",
                      " ",
                      n.length,
                      " 项导出记录"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                    Pe && /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: "badge badge-tech",
                        "data-testid": "export-preview-loading",
                        "aria-live": "polite",
                        children: "正在准备叠加素材…"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "span",
                      {
                        className: `badge ${he && me ? "" : fe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: he && me ? C.pending ? "检查素材" : "待绑定素材" : fe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    N && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: N,
                        disabled: V !== null,
                        "aria-label": "关闭导出窗口",
                        children: "关闭"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "tablist",
                "aria-label": "导出格式",
                style: { display: "flex", gap: 8, flexWrap: "wrap" },
                children: Jn.map((z) => {
                  const pe = z.format === x;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": pe,
                      className: `btn ${pe ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        h(z.format), W("");
                      },
                      disabled: V !== null || J,
                      children: z.format === "local-render" ? "MP4 / MOV" : z.label
                    },
                    z.format
                  );
                })
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                  alignItems: "center",
                  padding: "8px 10px",
                  background: "var(--bg-elevated, #1b2130)",
                  borderRadius: 8,
                  fontSize: 12
                },
                children: [
                  x === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: g,
                        onChange: (z) => w(z.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  he && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: S,
                          disabled: V !== null,
                          onChange: (z) => P(z.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    C.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !C.pending && !!C.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        C.missing.map((z) => z.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: de,
                            disabled: V !== null,
                            onChange: (z) => R(z.target.checked ? t.revision : void 0)
                          }
                        ),
                        " ",
                        C.draftLabel
                      ] })
                    ] })
                  ] }),
                  x === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: S,
                          onChange: (z) => P(z.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Oa,
                          value: B,
                          onChange: (z) => X(
                            z.target.value === "absolute" ? "absolute" : "relative"
                          ),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "relative", children: "Relative (./media/...)" }),
                            /* @__PURE__ */ e.jsx("option", { value: "absolute", children: "Absolute (file:///...)" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "badge badge-ok", children: "Zero Take-Candidate Spine Leakage Guard Active" })
                  ] }),
                  G && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Oa,
                          value: _e,
                          disabled: F === "prores_ks" || V !== null,
                          onChange: (z) => ee(z.target.value === "mov" ? "mov" : "mp4"),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "mp4", children: "MP4" }),
                            /* @__PURE__ */ e.jsx("option", { value: "mov", children: "MOV" })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "视频编码：",
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          style: Oa,
                          value: F,
                          disabled: V !== null,
                          onChange: (z) => O(
                            z.target.value
                          ),
                          children: to.map((z) => /* @__PURE__ */ e.jsx("option", { value: z.value, children: z.label }, z.value))
                        }
                      )
                    ] }),
                    F === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
                          disabled: V !== null,
                          onChange: (z) => D(z.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !G && fe.metrics.map((z) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                z.label,
                ": ",
                z.value
              ] }, z.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                fe.fileName
              ] })
            ] }),
            (G ? !ue : fe.warnings.length > 0) && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "note",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(251, 191, 36, 0.12)",
                  color: "var(--accent-amber, #fbbf24)"
                },
                children: G ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : fe.warnings.map((z, pe) => /* @__PURE__ */ e.jsx("div", { children: z }, pe))
              }
            ),
            fe.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
              "div",
              {
                role: "alert",
                style: {
                  fontSize: 12,
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "rgba(248, 113, 113, 0.15)",
                  color: "var(--accent-danger, #f87171)"
                },
                children: G ? "导出参数无效，请检查项目和所选格式。" : fe.validationIssues.map((z, pe) => /* @__PURE__ */ e.jsx("div", { children: z }, pe))
              }
            ),
            !G && /* @__PURE__ */ e.jsx(
              "pre",
              {
                "data-testid": "export-preview-code",
                style: {
                  margin: 0,
                  flex: 1,
                  minHeight: 220,
                  maxHeight: 360,
                  overflow: "auto",
                  padding: 12,
                  borderRadius: 8,
                  background: "#0a0c10",
                  border: "1px solid var(--border-subtle, #283044)",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 11,
                  lineHeight: 1.45
                },
                children: fe.content
              }
            ),
            he && V !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: V, max: 100 }),
              " ",
              V,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: k, onClick: ce, children: k ? "正在取消…" : "取消导出" })
            ] }),
            he && Q && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: Q.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: Q.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (Q.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                Q.durationSeconds.toFixed(2),
                " 秒 · ",
                Q.width,
                " × ",
                Q.height
              ] }),
              c?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                c?.revealExportedFile?.(Q.outputPath).catch((z) => {
                  q({ ok: !1, code: "REVEAL_FAILED", message: z instanceof Error ? z.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : Q.message }),
            /* @__PURE__ */ e.jsxs(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: Z ? /* @__PURE__ */ e.jsx("span", { role: "status", children: Z }) : G ? ue ? "桌面端视频导出" : "离线导出方案" : `${fe.title} (${fe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: he ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: me || !fe.validationValid || V !== null,
                      onClick: () => void Fe(),
                      children: [
                        "导出 ",
                        _e.toUpperCase()
                      ]
                    }
                  ) : p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !fe.validationValid || J || Pe,
                      onClick: () => void $e(),
                      children: G ? "生成离线导出方案" : `生成 ${x.toUpperCase()} 导出方案`
                    }
                  ) })
                ]
              }
            )
          ]
        }
      )
    }
  ) : null;
}
const Va = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Es = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function tn(t, a) {
  const s = a && Object.hasOwn(Es, a) ? Es[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const ao = [void 0, "video", "image", "audio", "3d"], va = { limit: 5, includePricing: !0 }, so = Object.entries(_n).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function an({ endpointId: t }) {
  const a = Za(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: so }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        En,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function no(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = Rs.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Tn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function io({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, m] = r.useState(va), [b, N] = r.useState(() => ({
    result: _a(va),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = b, [c, x] = r.useState(!1);
  return r.useEffect(() => {
    let h = !0;
    const g = t ?? _a;
    return x(!0), Promise.resolve().then(() => g(o)).catch(() => _a(o)).then((w) => {
      h && (N((S) => {
        const P = !!o.cursor && S.result.source === w.source, B = new Set(P ? S.visitedCursors : []);
        o.cursor && B.add(o.cursor);
        const X = new Map(P ? S.result.models.map((O) => [O.endpointId, O]) : []);
        for (const O of w.models.slice(0, o.limit ?? 10)) X.set(O.endpointId, O);
        const F = w.hasMore && w.nextCursor && !B.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...X.values()], nextCursor: F, hasMore: F !== null },
          visitedCursors: B
        };
      }), x(!1));
    }), () => {
      h = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (h) => {
      h.preventDefault(), m({ ...va, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ao.map((h) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === h ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === h,
          onClick: () => m({ ...va, q: n.trim(), modality: h }),
          children: h ? Va[h] : "全部"
        },
        h ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: n,
          onChange: (h) => i(h.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: c ? "正在搜索…" : p.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      p.models.map((h) => {
        const g = a.enabledModelIds.includes(h.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${h.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: h.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: h.endpointId, children: h.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Va[h.modality] }),
            h.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: h.licenseType }),
            !Za(h.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: tn(h.unitPriceUsd, h.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(an, { endpointId: h.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(no(a, h)),
              children: g ? "移出" : "加入并启用"
            }
          )
        ] }) }, h.endpointId);
      }),
      !c && p.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    p.hasMore && p.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: c,
        onClick: () => m({ ...o, cursor: p.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function oo(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function ro({ probe: t, copyText: a }) {
  const [s, n] = r.useState(0), [i, o] = r.useState(), [m, b] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let p = !0;
    return o(void 0), Promise.resolve().then(() => t()).then(
      (c) => {
        p && o(c.engines);
      },
      () => {
        p && o(null);
      }
    ), () => {
      p = !1;
    };
  }, [t, s]), r.useEffect(() => {
    if (!m) return;
    const p = setTimeout(() => b(void 0), 2e3);
    return () => clearTimeout(p);
  }, [m]);
  const N = async (p) => {
    let c = !1;
    try {
      a ? c = await a(p) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(p), c = !0);
    } catch {
    }
    b({ copied: c });
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section ovs-external-engines", "data-testid": "settings-section-external-engines", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
      /* @__PURE__ */ e.jsx("h4", { children: "4. 外部代码视频引擎（全局共享 Skill · 可选外挂）" }),
      t && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "btn btn-secondary btn-compact",
          "data-testid": "external-engines-reprobe-btn",
          disabled: i === void 0,
          onClick: () => n((p) => p + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && i === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    $n.map((p) => {
      const c = t ? i?.find(({ engineId: x }) => x === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${c?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c ? oo(c) : i === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: p.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: p.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${p.engineId}`,
              "aria-label": `复制 ${p.displayName} 安装命令`,
              onClick: () => void N(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Fn }),
    m && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${m.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: m.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const lo = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Pa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, za = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function co(t) {
  switch (t) {
    case "ok":
      return { text: "连通正常", tone: "ok" };
    case "invalid_key":
      return { text: "密钥无效", tone: "error" };
    case "network_error":
      return { text: "网络异常", tone: "warn" };
    case "unverified":
    default:
      return { text: "未检测", tone: "muted" };
  }
}
function Po({
  open: t,
  locale: a,
  modelPoolConfig: s = Os,
  budgetGuard: n = Ds,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: m = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: N = !1,
  onClose: p,
  onUpdateModelPool: c,
  onUpdateBudgetGuard: x,
  onListVaultSecrets: h,
  onSearchFalModels: g,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: S,
  onUpsertVaultSecret: P,
  onDeleteVaultSecret: B,
  onVerifyVaultSecret: X
}) {
  const [F, O] = r.useState("fal"), [_, D] = r.useState(b ?? []), [A, ee] = r.useState(
    N
  ), [V, E] = r.useState(""), [k, Y] = r.useState(!1), [J, K] = r.useState(null), Z = !!(h && P), W = Z && A, [Q, q] = r.useState(!1), [le, G] = r.useState(""), [ue, he] = r.useState(""), [C, Ve] = r.useState(
    "video"
  ), [R, de] = r.useState("0.28"), [me, _e] = r.useState(
    null
  ), [Ue, Ke] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [et, Be] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [tt, Pe] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Te, fe] = r.useState(
    n.cyclePeriod
  ), [$e, ce] = r.useState(null);
  r.useEffect(() => {
    Ke(n.runCostCapUsd.toFixed(2)), Be(n.projectCostCapUsd.toFixed(2)), Pe(n.cycleCostCapUsd.toFixed(2)), fe(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !h) return;
    let y = !0;
    return h().then((U) => {
      y && (ee(U.encryptionAvailable), D(U.records));
    }).catch(() => {
    }), () => {
      y = !1;
    };
  }, [t, h]);
  const Fe = r.useMemo(
    () => As(
      s.customFalEndpoints,
      Rs
    ),
    [s.customFalEndpoints]
  ), z = r.useMemo(
    () => Fs(i),
    [i]
  ), pe = Math.max(o ?? 0, z), ke = r.useMemo(
    () => Dn({
      budgetGuard: n,
      runSpentUsd: m,
      projectSpentUsd: z,
      cycleSpentUsd: pe
    }),
    [n, m, z, pe]
  );
  if (!t) return null;
  const He = _.find((y) => y.providerId === F) ?? null, lt = async () => {
    if (!h) return;
    const y = await h();
    ee(y.encryptionAvailable), D(y.records);
  }, nt = async () => {
    if (!W || !P) return;
    const y = V.trim();
    if (!y) {
      K("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    Y(!0), K(null);
    try {
      const U = await P({
        providerId: F,
        rawApiKey: y
      });
      E(""), K(U.messageZh), U.ok && U.record ? D((ie) => [
        ...ie.filter((Ne) => Ne.providerId !== U.record.providerId),
        U.record
      ]) : await lt();
    } finally {
      Y(!1);
    }
  }, it = async () => {
    if (!X) {
      K("当前预览环境未连接连通性测试通道。");
      return;
    }
    Y(!0), K(null);
    try {
      const y = await X(F);
      K(y.messageZh), y.record ? D((U) => [
        ...U.filter((ie) => ie.providerId !== y.record.providerId),
        y.record
      ]) : await lt();
    } finally {
      Y(!1);
    }
  }, mt = async () => {
    if (B) {
      Y(!0), K(null);
      try {
        await B(F), D(
          (y) => y.filter((U) => U.providerId !== F)
        ), E(""), K(`已清除 ${F} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        Y(!1);
      }
    }
  }, at = (y) => {
    const ie = s.enabledModelIds.includes(y) ? s.enabledModelIds.filter((Ne) => Ne !== y) : [...s.enabledModelIds, y];
    c({ enabledModelIds: ie });
  }, qe = () => {
    _e(null);
    const y = le.trim().toLowerCase();
    if (!Rn(y)) {
      _e(
        `端点 ID 格式需为 ${za}。`
      );
      return;
    }
    const U = Number(R);
    if (!Number.isFinite(U) || U < 0 || U > 100) {
      _e("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const ie = An.parse({
      modelId: y,
      displayName: ue.trim() || `自定义 · ${y}`,
      modality: C,
      isCustomEndpoint: !0,
      supportsImageToVideo: C === "video",
      estimatedUnitCostUsd: U,
      typicalLatencySec: C === "video" ? 30 : 6,
      strengthTags: C === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), Ne = [
      ...s.customFalEndpoints.filter(
        (te) => te.modelId !== ie.modelId
      ),
      ie
    ], Ce = s.enabledModelIds.includes(ie.modelId) ? s.enabledModelIds : [...s.enabledModelIds, ie.modelId];
    c({
      customFalEndpoints: Ne,
      enabledModelIds: Ce
    }), G(""), he(""), q(!1);
  }, we = (y) => {
    c(y === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : y === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Se = () => {
    const y = Number(Ue), U = Number(et), ie = Number(tt), Ne = On.safeParse({
      ...n,
      runCostCapUsd: y,
      projectCostCapUsd: U,
      cycleCostCapUsd: ie,
      cyclePeriod: Te,
      autoFallbackToAskOnCap: !0
    });
    if (!Ne.success) {
      ce({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    x(Ne.data), ce({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${Ne.data.runCostCapUsd.toFixed(2)} / 工程 $${Ne.data.projectCostCapUsd.toFixed(2)} / ${Pa[Ne.data.cyclePeriod]} $${Ne.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Re = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", ze = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: ke.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: ke.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Pa[ke.cyclePeriod]}）`,
      usage: ke.cycle
    }
  ];
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings",
      "data-testid": "model-gateway-settings-modal",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "模型与密钥设置" : "Model & Key Settings" }),
            /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "按镜头语义 $0.00 本地动效优先 · 三档消费额度实时熔断" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-model-settings-btn",
              "aria-label": "关闭模型与密钥设置",
              onClick: p,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-modal-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-vault",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "1. 加密 API 密钥" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `ovs-vault-hw-badge ${W ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: Z ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                Z && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: lo.map((y) => {
                    const U = _.find((ie) => ie.providerId === y.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": F === y.id,
                        "data-testid": `vault-provider-tab-${y.id}`,
                        className: `ovs-provider-tab ${F === y.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          O(y.id), E(""), K(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: y.labelZh }),
                          U && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      y.id
                    );
                  }) }),
                  He ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${He.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: He.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: He.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const y = co(
                            He.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${y.tone}`,
                              "data-testid": "vault-verify-status",
                              children: y.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    F,
                    " 密钥（本地动效 / AE 引擎始终可 $0.00 离线运行）。"
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-input-row", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "password",
                        className: "ovs-settings-input",
                        "data-testid": "vault-key-password-input",
                        autoComplete: "off",
                        spellCheck: !1,
                        placeholder: F === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${F} API Key（硬件加密，永不写入工程文件）`,
                        value: V,
                        disabled: !W || k,
                        onChange: (y) => E(y.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !W || k,
                        onClick: () => void nt(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !X || k,
                        onClick: () => void it(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !B || k || !He,
                        onClick: () => void mt(),
                        children: "清除"
                      }
                    )
                  ] }),
                  J && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: J
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-model-pool",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "2. 多选模型池（Agent 按镜头语义按需选模）" }),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "ovs-locked-ae-badge",
                      "data-testid": "locked-local-ae-badge",
                      children: "🔒 本地动效 / AE 引擎（$0.00 优先 · 锁定常开）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-pool-controls-row", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-checkbox-inline", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: s.preferMotionGraphicForGraphics,
                        "data-testid": "prefer-mg-graphics-checkbox",
                        onChange: (y) => c({
                          preferMotionGraphicForGraphics: y.target.checked
                        })
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { children: "标题字卡 / 数据图表 / 品牌落版强制优先本地动效（$0.00）" })
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-compare-mode-group",
                      role: "group",
                      "aria-label": "并发对比模式",
                      "data-testid": "compare-mode-selector",
                      children: [
                        { id: "single", label: "单模型" },
                        { id: "compare_2", label: "2 路对比" },
                        { id: "compare_3", label: "3 路对比" }
                      ].map((y) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${y.id}`,
                          className: `ovs-mode-pill ${Re === y.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => we(y.id),
                          children: y.label
                        },
                        y.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Fe.map((y) => {
                  const U = Za(y.modelId), ie = s.enabledModelIds.includes(
                    y.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${ie ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${y.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ie,
                            onChange: () => at(y.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: y.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Va[y.modality],
                              y.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: y.modelId,
                                children: y.modelId
                              }
                            ),
                            !U && /* @__PURE__ */ e.jsxs("span", { children: [
                              tn(
                                y.unitPriceUsd ?? y.estimatedUnitCostUsd ?? void 0,
                                y.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              y.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(an, { endpointId: y.modelId })
                        ] })
                      ]
                    },
                    y.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${za}`,
                      onClick: () => {
                        q((y) => !y), _e(null);
                      },
                      children: "+ 添加自定义模型"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                    "已勾选 ",
                    s.enabledModelIds.length,
                    " 个云端模型（Agent 严禁越权调用未勾选模型）"
                  ] })
                ] }),
                Q && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-custom-endpoint-form",
                    "data-testid": "custom-endpoint-form",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-id-input",
                          "aria-label": "自定义模型端点",
                          placeholder: za,
                          value: le,
                          onChange: (y) => G(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: ue,
                          onChange: (y) => he(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: C,
                          onChange: (y) => Ve(y.target.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "video", children: "视频模型" }),
                            /* @__PURE__ */ e.jsx("option", { value: "image", children: "图像模型" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "number",
                          step: "0.01",
                          min: "0",
                          max: "100",
                          className: "ovs-settings-input ovs-input-narrow",
                          "data-testid": "custom-endpoint-cost-input",
                          value: R,
                          onChange: (y) => de(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: qe,
                          children: "确认添加"
                        }
                      ),
                      me && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: me })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            io,
            {
              search: g,
              modelPool: s,
              updateModelPool: c
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-settings-section",
              "data-testid": "settings-section-budget-caps",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
                  /* @__PURE__ */ e.jsx("h4", { children: "3. 自定义三档消费额度上限（超限自动熔断 · 0 超支）" }),
                  /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-cycle-period-group",
                      role: "group",
                      "aria-label": "统计周期",
                      "data-testid": "cycle-period-selector",
                      children: ["daily", "weekly", "monthly"].map((y) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${y}`,
                          className: `ovs-mode-pill ${Te === y ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => fe(y),
                          children: Pa[y]
                        },
                        y
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-cap-inputs-grid", children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "单次任务上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.10",
                        min: "0.10",
                        max: "100.00",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-run-cap",
                        value: Ue,
                        onChange: (y) => Ke(y.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "当前工程上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "0.50",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-project-cap",
                        value: et,
                        onChange: (y) => Be(y.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "ovs-cap-field", children: [
                    /* @__PURE__ */ e.jsx("span", { children: "周期累计上限 ($)" }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "number",
                        step: "1.00",
                        min: "0.10",
                        max: "100000",
                        className: "ovs-settings-input",
                        "data-testid": "budget-input-cycle-cap",
                        value: tt,
                        onChange: (y) => Pe(y.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Se,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                $e && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: $e.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: $e.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: ze.map(({ key: y, labelZh: U, usage: ie }) => {
                  const Ne = Math.min(100, Math.round(ie.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${y}`,
                      "data-tone": ie.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: U }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            ie.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            ie.capUsd.toFixed(2),
                            " · 剩余 $",
                            ie.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${ie.tone}`,
                            style: { width: `${Ne}%` }
                          }
                        ) })
                      ]
                    },
                    y
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(ro, { probe: w, copyText: S })
        ] })
      ] })
    }
  );
}
function zo({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: m = null,
  statusTone: b = "info",
  handoffPromptText: N = null,
  autoExpandPrompt: p = !1,
  onClose: c,
  onRefresh: x,
  onAuthorizeBot: h,
  onSetDefaultLead: g,
  onProposeNewBot: w,
  onCopyPrompt: S
}) {
  const [P, B] = r.useState(!1), [X, F] = r.useState(!1), [O, _] = r.useState(p), [D, A] = r.useState(p);
  p && !D ? (A(!0), _(!0)) : !p && D && A(!1);
  const [ee, V] = r.useState("idle"), [E, k] = r.useState("VideoDirectorBot"), [Y, J] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    V("idle");
  }, [N]), !t) return null;
  const K = Array.isArray(s) ? s : [], Z = K.filter((C) => C.origin === "orca_real_bot"), W = Z.filter(
    (C) => C.linkState === "linked_ready" || C.linkState === "needs_mcp_setup"
  ), Q = Z.filter(
    (C) => C.linkState === "capable_unbound"
  ), q = Z.filter(
    (C) => C.linkState === "unrelated_hidden"
  ), le = K.filter(
    (C) => C.origin === "builtin_local_perspective"
  ), G = (C) => {
    C.preventDefault();
    const Ve = E.trim(), R = Y.trim();
    !Ve || !R || (V("idle"), w(Ve, R));
  }, ue = async () => {
    if (!N || !S) return;
    let C = !1;
    try {
      C = !!await S(N);
    } catch {
      C = !1;
    }
    C ? V("copied") : (V("failed"), _(!0));
  }, he = (C) => {
    const Ve = C.hostLabel ?? (C.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${C.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${C.botId}`,
        children: Ve
      }
    );
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots",
      "data-testid": "manage-studio-bots-drawer",
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: a === "zh-CN" ? "管理可联动 Bots" : "Manage Studio Bots" }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "自动发现本机及已配对主机上的视频协作 Bot，其他项目 Bot 默认折叠隔离" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-drawer-head-actions", children: [
            i !== void 0 && /* @__PURE__ */ e.jsxs(
              "span",
              {
                className: "ovs-probe-timing-pill",
                "data-testid": "manage-bots-probe-timing",
                children: [
                  "探测耗时 ",
                  Math.round(i),
                  "ms"
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "manage-bots-refresh-btn",
                disabled: o,
                onClick: x,
                children: o ? "刷新中…" : "刷新发现"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-close-btn",
                "data-testid": "close-manage-bots-drawer-btn",
                "aria-label": "关闭",
                onClick: c,
                children: "×"
              }
            )
          ] })
        ] }),
        m && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${b}`,
            role: b === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": b,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: m }),
              N && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": O,
                    onClick: () => _((C) => !C),
                    children: O ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                O && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: N
                    }
                  ),
                  S && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: ee === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": ee,
                      onClick: () => {
                        ue();
                      },
                      children: ee === "copied" ? "已重新复制 ✓" : ee === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
                    }
                  )
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-body", children: [
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-linked",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "已绑定本工程" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: W.length })
                ] }),
                W.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: le.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: W.map((C) => {
                  const Ve = C.botId === n, R = C.linkState === "linked_ready" && !C.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${C.botId}`,
                      "data-link-state": C.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${R ? "dot-ok" : C.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: C.displayName }),
                              he(C),
                              Ve && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              C.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              C.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: C.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          C.linkState === "linked_ready" && !Ve && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${C.botId}`,
                              onClick: () => g(C.botId),
                              children: "设为默认"
                            }
                          ),
                          C.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${C.botId}`,
                              onClick: () => h(C.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${C.botId}`,
                              onClick: () => h(C.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    C.botId
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section",
              "data-testid": "manage-bots-section-capable",
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
                  /* @__PURE__ */ e.jsx("strong", { children: "具备 VideoStudio 能力 · 可一键加入" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: Q.length })
                ] }),
                Q.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Q.map((C) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${C.botId}`,
                    "data-link-state": C.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: C.displayName }),
                            he(C),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: C.signals.hasVideoStudioMcp ? "视频工具已就绪" : C.signals.installedOvsSkills.length > 0 ? `含 ${C.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: C.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${C.botId}`,
                          onClick: () => h(
                            C.botId,
                            "bind",
                            !C.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  C.botId
                )) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "section",
            {
              className: "ovs-bots-section ovs-bots-section-muted",
              "data-testid": "manage-bots-section-unrelated",
              children: [
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-unrelated-collapse-btn",
                    "data-testid": "toggle-unrelated-bots-btn",
                    "aria-expanded": P,
                    onClick: () => B((C) => !C),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        q.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: P ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                P && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: q.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : q.map((C) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${C.botId}`,
                        "data-link-state": C.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: C.displayName }),
                                he(C),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: C.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${C.botId}`,
                              onClick: () => h(C.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      C.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: X ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: G,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: E,
                    onChange: (C) => k(C.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: Y,
                    onChange: (C) => J(C.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "confirm-propose-new-bot-btn",
                    children: "复制创建指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: () => F(!1),
                    children: "取消"
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "btn btn-primary btn-compact",
            "data-testid": "propose-new-studio-bot-btn",
            onClick: () => F(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const uo = Object.freeze([]), Ts = Object.freeze({
  queued: { label: "待创建", cls: "ovs-prov-state-queued" },
  awaiting_bot_chat_handoff: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  offered_pending_approval: {
    label: "待在 Orca 中确认创建",
    cls: "ovs-prov-state-handoff"
  },
  created_missing_mcp: {
    label: "已绑定 · 视频工具可选",
    cls: "ovs-prov-state-missing-mcp"
  },
  ready_linked: { label: "已创建并绑定", cls: "ovs-prov-state-ready" },
  declined_or_failed: {
    label: "未完成创建",
    cls: "ovs-prov-state-declined"
  }
});
function mo(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function po(t) {
  return {
    botId: t.botId,
    displayName: t.displayName,
    agent: t.agent,
    specialtySummary: t.specialtySummary,
    hasVideoStudioMcp: t.signals.hasVideoStudioMcp,
    installedOvsSkills: [...t.signals.installedOvsSkills],
    soulCapabilityTag: t.signals.soulCapabilityTag,
    paused: t.paused,
    linkState: t.linkState,
    ...t.hostLabel !== void 0 ? { hostLabel: t.hostLabel } : {},
    ...t.isRemoteHost !== void 0 ? { isRemoteHost: t.isRemoteHost } : {},
    ...t.server !== void 0 ? { server: t.server } : {},
    ...t.chatsCount !== void 0 ? { chatsCount: t.chatsCount } : {},
    ...t.hasHomeChat !== void 0 ? { hasHomeChat: t.hasHomeChat } : {}
  };
}
function Bt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((o) => n.has(o.botId));
  return i.find((o) => o.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function ga(t) {
  return t.filter((a) => !a.isRemoteHost && mo(a)).map((a) => a.botId);
}
function Lo({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = uo,
  loadingGroups: m = !1,
  busy: b = !1,
  provisioningResult: N = null,
  statusMessage: p = null,
  statusTone: c = "info",
  errorMessage: x = null,
  autoExpandPrompt: h = !1,
  onClose: g,
  onRefreshGroups: w,
  onImportGroup: S,
  onProvisionTemplate: P,
  onRefreshTemplateStatus: B,
  onCopyGuidedSetup: X
}) {
  const F = r.useMemo(
    () => i.filter((d) => d.groupKind !== "custom_bots"),
    [i]
  ), O = r.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const f of o)
      f.origin === "orca_real_bot" && !d.has(f.botId) && d.set(f.botId, po(f));
    for (const f of i)
      for (const M of f.members)
        d.has(M.botId) || d.set(M.botId, M);
    return Array.from(d.values());
  }, [o, i]), _ = F.length > 0, D = F.find((d) => d.isVideoStudioCapable !== !1) ?? F[0] ?? null, [A, ee] = r.useState(a), [V, E] = r.useState(
    () => _ ? "orca-group" : "custom-bots"
  ), [k, Y] = r.useState(!1), [J, K] = r.useState("all"), [Z, W] = r.useState(
    () => D?.groupId ?? ""
  ), [Q, q] = r.useState(
    () => _ && D ? D.members.map((d) => d.botId) : ga(O)
  ), [le, G] = r.useState(() => {
    const d = _ && D ? D.members.map((M) => M.botId) : ga(O), f = _ && D ? D.members : O;
    return Bt(f, d, "");
  }), [ue, he] = r.useState(!1), [C, Ve] = r.useState(""), [R, de] = r.useState("ai-ad-4bot-crew"), me = r.useMemo(
    () => fa.find(
      (d) => d.templateId === R
    ) ?? fa[0],
    [R]
  ), [_e, Ue] = r.useState(
    me.defaultGroupName
  ), [Ke, et] = r.useState(""), [Be, tt] = r.useState(
    () => me.members.map((d) => d.roleKey)
  ), [Pe, Te] = r.useState(
    () => Object.fromEntries(
      me.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [fe, $e] = r.useState(
    () => me.members.find((d) => d.isDefaultLead)?.roleKey ?? me.members[0].roleKey
  ), [ce, Fe] = r.useState(!1), [z, pe] = r.useState(h), [ke, He] = r.useState(h);
  h && !ke ? (He(!0), pe(!0)) : !h && ke && He(!1);
  const [lt, nt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (ee(a), Y(!1));
  }, [t, a]);
  const it = r.useMemo(() => {
    const d = F.map((M) => `${M.groupId}:${M.members.map((oe) => oe.botId).join(",")}`).join("|"), f = O.map((M) => M.botId).join(",");
    return `${d}::${f}`;
  }, [F, O]);
  r.useEffect(() => {
    if (!k) {
      const d = F.length > 0 ? "orca-group" : "custom-bots";
      if (E(d), d === "orca-group") {
        const f = F.find((M) => M.groupId === Z) ?? F.find((M) => M.isVideoStudioCapable !== !1) ?? F[0];
        if (f) {
          W(f.groupId);
          const M = f.members.map((oe) => oe.botId);
          q(M), G(
            (oe) => Bt(f.members, M, oe)
          );
        }
      } else {
        const f = ga(O);
        q(f), G(
          (M) => Bt(O, f, M)
        );
      }
    }
  }, [it, k]);
  const mt = (d) => {
    const f = fa.find(
      (M) => M.templateId === d
    );
    f && (de(f.templateId), Ue(f.defaultGroupName), tt(f.members.map((M) => M.roleKey)), Te(
      Object.fromEntries(f.members.map((M) => [M.roleKey, M.defaultName]))
    ), $e(
      f.members.find((M) => M.isDefaultLead)?.roleKey ?? f.members[0].roleKey
    ), nt("idle"));
  }, at = (d) => {
    tt((f) => {
      if (f.includes(d)) {
        if (f.length <= 1) return f;
        const M = f.filter((oe) => oe !== d);
        return fe === d && M[0] && $e(M[0]), M;
      }
      return [...f, d];
    });
  };
  if (!t) return null;
  const qe = F.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), we = F.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Se = C.trim().toLowerCase(), Re = Se ? we.map((d) => ({
    ...d,
    members: d.members.filter(
      (f) => f.displayName.toLowerCase().includes(Se) || f.specialtySummary.toLowerCase().includes(Se)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Se) || d.members.length > 0
  ) : we, ze = qe.length > 0 ? ue ? [...qe, ...Re] : qe : ue ? Re : [], y = ze.find((d) => d.groupId === Z) ?? ze[0] ?? null, U = (d) => {
    if (Y(!0), E(d), d === "custom-bots") {
      const f = ga(O);
      q(f), G(Bt(O, f, ""));
    } else if (y) {
      const f = y.members.map((M) => M.botId);
      q(f), G(Bt(y.members, f, ""));
    }
  }, ie = (d) => {
    W(d.groupId);
    const f = d.members.map((M) => M.botId);
    q(f), G(Bt(d.members, f, ""));
  }, Ne = V === "orca-group" ? y?.members ?? [] : O, Ce = V === "custom-bots" && J === "local" ? O.filter((d) => !d.isRemoteHost) : Ne, te = new Set(Q), Xe = Ne.filter(
    (d) => te.has(d.botId)
  ), xe = Xe.length, Ot = Ne.length, Nt = Ne.some((d) => !d.isRemoteHost), yt = Ne.some((d) => d.isRemoteHost === !0), jt = Nt && yt, st = (d) => {
    q((f) => {
      const M = f.includes(d), oe = M ? f.filter((Ge) => Ge !== d) : [...f, d];
      return M && le === d ? G(Bt(Ne, oe, "")) : !M && !le && G(d), oe;
    });
  }, Ae = (d) => {
    q((f) => f.includes(d) ? f : [...f, d]), G(d);
  }, Ie = () => {
    const d = Ce.map((f) => f.botId);
    q((f) => {
      const M = Array.from(/* @__PURE__ */ new Set([...f, ...d]));
      return G(
        (oe) => Bt(Ne, M, oe)
      ), M;
    });
  }, Ye = () => {
    q([]), G("");
  }, We = () => {
    const d = Ne.filter((f) => !f.isRemoteHost).map((f) => f.botId);
    q(d), G(
      (f) => Bt(Ne, d, f)
    );
  }, Ze = () => {
    if (xe === 0) return;
    const d = Xe.map((M) => M.botId), f = le && d.includes(le) ? le : d[0] ?? null;
    if (V === "orca-group" && y) {
      S({
        groupId: y.groupId,
        groupName: y.name,
        memberBotIds: d,
        defaultResponderBotId: f
      });
      return;
    }
    S({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: f
    });
  }, Je = () => {
    const d = {};
    for (const M of Be) {
      const oe = (Pe[M] ?? "").trim();
      oe && (d[M] = oe);
    }
    const f = Ke.trim();
    nt("idle"), P({
      templateId: me.templateId,
      groupName: _e.trim() || me.defaultGroupName,
      selectedRoleKeys: [...Be],
      memberNameOverrides: d,
      defaultLeadRoleKey: fe,
      ...f ? { worktreeSelector: f } : {}
    });
  }, dt = () => {
    const d = me.members.filter((f) => Be.includes(f.roleKey)).map((f) => ({
      roleKey: f.roleKey,
      requestedName: (Pe[f.roleKey] ?? f.defaultName).trim(),
      isDefaultLead: f.roleKey === fe
    }));
    B({
      templateId: me.templateId,
      groupName: _e.trim() || me.defaultGroupName,
      memberRequests: d
    });
  }, bt = N?.botPromptText ?? N?.guidedGroupSetupPayload?.starterPromptZh ?? null, pt = async () => {
    if (!bt || !X) return;
    let d = !1;
    try {
      d = !!await X(bt);
    } catch {
      d = !1;
    }
    d ? nt("copied") : (nt("failed"), pe(!0));
  }, rt = N?.memberStatuses ?? [], ye = rt.filter(
    (d) => d.state === "ready_linked" || d.state === "created_missing_mcp"
  ).length, v = rt.length, L = F.length === 0 && O.length === 0, Tt = b ? "正在接入本工程…" : V === "orca-group" && y ? `导入「${y.name}」（${xe} 位成员）` : `接入已选 ${xe} 位 Bot`, $t = (d) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: d }),
          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: "勾选需要接入的成员，点击星标设为默认负责人" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-bar", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-select-helpers", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-all-btn",
                onClick: Ie,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: Ye,
                children: "清空"
              }
            ),
            jt && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: We,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            xe,
            " / ",
            Ot,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ce.map((f) => {
          const M = te.has(f.botId), oe = M && f.botId === le, Ge = f.hostLabel ?? (f.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${M ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${f.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${f.botId}`,
                      "aria-label": `选择 ${f.displayName}`,
                      checked: M,
                      onChange: () => st(f.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${f.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: f.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${f.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${f.botId}`,
                          children: Ge
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${f.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: f.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: f.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${oe ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${f.botId}`,
                    "aria-pressed": oe,
                    onClick: () => Ae(f.botId),
                    children: oe ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            f.botId
          );
        }) }),
        /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "缺少视频工具仍可对话。" })
      ]
    }
  );
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "ovs-modal-backdrop",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup Wizard",
      "data-testid": "team-setup-wizard-modal",
      "data-provisioning-mode": n,
      children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-team-wizard-card", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-drawer-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "ovs-team-wizard-title-row", children: /* @__PURE__ */ e.jsx("h3", { children: s === "zh-CN" ? "Orca 创作团队配置" : "Orca Team Setup" }) }),
            /* @__PURE__ */ e.jsx("p", { className: "ovs-drawer-sub", children: "直接导入真实 Orca 协作群，或按 Bot 自由勾选专属成员" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "ovs-drawer-head-actions", children: /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "data-testid": "close-team-wizard-btn",
              "aria-label": "关闭",
              onClick: g,
              children: "×"
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-tabs", role: "tablist", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": A === "import-group",
              className: `ovs-wizard-tab-btn ${A === "import-group" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-import",
              onClick: () => ee("import-group"),
              children: "导入已有团队"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": A === "create-template",
              className: `ovs-wizard-tab-btn ${A === "create-template" ? "ovs-wizard-tab-active" : ""}`,
              "data-testid": "team-wizard-tab-template",
              onClick: () => ee("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        p && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${c}`,
            role: c === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": c,
            children: p
          }
        ),
        x && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: x
          }
        ),
        A === "import-group" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-import-panel",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar", children: [
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-import-mode-switch",
                    role: "group",
                    "aria-label": "团队选择方式",
                    "data-testid": "team-wizard-import-mode-switch",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${V === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": V === "orca-group",
                          onClick: () => U("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${V === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": V === "custom-bots",
                          onClick: () => U("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  V === "orca-group" && we.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ue && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: C,
                        onChange: (d) => Ve(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ue,
                        onClick: () => he((d) => !d),
                        children: ue ? "收起其他项目群组" : `展开其他项目群组 (${we.length})`
                      }
                    )
                  ] }),
                  V === "custom-bots" && /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-import-mode-switch",
                      role: "group",
                      "aria-label": "主机筛选",
                      "data-testid": "team-wizard-host-filter",
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${J === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": J === "local",
                            onClick: () => K("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${J === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": J === "all",
                            onClick: () => K("all"),
                            children: "全部"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "team-wizard-refresh-groups-btn",
                      disabled: m,
                      onClick: w,
                      children: m ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              L ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-import-empty",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现可导入的视频协作团队" }),
                    /* @__PURE__ */ e.jsx("p", { className: "ovs-bots-empty-note", children: "你可以刷新发现本机与已配对主机上的 Orca 群组或 Bot，或切换到「从模板创建团队」快速组建专属编队。" }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-template-btn",
                        onClick: () => ee("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : V === "orca-group" ? ze.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      O.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => U("custom-bots"),
                        children: "切换到「按 Bot 自选」→"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-group-selector-list",
                    "data-testid": "team-wizard-group-list",
                    children: ze.map((d) => {
                      const f = y?.groupId === d.groupId, M = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${f ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": f,
                          onClick: () => ie(d),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: d.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${d.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${d.groupId}`,
                                    children: M
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  d.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.members.map((oe) => oe.displayName).join(" · ") })
                          ]
                        },
                        d.groupId
                      );
                    })
                  }
                ),
                y && $t(`成员勾选：${y.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !y || xe === 0,
                    onClick: Ze,
                    children: Tt
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                $t("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || xe === 0,
                    onClick: Ze,
                    children: Tt
                  }
                ) })
              ] })
            ]
          }
        ),
        A === "create-template" && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-team-wizard-body",
            "data-testid": "team-wizard-template-panel",
            children: [
              /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-template-grid",
                  "data-testid": "team-wizard-template-grid",
                  children: fa.map((d) => {
                    const f = d.templateId === me.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${f ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": f,
                        onClick: () => mt(d.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: d.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              d.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: d.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: d.members.map((M) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: M.isDefaultLead ? `★ ${M.defaultName}` : M.defaultName }, M.roleKey)) })
                        ]
                      },
                      d.templateId
                    );
                  })
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "ovs-wizard-disclosure-btn",
                  "data-testid": "team-wizard-advanced-toggle",
                  "aria-expanded": ce,
                  onClick: () => Fe((d) => !d),
                  children: ce ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              ce && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-advanced-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-form-row", children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "团队名称" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-group-name-input",
                            value: _e,
                            onChange: (d) => Ue(d.target.value),
                            placeholder: "输入团队名称"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                        /* @__PURE__ */ e.jsx("span", { children: "绑定工作区（可选）" }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "text",
                            className: "aio-text-input",
                            "data-testid": "team-wizard-worktree-input",
                            value: Ke,
                            onChange: (d) => et(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: me.members.map((d) => {
                      const f = Be.includes(d.roleKey), M = d.roleKey === fe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${f ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: f,
                                onChange: () => at(d.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${d.roleKey}`,
                                    disabled: !f,
                                    value: Pe[d.roleKey] ?? d.defaultName,
                                    onChange: (oe) => Te((Ge) => ({
                                      ...Ge,
                                      [d.roleKey]: oe.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !f,
                                    className: `ovs-crown-btn ${M ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => $e(d.roleKey),
                                    children: M ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.purposeOneLine })
                            ] })
                          ] })
                        },
                        d.roleKey
                      );
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-footer-actions", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-provision-btn",
                    disabled: b || Be.length === 0,
                    onClick: Je,
                    children: b ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: b,
                    onClick: dt,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              rt.length > 0 && /* @__PURE__ */ e.jsxs(
                "section",
                {
                  className: "ovs-bots-section",
                  "data-testid": "team-wizard-handoff-status",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-readiness-summary-bar", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成员创建与绑定进度" }),
                      /* @__PURE__ */ e.jsxs(
                        "span",
                        {
                          className: "aio-soft-pill",
                          "data-testid": "team-wizard-readiness-progress",
                          children: [
                            "已就绪 ",
                            ye,
                            " / ",
                            v
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: rt.map((d) => {
                      const f = Ts[d.state] ?? Ts.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${f.cls}`, children: f.label })
                          ]
                        },
                        d.roleKey
                      );
                    }) })
                  ]
                }
              ),
              bt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": z,
                    onClick: () => pe((d) => !d),
                    children: z ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                z && /* @__PURE__ */ e.jsxs(
                  "section",
                  {
                    className: "ovs-bots-section ovs-guided-setup-card",
                    style: { marginTop: 8 },
                    "data-testid": "team-wizard-guided-setup-card",
                    children: [
                      /* @__PURE__ */ e.jsx(
                        "pre",
                        {
                          className: "ovs-guided-prompt-pre",
                          "data-testid": "team-wizard-prompt-preview",
                          children: bt
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: lt === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": lt,
                          onClick: () => {
                            pt();
                          },
                          children: lt === "copied" ? "已重新复制 ✓" : lt === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
                        }
                      ) })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] })
    }
  );
}
function ho(t) {
  return ea[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Bo({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: m,
  conflictAuditLog: b,
  rolledBackAuditIds: N,
  activeComparePatchId: p,
  activeCompareCandidateId: c,
  onClose: x,
  onAcceptPatch: h,
  onRejectPatch: g,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: S,
  onFreeformNeedsMeReply: P,
  onToggleSplitCompareCandidate: B,
  onToggleAutoApprovePolicy: X,
  onRollbackConflictAudit: F
}) {
  if (!t) return null;
  const O = new Set(N), _ = [...b].reverse().find((D) => !O.has(D.auditId));
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover ovs-plugin-proposals-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "待采纳提案与待确认事项" : "Proposals & Needs Me",
      "data-testid": "plugin-proposals-popover",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "待采纳提案 / Needs Me" : "Proposals / Needs Me" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: "来自 Orca 协作群聊的提案与待决策项，可一键分屏对比、采纳或回滚" })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              "data-testid": "close-plugin-proposals-btn",
              onClick: x,
              children: "×"
            }
          )
        ] }),
        n.length > 0 && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-needs-me-stack",
            "data-testid": "plugin-needs-me-stack",
            children: n.map((D) => {
              const A = D.conflictId ? o.find((ee) => ee.conflictId === D.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                Ys,
                {
                  locale: a,
                  card: D,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: m,
                  conflictAuditLog: b,
                  rolledBackAuditIds: N,
                  activeCompareCandidateId: c,
                  onSelectOption: S,
                  onFreeformReply: P,
                  onToggleSplitComparePatch: B,
                  onToggleAutoApprovePolicy: X,
                  onRollbackConflictAudit: F
                },
                D.decisionId
              );
            })
          }
        ),
        _ && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                _.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => F(_.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((D) => {
          const A = ho(D.authorBotId), ee = p === D.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${D.patchId}`,
              style: { borderLeftColor: A.colorHex },
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: "aio-bot-tag",
                      style: {
                        background: `${A.colorHex}26`,
                        color: A.colorHex,
                        borderColor: `${A.colorHex}66`
                      },
                      children: A.displayNameZh
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                ] }),
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: D.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${D.patchId}`,
                      onClick: () => h(D.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ee ? "aio-btn-active" : ""}`,
                      onClick: () => w(D.patchId),
                      children: ee ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => g(D.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            D.patchId
          );
        }) })
      ]
    }
  );
}
const bo = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Ho({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: m, audition: b, openSettings: N, focusPrompt: p }) {
  const [c, x] = r.useState(!1), [h, g] = r.useState([]), [w, S] = r.useState(""), P = r.useRef(null);
  r.useEffect(() => {
    p && P.current?.focus();
  }, [p]);
  const [B, X] = r.useState(5), [F, O] = r.useState("480p"), [_, D] = r.useState("16:9"), [A, ee] = r.useState(!1), [V, E] = r.useState({}), [k, Y] = r.useState(), [J, K] = r.useState(!1), [Z, W] = r.useState(), Q = t.modelPoolConfig ?? Os, q = r.useMemo(() => As(Q.customFalEndpoints).filter((R) => R.modality === "video" && Q.enabledModelIds.includes(R.modelId)), [Q]), le = a?.id ?? "new-shot", G = r.useMemo(() => {
    const R = h.filter((me) => q.some((_e) => _e.modelId === me)), de = (me) => V[me]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: le,
      prompt: w.trim(),
      endpointIds: (R.length ? R : q.slice(0, 1).map((me) => me.modelId)).slice(0, c ? 3 : 1),
      dispatchMode: c ? "multi_model" : "single",
      durationSec: B,
      resolution: F,
      aspectRatio: _,
      audio: A,
      startImageUrl: V.startImageUrl?.trim() || void 0,
      endImageUrl: V.endImageUrl?.trim() || void 0,
      videoUrl: V.videoUrl?.trim() || void 0,
      referenceImageUrls: de("referenceImageUrls"),
      referenceVideoUrls: de("referenceVideoUrls"),
      referenceAudioUrls: de("referenceAudioUrls")
    };
  }, [w, q, h, c, le, t.id, B, F, _, A, V]);
  r.useEffect(() => {
    if (!s || !n || !i || !G.prompt || !G.endpointIds.length || !G.durationSec || G.durationSec < 2 || G.durationSec > 45) return;
    let R = !0;
    const de = setTimeout(() => {
      i(G).then((me) => {
        R && Y({ request: G, quote: me });
      }).catch(() => {
        R && Y({ request: G, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      R = !1, clearTimeout(de);
    };
  }, [s, n, i, G, t.costLedger, t.budgetGuard]);
  const ue = k?.request === G ? k.quote : void 0, he = ue?.ok ? ue.reservedCostUsd : ue?.estimatedCostUsd, C = t.tracks.filter((R) => R.kind === "take-candidates").flatMap((R) => R.clips.flatMap((de) => de.takes.filter((me) => me.mediaRef.metadata?.gatewayProviderId === "fal").map((me) => ({ carrier: de, take: me })))), Ve = async () => {
    if (!(J || !ue?.ok)) {
      K(!0), W(void 0);
      try {
        W(await o({ ...G, confirmedMaxCostUsd: ue.reservedCostUsd }));
      } catch {
        W({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        K(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: P, value: w, maxLength: 4e3, disabled: J, onChange: (R) => S(R.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: J, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: c, onChange: (R) => x(R.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: c,
            value: c ? [...G.endpointIds] : G.endpointIds[0] ?? "",
            onChange: (R) => g(Array.from(R.target.selectedOptions, (de) => de.value).slice(0, 3)),
            children: [
              !q.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              q.map((R) => /* @__PURE__ */ e.jsx("option", { value: R.modelId, children: R.displayName }, R.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: N, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: B, onChange: (R) => X(Number(R.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: F, onChange: (R) => O(os.parse(R.target.value)), children: os.options.map((R) => /* @__PURE__ */ e.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: _, onChange: (R) => D(rs.parse(R.target.value)), children: rs.options.map((R) => /* @__PURE__ */ e.jsx("option", { children: R }, R)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (R) => ee(R.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        bo.map(([R, de]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          de,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: V[R] ?? "",
              placeholder: R.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (me) => E({ ...V, [R]: me.target.value })
            }
          )
        ] }, R))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        he !== void 0 && `预占 $${he.toFixed(2)} · `,
        ue?.ok ? "预算充足" : ue?.messageZh ?? "填写生成参数后显示预算与费用。",
        ue?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ve(), disabled: !ue?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: N, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (J || Z) && /* @__PURE__ */ e.jsx("p", { role: "status", children: J ? "正在生成并下载候选镜头…" : Z?.messageZh }),
    Z?.lanes?.filter((R) => !R.ok).map((R) => /* @__PURE__ */ e.jsxs("small", { children: [
      R.endpointId,
      "：",
      R.errorMessage ?? "生成失败"
    ] }, R.endpointId)),
    C.map(({ carrier: R, take: de }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: de.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => b(R.id, de.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => m(de.id), children: "采用到主轨 V1" })
    ] }, de.id))
  ] });
}
export {
  Mo as A,
  Xn as B,
  Co as D,
  Oo as E,
  Ho as F,
  Ro as G,
  ko as I,
  _o as M,
  Do as O,
  Bo as P,
  Ao as S,
  Lo as T,
  bs as W,
  yo as a,
  Na as b,
  ps as c,
  ai as d,
  jo as e,
  No as f,
  ua as g,
  To as h,
  Xs as i,
  Io as j,
  $o as k,
  Fo as l,
  Eo as m,
  Po as n,
  zo as o,
  go as p,
  eo as q,
  ms as r,
  wo as s,
  Ki as t,
  So as u,
  Ms as v
};
