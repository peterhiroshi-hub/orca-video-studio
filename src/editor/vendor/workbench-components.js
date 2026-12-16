/* Bundled offline from IcestoneTech/video-studio-core@f39e65f5c4cc86e9de0073a8b37b047ab09aeec4 (@ovs/workbench-ui) */
import { a1 as da, J as Ae, a2 as Ta, E as Ua, u as xn, z as vn, i as Rt, K as Bs, B as ka, a3 as yn, a4 as Nn, a5 as Lt, a6 as jn, a7 as kn, h as ns, a8 as ta, a9 as is, aa as os, ab as Cn, ac as Hs, ad as rs, ae as wn, BROADCAST_MENTION_ALIASES as Sn, af as In, ag as Ws, ah as Mn, ai as _n, I as Gt, N as ls, aj as Tn, ak as En, al as $n, getMathExplainerTemplate as Ca, e as Fn, d as Dn, MATH_EXPLAINER_TEMPLATES as ds, am as Rn, D as An, an as On, ao as Pn, ap as Ln, aq as Ya, ar as zn, as as Ea, at as Us, au as Bn, av as Hn, aw as Wn, ax as Vs, ay as Zs, az as Un, aA as Vn, aB as Zn, aC as Gn, aD as xa, H as cs, k as us } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Kn, a as qn, e as Gs, N as Xn, r as $a, C as Yn, b as Fa, W as Jn, p as Qn, d as ei, g as Ks, f as ti, h as ai, i as va, j as si, k as ni, l as ii, m as wa, n as qs, o as Da, M as ms, P as hs } from "./ovs-engines.js";
const oi = Kn();
function ca(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...oi])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function ps(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: Gs(t) };
  } catch (a) {
    return a instanceof Xn ? {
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
function bs() {
  return new Jn();
}
function Lo(t) {
  return Qn(t);
}
function Xs(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function Va(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = qn(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const c = o.createImageData(a, s);
  c.data.set(n.data), o.putImageData(c, 0, 0);
  const p = a * 0.075, g = a - 2 * p, b = Math.min(a, s);
  o.save(), o.beginPath(), o.rect(p, 0, g, s * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${b * 0.036}px monospace`, o.fillText(`STORYBOARD · ${da(t.timelineStart)} · ${Ae(t.sourceRange.duration).toFixed(2)}s`, p, s * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${b * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: f } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const m = u.length - 1, y = u[m] + f;
    if (o.measureText(y).width <= g) u[m] = y;
    else if (m === 0 && u[m] && o.measureText(f).width <= g) u.push(f.trimStart());
    else {
      let k = u[m].trimEnd();
      for (; k.includes(" ") && o.measureText(k + "…").width > g; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const N = Array.from(new Intl.Segmenter().segment(k || y.trimEnd()), (T) => T.segment);
      for (; N.length && o.measureText(N.join("") + "…").width > g; ) N.pop();
      u[m] = N.join("") + "…";
      break;
    }
  }
  return u.forEach((f, m) => o.fillText(f, p, s * (0.25 + m * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${b * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", p, s * (0.26 + u.length * 0.092), g), o.restore(), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function fs(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = Xs(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : Va(t.activeClip, a, s);
  if (o) {
    const g = { graph: t.graph, sourceFrame: o, luts: ca(t.luts) };
    return t.renderer?.renderFrame(g) ?? $a(g, t.capability);
  }
  if (!i)
    return {
      frame: Fa(a, s, [10, 14, 24, 255]),
      plan: Gs(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Yn,
      renderTimeMs: 0
    };
  const { source: c } = i, p = ca(t.luts);
  if (n) {
    const g = i.from && !n.fadeFromBlack ? i.from : Fa(a, s, [10, 14, 24, 255]), b = i.to && !n.fadeToBlack ? i.to : Fa(a, s, [10, 14, 24, 255]), u = t.graph.nodes.find((m) => m.kind === "output"), f = u ? t.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
    if (u && f) {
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
            label: `Transition (${n.presetId})`,
            position: { x: u.position.x - 120, y: u.position.y },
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
          ...t.graph.edges.filter((y) => y.id !== f.id),
          {
            id: "__tr_e_primary",
            fromNodeId: f.fromNodeId,
            fromPort: f.fromPort,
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
            toPort: f.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: m,
        sourceFrame: g,
        secondarySources: { secondary: b },
        luts: p
      }) : $a(
        {
          graph: m,
          sourceFrame: g,
          secondarySources: { secondary: b },
          luts: p
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: c,
    luts: p
  }) : $a(
    {
      graph: t.graph,
      sourceFrame: c,
      luts: p
    },
    t.capability
  );
}
function Ys(t) {
  return Ua(t.tracks).all.filter((a) => a.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(a.mediaRef.uri));
}
function ri(t, a) {
  const [s, n] = r.useState();
  r.useEffect(() => {
    if (!a) {
      n(void 0);
      return;
    }
    let p = !0;
    const g = Ua(t.tracks).all, b = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (u) => {
      if (u.mediaRef.kind === "missing") b.add(u.id);
      else try {
        await a(u.mediaRef.uri);
      } catch {
        b.add(u.id);
      }
    })).then(() => {
      p && n({ project: t, ids: b });
    }), () => {
      p = !1;
    };
  }, [t, a]);
  const { video: i, all: o } = Ua(t.tracks), c = a && s?.project === t ? o.filter((p) => s.ids.has(p.id)) : Ys(t);
  return {
    pending: !!a && s?.project !== t,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const li = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ja = null;
function Qa(t, a = {}) {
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
function di(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, c = i.reduce(
    (f, m) => f + m.clips.length,
    0
  ), p = t.tracks.reduce((f, m) => f + m.clips.length, 0);
  if (a === "otio") {
    const f = gs(t, "otio", s);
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
          manifest: f,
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
        { label: "Schema", value: `OTIO ${f.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = gs(t, "fcpxml", s);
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
          manifest: f,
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
  const g = Qa(t, s.localRender), b = s.alphaMode ?? "none", u = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: g.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: b,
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
      { label: "Alpha", value: b }
    ]
  };
}
function ja(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Ja;
  if (!n)
    return di(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const f = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), m = n.validateOtioDocument(f.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: m.valid,
      validationIssues: m.issues.map((y) => `${y.path}: ${y.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(m.summary.trackCount) },
        { label: "Clips", value: String(m.summary.clipCount) },
        { label: "Gaps", value: String(m.summary.gapCount) },
        { label: "Markers", value: String(m.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), m = n.validateFcpxmlDocument(
      f.xml,
      t
    );
    return {
      format: a,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: f.xml,
      validationValid: m.valid,
      validationIssues: m.issues.map((y) => `${y.path}: ${y.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Resources", value: String(f.summary.resourceCount) },
        {
          label: "Committed Clips",
          value: String(
            f.summary.committedVideoClips + f.summary.committedAudioClips
          )
        },
        { label: "Gaps", value: String(f.summary.gapCount) },
        {
          label: "Excluded Candidate Takes",
          value: String(f.summary.excludedUnadoptedTakes)
        }
      ]
    };
  }
  const o = n.createDefaultLocalRenderSpec(
    t,
    s.localRender
  ), c = s.outputDir ?? ".work/renders";
  let p = s.overlayAssets;
  if (!p && s.captureOverlayAssets) {
    const f = s.captureOverlayAssets(t, o, { outputDir: c });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (p = f);
  }
  const g = p !== void 0 && Object.keys(p).length > 0, b = n.planFfmpegRender(t, o, {
    outputDir: c,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: p } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), u = [
    "# Deterministic FFmpeg argv[] plan (shell: false)",
    `# Output: ${b.outputPath}`,
    `# Codec: ${b.videoCodec} (${b.pixelFormat}, alpha=${b.alphaMode}) + ${b.audioCodec}`,
    `# Duration: ${b.durationSeconds.toFixed(2)}s @ ${b.fps} fps (${b.width}x${b.height})`,
    "",
    b.displayCommand,
    "",
    "# Structured argv[] JSON:",
    JSON.stringify(b.args, null, 2)
  ];
  return {
    format: a,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: u.join(`
`),
    validationValid: b.args.length > 0 && b.executable === "ffmpeg",
    validationIssues: [],
    warnings: b.warnings,
    metrics: [
      { label: "Codec", value: b.videoCodec },
      { label: "Pixel Format", value: b.pixelFormat },
      { label: "Alpha", value: b.alphaMode },
      { label: "argv Tokens", value: String(b.args.length) }
    ]
  };
}
async function ci(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return ja(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Ja, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Qa(t, s.localRender), o = s.outputDir ?? ".work/renders", p = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ja(t, a, {
      ...s,
      overlayAssets: p
    });
  }
  return ja(t, a, s);
}
function gs(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ta.parse({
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
    return Ta.parse({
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
  const o = s.provider !== void 0 ? s.provider : Ja, c = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Qa(t, s.localRender);
  return Ta.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: c,
    createdAt: i
  });
}
const Qt = 0.25, ea = 8, Ra = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function ui(t, a) {
  const s = ka(t), n = ka(a);
  return s.num === n.num && s.den === n.den;
}
function Za(t, a) {
  return ui(t.rate, a) ? { value: t.value, rate: a } : Bs(t, a, "nearest");
}
function zo(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Zt(t, a) {
  return Za(t.sourceRange.duration, a).value;
}
function mi(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const c of o.clips) {
      const p = c.timelineStart.value + Zt(c, s);
      p > i && (i = p);
    }
  return Math.max(n, i);
}
function xs(t, a) {
  if (a === "in")
    return Ra.find((n) => n > t + 1e-6) ?? ea;
  for (let s = Ra.length - 1; s >= 0; s--) {
    const n = Ra[s];
    if (n < t - 1e-6)
      return n;
  }
  return Qt;
}
function hi(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Za(i.time, a);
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
        const o = Za(i.sourceRange.duration, a);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || xn(c.time, o) > 0) continue;
          const p = vn(i.timelineStart, c.time, a);
          p.value >= 0 && s.push({
            id: c.id,
            frame: p.value,
            time: p,
            isDownbeat: c.isDownbeat,
            strength: c.strength,
            barIndex: c.barIndex,
            beatIndex: c.beatIndex,
            trackId: n.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((n, i) => n.frame !== i.frame ? n.frame - i.frame : n.isDownbeat !== i.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== i.strength ? i.strength - n.strength : n.id.localeCompare(i.id)), s;
}
function pi(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), c = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, p = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (m) => p >= m && p % m === 0
  ), b = g ?? (p >= 4 ? 4 : Math.max(1, p)), u = [];
  let f = -1;
  for (let m = 0; m <= n; m += p) {
    m !== f && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: da(Rt(m, a)),
      isMajor: !0
    }), f = m);
    for (let y = 1; y < b; y += 1) {
      const k = g ? m + p / g * y : m + Math.round(p * y / b);
      k <= f || k >= m + p || k > n || (u.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), f = k);
    }
  }
  return u;
}
function bi(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const c = (s >>> 0) % 1e3 / 1e3, p = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * p);
    n.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return n;
}
function Bo(t) {
  return yn(t);
}
function Ho(t, a) {
  return Nn(t, a);
}
const vs = Object.freeze([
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
]), Wo = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), Uo = Object.freeze([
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
function Vo(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), c = new Float32Array(o), p = Math.round(60 / i * s), g = Math.round(0.025 * s);
  for (let b = 0; b < o; b += p) {
    const u = Math.min(o, b + g);
    for (let f = b; f < u; f += 1) {
      const m = 1 - (f - b) / g, y = (f - b) / s;
      c[f] = 0.85 * m * Math.sin(2 * Math.PI * 120 * y);
    }
  }
  return c;
}
const fi = 220, ys = 1200, Ns = 1200, gi = 900, xi = 12, js = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], Aa = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Oa = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
], vi = {
  "director-bot": ["track:V1", "zone:preview"],
  "visual-grade-bot": ["zone:pro_inspector", "zone:preview"],
  "audio-beat-bot": ["track:A1", "zone:preview"],
  "edit-export-bot": ["track:S1", "zone:preview"]
}, ks = [
  { x: 0.32, y: 0.42 },
  { x: 0.58, y: 0.56 },
  { x: 0.72, y: 0.36 },
  { x: 0.44, y: 0.62 }
];
function Js(t) {
  let a = 2166136261;
  for (let s = 0; s < t.length; s++)
    a ^= t.charCodeAt(s), a = Math.imul(a, 16777619);
  return a >>> 0;
}
function yi(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function Ni(t, a, s = 0) {
  if (yi(t)) return t;
  const n = `${t} ${a ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(n) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(n) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(n) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(n) ? "director-bot" : js[(s + Js(t)) % js.length];
}
function ji(t, a) {
  const s = (t ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b|upsert_subtitle/.test(s) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(s) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖|update_color_grade/.test(s) ? "zone:pro_inspector" : /preview|split|render|预览|审片|分屏/.test(s) ? "zone:preview" : /take|motion|candidate|动效|候选|\bt1\b/.test(s) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b|add_shot_clip/.test(s) ? "track:V1" : Lt[a].defaultAnchor;
}
function Ga(t, a = 12) {
  const s = t.replace(/\s+/g, " ").trim();
  return s.length <= a ? s : `${s.slice(0, a - 1)}…`;
}
function ki(t, a, s) {
  const n = {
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
    return Ga(o, 16);
  }
  if (s && n[s]) return n[s];
  if (i && n[i]) return n[i];
  if (i && i.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(i))
    return i;
  switch (a) {
    case "director-bot":
      return "构思镜头";
    case "visual-grade-bot":
      return "调色审片";
    case "audio-beat-bot":
      return "节拍对齐";
    case "edit-export-bot":
      return "写入字幕";
  }
}
function Ci(t) {
  const a = /* @__PURE__ */ new Set();
  return t.map((s) => {
    let n = s.colorHex;
    return a.has(n) && (n = Aa.find((o) => !a.has(o)) ?? Aa[Js(s.botId) % Aa.length]), a.add(n), n === s.colorHex ? s : { ...s, colorHex: n };
  });
}
function ra(t) {
  if (t.length <= 1) return [...t];
  const a = /* @__PURE__ */ new Map();
  t.forEach((n, i) => {
    const o = a.get(n.targetAnchor) ?? [];
    o.push(i), a.set(n.targetAnchor, o);
  });
  const s = t.map((n) => n);
  for (const n of a.values()) {
    if (n.length < 2) continue;
    let i = !1;
    for (let o = 0; o < n.length; o++) {
      const c = t[n[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let p = o + 1; p < n.length; p++) {
        const g = t[n[p]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && n.forEach((o, c) => {
      const p = Oa[c % Oa.length], g = Math.floor(c / Oa.length), b = Math.min(0.92, Math.max(0.08, p.x + g * 0.04)), u = Math.min(0.88, Math.max(0.12, p.y));
      s[o] = {
        ...s[o],
        relativeOffset: { x: Number(b.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ci(s);
}
function Zo(t, a) {
  const s = t ?? [], n = a ?? [];
  if (s.length === 0 && n.length === 0) return [];
  if (n.length === 0) return ra(s);
  if (s.length === 0) return ra(n);
  const i = /* @__PURE__ */ new Map();
  for (const o of s) i.set(o.botId, o);
  for (const o of n) i.set(o.botId, o);
  return ra(Array.from(i.values()));
}
function wi(t) {
  const a = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const n of t) {
    a[n.kind] += 1;
    const i = n.kind === "video" ? "V" : n.kind === "take-candidates" ? "T" : n.kind === "audio" ? "A" : "S";
    s.set(n.id, `${i}${a[n.kind]}`);
  }
  return s;
}
function Go(t, a) {
  const s = [], n = {};
  let i = 0;
  const o = new Map(t.tracks.map((f) => [f.id, f])), c = /* @__PURE__ */ new Map();
  for (const f of t.tracks)
    for (const m of f.clips)
      c.set(m.id, m);
  const p = wi(a.tracks);
  for (const f of a.tracks) {
    const m = o.get(f.id), y = p.get(f.id) ?? "V1", k = `track:${y}`;
    m || (n[f.id] = i++, f.clips.length === 0 && s.push({
      targetId: f.id,
      targetAnchor: k,
      role: f.kind === "audio" ? "audio-beat-bot" : f.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${y}`
    }));
    for (const N of f.clips) {
      const T = c.get(N.id);
      if (f.kind === "subtitle") {
        const F = new Map(
          (T?.subtitleCues ?? []).map((I) => [I.id, I])
        );
        for (const I of N.subtitleCues) {
          const D = F.get(I.id);
          (!T || !D || I.text !== D.text || JSON.stringify(I.range) !== JSON.stringify(D.range)) && (n[I.id] = i++, s.push({
            targetId: I.id,
            targetAnchor: `clip:${I.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!T) {
        n[N.id] = i++;
        const F = Ga(N.name, 10);
        f.kind === "audio" ? s.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${F}`
        }) : f.kind === "take-candidates" ? s.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${F}`
        }) : s.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${F}`
        });
        continue;
      }
      const O = JSON.stringify(N.transitionIn) !== JSON.stringify(T.transitionIn) || JSON.stringify(N.transitionOut) !== JSON.stringify(T.transitionOut), W = JSON.stringify(N.motion3D) !== JSON.stringify(T.motion3D) || JSON.stringify(N.metadata?.commercialMotion) !== JSON.stringify(T.metadata?.commercialMotion), E = JSON.stringify(N.timelineStart) !== JSON.stringify(T.timelineStart) || JSON.stringify(N.sourceRange) !== JSON.stringify(T.sourceRange);
      (O || W || E) && (n[N.id] = i++, s.push({
        targetId: N.id,
        targetAnchor: `clip:${N.id}`,
        role: O || W ? "edit-export-bot" : "director-bot",
        actionBubbleZh: O ? "添加转场动效" : W ? "应用动效参数" : `调整 ${Ga(N.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const f of t.nodeGraphs)
    for (const m of f.nodes)
      (m.kind === "color_grade" || m.kind === "lut_3d") && g.set(`${f.id}:${m.id}`, m.params);
  let b = !1, u = "更新调色";
  for (const f of a.nodeGraphs)
    for (const m of f.nodes) {
      if (m.kind !== "color_grade" && m.kind !== "lut_3d") continue;
      const y = g.get(`${f.id}:${m.id}`);
      if (JSON.stringify(y) !== JSON.stringify(m.params) && (b = !0, m.kind === "color_grade")) {
        const k = Number(m.params.temperature ?? 0), N = Number(y?.temperature ?? 0);
        k > N ? u = "应用暖色调" : k < N ? u = "应用冷色调" : u = "调整调色参数";
      }
    }
  return b && (n["zone:pro_inspector"] = i++, s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: u
  })), a.audioMixSpec && JSON.stringify(t.audioMixSpec) !== JSON.stringify(a.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: n };
}
function Cs(t, a, s, n) {
  const i = n?.find((c) => c.botId === t)?.displayName, o = (s || i || "").trim();
  return o && o !== t ? o : Lt[a].displayNameZh;
}
class Ko {
  constructor(a, s) {
    this.onChange = a, this.reducedMotionOverride = s;
  }
  teamLiveStatus = [];
  roomMessages = [];
  discoveredBots = [];
  previouslyWorking = /* @__PURE__ */ new Map();
  fadingCursors = /* @__PURE__ */ new Map();
  activeChoreo = null;
  workingGlideTick = 0;
  workingGlideRemaining = 0;
  workingGlideTimer = null;
  fadeTimer = null;
  choreoTimer = null;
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
  syncLiveState(a, s = !0) {
    if (this.disposed) return;
    this.teamLiveStatus = a.teamLiveStatus, this.roomMessages = a.roomMessages, a.discoveredBots && (this.discoveredBots = a.discoveredBots);
    const n = Date.now();
    this.pruneExpiredFades(n);
    const i = this.buildWorkingCursors(n), o = new Set(i.map((c) => c.botId));
    for (const [c, p] of this.previouslyWorking.entries())
      o.has(c) || this.fadingCursors.set(c, {
        presence: {
          ...p,
          status: "idle",
          updatedAtIso: new Date(n).toISOString(),
          ttlMs: Ns
        },
        expiresAtMs: n + Ns
      });
    for (const c of i)
      this.fadingCursors.delete(c.botId);
    this.previouslyWorking = new Map(i.map((c) => [c.botId, c])), i.length > 0 && !this.isReducedMotion() ? (this.workingGlideRemaining = xi, this.scheduleWorkingGlide()) : i.length === 0 && this.clearWorkingGlideTimer(), this.scheduleFadeCleanup(n), this.recompute(n, s);
  }
  startChoreography(a, s, n = !0) {
    if (this.disposed || a.steps.length === 0) return;
    if (this.clearChoreoTimer(), this.isReducedMotion()) {
      this.activeChoreo = null, this.recompute(Date.now(), n);
      return;
    }
    const i = Date.now();
    this.activeChoreo = {
      steps: a.steps,
      enteringTargets: a.enteringTargets,
      actor: s,
      stepIndex: 0,
      phase: "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, n);
  }
  cancelChoreography(a = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), a));
  }
  dispose() {
    this.disposed = !0, this.clearWorkingGlideTimer(), this.clearFadeTimer(), this.clearChoreoTimer(), this.previouslyWorking.clear(), this.fadingCursors.clear(), this.activeChoreo = null, this.cachedPresence = [], this.cachedEnteringTargets = {};
  }
  clearWorkingGlideTimer() {
    this.workingGlideTimer !== null && (clearTimeout(this.workingGlideTimer), this.workingGlideTimer = null);
  }
  clearFadeTimer() {
    this.fadeTimer !== null && (clearTimeout(this.fadeTimer), this.fadeTimer = null);
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  scheduleWorkingGlide() {
    this.disposed || this.workingGlideTimer !== null || this.workingGlideRemaining <= 0 || (this.workingGlideTimer = setTimeout(() => {
      this.workingGlideTimer = null, !this.disposed && (this.previouslyWorking.size === 0 || this.workingGlideRemaining <= 0 || (this.workingGlideTick += 1, this.workingGlideRemaining -= 1, this.recompute(Date.now(), !0), this.workingGlideRemaining > 0 && this.previouslyWorking.size > 0 && this.scheduleWorkingGlide()));
    }, gi));
  }
  scheduleFadeCleanup(a) {
    if (this.clearFadeTimer(), this.disposed || this.fadingCursors.size === 0) return;
    let s = 1 / 0;
    for (const i of this.fadingCursors.values())
      i.expiresAtMs < s && (s = i.expiresAtMs);
    if (!Number.isFinite(s)) return;
    const n = Math.max(10, s - a + 10);
    this.fadeTimer = setTimeout(() => {
      if (this.fadeTimer = null, this.disposed) return;
      const i = Date.now();
      this.pruneExpiredFades(i), this.recompute(i, !0), this.fadingCursors.size > 0 && this.scheduleFadeCleanup(i);
    }, n);
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const a = this.activeChoreo;
    if (this.disposed || !a) return;
    const s = a.phase === "stepping" ? fi : ys;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || !this.activeChoreo) return;
      const n = this.activeChoreo, i = Date.now();
      if (n.phase === "stepping") {
        if (n.stepIndex + 1 < n.steps.length) {
          n.stepIndex += 1, this.scheduleNextChoreoTick(), this.recompute(i, !0);
          return;
        }
        n.phase = "dwelling", this.scheduleNextChoreoTick(), this.recompute(i, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(i, !0);
    }, s);
  }
  pruneExpiredFades(a) {
    for (const [s, n] of this.fadingCursors.entries())
      a >= n.expiresAtMs && this.fadingCursors.delete(s);
  }
  buildWorkingCursors(a) {
    const s = /* @__PURE__ */ new Map();
    for (const p of this.roomMessages) {
      if (p.senderType !== "bot") continue;
      const g = p.turnTrace?.state;
      (g === "working" || g === "thinking" || g === "queued") && s.set(p.senderId, p);
    }
    const n = /* @__PURE__ */ new Map();
    for (const p of this.teamLiveStatus)
      p.state === "working" && n.set(p.botId, {
        botId: p.botId,
        hintText: p.activeSummary
      });
    for (const [p, g] of s.entries()) {
      const b = g.turnTrace?.activitySteps ?? [], u = [...b].reverse().find((k) => k.state === "running") ?? b[b.length - 1], f = [...g.turnTrace?.toolCalls ?? []].reverse().find((k) => k.status === "running") ?? g.turnTrace?.toolCalls?.[g.turnTrace.toolCalls.length - 1], m = n.get(p), y = u?.label ?? u?.detail ?? f?.outputSummary ?? g.turnTrace?.thinkingSummary ?? m?.hintText;
      n.set(p, {
        botId: p,
        displayName: g.senderName,
        hintText: y || m?.hintText,
        toolName: u?.toolName ?? f?.toolName
      });
    }
    if (n.size === 0) return [];
    const i = new Date(a).toISOString(), o = [];
    let c = 0;
    for (const p of n.values()) {
      const g = Ni(p.botId, p.hintText, c), b = ji(
        `${p.toolName ?? ""} ${p.hintText ?? ""}`,
        g
      ), u = vi[g], m = this.workingGlideTick > 0 && this.workingGlideTick % 2 === 1 && u.includes(b) ? u[(u.indexOf(b) + 1) % u.length] : b, y = ks[(c + this.workingGlideTick) % ks.length];
      o.push({
        botId: p.botId,
        role: g,
        displayNameZh: Cs(
          p.botId,
          g,
          p.displayName,
          this.discoveredBots
        ),
        colorHex: Lt[g].colorHex,
        status: "working",
        targetAnchor: m,
        relativeOffset: y,
        actionBubbleZh: ki(p.hintText, g, p.toolName),
        updatedAtIso: i,
        ttlMs: 8e3
      }), c += 1;
    }
    return o;
  }
  buildChoreographyCursors(a) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const n = s.steps[s.stepIndex], i = new Date(a).toISOString(), o = s.phase === "dwelling", c = s.actor?.botId, p = s.actor?.bots ?? this.discoveredBots, g = s.steps[0].role, b = /* @__PURE__ */ new Map();
    for (let f = 0; f <= s.stepIndex; f++) {
      const m = s.steps[f];
      b.set(m.role, m);
    }
    const u = [];
    for (const [f, m] of b.entries()) {
      const y = !!c && c !== "bot" && (f === g || b.size === 1), k = y ? c : f, N = Cs(
        k,
        f,
        y ? s.actor?.displayName : void 0,
        p
      );
      u.push({
        botId: k,
        role: f,
        displayNameZh: N,
        colorHex: Lt[f].colorHex,
        status: o ? "idle" : "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === n.role && m.targetAnchor === n.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? ys : 8e3
      });
    }
    return u;
  }
  recompute(a, s) {
    this.pruneExpiredFades(a);
    const n = this.buildWorkingCursors(a), i = Array.from(this.fadingCursors.values()).map((u) => u.presence), o = this.buildChoreographyCursors(a), c = /* @__PURE__ */ new Map();
    for (const u of i) c.set(u.botId, u);
    for (const u of n) c.set(u.botId, u);
    for (const u of o) c.set(u.botId, u);
    const p = ra(Array.from(c.values())), g = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, b = JSON.stringify(this.cachedPresence) !== JSON.stringify(p) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(g);
    this.cachedPresence = p, this.cachedEnteringTargets = g, s && b && this.onChange();
  }
}
const Qs = "ovs.workbench.layout.v1", en = 356, Yt = 304, Si = 580, tn = 312, Jt = 240, Ii = 540, an = 260, Pa = 168, Mi = 52, la = 8, sn = 42, _i = 360, Ti = 260, Ei = 300, nn = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Et(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function on(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function $i(t, a, s) {
  const n = (a ? la : 0) + (s ? la : 0), c = (a ? Yt : 0) + (s ? Jt : sn) + n, p = Math.min(
    _i,
    Math.max(Ti, t - c)
  );
  return t < 480 ? Math.min(p, Math.max(180, Math.floor(t * 0.45))) : p;
}
function La(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, c = n?.leftHubActive ?? !0, p = n?.rightDrawerOpen ?? !0, g = (c ? la : 0) + (p ? la : 0), b = $i(
    i,
    c,
    p
  ), u = Math.max(
    180,
    Math.min(Si, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(Ii, Math.floor(i * 0.4))
  );
  let m, y, k, N, T, O;
  if (c && p) {
    const ae = Math.max(
      0,
      Math.floor(i - g - b)
    ), G = Math.min(Yt, u), _ = Math.min(Jt, f);
    m = Et(s.leftHubWidth, G, u), y = Et(
      s.rightDrawerWidth,
      _,
      f
    );
    let w = m + y - ae;
    if (w > 0) {
      const Y = Math.max(0, y - _), q = Math.min(w, Y);
      y -= q, w -= q;
    }
    if (w > 0) {
      const Y = Math.max(0, m - G), q = Math.min(w, Y);
      m -= q, w -= q;
    }
    if (w > 0) {
      const Y = Math.min(w, Math.max(0, y - 160));
      y -= Y, w -= Y;
    }
    if (w > 0) {
      const Y = Math.min(w, Math.max(0, m - 180));
      m -= Y, w -= Y;
    }
    if (w > 0) {
      const Y = Math.min(w, y);
      y -= Y, w -= Y, m = Math.max(0, m - w);
    }
    const te = Math.max(
      0,
      Math.floor(i - y - g - b)
    ), K = Math.max(
      0,
      Math.floor(i - m - g - b)
    );
    N = Math.max(m, Math.min(u, te)), k = Math.min(Yt, N), O = Math.max(y, Math.min(f, K)), T = Math.min(Jt, O);
  } else if (c) {
    const ae = Math.max(
      0,
      Math.floor(
        i - sn - g - b
      )
    );
    N = Math.max(
      Math.min(Yt, ae),
      Math.min(u, ae)
    ), k = Math.min(Yt, N), m = Et(s.leftHubWidth, k, N), O = f, T = Math.min(Jt, O), y = Et(s.rightDrawerWidth, T, O);
  } else if (p) {
    const ae = Math.max(
      0,
      Math.floor(i - g - b)
    );
    O = Math.max(
      Math.min(Jt, ae),
      Math.min(f, ae)
    ), T = Math.min(Jt, O), y = Et(s.rightDrawerWidth, T, O), N = u, k = Math.min(Yt, N), m = Et(s.leftHubWidth, k, N);
  } else
    N = u, k = Math.min(Yt, N), m = Et(s.leftHubWidth, k, N), O = f, T = Math.min(Jt, O), y = Et(s.rightDrawerWidth, T, O);
  const W = Mi + la, E = Math.max(
    0,
    Math.floor(o - W - Pa)
  ), F = Math.min(
    Ei,
    E
  ), I = Math.max(
    Pa,
    Math.floor(o - W - F)
  ), D = Math.min(Pa, I), A = Et(
    s.timelineHeight,
    D,
    I
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: y,
    timelineHeight: A,
    bounds: {
      leftMin: k,
      leftMax: N,
      rightMin: T,
      rightMax: O,
      timelineMin: D,
      timelineMax: I
    }
  };
}
function Fi() {
  const t = {
    leftHubWidth: en,
    rightDrawerWidth: tn,
    timelineHeight: an,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Qs);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, c = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, p = on(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: p
    };
  } catch {
    return t;
  }
}
function Di(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Qs,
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
function ws() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function qo(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => Fi()
  ), [c, p] = r.useState(() => ws()), [g, b] = r.useState("none"), [u, f] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const q = () => {
      const J = t.current?.getBoundingClientRect(), he = ws(), Z = J && Number.isFinite(J.width) && J.width > 0 ? Math.round(J.width) : he.width, xe = J && Number.isFinite(J.height) && J.height > 0 ? Math.round(J.height) : he.height;
      p(
        (ce) => ce.width === Z && ce.height === xe ? ce : { width: Z, height: xe }
      );
    };
    q(), window.addEventListener("resize", q);
    let V = null;
    return typeof ResizeObserver < "u" && t.current && (V = new ResizeObserver((ee) => {
      const J = ee[0];
      if (!J) return;
      const { width: he, height: Z } = J.contentRect;
      if (he > 0 && Z > 0) {
        const xe = Math.round(he), ce = Math.round(Z);
        p(
          (S) => S.width === xe && S.height === ce ? S : { width: xe, height: ce }
        );
      }
    }), V.observe(t.current)), () => {
      window.removeEventListener("resize", q), V?.disconnect();
    };
  }, [t]);
  const m = r.useMemo(
    () => La(
      c.width,
      c.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      c.width,
      c.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      n
    ]
  ), { bounds: y, leftHubWidth: k, rightDrawerWidth: N, timelineHeight: T } = m, O = i.trackDensity, W = nn[O], E = r.useCallback(
    (q) => {
      o((V) => {
        const ee = q(V);
        return Di(ee), ee;
      });
    },
    []
  ), F = r.useCallback(
    (q) => {
      Number.isFinite(q) && E((V) => {
        const ee = La(
          c.width,
          c.height,
          {
            leftHubWidth: V.leftHubWidth,
            rightDrawerWidth: V.rightDrawerWidth,
            timelineHeight: V.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), J = Et(
          q,
          ee.bounds.leftMin,
          ee.bounds.leftMax
        ), he = s && n && V.rightDrawerWidth > ee.rightDrawerWidth ? ee.rightDrawerWidth : V.rightDrawerWidth;
        return V.leftHubWidth === J && V.rightDrawerWidth === he ? V : { ...V, leftHubWidth: J, rightDrawerWidth: he };
      });
    },
    [c.width, c.height, s, n, E]
  ), I = r.useCallback(() => {
    F(en);
  }, [F]), D = r.useCallback(
    (q) => {
      Number.isFinite(q) && E((V) => {
        const ee = La(
          c.width,
          c.height,
          {
            leftHubWidth: V.leftHubWidth,
            rightDrawerWidth: V.rightDrawerWidth,
            timelineHeight: V.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), J = Et(
          q,
          ee.bounds.rightMin,
          ee.bounds.rightMax
        ), he = s && n && V.leftHubWidth > ee.leftHubWidth ? ee.leftHubWidth : V.leftHubWidth;
        return V.rightDrawerWidth === J && V.leftHubWidth === he ? V : { ...V, leftHubWidth: he, rightDrawerWidth: J };
      });
    },
    [c.width, c.height, s, n, E]
  ), A = r.useCallback(() => {
    D(tn);
  }, [D]), ae = r.useCallback(
    (q) => {
      if (!Number.isFinite(q)) return;
      const V = Et(
        q,
        y.timelineMin,
        y.timelineMax
      );
      E(
        (ee) => ee.timelineHeight === V ? ee : { ...ee, timelineHeight: V }
      );
    },
    [y.timelineMin, y.timelineMax, E]
  ), G = r.useCallback(() => {
    const q = Et(
      an,
      y.timelineMin,
      y.timelineMax
    );
    E((V) => ({ ...V, timelineHeight: q }));
  }, [y.timelineMin, y.timelineMax, E]), _ = r.useCallback(
    (q) => {
      on(q) && E(
        (V) => V.trackDensity === q ? V : { ...V, trackDensity: q }
      );
    },
    [E]
  ), w = r.useCallback(() => {
    b((q) => q === "preview" ? "none" : "preview");
  }, []), te = r.useCallback(() => {
    b((q) => q === "timeline" ? "none" : "timeline");
  }, []), K = r.useCallback(() => {
    b("none");
  }, []), Y = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${N}px`,
      "--aio-timeline-height": `${T}px`,
      "--aio-track-row-height": `${W}px`
    }),
    [k, N, T, W]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: N,
    timelineHeight: T,
    trackDensity: O,
    trackRowHeight: W,
    bounds: y,
    expandedZone: g,
    isResizing: u,
    layoutStyle: Y,
    setLeftHubWidth: F,
    resetLeftHubWidth: I,
    setRightDrawerWidth: D,
    resetRightDrawerWidth: A,
    setTimelineHeight: ae,
    resetTimelineHeight: G,
    setTrackDensity: _,
    toggleExpandPreview: w,
    toggleExpandTimeline: te,
    restoreExpandedZone: K,
    setIsResizing: f
  };
}
const Ri = 16;
function Xo({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: p = Ri,
  title: g,
  onResizeStart: b,
  onResize: u,
  onResizeEnd: f,
  onReset: m
}) {
  const [y, k] = r.useState(!1), N = r.useRef(null), T = r.useRef(null), O = r.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: a,
    onResize: u,
    onResizeEnd: f
  });
  O.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: a,
    onResize: u,
    onResizeEnd: f
  };
  const W = r.useCallback(() => {
    const I = N.current;
    if (I) {
      if (N.current = null, T.current = null, I.cleanup(), I.captureElement && typeof I.captureElement.releasePointerCapture == "function")
        try {
          I.captureElement.releasePointerCapture(I.pointerId);
        } catch {
        }
      k(!1), O.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    W();
  }, [W]);
  const E = (I) => {
    if (typeof I.button == "number" && I.button !== 0) return;
    I.preventDefault(), I.stopPropagation(), W();
    const D = I.currentTarget, A = I.pointerId;
    if (T.current = A, typeof D.setPointerCapture == "function")
      try {
        D.setPointerCapture(A);
      } catch {
      }
    const ae = a === "vertical" ? I.clientX : I.clientY, G = n, _ = (te) => {
      const K = te;
      if (T.current !== null && typeof K.pointerId == "number" && K.pointerId !== T.current)
        return;
      const Y = O.current, q = Y.orientation === "vertical" ? K.clientX : K.clientY;
      if (!Number.isFinite(q)) return;
      const V = q - ae, ee = Y.reverseDelta ? -V : V, J = Math.max(
        Y.min,
        Math.min(Math.max(Y.min, Y.max), Math.round(G + ee))
      );
      Y.onResize(J);
    }, w = (te) => {
      te.type !== "blur" && T.current !== null && typeof te.pointerId == "number" && te.pointerId !== T.current || W();
    };
    typeof window < "u" && (window.addEventListener("pointermove", _), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w), window.addEventListener("blur", w)), N.current = {
      startPos: ae,
      startValue: G,
      pointerId: I.pointerId,
      captureElement: D,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), window.removeEventListener("blur", w));
      }
    }, k(!0), b?.();
  }, F = (I) => {
    let D = 0;
    if (a === "vertical" ? I.key === "ArrowRight" ? D = 1 : I.key === "ArrowLeft" && (D = -1) : I.key === "ArrowDown" ? D = 1 : I.key === "ArrowUp" && (D = -1), D === 0) return;
    I.preventDefault();
    const A = (c ? -D : D) * p, ae = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    u(ae);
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
      title: g ?? s,
      "data-testid": t,
      "data-dragging": y ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${y ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: E,
      onKeyDown: F,
      onDoubleClick: (I) => {
        I.preventDefault(), I.stopPropagation(), m();
      }
    }
  );
}
function Ai(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function Oi(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = s?.liveSyncPhase;
  return c === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : c === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Pi(t, a) {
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
function Yo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: p,
  orcaHostProbe: g,
  activeBotCount: b,
  pendingProposalCount: u,
  pendingNeedsMeCount: f = 0,
  githubBinding: m,
  orcaPopoverOpen: y,
  githubPopoverOpen: k,
  systemPopoverOpen: N,
  onRenameProject: T,
  onToggleOrcaPopover: O,
  onToggleGitHubPopover: W,
  onToggleSplitCompare: E,
  onTogglePluginProposals: F,
  onOpenExportModal: I,
  onToggleLocale: D,
  onToggleSystemPopover: A
}) {
  const [ae, G] = r.useState(!1), [_, w] = r.useState(t), te = () => {
    G(!1);
    const ee = _.trim();
    ee && ee !== t ? T(ee) : w(t);
  }, K = Ai(g, p), Y = Oi(
    a,
    g,
    p,
    b,
    u,
    f
  ), q = Pi(a, m), V = u + f;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          ae ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: _,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (ee) => w(ee.target.value),
              onBlur: te,
              onKeyDown: (ee) => {
                ee.key === "Enter" && te(), ee.key === "Escape" && (w(t), G(!1));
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
                w(t), G(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${K}`, "aria-hidden": "true" }),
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
              className: `aio-pill-btn ${c ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": c,
              "aria-haspopup": "dialog",
              onClick: F,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${V})` : `Proposals / Needs Me (${V})` })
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
              onClick: E,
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
              onClick: I,
              children: a === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": N,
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
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: O,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${K}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: Y })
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
              onClick: W,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${q.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q.label })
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
              onClick: I,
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
              className: `aio-icon-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": N,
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
const Li = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function zi(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = Li[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function Bi(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), c = i.getBoundingClientRect();
      if (c.width > 0 && c.height > 0) {
        const p = a.relativeOffset?.x ?? 0.5, g = a.relativeOffset?.y ?? 0.5, b = c.left - o.left + c.width * p, u = c.top - o.top + c.height * g, f = Math.max(24, o.width - 320), m = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(f, b))),
          y: Math.round(Math.max(12, Math.min(m, u)))
        };
      }
    }
  }
  return zi(a.targetAnchor, s, a.relativeOffset);
}
function rn(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function Jo({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n,
  reducedMotion: i
}) {
  const [o, c] = r.useState(
    () => n ?? Date.now()
  ), [p, g] = r.useState(0), b = n ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    c(Date.now());
    const m = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const m = () => g((k) => k + 1);
    window.addEventListener("resize", m);
    const y = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), y !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(y);
    };
  }, [t, s]);
  const f = r.useMemo(() => {
    const m = ra(
      t.filter((T) => rn(T, b))
    ), y = a?.current?.getBoundingClientRect().width ?? 1280, k = a?.current?.getBoundingClientRect().height ?? 800, N = [];
    for (let T = 0; T < m.length; T++) {
      const O = m[T];
      let { x: W, y: E } = Bi(a?.current, O, T);
      for (let F = 0; F < 6 && N.some(
        (A) => Math.abs(A.point.x - W) < 156 && Math.abs(A.point.y - E) < 42
      ); F++) {
        const D = W + 164;
        D <= Math.max(40, y - 200) ? W = D : (W = Math.max(12, W - 164), E = Math.min(Math.max(24, k - 64), Math.max(12, E + (F % 2 === 0 ? 44 : -44))));
      }
      N.push({ bot: O, point: { x: W, y: E } });
    }
    return N;
  }, [t, b, a, p]);
  return s || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: m, point: y }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${y.x}px, ${y.y}px, 0)`,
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
const Hi = 8, na = 0.05, Wi = 184;
function Ss(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (g) => {
    a && t.onMove(g);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", p), t.windowTarget.removeEventListener("pointercancel", c), t.windowTarget.removeEventListener("blur", c), t.windowTarget.removeEventListener("lostpointercapture", c), t.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (a) {
      a = !1, o();
      try {
        t.onAbort();
      } finally {
        n();
      }
    }
  }, p = () => {
    if (a) {
      a = !1, o();
      try {
        t.onCommit();
      } catch (g) {
        t.onCommitError?.(g);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", p), t.windowTarget.addEventListener("pointercancel", c), t.windowTarget.addEventListener("blur", c), t.windowTarget.addEventListener("lostpointercapture", c), t.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => a,
    dispose: () => {
      c();
    }
  };
}
function Ui() {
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
function Vi(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Zi(t, a) {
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
      const c = `V${o}`;
      n.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? o === 1 ? "V1 主画面" : `${c} 叠加画面` : `${c} Video`
      });
    } else if (i.kind === "take-candidates") {
      const c = `T${o}`;
      n.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 候选镜头` : `${c} Takes`
      });
    } else if (i.kind === "audio") {
      const c = `A${o}`;
      n.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? o === 1 ? i.markers.some((p) => p.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
      });
    } else {
      const c = `S${o}`;
      n.set(i.id, {
        anchor: `track:${c}`,
        code: c,
        shortLabel: a === "zh-CN" ? `${c} 字幕` : `${c} Captions`
      });
    }
  }
  return n;
}
function Gi(t) {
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
function Ki(t, a) {
  const s = Math.max(1, Zt(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const c = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function qi(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function Is(t) {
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
function Qo({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: p,
  botActions: g,
  choreoEnteringTargets: b,
  canUndo: u = !1,
  canRedo: f = !1,
  lastTimelineError: m = null,
  nowMs: y,
  onSelectClip: k,
  onScrubPlayhead: N,
  onSplitAtPlayhead: T,
  onSplitClipAtFrame: O,
  onMoveClip: W,
  onTrimClip: E,
  onRippleDeleteClip: F,
  onCloseTrackGaps: I,
  onSnapCutsToBeats: D,
  onToggleTrackSolo: A,
  onToggleTrackMute: ae,
  onToggleTrackLock: G,
  onAddVideoTrack: _,
  onAddAudioTrack: w,
  onInsertMediaClip: te,
  onUpsertSubtitleCue: K,
  onUndo: Y,
  onRedo: q,
  onBeginTimelineTransaction: V,
  onEndTimelineTransaction: ee,
  trackDensity: J,
  onChangeTrackDensity: he,
  isExpanded: Z = !1,
  onToggleExpand: xe
}) {
  const [ce, S] = r.useState("select"), [De, U] = r.useState(!0), [ie, ue] = r.useState(1), [we, Ge] = r.useState("standard"), Oe = J ?? we, ct = r.useCallback(
    (h) => {
      he ? he(h) : Ge(h);
    },
    [he]
  ), _e = r.useCallback((h) => {
    if (!Number.isFinite(h)) return 1;
    const R = Math.max(Qt, Math.min(ea, h)), $ = Math.round(R / na) * na, H = Math.max(Qt, Math.min(ea, $));
    return Number(H.toFixed(2));
  }, []), [Ve, Xe] = r.useState(!1), [Se, fe] = r.useState(null), [ze, pe] = r.useState(
    null
  ), [ke, P] = r.useState(null), [be, ge] = r.useState(null), [Pe, rt] = r.useState(null), [lt, Nt] = r.useState(
    () => y ?? Date.now()
  ), Qe = r.useRef(null), et = r.useRef(null), Ue = r.useRef(null), Te = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ee = r.useRef(null), Re = r.useRef(null), Be = r.useRef(null);
  Be.current = ke;
  const j = r.useRef(null);
  j.current = be;
  const X = r.useRef(
    Ui()
  ), se = r.useRef(null), ve = r.useRef(null), Ze = y ?? lt;
  r.useEffect(() => {
    if (y !== void 0 || p.length === 0) return;
    Nt(Date.now());
    const h = setInterval(() => {
      Nt(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [y, p]), r.useEffect(() => () => {
    se.current?.dispose(), se.current = null, Ee.current && clearTimeout(Ee.current), Re.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Re.current);
  }, []);
  const je = r.useCallback((h) => {
    rt(h), Ee.current && clearTimeout(Ee.current), Ee.current = setTimeout(() => {
      rt(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!m) {
      ve.current = null;
      return;
    }
    m !== ve.current && (ve.current = m, je(m));
  }, [m, je]);
  const me = n.settings.fps, He = mi(n, 15), Ie = ie < 1 ? Math.max(He, Math.round(He / ie)) : He, ft = r.useMemo(
    () => i.reduce((h, R) => h + R.clips.length, 0),
    [i]
  ) === 0, gt = r.useMemo(
    () => Zi(i, s),
    [i, s]
  ), Ye = r.useMemo(() => hi(n), [n]), $e = r.useMemo(
    () => Ye.filter((h) => h.isDownbeat).map((h) => h.frame),
    [Ye]
  ), Ce = r.useMemo(
    () => jn(n),
    [n]
  ), tt = r.useMemo(
    () => pi(Ie, me, ie),
    [Ie, me, ie]
  ), We = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, Ie) * 100)
  );
  Te.current = { zoom: ie, displayTotalFrames: Ie, playheadPct: We };
  const Le = r.useCallback(
    (h, R) => {
      const $ = h.getBoundingClientRect(), H = Qe.current?.getBoundingClientRect() ?? null, ne = h.scrollLeft, re = h.clientWidth > 0 ? h.clientWidth : $.width, oe = H && H.width > 0 ? Math.max(0, H.left - $.left + ne) : Wi, z = H && H.width > 0 ? H.width : h.scrollWidth > oe ? h.scrollWidth - oe : re > oe ? Math.max(
        1,
        (R > 1 ? re * R : re) - oe
      ) : 0, Ne = h.scrollWidth > re ? h.scrollWidth - re : R > 1 && re > 0 ? Math.max(0, Math.round(re * R) - re) : 0;
      return {
        scrollRect: $,
        rulerRect: H,
        oldScrollLeft: ne,
        viewportWidth: re,
        gutterWidth: oe,
        trackWidth: z,
        maxScrollLeft: Ne
      };
    },
    []
  ), it = r.useCallback(
    (h) => {
      const R = et.current;
      if (!R) return;
      const $ = Te.current, H = Le(R, $.zoom);
      if (H.trackWidth <= 0) return;
      let ne;
      if (typeof h == "number" && Number.isFinite(h))
        ne = h;
      else {
        const Ne = H.scrollRect.left + H.gutterWidth - H.oldScrollLeft + $.playheadPct / 100 * H.trackWidth, ot = H.scrollRect.left + H.gutterWidth, bt = H.scrollRect.left + H.viewportWidth;
        Ne >= ot && Ne <= bt ? ne = Ne : ne = ot + Math.max(0, bt - ot) / 2;
      }
      const re = ne - H.scrollRect.left - H.gutterWidth, z = (H.oldScrollLeft + re) / H.trackWidth * Math.max(1, $.displayTotalFrames);
      Ue.current = {
        anchorFrame: z,
        anchorViewportOffset: re,
        gutterWidth: H.gutterWidth
      };
    },
    [Le]
  ), at = r.useCallback(
    (h, R) => {
      Ue.current || it(R), ue(($) => {
        const H = typeof h == "function" ? h($) : h;
        return _e(H);
      });
    },
    [it, _e]
  );
  r.useLayoutEffect(() => {
    const h = Ue.current;
    if (!h) return;
    Ue.current = null;
    const R = et.current;
    if (!R) return;
    const $ = Le(R, ie);
    if ($.trackWidth <= 0) return;
    const ne = h.anchorFrame / Math.max(1, Ie) * $.trackWidth - h.anchorViewportOffset, re = Math.max(
      0,
      Math.min($.maxScrollLeft, Math.round(ne))
    );
    R.scrollLeft = re;
  }, [ie, Ie, Le]), r.useEffect(() => {
    const h = et.current;
    if (!h) return;
    const R = ($) => {
      if (!($.ctrlKey || $.metaKey)) return;
      $.preventDefault();
      const H = $.deltaY < 0, ne = H ? 1.2 : 1 / 1.2;
      at((re) => {
        let oe = _e(re * ne);
        return H && oe <= re && re < ea ? oe = _e(re + na) : !H && oe >= re && re > Qt && (oe = _e(re - na)), oe;
      }, $.clientX);
    };
    return h.addEventListener("wheel", R, { passive: !1 }), () => {
      h.removeEventListener("wheel", R);
    };
  }, [_e, at]);
  const mt = r.useCallback(
    (h) => {
      const R = h && h > 0 ? h : Qe.current?.getBoundingClientRect().width || 960, $ = Math.max(1, Ie / Math.max(1, me));
      return Math.max(10, R / $);
    },
    [Ie, me]
  ), wt = r.useCallback(
    (h) => {
      const R = [];
      for (const $ of i)
        for (const H of $.clips) {
          if (h && H.id === h) continue;
          const ne = H.timelineStart.value, re = ne + Zt(H, me);
          R.push(ne, re);
        }
      return R;
    },
    [i, me]
  ), dt = r.useCallback(
    (h, R) => kn({
      rawFrame: h,
      snappingEnabled: De,
      snapTolerancePx: Hi,
      zoomPxPerSec: mt(R?.laneWidthPx),
      fps: me,
      playheadFrame: R?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: wt(R?.excludeClipId),
      downbeatFrames: $e
    }),
    [
      De,
      mt,
      me,
      o.value,
      wt,
      $e
    ]
  ), Fe = r.useCallback(
    (h) => h ? i.find((R) => R.clips.some(($) => $.id === h)) ?? null : null,
    [i]
  ), x = r.useCallback(
    (h) => {
      if (!h || !h.locked) return !1;
      const $ = gt.get(h.id)?.shortLabel ?? h.name;
      return je(
        s === "zh-CN" ? `「${$}」轨道已锁定，请先解锁后再编辑` : `Track "${$}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gt, je, s]
  ), L = r.useCallback(() => {
    if (!c) return;
    const h = Fe(c);
    x(h) || T(c);
  }, [c, Fe, x, T]), St = r.useCallback(() => {
    if (!c || !F) return;
    const h = Fe(c);
    x(h) || (F(c), je(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    F,
    Fe,
    x,
    je,
    s
  ]), Bt = r.useCallback(() => {
    const h = Fe(c), R = h && h.kind === "video" ? h : i.find(($) => $.kind === "video") ?? i[0];
    R && (x(R) || I(R.id));
  }, [c, Fe, i, x, I]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const h = (R) => {
      if (Vi(R.target)) return;
      const $ = R.key.toLowerCase();
      if ((R.metaKey || R.ctrlKey) && $ === "b") {
        R.preventDefault(), L();
        return;
      }
      if (!(R.metaKey || R.ctrlKey || R.altKey)) {
        if (R.shiftKey && $ === "z") {
          R.preventDefault(), ue(1);
          return;
        }
        if ($ === "a" || $ === "v") {
          R.preventDefault(), S("select"), fe(null);
          return;
        }
        if ($ === "b") {
          R.preventDefault(), S("blade");
          return;
        }
        if ($ === "n") {
          R.preventDefault(), U((H) => !H);
          return;
        }
        (R.key === "Delete" || R.key === "Backspace") && c && F && (R.preventDefault(), St());
      }
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [
    L,
    St,
    c,
    F
  ]);
  const d = r.useCallback(
    (h, R) => {
      const $ = Math.max(1, R.width), H = Math.min(1, Math.max(0, (h - R.left) / $)), ne = Math.min(He, Math.round(H * Ie)), re = dt(ne, {
        excludePlayhead: !0,
        laneWidthPx: $
      });
      pe(re.guideFrame), N(Rt(re.frame, me));
    },
    [He, Ie, dt, N, me]
  ), v = (h) => {
    if (h.button !== 0) return;
    const R = Qe.current;
    if (!R) return;
    h.preventDefault(), se.current?.dispose(), se.current = null;
    let $ = null;
    const H = () => {
      Re.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Re.current), Re.current = null), $ = null;
    }, ne = () => {
      Re.current = null, !($ === null || !Qe.current) && (d($, Qe.current.getBoundingClientRect()), $ = null);
    }, re = Ss({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: V,
      onEndTransaction: () => {
        se.current = null, ee?.();
      },
      onMove: (oe) => {
        $ = oe.clientX, typeof requestAnimationFrame == "function" ? Re.current === null && (Re.current = requestAnimationFrame(ne)) : ne();
      },
      onCommit: () => {
        const oe = $;
        H(), oe !== null && Qe.current && d(oe, Qe.current.getBoundingClientRect()), pe(null);
      },
      onAbort: () => {
        H(), pe(null);
      },
      onCommitError: (oe) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", oe);
      }
    });
    se.current = re;
    try {
      const oe = R.getBoundingClientRect();
      d(h.clientX, oe);
    } catch (oe) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", oe), re.dispose();
    }
  }, M = (h, R, $, H) => {
    if (h.button !== 0 || ce === "blade" && R === "move" || (h.stopPropagation(), x($))) return;
    se.current?.dispose(), se.current = null;
    const re = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), oe = Math.max(1, re?.width ?? 960), z = H.timelineStart.value, Ne = Math.max(1, Zt(H, me)), ot = z + Ne, bt = Math.max(0, H.sourceRange.startTime.value), Wt = Ki(H, me);
    let xt = 0, st;
    if ($.kind === "video" || $.kind === "subtitle")
      for (const B of $.clips) {
        if (B.id === H.id) continue;
        const Q = B.timelineStart.value, nt = Q + Zt(B, me);
        nt <= z && nt > xt && (xt = nt), Q >= ot && (st === void 0 || Q < st) && (st = Q);
      }
    k(H.id);
    const It = {
      kind: R,
      clipId: H.id,
      sourceTrackId: $.id,
      sourceTrackKind: $.kind,
      startClientX: h.clientX,
      origStartFrame: z,
      origDurationFrames: Ne,
      origSourceInFrame: bt,
      mediaDurationFrames: Wt,
      minNeighborStartFrame: xt,
      maxNeighborEndFrame: st,
      laneWidthPx: oe,
      currentStartFrame: z,
      currentDurationFrames: Ne,
      targetTrackId: $.id,
      targetTrackKind: $.kind,
      deltaFrames: 0
    };
    P(It), Be.current = It;
    const Mt = (B) => {
      const Q = Be.current;
      if (!Q) return;
      const nt = B.clientX - Q.startClientX, Ct = Math.round(nt / Q.laneWidthPx * Ie);
      if (Q.kind === "move") {
        const Ft = Math.max(0, Q.origStartFrame + Ct), Pt = dt(Ft, {
          excludeClipId: Q.clipId,
          laneWidthPx: Q.laneWidthPx
        });
        pe(Pt.guideFrame);
        let _t = Q.targetTrackId, Tt = Q.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Sa = document.elementsFromPoint(
            B.clientX,
            B.clientY
          );
          for (const qt of Sa) {
            const ma = qt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ma) {
              const Xt = i.find((ha) => ha.id === ma);
              Xt && (_t = Xt.id, Tt = Xt.kind);
              break;
            }
          }
        }
        const Kt = {
          ...Q,
          currentStartFrame: Pt.frame,
          targetTrackId: _t,
          targetTrackKind: Tt,
          deltaFrames: Pt.frame - Q.origStartFrame
        };
        Be.current = Kt, P(Kt);
      } else if (Q.kind === "trim-in") {
        const Ft = Q.origStartFrame + Ct, Pt = dt(Ft, {
          excludeClipId: Q.clipId,
          laneWidthPx: Q.laneWidthPx
        }), _t = os({
          edge: "in",
          currentStartFrame: Q.origStartFrame,
          currentEndFrame: Q.origStartFrame + Q.origDurationFrames,
          currentSourceInFrame: Q.origSourceInFrame,
          currentSourceOutFrame: Q.origSourceInFrame + Q.origDurationFrames,
          mediaDurationFrames: Q.mediaDurationFrames,
          requestedFrame: Pt.frame,
          fps: me,
          minStartFrame: Q.minNeighborStartFrame
        });
        pe(Pt.snapped ? _t.clampedFrame : null);
        const Tt = {
          ...Q,
          currentStartFrame: _t.nextStartFrame,
          currentDurationFrames: _t.nextEndFrame - _t.nextStartFrame,
          deltaFrames: _t.nextStartFrame - Q.origStartFrame
        };
        Be.current = Tt, P(Tt);
      } else {
        const Ft = Q.origStartFrame + Q.origDurationFrames, Pt = Ft + Ct, _t = dt(Pt, {
          excludeClipId: Q.clipId,
          laneWidthPx: Q.laneWidthPx
        }), Tt = os({
          edge: "out",
          currentStartFrame: Q.origStartFrame,
          currentEndFrame: Ft,
          currentSourceInFrame: Q.origSourceInFrame,
          currentSourceOutFrame: Q.origSourceInFrame + Q.origDurationFrames,
          mediaDurationFrames: Q.mediaDurationFrames,
          requestedFrame: _t.frame,
          fps: me,
          maxEndFrame: Q.maxNeighborEndFrame
        });
        pe(_t.snapped ? Tt.clampedFrame : null);
        const Kt = {
          ...Q,
          currentDurationFrames: Tt.nextEndFrame - Tt.nextStartFrame,
          deltaFrames: Tt.nextEndFrame - Ft
        };
        Be.current = Kt, P(Kt);
      }
    }, kt = Ss({
      windowTarget: window,
      captureTarget: h.currentTarget,
      onBeginTransaction: V,
      onEndTransaction: () => {
        se.current = null, ee?.();
      },
      onMove: Mt,
      onAbort: () => {
        Be.current = null, P(null), pe(null);
      },
      onCommit: () => {
        const B = Be.current;
        if (Be.current = null, P(null), pe(null), !!B)
          if (B.kind === "move") {
            const Q = i.find(
              (nt) => nt.id === B.targetTrackId
            );
            Q && Q.kind !== B.sourceTrackKind ? je(
              s === "zh-CN" ? `「${Is(B.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${B.sourceTrackKind} clip onto ${Q.kind} track`
            ) : Q && Q.locked ? x(Q) : W && (B.currentStartFrame !== B.origStartFrame || B.targetTrackId !== B.sourceTrackId) && W(
              B.clipId,
              B.targetTrackId,
              Rt(B.currentStartFrame, me)
            );
          } else B.kind === "trim-in" && E ? B.deltaFrames !== 0 && E(
            B.clipId,
            "in",
            Rt(B.deltaFrames, me)
          ) : B.kind === "trim-out" && E && B.deltaFrames !== 0 && E(
            B.clipId,
            "out",
            Rt(B.deltaFrames, me)
          );
      },
      onCommitError: (B) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", B), je(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    se.current = kt;
  }, de = (h, R) => {
    const $ = R.timelineStart.value, H = Math.max(1, Zt(R, me)), ne = $ + H, oe = h.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let z;
    if (oe && oe.width > 0) {
      const bt = Math.min(
        1,
        Math.max(0, (h.clientX - oe.left) / oe.width)
      );
      z = Math.round(bt * Ie);
    } else
      z = Math.round($ + H / 2);
    const Ne = dt(z, {
      excludeClipId: R.id,
      laneWidthPx: oe?.width
    }), ot = is(me);
    return H >= ot * 2 ? Math.min(ne - ot, Math.max($ + ot, Ne.frame)) : Math.min(ne - 1, Math.max($ + 1, Ne.frame));
  }, Ke = (h, R, $) => {
    if (ce === "blade") {
      if (h.stopPropagation(), x(R)) return;
      const H = $.timelineStart.value, ne = Math.max(1, Zt($, me)), re = H + ne, oe = is(me), z = Se && Se.clipId === $.id ? Se.frame : de(h, $);
      if (ne < oe * 2 || z - H < oe || re - z < oe) {
        je(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${oe} 帧` : `Cannot split: both resulting segments must be at least ${oe} frames`
        ), fe(null);
        return;
      }
      O ? O($.id, z) : (N(Rt(z, me)), T($.id)), fe(null);
      return;
    }
    k($.id);
  }, ht = (h, R, $) => {
    if (!te) return;
    const H = h.kind === "audio" ? "audio" : "video", ne = R ? i.find((oe) => oe.id === R) : (() => {
      const oe = i.filter((Ne) => Ne.kind === H);
      return oe.find((Ne) => !Ne.locked) ?? oe[0];
    })();
    if (!ne) return;
    if (ne.kind !== H) {
      je(
        s === "zh-CN" ? `「${h.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Is(ne.kind)}」轨道` : `Incompatible track kind for ${h.label}`
      );
      return;
    }
    if (x(ne)) return;
    te(ne.id, {
      mediaAssetId: h.mediaAssetId,
      label: h.label,
      kind: h.kind,
      atFrame: $ ?? o.value,
      durationFrames: Math.min(h.durationFrames, Math.round(me * 4)),
      mode: "insert"
    });
    const re = gt.get(ne.id);
    je(
      s === "zh-CN" ? `已将素材插入到 ${re?.shortLabel ?? ne.name}` : `Inserted media onto ${re?.shortLabel ?? ne.name}`
    );
  }, jt = (h, R) => {
    h.preventDefault();
    const $ = h.dataTransfer?.getData("application/x-ovs-media");
    if ($)
      try {
        const H = JSON.parse($), ne = h.currentTarget.getBoundingClientRect(), re = ne.width > 0 ? Math.min(1, Math.max(0, (h.clientX - ne.left) / ne.width)) : 0, oe = Math.round(re * Ie);
        ht(H, R.id, oe);
      } catch {
      }
  }, Je = r.useCallback(() => {
    const h = j.current;
    if (!h || !K) {
      j.current = null, ge(null);
      return;
    }
    const R = h.text.trim();
    if (!R) {
      j.current = null, ge(null);
      return;
    }
    const $ = Math.max(0, Math.round(h.startFrame)), H = Math.max($ + 1, Math.round(h.endFrame));
    j.current = null, ge(null), K(h.trackId, h.clipId, {
      id: h.cueId,
      range: ns(
        Rt($, me),
        Rt(H - $, me)
      ),
      text: R
    });
  }, [K, me]), Ht = r.useCallback(() => {
    j.current = null, ge(null);
  }, []), At = (h) => {
    if (x(h) || !K) return;
    const R = h.clips[0];
    if (!R) return;
    const $ = Math.max(0, o.value), H = Math.max(12, Math.round(me * 2)), ne = `cue_custom_${Date.now().toString(36).slice(-5)}`, re = {
      id: ne,
      range: ns(
        Rt($, me),
        Rt(H, me)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    K(h.id, R.id, re), X.current.open();
    const oe = {
      trackId: h.id,
      clipId: R.id,
      cueId: ne,
      text: re.text,
      startFrame: $,
      endFrame: $ + H
    };
    j.current = oe, ge(oe);
  }, $t = p.filter(
    (h) => rn(h, Ze)
  ), pt = g.slice(-3).reverse(), Ot = pt.length > 0 ? pt.map((h) => ({
    id: h.id,
    name: Lt[h.role].displayNameZh,
    color: Lt[h.role].colorHex,
    text: h.summaryZh
  })) : $t.map((h) => ({
    id: h.botId,
    name: h.displayNameZh,
    color: h.colorHex,
    text: h.actionBubbleZh
  })), Vt = (h) => $t.find((R) => R.targetAnchor === h) ?? null, ua = (h) => {
    const R = bi(h.id, 36), $ = R.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${$} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: R.map((H, ne) => {
          const re = Math.max(2, H * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: ne * 4 + 0.5,
              y: (14 - re) / 2,
              width: 2.5,
              height: re,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            ne
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${ce === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ce,
      "data-snapping-enabled": De ? "true" : "false",
      "data-track-density": Oe,
      style: {
        "--aio-track-row-height": `${nn[Oe]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Ot.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ot.map((h) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: h.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ e.jsx("strong", { children: h.name }),
                /* @__PURE__ */ e.jsx("span", { children: h.text })
              ] }, h.id)) }),
              Pe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Pe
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
                  className: `aio-tool-btn ${ce === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": ce === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    S("select"), fe(null);
                  },
                  children: s === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${ce === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": ce === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => S("blade"),
                  children: s === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${De ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": De,
                title: "磁吸对齐开关 (N)",
                onClick: () => U((h) => !h),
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
                disabled: ft || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: L,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: ft || !c || !F,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: St,
                children: s === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: ft,
                onClick: Bt,
                children: s === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: ft,
                onClick: D,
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
                disabled: !u || !Y,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => Y?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !f || !q,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => q?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ve ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ve,
                onClick: () => Xe((h) => !h),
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
                children: da(o)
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
                max: He,
                step: 1,
                value: o.value,
                onChange: (h) => N(Rt(Number(h.target.value), me))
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
                ].map((h) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Oe === h.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${h.id}`,
                    "aria-pressed": Oe === h.id,
                    title: `${s === "zh-CN" ? h.zh : h.en} (${h.px}px)`,
                    onClick: () => ct(h.id),
                    children: s === "zh-CN" ? h.zh : h.en
                  },
                  h.id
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
                  disabled: ie <= Qt,
                  onClick: () => at((h) => xs(h, "out")),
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
                  min: Qt,
                  max: ea,
                  step: na,
                  value: ie,
                  onChange: (h) => at(Number(h.target.value))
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
                  disabled: ie >= ea,
                  onClick: () => at((h) => xs(h, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ie * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ue(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Z ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": Z,
                title: Z ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => xe?.(),
                children: Z ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ve && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ce.map((h) => {
            const R = ta(h.label), $ = (h.durationFrames / Math.max(1, me)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (H) => {
                  H.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(h)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: R }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    $,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${h.mediaAssetId}`,
                      onClick: () => ht(h),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              h.mediaAssetId
            );
          }) })
        ] }),
        ft && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: et, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ie > 1 ? `${Math.round(ie * 100)}%` : "100%" },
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
                      disabled: !_,
                      onClick: () => _?.(),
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
                      disabled: !w,
                      onClick: () => w?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: Qe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": He,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: v,
                    children: [
                      tt.map((h) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${h.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${h.pct}%` },
                          children: h.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: h.label })
                        },
                        h.frame
                      )),
                      ze !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ze / Math.max(1, Ie) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${We}%` },
                          title: da(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((h) => {
                const R = gt.get(h.id), $ = R?.anchor ?? `track:${h.id}`, H = R?.shortLabel ?? h.name, ne = Vt($), re = ke !== null && ke.kind === "move" && ke.targetTrackId === h.id && ke.sourceTrackId !== h.id, oe = b?.[h.id];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${h.locked ? "aio-track-locked" : ""} ${re ? "aio-track-drop-target" : ""} ${oe !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${h.id}`,
                    "data-track-id": h.id,
                    "data-track-kind": h.kind,
                    "data-track-locked": h.locked ? "true" : "false",
                    "data-ovs-target": $,
                    "data-ovs-choreo-entering": oe !== void 0 ? "true" : void 0,
                    style: ne || oe !== void 0 ? {
                      ...ne ? {
                        boxShadow: `inset 0 0 0 1.5px ${ne.colorHex}`,
                        background: `${ne.colorHex}12`
                      } : {},
                      ...oe !== void 0 ? { "--stagger-index": oe } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: H }),
                          ne && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${$}`,
                              style: { background: ne.colorHex },
                              children: ne.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          h.kind === "subtitle" && K && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => At(h),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.solo ? "aio-solo-active" : ""}`,
                              "data-testid": `track-solo-${h.id}`,
                              "aria-pressed": h.solo,
                              "aria-label": "独奏",
                              title: "独奏 (S)",
                              onClick: () => A?.(h.id),
                              children: "S"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${h.id}`,
                              "aria-pressed": h.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => ae(h.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${h.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${h.id}`,
                              "aria-pressed": h.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => G(h.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${h.id}`,
                          onDragOver: (z) => z.preventDefault(),
                          onDrop: (z) => jt(z, h),
                          onMouseLeave: () => {
                            Se?.trackId === h.id && fe(null);
                          },
                          children: [
                            h.locked && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${h.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            Ye.filter((z) => z.isDownbeat).map((z) => {
                              const Ne = Math.min(
                                100,
                                z.frame / Math.max(1, Ie) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${h.id}-${z.id}`
                              );
                            }),
                            ze !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ze / Math.max(1, Ie) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Se && Se.trackId === h.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Se.frame / Math.max(1, Ie) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${We}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            h.kind === "subtitle" ? h.clips.flatMap(
                              (z) => z.subtitleCues.map((Ne) => {
                                const ot = Ne.range.startTime.value, bt = Math.max(1, Ne.range.duration.value), Wt = ot / Math.max(1, Ie) * 100, xt = Math.max(
                                  8,
                                  bt / Math.max(1, Ie) * 100
                                ), st = be !== null && be.cueId === Ne.id, It = b?.[Ne.id], Mt = `clip:${Ne.id}`, kt = Vt(Mt);
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${st ? "aio-subtitle-editing" : ""} ${It !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${Ne.id}`,
                                    "data-ovs-target": Mt,
                                    "data-ovs-choreo-entering": It !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Wt}%`,
                                      width: `${xt}%`,
                                      opacity: h.muted ? 0.45 : 1,
                                      ...kt ? {
                                        borderColor: kt.colorHex,
                                        boxShadow: `0 0 0 1.5px ${kt.colorHex}`
                                      } : {},
                                      ...It !== void 0 ? { "--stagger-index": It } : {}
                                    },
                                    onClick: () => k(z.id),
                                    onDoubleClick: (B) => {
                                      if (B.stopPropagation(), x(h)) return;
                                      X.current.open();
                                      const Q = {
                                        trackId: h.id,
                                        clipId: z.id,
                                        cueId: Ne.id,
                                        text: Ne.text,
                                        startFrame: ot,
                                        endFrame: ot + bt
                                      };
                                      j.current = Q, ge(Q);
                                    },
                                    children: st ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (B) => B.stopPropagation(),
                                        onPointerDown: (B) => B.stopPropagation(),
                                        onBlur: (B) => {
                                          const Q = B.relatedTarget, nt = !!(Q && B.currentTarget.contains(Q));
                                          X.current.handleBlur(
                                            nt,
                                            Je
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
                                              value: be.text,
                                              onChange: (B) => {
                                                const Q = B.target.value;
                                                ge((nt) => {
                                                  const Ct = nt ? { ...nt, text: Q } : null;
                                                  return j.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (B) => {
                                                (B.key === "Enter" || B.key === "Escape") && (B.preventDefault(), X.current.handleKeyDown(
                                                  B.key,
                                                  Je,
                                                  Ht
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
                                              value: be.startFrame,
                                              onChange: (B) => {
                                                const Q = Number(B.target.value);
                                                ge((nt) => {
                                                  const Ct = nt ? { ...nt, startFrame: Q } : null;
                                                  return j.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (B) => {
                                                (B.key === "Enter" || B.key === "Escape") && (B.preventDefault(), X.current.handleKeyDown(
                                                  B.key,
                                                  Je,
                                                  Ht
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
                                              value: be.endFrame,
                                              onChange: (B) => {
                                                const Q = Number(B.target.value);
                                                ge((nt) => {
                                                  const Ct = nt ? { ...nt, endFrame: Q } : null;
                                                  return j.current = Ct, Ct;
                                                });
                                              },
                                              onKeyDown: (B) => {
                                                (B.key === "Enter" || B.key === "Escape") && (B.preventDefault(), X.current.handleKeyDown(
                                                  B.key,
                                                  Je,
                                                  Ht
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
                                                X.current.handleExplicitSave(
                                                  Je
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
                                        children: Ne.text
                                      }
                                    )
                                  },
                                  Ne.id
                                );
                              })
                            ) : h.clips.map((z) => {
                              const Ne = ke?.clipId === z.id, ot = Ne ? ke.currentStartFrame : z.timelineStart.value, bt = Ne ? ke.currentDurationFrames : Math.max(1, Zt(z, me)), Wt = ot / Math.max(1, Ie) * 100, xt = Math.max(
                                4,
                                bt / Math.max(1, Ie) * 100
                              ), st = z.id === c, It = `clip:${z.id}`, Mt = Vt(It), kt = b?.[z.id];
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": st,
                                  "data-testid": `timeline-clip-${z.id}`,
                                  "data-clip-start-frame": ot,
                                  "data-clip-duration-frames": bt,
                                  "data-ovs-target": It,
                                  "data-ovs-choreo-entering": kt !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Gi(h.kind)} ${st ? "clip-selected" : ""} ${Ne ? "clip-dragging" : ""} ${kt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Wt}%`,
                                    width: `${xt}%`,
                                    opacity: h.muted ? 0.45 : 1,
                                    ...Mt ? {
                                      borderColor: Mt.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Mt.colorHex}`
                                    } : {},
                                    ...kt !== void 0 ? { "--stagger-index": kt } : {}
                                  },
                                  onPointerDown: (B) => M(B, "move", h, z),
                                  onMouseMove: (B) => {
                                    if (ce !== "blade" || h.locked) return;
                                    const Q = de(B, z);
                                    fe({
                                      trackId: h.id,
                                      clipId: z.id,
                                      frame: Q
                                    });
                                  },
                                  onClick: (B) => Ke(B, h, z),
                                  onKeyDown: (B) => {
                                    (B.key === "Enter" || B.key === " ") && (B.preventDefault(), k(z.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${z.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (B) => M(B, "trim-in", h, z)
                                      }
                                    ),
                                    z.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${z.id}`,
                                        title: `入场转场 · ${z.transitionIn.presetId} (${z.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          z.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: z.name }),
                                      z.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${z.id}`,
                                          title: `公式与架构动效 · ${z.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      z.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${z.id}`,
                                          title: `3D 动效 · ${z.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!z.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${z.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Mt && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${z.id}`,
                                          style: { background: Mt.colorHex },
                                          children: Mt.displayNameZh
                                        }
                                      )
                                    ] }),
                                    h.kind === "audio" && ua(z),
                                    z.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${z.id}`,
                                        title: `出场转场 · ${z.transitionOut.presetId} (${z.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          z.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    Ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: qi(ke.deltaFrames, me)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${z.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (B) => M(B, "trim-out", h, z)
                                      }
                                    )
                                  ]
                                },
                                z.id
                              );
                            })
                          ]
                        }
                      )
                    ]
                  },
                  h.id
                );
              })
            ]
          }
        ) })
      ]
    }
  );
}
const Xi = {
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
function Yi(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function ln({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: p,
  onSelectOption: g,
  onFreeformReply: b,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: m
}) {
  const [y, k] = r.useState(""), [N, T] = r.useState({}), O = Xi[a.triggerKind], W = i ?? Cn, E = [...a.options].sort((_, w) => _.recommended && !w.recommended ? -1 : !_.recommended && w.recommended ? 1 : 0), F = s ? Math.round(
    s.steps.reduce((_, w) => {
      const te = N[w.stepId], K = te?.enabledByUser ?? w.enabledByUser, Y = !!te?.downgradeToLocal;
      return !K || Y || w.routeTier !== "external_paid_hero" ? _ : _ + w.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, I = (_) => {
    _.preventDefault();
    const w = y.trim();
    w && (b(a, w), k(""));
  }, D = n?.candidates[0] ?? null, A = ta(a.pausedNodeId), ae = new Set(c), G = (o ?? []).filter(
    (_) => !ae.has(_.auditId)
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `needs-me-card ${O.toneClass}`,
      "data-testid": `needs-me-card-${a.triggerKind}`,
      "data-decision-id": a.decisionId,
      "data-paused-node": a.pausedNodeId,
      "data-orca-needs-you-sync": a.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": O.badgeZh,
      children: [
        /* @__PURE__ */ e.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-badge", children: t === "zh-CN" ? O.badgeZh : O.badgeEn }),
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
                    (F ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((_) => {
                const w = N[_.stepId], te = w?.enabledByUser ?? _.enabledByUser, K = !!w?.downgradeToLocal, Y = Yi(_, K);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${te ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${_.stepId}`,
                    "data-route-tier": K ? "local_zero_cost" : _.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: te,
                            onChange: (q) => T((V) => ({
                              ...V,
                              [_.stepId]: {
                                ...V[_.stepId],
                                enabledByUser: q.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: _.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${Y.cls}`, children: Y.label }),
                        _.routeTier === "external_paid_hero" && !K && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${_.stepId}`,
                            onClick: () => T((q) => ({
                              ...q,
                              [_.stepId]: {
                                ...q[_.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  _.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: n.failingQcItemsZh.map((_) => /* @__PURE__ */ e.jsx("li", { children: _ }, _)) })
              ] }),
              D && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    D.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${p === D.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        D.candidateId,
                        D.patchPayload
                      ),
                      children: p === D.candidateId ? "退出分屏对比" : "分屏对比"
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
                ].map((_) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: _.label }),
                    /* @__PURE__ */ e.jsx("span", { children: _.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${_.val}%` }
                    }
                  ) })
                ] }, _.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((_, w) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${_.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      w + 1,
                      " ",
                      _.origin === "hybrid_merged" ? "融合最优" : _.authorBotIds.map((te) => ta(te)).join(" + "),
                      " · ",
                      _.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      _.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                _.candidateId
              )) }),
              f && /* @__PURE__ */ e.jsx(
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
                        checked: W.mode === "authorized_bot_auto",
                        onChange: (_) => f(_.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      W.mode === "authorized_bot_auto" ? `开启 · >=${W.minOutcomeScore}分且领先+${W.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              G.length > 0 && m && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: G.slice(-2).map((_, w) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  w + 1,
                  " · ",
                  _.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${_.auditId}`,
                    onClick: () => m(_.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, _.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: E.map((_) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${_.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${_.optionId}`,
            "data-action-type": _.actionType,
            onClick: () => g(a, _, N),
            children: _.labelZh
          },
          _.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: I, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: y,
              onChange: (_) => k(_.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Ji(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function aa(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let u = 0; u < t.length; u++)
    t[u] === "\\" && /[\\`*_[\]()]/.test(t[u + 1] ?? "") ? s[++u] = 1 : t[u] === "(" ? i.push(u) : t[u] === ")" && i.length && (n[i.pop()] = u);
  const o = new Int32Array(t.length + 1), c = new Int32Array(t.length + 1), p = new Int32Array(t.length + 1);
  for (let u = t.length - 1; u >= 0; u--)
    o[u] = t[u] === "`" ? u : o[u + 1], c[u] = !s[u] && t[u] === "*" ? u : c[u + 1], p[u] = !s[u] && t[u] === "]" ? u : p[u + 1];
  const g = [];
  let b = 0;
  for (let u = 0; u < t.length; u++) {
    let f, m;
    if (s[u + 1])
      m = u + 1, f = t[m];
    else if (t[u] === "`" && o[u + 1] > u + 1)
      m = o[u + 1], f = /* @__PURE__ */ e.jsx("code", { children: t.slice(u + 1, m) }, u);
    else if (t[u] === "[") {
      const y = p[u + 1];
      if (y <= u + 1 || t[y + 1] !== "(" || (m = n[y + 1], m <= y + 2)) continue;
      const k = Ji(t.slice(y + 2, m)), N = aa(t.slice(u + 1, y), a + 1);
      f = k ? /* @__PURE__ */ e.jsx("a", { href: k, target: "_blank", rel: "noopener noreferrer", children: N }, u) : /* @__PURE__ */ e.jsx(r.Fragment, { children: N }, u);
    } else if (t[u] === "*") {
      const y = t[u + 1] === "*", k = u + (y ? 2 : 1), N = c[k] ?? 0;
      if (N <= k || y && t[N + 1] !== "*") continue;
      const T = aa(t.slice(k, N), a + 1);
      m = N + (y ? 1 : 0), f = y ? /* @__PURE__ */ e.jsx("strong", { children: T }, u) : /* @__PURE__ */ e.jsx("em", { children: T }, u);
    } else continue;
    g.push(t.slice(b, u), f), b = m + 1, u = m;
  }
  return g.push(t.slice(b)), g;
}
const dn = /^\s*```/, cn = /^\s*(#{1,6})\s+(.+)$/, Ka = /^\s*([-*]|(\d+)\.)\s+(.+)$/, oa = /^\s*>\s?/, Ms = (t) => dn.test(t) || cn.test(t) || Ka.test(t) || oa.test(t);
function qa(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function Qi(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = qa(t), n = qa(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const _s = (t) => aa(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function Ts(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    aa(a)
  ] }, s));
}
function eo({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const c = o.match(cn), p = o.match(Ka), g = Qi(o, a[n]);
    if (dn.test(o)) {
      const b = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) b.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: b.join(`
`) }) }, i));
    } else if (c) {
      const b = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(b, { children: aa(c[2]) }, i));
    } else if (p) {
      const b = p[2] !== void 0, u = [p[3]];
      for (; ; ) {
        const m = a[n]?.match(Ka);
        if (!m || b !== (m[2] !== void 0)) break;
        u.push(m[3]), n++;
      }
      const f = b ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(f, { start: b ? Number(p[2]) : void 0, children: u.map((m, y) => /* @__PURE__ */ e.jsx("li", { children: aa(m) }, y)) }, i));
    } else if (oa.test(o)) {
      const b = [o.replace(oa, "")];
      for (; n < a.length && oa.test(a[n]); ) b.push(a[n++].replace(oa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: Ts(b) }, i));
    } else if (g) {
      n++;
      const b = [];
      for (; n < a.length && a[n].trim() && !Ms(a[n]); )
        b.push(qa(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((u, f) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: g.align[f] }, children: _s(u) }, f)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: b.map((u, f) => /* @__PURE__ */ e.jsx("tr", { children: g.cells.map((m, y) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: g.align[y] }, children: _s(u[y] ?? "") }, y)) }, f)) })
      ] }) }, i));
    } else {
      const b = [o];
      for (; n < a.length && a[n].trim() && !Ms(a[n]); ) b.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: Ts(b) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function to(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function ao(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function so({ messageId: t, steps: a, live: s }) {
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
function no(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const io = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Es = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, oo = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function ro(t) {
  return Lt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function lo(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function er({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: p,
  permissionMode: g = "ask_before_generating",
  budgetGuard: b = Ws,
  costLedger: u = [],
  activeExecutionPlan: f = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: y = [],
  autoApprovePolicy: k,
  conflictAuditLog: N = [],
  rolledBackAuditIds: T = [],
  initialCostLedgerOpen: O = !1,
  roomTitle: W = null,
  roomMode: E = "local_builtin_studio",
  orcaGroupTitle: F,
  orcaConnected: I = !1,
  discoveredBots: D,
  defaultResponderBotId: A = "director-bot",
  roomMessages: ae = [],
  harnessManifest: G,
  continueInOrcaNote: _ = null,
  orcaDispatchFeedback: w,
  queuedFollowUps: te = [],
  nativeFollowUp: K = !1,
  canRetryOrcaReply: Y,
  onRetryOrcaReply: q,
  canUndoChatActions: V,
  onUndoChatActions: ee,
  onAdoptChatActions: J,
  onConfirmChatMedia: he,
  teamLiveStatus: Z = [],
  initialTeamMenuOpen: xe = !1,
  initialMoreMenuOpen: ce = !1,
  initialMembersPopoverOpen: S = !1,
  onSetDefaultResponderBotId: De,
  onOpenManageBotsDrawer: U,
  onOpenImportOrcaGroupWizard: ie,
  onOpenCreateTeamTemplateWizard: ue,
  onContinueInOrca: we,
  onRetryOrcaDispatch: Ge,
  onPickAttachments: Oe,
  onDropAttachments: ct,
  onSendRoomMessage: _e,
  onInterruptTurn: Ve,
  onQueueFollowUp: Xe,
  onRunFourBotDemo: Se,
  onSendInstruction: fe,
  onAcceptPatch: ze,
  onRetryPatch: pe,
  onRejectPatch: ke,
  onToggleComparePatch: P,
  onPromoteTakeProposal: be,
  onChangePermissionMode: ge,
  onUpdateBudgetCap: Pe,
  onSelectNeedsMeOption: rt,
  onFreeformNeedsMeReply: lt,
  onToggleSplitCompareCandidate: Nt,
  onToggleAutoApprovePolicy: Qe,
  onRollbackConflictAudit: et,
  shotRoutingPreview: Ue = null,
  onOpenModelSettings: Te
}) {
  const [Ee, Re] = r.useState(""), [Be, j] = r.useState(xe), [X, se] = r.useState(ce), [ve, Ze] = r.useState(
    S
  ), [je, me] = r.useState(O), [He, Ie] = r.useState([]), [zt, ft] = r.useState(null), [gt, Ye] = r.useState(!1), [$e, Ce] = r.useState(!1), [tt, We] = r.useState(!1), [Le, it] = r.useState(), [at, mt] = r.useState(-1), [wt, dt] = r.useState([]), Fe = r.useRef(), [x, L] = r.useState({}), St = r.useRef(null), Bt = r.useRef(null), d = r.useRef(null), v = r.useRef(null), M = r.useRef(!0), de = r.useRef(0), Ke = ae.some((l) => l.turnTrace?.state === "working"), [ht, jt] = r.useState(Date.now), Je = r.useRef(null), Ht = r.useRef(null), At = Hs(u);
  r.useEffect(() => {
    const l = v.current;
    l && M.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [ae]), r.useEffect(() => {
    const l = v.current;
    if (!l || typeof ResizeObserver > "u") return;
    const C = new ResizeObserver(() => {
      M.current && (l.scrollTop = l.scrollHeight);
    });
    return C.observe(l), () => C.disconnect();
  }, []), r.useEffect(() => {
    if (!Ke) return;
    jt(Date.now());
    const l = setInterval(() => jt(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [Ke]);
  const $t = D?.filter((l) => l.origin === "orca_real_bot") ?? [], pt = E === "orca_linked_group" ? $t.filter(rs) : [], Ot = pt.length > 0 ? pt : wn(A), Vt = Le?.query ?? "", ua = pt.filter(({ displayName: l }) => l.toLowerCase().includes(Vt)), h = /* @__PURE__ */ new Set([...wt, ...[...ae].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), $ = [
    ...Sn.some((l) => l.includes(Vt)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(h).flatMap((l) => ua.filter(({ botId: C }) => C === l))
  ], H = ua.filter(({ botId: l }) => !h.has(l)), ne = [...$, ...H], re = !!(Le && ne.length);
  r.useEffect(() => {
    if (Fe.current === void 0 || !Je.current) return;
    const l = Fe.current;
    Fe.current = void 0, Je.current.focus(), Je.current.setSelectionRange(l, l);
  }, [Ee]);
  const oe = pt.filter((l) => !l.paused).length, z = pt.length > 0 ? "orca_linked_group" : "local_builtin_studio", Ne = z === "local_builtin_studio" && $t.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    $t.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ie, children: "导入已有团队" })
  ] }), ot = Ot.find((l) => l.botId === A) ?? Ot[0] ?? null, bt = G ?? In({
    roomMode: z,
    orcaConnected: I,
    linkedBotCount: oe
  }), Wt = [...ae].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), xt = () => {
    j(!1), se(!1), Ze(!1);
  }, st = () => {
    it(void 0), Ce(!1), We(!1), me(!1);
  }, It = Be || X || ve || re || $e || tt || je;
  r.useEffect(() => {
    if (!It) return;
    const l = (le) => {
      le.key === "Escape" && (xt(), st());
    }, C = (le) => {
      const ye = le.target;
      if (ye instanceof Node) {
        if (!St.current?.contains(ye)) {
          xt(), st();
          return;
        }
        Bt.current?.contains(ye) || xt(), d.current?.contains(ye) || st();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", C), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", C);
    };
  }, [It]);
  const Mt = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, kt = (l, C) => {
    const le = l.slice(0, C), ye = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(le), qe = ye?.[1]?.toLowerCase();
    if (qe === void 0 || qe.includes(" ") && !pt.some(({ displayName: ba }) => ba.toLowerCase().startsWith(qe))) {
      it(void 0);
      return;
    }
    const ut = C - (ye?.[1]?.length ?? 0) - 1, Dt = l[ut - 1];
    if (Dt && /[._%+@-]/.test(Dt)) {
      it(void 0);
      return;
    }
    Le?.start === ut && Le.end === C && Le.query === qe || (it({ start: ut, end: C, query: qe }), mt(-1), We(!1), me(!1));
  }, B = (l, C) => {
    Re(l), l.startsWith("/") ? (Ce(!0), it(void 0), We(!1), me(!1)) : (Ce(!1), kt(l, C));
  }, Q = async (l) => {
    ft(null);
    try {
      const C = await l();
      Ie((le) => [...new Map(
        [...le, ...C].map((ye) => [ye.filePath, ye])
      ).values()].slice(0, 16));
    } catch (C) {
      ft(C instanceof Error ? C.message : String(C));
    }
  }, nt = (l) => Q(
    async () => l.map((C) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: _n(C.name),
      filePath: C.name,
      displayName: C.name,
      ...C.type ? { mimeType: C.type } : {},
      sizeBytes: C.size
    }))
  ), Ct = (l) => {
    l.preventDefault(), Ye(!1);
    const C = Array.from(l.dataTransfer.files);
    C.length && (ct ? Q(() => ct(C)) : nt(C));
  }, Ft = (l = !1) => {
    const C = Ee.trim();
    if (!(!C && He.length === 0)) {
      if (l && !K && Xe) {
        Xe(C), Re(""), Je.current && (Je.current.style.height = "auto");
        return;
      }
      _e ? _e({
        content: C,
        ...He.length > 0 ? { attachments: He } : {}
      }) : fe(C), Re(""), Ie([]), st(), Je.current && (Je.current.style.height = "auto");
    }
  }, Pt = (l) => {
    l.preventDefault(), Ft(!1);
  }, _t = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (re) {
        if (l.key === "Escape") {
          l.preventDefault(), it(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const C = ne.length, le = at < 0 ? l.key === "ArrowDown" ? 0 : C - 1 : (at + (l.key === "ArrowDown" ? 1 : -1) + C) % C;
          mt(le), document.getElementById(`mention-option-${ne[le]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const C = ne[Math.max(at, 0)];
          C && Tt(C);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), Ft(!!Wt));
    }
  }, Tt = (l) => {
    if (!Le) return;
    const C = `@${l.displayName} `, le = Ee.slice(Le.end).replace(/^ +/, "");
    Fe.current = Le.start + C.length, Re(Ee.slice(0, Le.start) + C + le), l.botId !== "everyone" && dt((ye) => [l.botId, ...ye.filter((qe) => qe !== l.botId)]), it(void 0);
  }, Kt = (l) => {
    L((C) => ({
      ...C,
      [l]: !C[l]
    }));
  }, Sa = () => {
    ge?.(g === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, qt = ot ? ot.displayName : "分镜导演", Ia = new Map(Z.map((l) => [l.botId, l])), ma = Z.filter(({ state: l }) => l === "working").length, Xt = bt.mcpServers[0], ha = W?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), pa = z === "orca_linked_group" ? `${oe} 位真实 Bot 已连接 · ${ma} 位工作中 · 默认负责人：${qt}` : `本地协作模式 · 默认负责人：${qt}（连接 Orca 后可切换真实团队）`, pn = new Set(T), sa = [...N].reverse().find((l) => !pn.has(l.auditId)), bn = n.length > 0 || i.length > 0, as = ae.length > 0 || m.length > 0 || !!(Ue && Ue.length > 0) || !!(sa && et), Ma = `$${At.toFixed(2)}/$${lo(
    b.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: St,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": z,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Bt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${oe > 0 && I ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": oe > 0 && I ? "green" : "muted",
                    title: F ? `${F} · ${pa}` : pa,
                    "aria-label": F ? `${F} · ${pa}` : pa
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": F ? !0 : void 0, title: F ?? ha, children: F ? `Orca Group · ${F}` : ha }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": ve,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${qt}）`,
                    onClick: () => {
                      const l = !ve;
                      xt(), Ze(l);
                    },
                    children: [
                      z === "local_builtin_studio" ? "内置预览 · " : "",
                      Ot.length,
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
                    className: `ovs-header-icon-btn ${Be ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Be,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !Be;
                      xt(), j(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${X ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": X,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !X;
                      xt(), se(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              ve && /* @__PURE__ */ e.jsxs(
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
                        qt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: z === "orca_linked_group" ? `${oe} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ot.map((l) => {
                      const C = l.botId === ot?.botId, le = I && l.origin === "orca_real_bot" && rs(l) && !l.paused, ye = Ia.get(l.botId), qe = ye?.state === "waiting" ? "dot-warn" : ye?.state === "offline" ? "dot-muted" : le ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${C ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(C),
                          "data-online-dot": le ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${qe}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : ye ? Es[ye.state] : le ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${C ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: C ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": C,
                                onClick: () => {
                                  De?.(l.botId), Ze(!1);
                                },
                                children: C ? "★ 默认" : "☆ 设为默认"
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
              Be && /* @__PURE__ */ e.jsxs(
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
                          j(!1), ie?.();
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
                          j(!1), ue?.();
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
                          j(!1), U?.();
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
                          j(!1), we?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    Xt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Xt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: Xt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              X && /* @__PURE__ */ e.jsxs(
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
                          se(!1), Se("brand-15s-flagship");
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
                          se(!1), Se("tech-unboxing-15s");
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
                          se(!1), Se("mood-color-demo");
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
                          se(!1), st(), me((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          Ma,
                          "）"
                        ]
                      }
                    ),
                    Te && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          se(!1), Te();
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
        Z.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Ot.map(({ botId: l, displayName: C }) => {
          const le = Ia.get(l);
          return le && /* @__PURE__ */ e.jsxs("div", { "data-state": le.state, title: le.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              C,
              " · ",
              Es[le.state]
            ] }),
            le.activeSummary && /* @__PURE__ */ e.jsx("small", { children: le.activeSummary })
          ] }, l);
        }) }),
        Ne,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: v,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? M.current = !0 : l.scrollTop < de.current && (M.current = !1), de.current = l.scrollTop;
            },
            onClick: xt,
            children: [
              F && /* @__PURE__ */ e.jsx("small", { role: "note", children: "受 Orca CLI 限制，指令通过各成员直连会话协同驱动" }),
              _ && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: _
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
              p && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: p
                }
              ),
              !as && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Ne,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: io.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      _e ? _e({ content: l }) : fe(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              ae.map((l) => {
                const C = l.turnTrace, le = C?.actionExecution, ye = w?.[l.messageId], qe = !!x[l.messageId], ut = C?.state === "working", Dt = C?.activitySteps?.length ? C.activitySteps : C ? to(C) : [], ba = [...Dt].reverse().find((Me) => Me.kind === "tool" && Me.state === "running"), ss = [...Dt].reverse().find((Me) => Me.kind === "assistant_note"), fa = ut && C.agentStatusDetail === "waiting_approval", _a = ao(C?.startedAtMs, ut ? Math.max(ht, C.startedAtMs ?? 0) : C?.completedAtMs), fn = fa ? "等待确认中" : ba ? `正在执行：${ba.label}` : "思考中", gn = !ut || l.content !== ss?.label && l.content !== ss?.detail && !(C.orcaChatId && Dt.length && l.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${l.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${l.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.senderName }),
                        C && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${C.state}`,
                            "data-testid": `turn-state-pill-${l.messageId}`,
                            children: oo[C.state]
                          }
                        )
                      ] }),
                      ut && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: C.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        fn,
                        Dt.length > 0 && ` · ${Dt.length} 步`,
                        _a !== void 0 && ` · ${_a}s`
                      ] }),
                      Dt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ut && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": qe,
                            onClick: () => Kt(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: qe ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: no(Dt, _a) })
                            ]
                          }
                        ),
                        (ut || qe) && /* @__PURE__ */ e.jsx(so, { messageId: l.messageId, steps: Dt, live: ut })
                      ] }),
                      gn && (C?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(eo, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      le && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: le.summaryZh }),
                        le.status === "applied" && V?.(le.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => ee?.(l.messageId), children: "撤销" }),
                        le.pendingActions?.some((Me) => Me.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => J?.(l.messageId), children: "采纳到时间轴" }),
                        le.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          le.skippedCount,
                          " 项：",
                          le.warnings?.at(-1)
                        ] }),
                        le.pendingMediaAuthorizations?.map((Me) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ga) => {
                              ga.preventDefault(), he?.(l.messageId, Me.requestId, new FormData(ga.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: Me.title ?? Me.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: Me.filePath, children: Me.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[Me.mediaKind],
                                " · ",
                                Me.sizeBytes.toLocaleString(),
                                " B · ",
                                Me.targetTrack ?? (Me.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                Me.startFrame !== void 0 ? `${Me.startFrame} 帧` : Me.startSec !== void 0 ? `${Me.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !he, children: "确认授权并导入时间轴" })
                            ]
                          },
                          Me.requestId
                        )),
                        le.pendingActions?.map((Me, ga) => Me.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          Me.prompt
                        ] }, ga))
                      ] }),
                      l.senderType === "system" && l.content === Mn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: ie,
                          children: "导入已有团队"
                        }
                      ),
                      C?.orcaChatId && (C.state === "blocked" || fa) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        fa && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        C.state === "blocked" && Y?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => q?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => we?.({
                          botId: l.senderId,
                          chatId: C.orcaChatId,
                          environment: C.orcaChatEnvironment
                        }), children: fa ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ye && /* @__PURE__ */ e.jsxs("div", { role: "error" in ye ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ye ? `未能派单到 Orca：${ye.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ye.messageId}`,
                        "error" in ye && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Ge?.(l), children: "重试" }),
                        "error" in ye && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => we?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((Me) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Me.displayName
                      ] }, Me.attachmentId)) }),
                      C?.thinkingSummary && !ut && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${l.messageId}`,
                          children: [
                            "💭 ",
                            C.thinkingSummary
                          ]
                        }
                      ),
                      C?.artifactLinks && C.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${l.messageId}`,
                          children: C.artifactLinks.map((Me) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Me.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Me.labelZh
                          ] }, Me.artifactId))
                        }
                      ),
                      C && !C.orcaChatId && (C.state === "working" || C.state === "thinking" || C.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => Ve?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              Ue && Ue.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Ue.reduce((l, C) => l + C.estimatedCostUsd, 0).toFixed(2),
                        Ue.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Ue.map((l, C) => {
                      const le = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${C + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              C + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: le ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: le ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ye) => ta(ye)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
              m.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: m.map((l) => {
                const C = l.conflictId ? y.find(
                  (ye) => ye.conflictId === l.conflictId
                ) ?? null : null, le = (l.planId && f?.planId === l.planId, f);
                return /* @__PURE__ */ e.jsx(
                  ln,
                  {
                    locale: t,
                    card: l,
                    activePlan: le,
                    conflictSession: C,
                    autoApprovePolicy: k,
                    conflictAuditLog: N,
                    rolledBackAuditIds: T,
                    activeCompareCandidateId: c,
                    onSelectOption: (ye, qe, ut) => rt?.(ye, qe, ut),
                    onFreeformReply: (ye, qe) => lt?.(ye, qe),
                    onToggleSplitComparePatch: Nt,
                    onToggleAutoApprovePolicy: Qe,
                    onRollbackConflictAudit: et
                  },
                  l.decisionId
                );
              }) }),
              sa && et && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      sa.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      sa.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => et(sa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              as && bn && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const C = ro(l.authorBotId), le = o === l.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: C.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${C.colorHex}26`,
                                  color: C.colorHex,
                                  borderColor: `${C.colorHex}66`
                                },
                                children: C.displayNameZh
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
                                onClick: () => ze(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${le ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => P(l.patchId),
                                children: le ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => pe(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => ke(l.patchId),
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
                        borderLeftColor: Lt["director-bot"].colorHex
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
                              children: Lt["director-bot"].displayNameZh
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
                            onClick: () => be(l.clipId, l.takeId),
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
            className: `ovs-composer-dock${gt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Pt,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Ye(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Ye(!1);
            },
            onDrop: Ct,
            children: [
              je && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-cost-ledger-panel ovs-composer-upward-popover",
                  "data-testid": "cost-ledger-panel",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "aio-ledger-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "成本护栏与账本明细" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
                        "单次上限 $",
                        b.runCostCapUsd.toFixed(2),
                        " · 工程已花",
                        " ",
                        Ma
                      ] })
                    ] }),
                    Pe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${b.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => Pe(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      Te && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Te,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    u.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: u.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        ta(l.stepId),
                        " ·",
                        " ",
                        ta(l.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (l.actualCostUsd ?? l.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, l.entryId)) })
                  ]
                }
              ),
              !Oe && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: Ht,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    nt(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              zt && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                zt
              ] }),
              re && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", $], ["BOTS", H]].map(([l, C]) => C.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    C.map((le, ye) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${le.botId}`,
                        "data-testid": `mention-option-${le.botId}`,
                        "aria-selected": ne[Math.max(at, 0)]?.botId === le.botId,
                        onMouseDown: (qe) => qe.preventDefault(),
                        onClick: () => Tt(le),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ye % 3}`, children: le.botId === "everyone" ? "👥" : le.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: le.displayName }),
                          le.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      le.botId
                    ))
                  ] }, l))
                }
              ),
              $e && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: bt.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        Re(`${l.command} `), Ce(!1);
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
              tt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: bt.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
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
                He.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: He.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => Ie(
                                (C) => C.filter(
                                  (le) => le.attachmentId !== l.attachmentId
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
                te.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      te.length,
                      "）：",
                      te[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Je,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${qt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ee,
                    "aria-autocomplete": "list",
                    "aria-controls": re ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": re && at >= 0 ? `mention-option-${ne[at]?.botId}` : void 0,
                    onChange: (l) => {
                      B(l.target.value, l.target.selectionStart), Mt(l.target);
                    },
                    onSelect: (l) => {
                      const C = l.currentTarget;
                      C.selectionStart === C.selectionEnd && !C.value.startsWith("/") ? kt(C.value, C.selectionStart) : it(void 0);
                    },
                    onKeyDown: _t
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
                              st(), Oe ? Q(Oe) : Ht.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${re ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const l = Je.current;
                              if (!l || (l.focus(), re)) return;
                              st();
                              const { selectionStart: C, selectionEnd: le } = l, ye = Ee.slice(0, C), qe = ye + (ye && !/[\s\p{P}]$/u.test(ye) ? " @" : "@"), ut = qe + Ee.slice(le);
                              Fe.current = qe.length, Re(ut), kt(ut, qe.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${$e ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const l = !$e;
                              st(), Ce(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${tt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !tt;
                              st(), We(l);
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
                            className: `ovs-composer-pill-btn ${g === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": g,
                            "aria-pressed": g === "generate_without_asking",
                            title: g === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Sa,
                            children: g === "plan_only" ? "仅计划" : g === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        ge && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": g === "plan_only",
                            onClick: () => ge(g === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${je ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": je,
                            title: `点击展开费用账本（单次上限 $${b.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !je;
                              st(), me(l);
                            },
                            children: Ma
                          }
                        ),
                        Wt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ve?.(Wt.messageId),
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
                              onClick: () => Ft(!0),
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
function co(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function $s(t, a, s, n, i, o, c, p, g) {
  const b = co(t) ? t.mediaRef.uri : void 0, u = t?.mediaRef.kind === "image", f = b ? c?.[b] : void 0, [m, y] = r.useState(), k = f ?? (m?.uri === b && m?.projectFilePath === g ? m?.url : void 0), [N, T] = r.useState(), O = r.useRef(null), W = t ? Ae(t.sourceRange.startTime) + Math.min(Math.max(0, Ae(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, E = r.useRef({ sourceTime: W, playing: s, muted: n });
  return E.current = { sourceTime: W, playing: s, muted: n }, r.useEffect(() => {
    if (!b || f || !p) return;
    let F = !0;
    return p(b).then((I) => {
      F && y({ uri: b, url: I, projectFilePath: g });
    }).catch(() => {
    }), () => {
      F = !1;
    };
  }, [b, f, p, g]), r.useEffect(() => {
    if (!k || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(k)) return;
    const F = document.createElement("canvas");
    F.width = i, F.height = o;
    const I = F.getContext("2d", { willReadFrequently: !0 });
    if (!I) return;
    const D = (w, te, K) => {
      if (!te || !K) return;
      const Y = Math.min(i / te, o / K);
      I.fillStyle = "#000", I.fillRect(0, 0, i, o), I.drawImage(w, (i - te * Y) / 2, (o - K * Y) / 2, te * Y, K * Y), T({ url: k, frame: I.getImageData(0, 0, i, o) });
    };
    if (u) {
      const w = new Image();
      return w.crossOrigin = "anonymous", w.onload = () => D(w, w.naturalWidth, w.naturalHeight), w.src = k, () => {
        w.onload = null, w.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    O.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let ae;
    const G = () => {
      !A.seeking && A.readyState >= 2 && D(A, A.videoWidth, A.videoHeight);
    }, _ = () => {
      O.current === A && (G(), ae = A.requestVideoFrameCallback(_));
    };
    return A.onloadedmetadata = () => Fs(A, E.current, !0), A.onloadeddata = G, A.onseeked = G, A.requestVideoFrameCallback ? ae = A.requestVideoFrameCallback(_) : A.ontimeupdate = G, A.src = k, () => {
      O.current = null, ae !== void 0 && A.cancelVideoFrameCallback(ae), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [k, u, i, o]), r.useEffect(() => {
    O.current && Fs(O.current, E.current);
  }, [k, t?.id, W, s, n]), N?.url === k ? N?.frame : void 0;
}
function Fs(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const es = 0.25, ts = 4, za = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ds = [0.5, 1, 1.5, 2, 3], vt = 480, yt = 270;
function Rs(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(es, Math.min(ts, t));
  return Math.round(a * 100) / 100;
}
function As(t, a) {
  if (a === "in")
    return za.find((n) => n > t + 1e-4) ?? ts;
  for (let s = za.length - 1; s >= 0; s -= 1) {
    const n = za[s];
    if (n < t - 1e-4)
      return n;
  }
  return es;
}
function uo(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function mo(t, a) {
  const s = ka(t.rate), n = ka(a);
  return s.num === n.num && s.den === n.den ? t.value : Bs(t, a, "nearest").value;
}
function ho(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, mo(a, n));
  return $n(t, n).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function po(t, a, s) {
  const n = Math.max(0, Ae(s));
  let i = null;
  for (const y of t.tracks)
    if (!(y.kind !== "video" || !Gt(y))) {
      for (const k of y.clips) {
        if (!k.enabled) continue;
        const N = Ae(k.timelineStart), T = N + Math.max(0.04, Ae(k.sourceRange.duration));
        if (n >= N - 1e-4 && n <= T + 1e-4) {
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
  if (i || (i = a), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const o = Ae(i.timelineStart), c = Math.max(0.04, Ae(i.sourceRange.duration)), p = o + c;
  if (n < o - 1e-4 || n > p + 1e-4)
    return null;
  const g = t.tracks.find(
    (y) => y.clips.some((k) => k.id === i.id)
  ), b = g ? [...g.clips].sort(
    (y, k) => Ae(y.timelineStart) - Ae(k.timelineStart)
  ) : [], u = b.findIndex((y) => y.id === i.id), f = u > 0 ? b[u - 1] ?? null : null, m = u >= 0 && u < b.length - 1 ? b[u + 1] ?? null : null;
  if (i.transitionIn) {
    const y = i.transitionIn, k = Math.max(0.04, Math.min(y.durationSec, c * 0.5)), N = n - o;
    if (N >= -1e-4 && N <= k + 1e-4) {
      const T = Math.max(0.02, Math.min(0.98, N / k)), O = ls(y.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: y,
        progress: T,
        displayNameZh: O.displayNameZh,
        displayNameEn: O.displayNameEn,
        blendOptions: {
          presetId: y.presetId,
          progress: T,
          easing: y.easing,
          smoothness: y.params?.smoothness,
          strength: y.params?.strength,
          squaresX: y.params?.squaresX,
          squaresY: y.params?.squaresY,
          fromSeed: f?.id,
          toSeed: i.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const y = i.transitionOut, k = Math.max(0.04, Math.min(y.durationSec, c * 0.5)), N = p - k;
    if (n >= N - 1e-4 && n <= p + 1e-4) {
      const T = Math.max(0.02, Math.min(0.98, (n - N) / k)), O = ls(y.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: y,
        progress: T,
        displayNameZh: O.displayNameZh,
        displayNameEn: O.displayNameEn,
        blendOptions: {
          presetId: y.presetId,
          progress: T,
          easing: y.easing,
          smoothness: y.params?.smoothness,
          strength: y.params?.strength,
          squaresX: y.params?.squaresX,
          squaresY: y.params?.squaresY,
          fromSeed: i.id,
          toSeed: m?.id,
          fadeToBlack: m === null
        }
      };
    }
  }
  return null;
}
function Os(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = ei.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ks(n.data), o = ti.safeParse({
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
function bo(t, a, s, n) {
  const i = Math.max(0, Ae(s));
  let o = null, c = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !Gt(b))) {
      for (const u of b.clips) {
        if (!u.enabled) continue;
        const f = Ae(u.timelineStart), m = Math.max(0.04, Ae(u.sourceRange.duration)), y = f + m;
        if (i >= f - 1e-4 && i <= y + 1e-4) {
          const k = Os(u);
          if (k) {
            o = u, c = k;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const b = Ae(o.timelineStart), u = Math.max(0, i - b), f = Math.min(c.params.durationSec, u);
    return {
      ...c,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (n)
    return null;
  const p = Os(a);
  if (!a || !p)
    return null;
  const g = Math.min(
    p.params.durationSec,
    Math.max(0.35, p.params.durationSec * 0.35)
  );
  return {
    ...p,
    clipId: a.id,
    mode: "audition",
    localTimeSec: g
  };
}
function Ps(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Fn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = qs(n.data), o = Dn.safeParse({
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
function fo(t, a, s, n) {
  const i = Math.max(0, Ae(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || !Gt(c)))
      for (const p of c.clips) {
        if (!p.enabled || !p.mathExplainer) continue;
        const g = Ae(p.timelineStart), b = Math.max(0.04, Ae(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const u = Ca(p.mathExplainer.templateId);
          return {
            clipId: p.id,
            scene: p.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              p.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const o = Ca(a.mathExplainer.templateId);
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
function go(t, a, s, n) {
  const i = Math.max(0, Ae(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || !Gt(c)))
      for (const p of c.clips) {
        if (!p.enabled || !p.motion3D) continue;
        const g = Ae(p.timelineStart), b = Math.max(0.04, Ae(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const u = wa(p.motion3D.presetId);
          return {
            clipId: p.id,
            scene: p.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(p.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const o = wa(a.motion3D.presetId);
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
function xo(t, a, s, n) {
  const i = Math.max(0, Ae(s));
  for (const c of t.tracks)
    if (!(c.kind !== "video" || !Gt(c)))
      for (const p of c.clips) {
        if (!p.enabled) continue;
        const g = Ae(p.timelineStart), b = Math.max(0.04, Ae(p.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const u = Ps(p);
          if (u)
            return {
              clipId: p.id,
              ...u,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (n) return null;
  const o = Ps(a);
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
function tr({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: p,
  projectFilePath: g,
  luts: b,
  playhead: u,
  isPlaying: f,
  canUndo: m,
  canRedo: y,
  cursorsHidden: k,
  splitCompareOpen: N,
  splitPositionPct: T,
  comparePatch: O,
  isExpanded: W = !1,
  onToggleExpand: E,
  onImportMedia: F,
  onOpenProject: I,
  onGenerateFirstShot: D,
  onTogglePlay: A,
  onUndo: ae,
  onRedo: G,
  onToggleCursorsHidden: _,
  onToggleSplitCompare: w,
  onChangeSplitPosition: te
}) {
  const K = n?.enabled && !s.tracks.some((d) => !Gt(d) && d.clips.some((v) => v.id === n.id)) ? n : null, [Y, q] = r.useState("16:9"), [V, ee] = r.useState(!1), [J, he] = r.useState("fit"), [Z, xe] = r.useState(1), [ce, S] = r.useState({
    x: 0,
    y: 0
  }), [De, U] = r.useState(!1), [ie, ue] = r.useState({ width: 0, height: 0 }), we = r.useRef(null), Ge = r.useRef(null), Oe = r.useRef(null), ct = r.useRef(null), _e = r.useRef(null), Ve = r.useRef(null), Xe = r.useRef(null), Se = r.useRef(null), fe = r.useRef(null), ze = r.useRef(null), [pe, ke] = r.useState(!1);
  r.useEffect(() => {
    const d = we.current;
    if (!d) return;
    (() => {
      const de = d.getBoundingClientRect();
      if (de.width > 0 && de.height > 0) {
        const Ke = Math.floor(de.width), ht = Math.floor(de.height);
        ue(
          (jt) => jt.width === Ke && jt.height === ht ? jt : { width: Ke, height: ht }
        );
      }
    })();
    let M = null;
    return typeof ResizeObserver < "u" && (M = new ResizeObserver((de) => {
      const Ke = de[0];
      if (!Ke) return;
      const ht = Math.floor(Ke.contentRect.width), jt = Math.floor(Ke.contentRect.height);
      ht > 0 && jt > 0 && ue(
        (Je) => Je.width === ht && Je.height === jt ? Je : { width: ht, height: jt }
      );
    }), M.observe(d)), () => {
      M?.disconnect();
    };
  }, []);
  const P = r.useMemo(() => {
    if (ie.width <= 0 || ie.height <= 0) return null;
    const d = uo(Y), v = Math.max(1, ie.width - 4), M = Math.max(1, ie.height - 4), de = Math.max(1, Math.floor(Math.min(v, M * d))), Ke = Math.max(1, Math.floor(de / d));
    return { width: de, height: Ke };
  }, [ie.width, ie.height, Y]), be = J === "fit" ? 1 : Z, ge = J === "custom" && Z > 1, Pe = r.useMemo(() => {
    if (!ge) return { maxX: 0, maxY: 0 };
    const d = P?.width ?? vt, v = P?.height ?? yt, M = ie.width > 0 ? ie.width : d, de = ie.height > 0 ? ie.height : v;
    return {
      maxX: Math.max(0, Math.round((d * Z - M) / 2)),
      maxY: Math.max(0, Math.round((v * Z - de) / 2))
    };
  }, [ge, P, ie.width, ie.height, Z]), rt = r.useCallback(
    (d, v) => ({
      x: Math.max(-Pe.maxX, Math.min(Pe.maxX, Math.round(d))),
      y: Math.max(-Pe.maxY, Math.min(Pe.maxY, Math.round(v)))
    }),
    [Pe.maxX, Pe.maxY]
  ), lt = r.useMemo(
    () => ge ? rt(ce.x, ce.y) : { x: 0, y: 0 },
    [ge, rt, ce.x, ce.y]
  ), Nt = r.useCallback(() => {
    he("fit"), xe(1), S({ x: 0, y: 0 });
  }, []), Qe = r.useCallback((d) => {
    const v = Rs(d);
    he("custom"), xe(v), v <= 1 && S({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const d = we.current;
    if (!d) return;
    const v = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const de = M.deltaY < 0 ? 1.2 : 1 / 1.2;
      he("custom"), xe((Ke) => {
        const ht = Rs(Ke * de);
        return ht <= 1 && S({ x: 0, y: 0 }), ht;
      });
    };
    return d.addEventListener("wheel", v, { passive: !1 }), () => {
      d.removeEventListener("wheel", v);
    };
  }, []), r.useEffect(() => () => {
    Se.current?.(), Se.current = null;
  }, []);
  const et = r.useMemo(() => ca(b), [b]), Ue = r.useMemo(
    () => ho(
      s.tracks,
      u,
      s.settings.fps
    ),
    [s.tracks, u, s.settings.fps]
  ), Te = r.useMemo(
    () => po(s, K, u),
    [s, K, u]
  ), Ee = Math.max(2, Ue.reduce((d, v) => d + v.text.split(/\r?\n/).length, 0)), Re = Ae(u), Be = (d) => d ? s.tracks.filter(Gt).flatMap((v) => v.clips).find((v) => v.id === d && v.enabled) : void 0, j = s.tracks.filter((d) => d.kind === "video" && Gt(d)).reverse().flatMap((d) => d.clips).find((d) => {
    const v = Re - Ae(d.timelineStart);
    return Tn(d) && v >= 0 && v < Ae(d.sourceRange.duration);
  }), X = i && !f ? K : j, se = !!X, ve = Te?.blendOptions, Ze = X && (X.id === ve?.fromSeed || X.id === ve?.toSeed) ? ve : void 0, je = Ze ? Be(X?.id === Ze.fromSeed ? Ze.toSeed : Ze.fromSeed) : void 0, me = $s(
    X,
    X ? Re - Ae(X.timelineStart) : 0,
    f,
    !1,
    vt,
    yt,
    c,
    p,
    g
  ), He = Te?.transition.durationSec ?? 0, Ie = je ? Ae(je.sourceRange.duration) : 0, zt = (je?.id === Ze?.fromSeed ? Ie - He : 0) + He * (Ze?.progress ?? 0), ft = $s(
    je?.id !== X?.id ? je : null,
    zt,
    !1,
    !0,
    vt,
    yt,
    c,
    p,
    g
  ), gt = r.useMemo(() => ({
    ...X ? { [X.id]: me ?? Va(X, vt, yt) } : {},
    ...je ? { [je.id]: ft ?? Va(je, vt, yt) } : {}
  }), [X, me, je, ft]), Ye = !!(Xs(X?.id, gt, Ze) || X?.metadata?.storyboard === !0), $e = r.useMemo(
    () => bo(
      s,
      K,
      u,
      f
    ),
    [s, K, u, f]
  ), Ce = r.useMemo(
    () => go(s, K, u, f),
    [s, K, u, f]
  ), tt = r.useMemo(
    () => fo(
      s,
      K,
      u,
      f
    ),
    [s, K, u, f]
  ), We = r.useMemo(
    () => xo(
      s,
      K,
      u,
      f
    ),
    [s, K, u, f]
  ), Le = r.useMemo(() => {
    if (!N || !o)
      return null;
    const d = O ?? {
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
      const v = En(s, {
        ...d,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: v.nodeGraphs.find((de) => de.id === o.id) ?? v.nodeGraphs[0] ?? o,
        luts: ca(v.luts),
        label: d.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: et,
        label: d.summaryZh ?? "Bot 新方案"
      };
    }
  }, [N, o, O, s, et]);
  r.useEffect(() => {
    let d = !1;
    const v = bs(), M = bs();
    return Ve.current = v, Xe.current = M, Promise.all([
      v.initialize(Oe.current),
      M.initialize(_e.current)
    ]).then(() => {
      d || ke(!0);
    }), () => {
      d = !0, v.dispose(), M.dispose(), Ve.current = null, Xe.current = null;
    };
  }, []), r.useEffect(() => {
    const d = s.nodeGraphs.find((M) => M.id === X?.nodeGraphId) ?? o;
    !pe || !d || !Ye || !ps(d)?.ok || (fs({
      graph: d,
      luts: et,
      activeClip: X ?? null,
      width: vt,
      height: yt,
      renderer: Ve.current ?? void 0,
      transitionBlend: Ze,
      decodedFrames: gt
    }), N && Le && _e.current && (Xe.current?.attachFallbackCanvas(_e.current), ps(Le.graph)?.ok && fs({
      graph: Le.graph,
      luts: Le.luts,
      activeClip: X ?? null,
      width: vt,
      height: yt,
      renderer: Xe.current ?? void 0,
      transitionBlend: Ze,
      decodedFrames: gt
    })));
  }, [
    pe,
    Ye,
    o,
    et,
    X,
    s.nodeGraphs,
    gt,
    u,
    N,
    Le,
    Ze
  ]), r.useEffect(() => {
    const d = ct.current;
    if (!d) return;
    const v = d.getContext("2d");
    if (!v) return;
    if (tt) {
      const de = ai({
        scene: tt.scene,
        timeSec: tt.localTimeSec,
        width: vt,
        height: yt
      });
      va(v, de);
      return;
    }
    if (Ce) {
      const de = si({
        scene: Ce.scene,
        timeSec: Ce.localTimeSec,
        width: vt,
        height: yt
      });
      va(v, de);
      return;
    }
    if (We) {
      const de = ni({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: vt,
        height: yt
      });
      va(v, de);
      return;
    }
    if (!$e) {
      v.clearRect(0, 0, vt, yt);
      return;
    }
    const M = ii({
      templateId: $e.templateId,
      timeSec: $e.localTimeSec,
      params: $e.params,
      width: vt,
      height: yt
    });
    va(v, M);
  }, [tt, Ce, We, $e]);
  const it = (d) => {
    const v = Ge.current;
    if (!v) return;
    const M = v.getBoundingClientRect();
    if (M.width <= 0) return;
    const de = Math.round(
      Math.max(0, Math.min(100, (d - M.left) / M.width * 100))
    );
    te(de);
  }, at = (d) => {
    if (d.stopPropagation(), d.preventDefault(), ze.current = d.pointerId, ee(!0), typeof d.currentTarget.setPointerCapture == "function")
      try {
        d.currentTarget.setPointerCapture(d.pointerId);
      } catch {
      }
    it(d.clientX);
  }, mt = (d) => {
    V && (ze.current !== null && typeof d.pointerId == "number" && d.pointerId !== ze.current || (d.stopPropagation(), it(d.clientX)));
  }, wt = (d) => {
    if (V && !(ze.current !== null && typeof d.pointerId == "number" && d.pointerId !== ze.current) && (d.stopPropagation(), ze.current = null, ee(!1), typeof d.currentTarget.releasePointerCapture == "function"))
      try {
        d.currentTarget.releasePointerCapture(d.pointerId);
      } catch {
      }
  }, dt = (d) => {
    if (!ge || typeof d.button == "number" && d.button !== 0 || d.target instanceof Element && d.target.closest('[data-testid="split-compare-divider"]'))
      return;
    d.preventDefault(), Se.current?.(), Se.current = null;
    const v = d.currentTarget, M = d.pointerId;
    if (fe.current = M, typeof v.setPointerCapture == "function")
      try {
        v.setPointerCapture(M);
      } catch {
      }
    const de = d.clientX, Ke = d.clientY, ht = lt.x, jt = lt.y, Je = ($t) => {
      const pt = $t;
      if (fe.current !== null && typeof pt.pointerId == "number" && pt.pointerId !== fe.current || !Number.isFinite(pt.clientX) || !Number.isFinite(pt.clientY))
        return;
      const Ot = pt.clientX - de, Vt = pt.clientY - Ke;
      S(rt(ht + Ot, jt + Vt));
    }, Ht = () => {
      if (fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Je), window.removeEventListener("pointerup", At), window.removeEventListener("pointercancel", At), window.removeEventListener("blur", At)), typeof v.releasePointerCapture == "function")
        try {
          v.releasePointerCapture(M);
        } catch {
        }
    }, At = ($t) => {
      $t.type !== "blur" && fe.current !== null && typeof $t.pointerId == "number" && $t.pointerId !== fe.current || (Se.current = null, Ht(), U(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Je), window.addEventListener("pointerup", At), window.addEventListener("pointercancel", At), window.addEventListener("blur", At)), Se.current = Ht, U(!0);
  }, Fe = Math.max(0, Math.min(100, T)), x = Ys(s).length, L = J === "custom" && Ds.some((d) => Math.abs(d - Z) < 1e-4), St = J === "fit" ? "fit" : String(Z), Bt = {
    ...P ? {
      width: `${P.width}px`,
      height: `${P.height}px`
    } : {},
    ...J === "custom" ? {
      transform: `translate3d(${lt.x}px, ${lt.y}px, 0) scale(${be})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: K?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: J === "custom" && Z <= es,
                  onClick: () => Qe(As(be, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: St,
                  onChange: (d) => {
                    const v = d.target.value;
                    v === "fit" ? Nt() : Qe(Number(v));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    J === "custom" && !L && /* @__PURE__ */ e.jsxs("option", { value: String(Z), children: [
                      Math.round(Z * 100),
                      "%"
                    ] }),
                    Ds.map((d) => /* @__PURE__ */ e.jsxs("option", { value: String(d), children: [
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
                  disabled: J === "custom" && Z >= ts,
                  onClick: () => Qe(As(be, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${J === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Nt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${N ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": N,
                onClick: w,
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
                onClick: _,
                children: k ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${W ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": W,
                title: W ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => E?.(),
                children: W ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!x && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => F?.(),
            children: [
              "含未绑定占位分镜 (",
              x,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: we,
              className: `aio-viewport-stage-box ${ge ? "aio-viewport-pannable" : ""} ${De ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Ge,
                  className: `aio-viewport-frame aio-aspect-${Y.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": J,
                  "data-preview-zoom-scale": be.toFixed(2),
                  "data-preview-pan-x": String(lt.x),
                  "data-preview-pan-y": String(lt.y),
                  style: Bt,
                  onDragOver: (d) => {
                    !se && F && d.dataTransfer.types.includes("Files") && d.preventDefault();
                  },
                  onDrop: (d) => {
                    !se && F && d.dataTransfer.files.length && (d.preventDefault(), F(Array.from(d.dataTransfer.files)));
                  },
                  onPointerDown: dt,
                  onDoubleClick: (d) => {
                    d.target instanceof Element && d.target.closest('[data-testid="split-compare-divider"]') || Nt();
                  },
                  children: [
                    !se && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !F,
                            onClick: () => F?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: D, children: "AI 生成首镜" }),
                        I && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: I, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    se && !Ye && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: X?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Oe,
                        width: vt,
                        height: yt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": X?.metadata?.storyboard === !0 ? X.name : void 0,
                        "data-decoded-media": me ? "true" : void 0,
                        "data-active-transition-preset": Te?.transition.presetId ?? "",
                        hidden: !Ye,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ct,
                        width: vt,
                        height: yt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": $e?.templateId ?? "",
                        "data-motion-window-mode": $e?.mode ?? "",
                        hidden: !se,
                        "aria-hidden": "true"
                      }
                    ),
                    se && Te && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Te.displayNameZh} ${Math.round(Te.progress * 100)}%` : `Transition · ${Te.displayNameEn} ${Math.round(Te.progress * 100)}%`
                      }
                    ),
                    se && !Te && tt && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${tt.titleZh}` : `Math Motion · ${tt.titleEn}`
                      }
                    ),
                    se && !Te && !tt && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ce.titleZh}` : `3D · ${Ce.titleEn}`
                      }
                    ),
                    se && !Te && !tt && !Ce && We && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    se && !Te && !tt && !Ce && !We && $e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${$e.nameZh}` : `Motion · ${$e.nameEn}`
                      }
                    ),
                    se && Ue.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: Ee > 2 ? {
                          WebkitLineClamp: Ee,
                          fontSize: `${10.5 / Ee}cqh`
                        } : void 0, children: Ue.map((d, v) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: d.style && /^#[0-9a-f]{6}$/i.test(d.style.color) ? d.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${d.id}`,
                            children: [
                              v > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              d.text
                            ]
                          },
                          d.id
                        )) })
                      }
                    ),
                    se && N && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Fe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: _e,
                                  width: vt,
                                  height: yt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Ye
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
                              "aria-valuenow": Fe,
                              tabIndex: 0,
                              style: { left: `${Fe}%` },
                              onMouseDown: (d) => d.stopPropagation(),
                              onDoubleClick: (d) => d.stopPropagation(),
                              onPointerDown: at,
                              onPointerMove: mt,
                              onPointerUp: wt,
                              onPointerCancel: wt,
                              onKeyDown: (d) => {
                                d.key === "ArrowLeft" ? (d.preventDefault(), te(Math.max(0, Fe - 5))) : d.key === "ArrowRight" && (d.preventDefault(), te(Math.min(100, Fe + 5)));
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
          se && N && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Fe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (d) => te(Number(d.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Fe,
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
                disabled: !y,
                title: "重做 (Cmd+Shift+Z)",
                onClick: G,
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
                children: f ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: da(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((d) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${Y === d ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${d}`,
              onClick: () => q(d),
              children: d
            },
            d
          )) })
        ] })
      ]
    }
  );
}
function ar({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: c,
  luts: p,
  onToggleOpen: g,
  onUpdateColorGrade: b,
  onUpdateLut3d: u,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: m,
  onApplyMotionTemplate: y,
  onSetClipTransition: k,
  onApplyCommercialMotion: N,
  onClearCommercialMotion: T,
  onApplyMotion3D: O,
  onClearMotion3D: W,
  onApplyProgrammaticMotion: E,
  onClearProgrammaticMotion: F,
  manimProbe: I = null,
  onApplyMathExplainer: D,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: ae
}) {
  const [G, _] = r.useState(
    vs[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [w, te] = r.useState("in"), [K, Y] = r.useState("circleopen"), [q, V] = r.useState(0.6), [ee, J] = r.useState("kinetic_title"), [he, Z] = r.useState(
    Da[0].defaultParams.title
  ), [xe, ce] = r.useState(
    Da[0].defaultParams.subtitle
  ), [S, De] = r.useState(320), [U, ie] = r.useState("#38BDF8"), ue = ms[0], [we, Ge] = r.useState(ue.id), [Oe, ct] = r.useState(
    ue.defaultScene.headline
  ), [_e, Ve] = r.useState(
    ue.defaultScene.subtitle
  ), [Xe, Se] = r.useState(
    ue.defaultScene.accentColor
  ), [fe, ze] = r.useState(
    ue.defaultScene.cameraOrbitDeg
  ), [pe, ke] = r.useState(
    ue.defaultPostprocessing
  ), P = hs[0], [be, ge] = r.useState(P.id), [Pe, rt] = r.useState(
    P.defaultParams.title
  ), [lt, Nt] = r.useState(
    P.defaultParams.subtitle
  ), [Qe, et] = r.useState(P.defaultParams.bpm), [Ue, Te] = r.useState(
    P.defaultParams.accentColor
  ), Ee = ds[0], [Re, Be] = r.useState(Ee.id), [j, X] = r.useState(
    Ee.defaultScene.title
  ), [se, ve] = r.useState(
    Ee.defaultScene.subtitle
  ), [Ze, je] = r.useState(
    Ee.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [me, He] = r.useState(
    Ee.defaultScene.accentColor
  ), Ie = (x) => {
    Be(x);
    const L = Ca(x);
    X(L.defaultScene.title), ve(L.defaultScene.subtitle), je(
      L.defaultScene.equations[0] ?? L.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), He(L.defaultScene.accentColor);
  }, zt = (x) => {
    Ge(x);
    const L = wa(x);
    ct(L.defaultScene.headline), Ve(L.defaultScene.subtitle), Se(L.defaultScene.accentColor), ze(L.defaultScene.cameraOrbitDeg), ke(L.defaultPostprocessing);
  }, ft = (x) => {
    ge(x);
    const L = qs(x);
    rt(L.defaultParams.title), Nt(L.defaultParams.subtitle), et(L.defaultParams.bpm), Te(L.defaultParams.accentColor);
  }, gt = (x) => {
    J(x);
    const L = Ks(x);
    Z(L.defaultParams.title), ce(L.defaultParams.subtitle), De(L.defaultParams.kpiValue), ie(L.defaultParams.accentColor);
  }, Ye = c?.nodes.find((x) => x.kind === "color_grade"), $e = c?.nodes.find((x) => x.kind === "lut_3d"), Ce = Ye && Ye.kind === "color_grade" ? Ye.params : Rn, tt = ca(p), We = i.audioMixSpec, Le = We && We.targetLufs <= -15 ? -16 : -14, it = We?.ducking.enabled ?? !0, at = We?.ducking.attenuationDb ?? -8, mt = i.tracks.find((x) => x.kind === "subtitle"), wt = mt?.clips[0] ?? null, dt = wt?.subtitleCues[0] ?? null, Fe = (x) => {
    !c || !Ye || Ye.kind !== "color_grade" || b(c.id, Ye.id, {
      ...Ce,
      ...x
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
            onClick: g,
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
                ["notes", "prompt"].map((x) => typeof o.metadata?.[x] == "string" ? /* @__PURE__ */ e.jsx("p", { children: o.metadata[x] }, x) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    Ce.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: Ce.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (x) => Fe({ exposure: Number(x.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    Ce.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: Ce.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (x) => Fe({ contrast: Number(x.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    Ce.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: Ce.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (x) => Fe({ saturation: Number(x.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    Ce.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: Ce.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (x) => Fe({ temperature: Number(x.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    Ce.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: Ce.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (x) => {
                        const L = Number(x.target.value);
                        Fe({ lift: [L, L, L] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    Ce.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: Ce.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (x) => {
                        const L = Number(x.target.value);
                        Fe({ gamma: [L, L, L] });
                      }
                    }
                  )
                ] }),
                $e && $e.kind === "lut_3d" && c && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: $e.params.lutId ?? "__none__",
                        onChange: (x) => u(
                          c.id,
                          $e.id,
                          x.target.value === "__none__" ? null : x.target.value,
                          $e.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          tt.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.id, children: x.title }, x.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round($e.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: $e.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (x) => u(
                          c.id,
                          $e.id,
                          $e.params.lutId,
                          Number(x.target.value)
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
                      className: `btn btn-secondary btn-compact ${Le === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, it, at),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Le === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, it, at),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: it,
                      onChange: (x) => f(
                        Le,
                        x.target.checked,
                        at
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    at,
                    " dB）"
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary btn-compact",
                    onClick: m,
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
                            className: `btn btn-secondary btn-compact ${w === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => te("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${w === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => te("out"),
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
                            value: K,
                            onChange: (x) => Y(
                              x.target.value
                            ),
                            children: An.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.presetId, children: a === "zh-CN" ? `${x.displayNameZh} (${x.presetId})` : x.displayNameEn }, x.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          q.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: q,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (x) => V(Number(x.target.value))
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
                              o && k?.(o.id, w, {
                                id: `tr_${o.id}_${w}`,
                                presetId: K,
                                durationSec: q,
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
                            disabled: !o || !(w === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && k?.(o.id, w, null);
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
                          children: Da.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ee === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${x.id}`,
                              onClick: () => gt(x.id),
                              children: a === "zh-CN" ? x.nameZh : x.nameEn
                            },
                            x.id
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
                            value: he,
                            onChange: (x) => Z(x.target.value)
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
                            value: xe,
                            onChange: (x) => ce(x.target.value)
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
                              value: S,
                              onChange: (x) => De(Math.max(0, Number(x.target.value) || 0))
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
                              value: U,
                              onChange: (x) => ie(x.target.value)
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
                              o && N?.(o.id, ee, {
                                title: he.trim() || "ORCA VIDEO STUDIO",
                                subtitle: xe,
                                kpiValue: S,
                                accentColor: U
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
                              o && T?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ms.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${we === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${x.id}`,
                              onClick: () => zt(x.id),
                              children: a === "zh-CN" ? x.title : x.titleEn
                            },
                            x.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: Oe,
                                onChange: (x) => ct(x.target.value)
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
                                  value: _e,
                                  onChange: (x) => Ve(x.target.value)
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
                                  value: Xe,
                                  onChange: (x) => Se(x.target.value)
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
                                onChange: (x) => ze(Number(x.target.value))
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
                                  checked: pe.bloom.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    bloom: { ...L.bloom, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                pe.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            pe.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: pe.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  bloom: { ...L.bloom, intensity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: pe.glitch.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    glitch: { ...L.glitch, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(pe.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            pe.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: pe.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  glitch: { ...L.glitch, intensity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: pe.noise.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    noise: { ...L.noise, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(pe.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            pe.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: pe.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  noise: { ...L.noise, opacity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: pe.depthOfField.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    depthOfField: {
                                      ...L.depthOfField,
                                      enabled: x.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                pe.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            pe.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: pe.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  depthOfField: {
                                    ...L.depthOfField,
                                    bokehScale: Number(x.target.value)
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
                                  checked: pe.vignette.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    vignette: { ...L.vignette, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(pe.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            pe.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: pe.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  vignette: { ...L.vignette, darkness: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: pe.godRays.enabled,
                                  onChange: (x) => ke((L) => ({
                                    ...L,
                                    godRays: { ...L.godRays, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                pe.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            pe.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: pe.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (x) => ke((L) => ({
                                  ...L,
                                  godRays: { ...L.godRays, exposure: Number(x.target.value) }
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
                                  const x = wa(we);
                                  O?.(o.id, {
                                    ...x.defaultScene,
                                    presetId: we,
                                    headline: Oe.trim() || "ORCA STUDIO 3D",
                                    subtitle: _e,
                                    accentColor: Xe,
                                    cameraOrbitDeg: fe,
                                    postprocessing: pe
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
                                  o && W?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: hs.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${be === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${x.id}`,
                              onClick: () => ft(x.id),
                              children: a === "zh-CN" ? x.title : x.titleEn
                            },
                            x.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: Pe,
                                onChange: (x) => rt(x.target.value)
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
                                  value: Qe,
                                  onChange: (x) => et(Math.max(40, Math.min(240, Number(x.target.value) || 120)))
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
                                  value: Ue,
                                  onChange: (x) => Te(x.target.value)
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
                                  o && E?.(o.id, be, {
                                    title: Pe.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: lt,
                                    bpm: Qe,
                                    accentColor: Ue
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
                                  o && F?.(o.id);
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
                              className: `aio-manim-readiness-badge ${I?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": I?.healthy ? "true" : "false",
                              title: I?.healthy ? `Manim ${I.version ?? ""} (${I.binaryPath ?? "manim"})` : I?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: I?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ds.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Re === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${x.id}`,
                              onClick: () => Ie(x.id),
                              children: a === "zh-CN" ? x.title : x.titleEn
                            },
                            x.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: j,
                                onChange: (x) => X(x.target.value)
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
                                  value: Ze,
                                  onChange: (x) => je(x.target.value)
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
                                  value: me,
                                  onChange: (x) => He(x.target.value)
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
                                  const x = Ca(Re), L = Ze.trim(), St = L ? [L, ...x.defaultScene.equations.slice(1)] : [...x.defaultScene.equations];
                                  D?.(o.id, {
                                    ...x.defaultScene,
                                    templateId: Re,
                                    title: j.trim() || x.defaultScene.title,
                                    subtitle: se,
                                    equations: St,
                                    accentColor: me,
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
                          value: G,
                          onChange: (x) => _(x.target.value),
                          children: vs.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.id, children: x.name }, x.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && y(o.id, G);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    mt && wt && dt && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: dt.text,
                          onChange: (x) => ae(mt.id, wt.id, {
                            ...dt,
                            text: x.target.value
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
const vo = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function sr({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: c,
  probing: p,
  onClose: g,
  onRecheckHost: b,
  onOpenOrcaApp: u,
  onImportTeam: f,
  onBindAndWatchProject: m,
  onCopyText: y
}) {
  const [k, N] = r.useState(null), [T, O] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const W = n?.status ?? "not_installed", E = n?.installPluginCommand ?? On, F = c ?? i?.boundProjectPath ?? null, I = i?.liveSyncPhase ?? (F ? "watching" : "unbound"), D = o.filter((w) => w.origin === "orca_real_bot"), A = D.filter((w) => w.signals.explicitProjectBinding || w.linkState === "linked_ready"), ae = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void u().then(N),
      children: "在 Orca 中打开"
    }
  ), G = async () => {
    const w = await y(E);
    N(
      w ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${E}`
    );
  }, _ = async () => {
    let w = F;
    if (w || (w = await m()), !w) return;
    const te = w, K = Pn({
      projectFilePath: te,
      projectName: s,
      userIntentZh: T.trim() || "请四位 Bot 协同优化当前视频工程"
    }), Y = await y(K);
    N(
      Y ? `已复制多 Bot 协作指令（已嵌入工程路径：${te}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": W,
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
              onClick: g,
              children: "×"
            }
          )
        ] }),
        W === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void G(),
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
              disabled: p,
              onClick: b,
              children: p ? "检测中…" : "安装好后重新检测"
            }
          ) })
        ] }),
        W === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ae,
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-recheck-btn",
                disabled: p,
                onClick: b,
                children: p ? "检测中…" : "重新检测"
              }
            )
          ] })
        ] }),
        W === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: E }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-primary btn-compact",
                "data-testid": "orca-copy-plugin-cmd-btn",
                onClick: () => void G(),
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
              disabled: p,
              onClick: b,
              children: p ? "检测中…" : "重新检测"
            }
          ) })
        ] }),
        W === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? vo[I] ?? I : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${D.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((w) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: w.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: w.isRemoteHost ? `远端 · ${w.hostLabel ?? w.server?.name ?? w.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: w.paused ? "暂停" : w.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, w.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: F ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: T,
                onChange: (w) => O(w.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            ae,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "导入 Orca 团队" }),
            !F && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  m().then((w) => {
                    w && N(`已绑定并开启 Live Sync：${w}`);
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
                onClick: () => void _(),
                children: "一键复制多 Bot 协作指令"
              }
            )
          ] })
        ] }),
        k && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", role: "status", "data-testid": "orca-popover-feedback", children: k })
      ]
    }
  );
}
const yo = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, un = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function No(t, a) {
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
  const c = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !c || un.test(c) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : c;
}
function ia(t, a) {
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
function nr({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: c,
  onBindProject: p,
  onRunAction: g
}) {
  const [b, u] = r.useState(s?.repoFullName ?? ""), [f, m] = r.useState("variant/warm-cut"), [y, k] = r.useState("保存当前剪辑版本"), N = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const I = s?.repoFullName;
    I && I !== N.current && (N.current = I, u((D) => D.trim().length === 0 ? I : D));
  }, [s?.repoFullName]), !t) return null;
  const T = s?.status ?? "not_connected", O = s?.pendingChangeSummary ?? [], W = {
    repoSlug: b,
    commitMessage: y,
    branchName: f
  }, E = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, F = o ? un.test(o) ? No(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": T,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: yo[T] ?? T })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: c,
              children: "×"
            }
          )
        ] }),
        T === "auth_required" && /* @__PURE__ */ e.jsxs(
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
                p && /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary btn-compact",
                    "data-testid": "github-step1-save-project",
                    disabled: i,
                    onClick: () => void p(),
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
          E && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: E })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "当前分支" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-branch-name", children: s?.branch ?? "main" })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "待提交改动" }),
            /* @__PURE__ */ e.jsxs("span", { "data-testid": "github-dirty-count", children: [
              O.length,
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
                value: b,
                onChange: (I) => u(I.target.value)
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
                value: y,
                onChange: (I) => k(I.target.value)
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
                value: f,
                onChange: (I) => m(I.target.value)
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
              onClick: () => g(
                "init_backup",
                ia("init_backup", W)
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
              onClick: () => g(
                "connect_repo",
                ia("connect_repo", W)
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
              onClick: () => g(
                "commit_version",
                ia("commit_version", W)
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
              onClick: () => g(
                "create_variant_branch",
                ia("create_variant_branch", W)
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
              onClick: () => g(
                "open_review_pr",
                ia("open_review_pr", W)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        F && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: F
          }
        )
      ]
    }
  );
}
function ir({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: c,
  onClose: p,
  onOpenProjectFile: g,
  onNewProject: b,
  onSaveProjectFile: u,
  onSaveProjectFileAs: f,
  onOpenModelSettings: m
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
              onClick: p,
              children: "×"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
          b && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-new-project-btn",
              onClick: b,
              children: "新建工程"
            }
          ),
          g && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: g,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          u && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: u,
              children: "保存工程"
            }
          ),
          f && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-save-project-as-btn",
              onClick: f,
              children: "另存为"
            }
          ),
          m && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-model-settings-btn",
              onClick: () => {
                p(), m();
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
        c && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: c })
      ]
    }
  ) : null;
}
const jo = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Ba = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function or({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: c,
  provider: p,
  onClose: g,
  onPlanExport: b,
  hostAdapter: u
}) {
  const [f, m] = r.useState(s), [y, k] = r.useState(!0), [N, T] = r.useState(!0), [O, W] = r.useState(
    "relative"
  ), [E, F] = r.useState("h264_videotoolbox"), [I, D] = r.useState(!1), [A, ae] = r.useState("mp4"), [G, _] = r.useState(null), [w, te] = r.useState(!1), [K, Y] = r.useState(!1), [q, V] = r.useState(""), [ee, J] = r.useState(), he = r.useRef(), Z = f === "local-render", xe = !!u?.runLocalFfmpegExport, ce = Z ? u?.runLocalFfmpegExport : void 0, S = ri(t, a && ce ? u?.resolveMediaPlaybackUrl : void 0), [De, U] = r.useState(), ie = De === t.revision;
  r.useEffect(() => {
    U(void 0), J(void 0);
  }, [a, t.id, Z]);
  const ue = S.pending || S.empty || !!S.missing.length && !ie, we = E === "prores_ks" ? "mov" : A, Ge = r.useMemo(() => ({
    videoCodec: E,
    container: we,
    audioCodec: E === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${we}`
  }), [we, t.revision, E]), Oe = E === "prores_ks" && I, ct = r.useMemo(
    () => ja(t, f, {
      otio: { includeTakeCandidates: y },
      fcpxml: { includeSubtitles: N, mediaPathMode: O },
      localRender: Ge,
      alphaMode: Oe ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      // Only the main process can supply authorized media and temporary stills.
      provider: ce ? null : p
    }),
    [
      t,
      f,
      ce,
      y,
      N,
      O,
      Ge,
      Oe,
      i,
      o,
      p
    ]
  ), [_e, Ve] = r.useState(
    null
  ), [Xe, Se] = r.useState(!1);
  r.useEffect(() => {
    if (!a || ce || f !== "local-render" || !c || o) {
      Ve(null), Se(!1);
      return;
    }
    let P = !1;
    const be = typeof AbortController < "u" ? new AbortController() : null;
    return Ve(null), Se(!0), ci(t, f, {
      otio: { includeTakeCandidates: y },
      fcpxml: { includeSubtitles: N, mediaPathMode: O },
      localRender: Ge,
      alphaMode: Oe ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: c,
      ...be ? { signal: be.signal } : {},
      provider: p
    }).then((ge) => {
      P || be?.signal.aborted || Ve(ge);
    }).catch(() => {
      P || be?.signal.aborted || Ve(null);
    }).finally(() => {
      P || be?.signal.aborted || Se(!1);
    }), () => {
      P = !0, be?.abort();
    };
  }, [
    a,
    t,
    f,
    y,
    N,
    O,
    Ge,
    ce,
    Oe,
    i,
    o,
    c,
    p
  ]);
  const fe = _e ?? ct;
  r.useEffect(() => u?.onLocalFfmpegExportProgress?.(({ jobId: P, percent: be }) => {
    he.current?.id === P && Number.isFinite(be) && _((ge) => ge === null ? null : Math.max(ge, Math.min(be, 100)));
  }), [u]);
  const ze = async () => {
    if (!(!b || K)) {
      Y(!0), V("");
      try {
        Z ? (await b(f, {
          localRender: Ge,
          alphaMode: Oe ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), V("已生成离线导出方案。")) : await b(f);
      } catch {
        V("无法保存导出方案，请重试。");
      } finally {
        Y(!1);
      }
    }
  }, pe = () => {
    he.current && (te(!0), he.current.abort.abort(), u?.cancelLocalFfmpegExport?.(he.current.id).catch(() => {
    }));
  }, ke = async () => {
    if (!ce || he.current || ue) return;
    const P = crypto.randomUUID(), be = new AbortController();
    he.current = { id: P, abort: be }, _(0), J(void 0);
    try {
      const ge = {
        ...Ge,
        container: we,
        videoCodec: E,
        outputFileName: Ge.outputFileName,
        audioCodec: Ge.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, Pe = o ?? await c?.(t, ge, { outputDir: i, signal: be.signal });
      be.signal.throwIfAborted(), J(await ce({
        jobId: P,
        project: t,
        spec: ge,
        overlayAssets: Pe,
        includeSubtitles: N,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ie && !!S.missing.length,
        alphaMode: Oe ? "straight" : "none"
      }));
    } catch (ge) {
      J(be.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: ge instanceof Error ? ge.message : "导出失败。" });
    } finally {
      he.current = void 0, _(null), te(!1);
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
                    Xe && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${ce && ue ? "" : fe.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: ce && ue ? S.pending ? "检查素材" : "待绑定素材" : fe.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    g && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: g,
                        disabled: G !== null,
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
                children: li.map((P) => {
                  const be = P.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": be,
                      className: `btn ${be ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        m(P.format), V("");
                      },
                      disabled: G !== null || K,
                      children: P.format === "local-render" ? "MP4 / MOV" : P.label
                    },
                    P.format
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
                  f === "otio" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: y,
                        onChange: (P) => k(P.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  ce && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: N,
                          disabled: G !== null,
                          onChange: (P) => T(P.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    S.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !S.pending && !!S.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        S.missing.map((P) => P.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ie,
                            disabled: G !== null,
                            onChange: (P) => U(P.target.checked ? t.revision : void 0)
                          }
                        ),
                        " ",
                        S.draftLabel
                      ] })
                    ] })
                  ] }),
                  f === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: N,
                          onChange: (P) => T(P.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Ba,
                          value: O,
                          onChange: (P) => W(
                            P.target.value === "absolute" ? "absolute" : "relative"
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
                  Z && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Ba,
                          value: we,
                          disabled: E === "prores_ks" || G !== null,
                          onChange: (P) => ae(P.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Ba,
                          value: E,
                          disabled: G !== null,
                          onChange: (P) => F(
                            P.target.value
                          ),
                          children: jo.map((P) => /* @__PURE__ */ e.jsx("option", { value: P.value, children: P.label }, P.value))
                        }
                      )
                    ] }),
                    E === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: I,
                          disabled: G !== null,
                          onChange: (P) => D(P.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !Z && fe.metrics.map((P) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                P.label,
                ": ",
                P.value
              ] }, P.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                fe.fileName
              ] })
            ] }),
            (Z ? !xe : fe.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: Z ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : fe.warnings.map((P, be) => /* @__PURE__ */ e.jsx("div", { children: P }, be))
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
                children: Z ? "导出参数无效，请检查项目和所选格式。" : fe.validationIssues.map((P, be) => /* @__PURE__ */ e.jsx("div", { children: P }, be))
              }
            ),
            !Z && /* @__PURE__ */ e.jsx(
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
            ce && G !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: G, max: 100 }),
              " ",
              G,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: w, onClick: pe, children: w ? "正在取消…" : "取消导出" })
            ] }),
            ce && ee && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: ee.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: ee.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (ee.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                ee.durationSeconds.toFixed(2),
                " 秒 · ",
                ee.width,
                " × ",
                ee.height
              ] }),
              u?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                u?.revealExportedFile?.(ee.outputPath).catch((P) => {
                  J({ ok: !1, code: "REVEAL_FAILED", message: P instanceof Error ? P.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : ee.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: q ? /* @__PURE__ */ e.jsx("span", { role: "status", children: q }) : Z ? xe ? "桌面端视频导出" : "离线导出方案" : `${fe.title} (${fe.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: ce ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: ue || !fe.validationValid || G !== null,
                      onClick: () => void ke(),
                      children: [
                        "导出 ",
                        we.toUpperCase()
                      ]
                    }
                  ) : b && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !fe.validationValid || K || Xe,
                      onClick: () => void ze(),
                      children: Z ? "生成离线导出方案" : `生成 ${f.toUpperCase()} 导出方案`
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
const Xa = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Ls = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function mn(t, a) {
  const s = a && Object.hasOwn(Ls, a) ? Ls[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const ko = [void 0, "video", "image", "audio", "3d"], ya = { limit: 5, includePricing: !0 }, Co = Object.entries(Ln).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function hn({ endpointId: t }) {
  const a = Ya(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: Co }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        zn,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function wo(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = Us.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Bn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function So({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, c] = r.useState(ya), [p, g] = r.useState(() => ({
    result: Ea(ya),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: b } = p, [u, f] = r.useState(!1);
  return r.useEffect(() => {
    let m = !0;
    const y = t ?? Ea;
    return f(!0), Promise.resolve().then(() => y(o)).catch(() => Ea(o)).then((k) => {
      m && (g((N) => {
        const T = !!o.cursor && N.result.source === k.source, O = new Set(T ? N.visitedCursors : []);
        o.cursor && O.add(o.cursor);
        const W = new Map(T ? N.result.models.map((F) => [F.endpointId, F]) : []);
        for (const F of k.models.slice(0, o.limit ?? 10)) W.set(F.endpointId, F);
        const E = k.hasMore && k.nextCursor && !O.has(k.nextCursor) ? k.nextCursor : null;
        return {
          result: { ...k, models: [...W.values()], nextCursor: E, hasMore: E !== null },
          visitedCursors: O
        };
      }), f(!1));
    }), () => {
      m = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (m) => {
      m.preventDefault(), c({ ...ya, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: ko.map((m) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === m ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === m,
          onClick: () => c({ ...ya, q: n.trim(), modality: m }),
          children: m ? Xa[m] : "全部"
        },
        m ?? "all"
      )) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "ovs-settings-input",
          "aria-label": "模型关键词",
          placeholder: "输入模型名称或端点",
          maxLength: 256,
          value: n,
          onChange: (m) => i(m.target.value)
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "搜索" })
    ] }),
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: u ? "正在搜索…" : b.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      b.models.map((m) => {
        const y = a.enabledModelIds.includes(m.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${m.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: m.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: m.endpointId, children: m.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Xa[m.modality] }),
            m.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: m.licenseType }),
            !Ya(m.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: mn(m.unitPriceUsd, m.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(hn, { endpointId: m.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(wo(a, m)),
              children: y ? "移出" : "加入并启用"
            }
          )
        ] }) }, m.endpointId);
      }),
      !u && b.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    b.hasMore && b.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: u,
        onClick: () => c({ ...o, cursor: b.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function Io(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function Mo({ probe: t, copyText: a }) {
  const [s, n] = r.useState(0), [i, o] = r.useState(), [c, p] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let b = !0;
    return o(void 0), Promise.resolve().then(() => t()).then(
      (u) => {
        b && o(u.engines);
      },
      () => {
        b && o(null);
      }
    ), () => {
      b = !1;
    };
  }, [t, s]), r.useEffect(() => {
    if (!c) return;
    const b = setTimeout(() => p(void 0), 2e3);
    return () => clearTimeout(b);
  }, [c]);
  const g = async (b) => {
    let u = !1;
    try {
      a ? u = await a(b) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(b), u = !0);
    } catch {
    }
    p({ copied: u });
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
          onClick: () => n((b) => b + 1),
          children: "重新检测引擎"
        }
      )
    ] }),
    !t && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "全局共享 Skill 安装一次即可跨 Bot 共享；引擎本机探测与实片直出在桌面端可用。" }),
    t && i === null && /* @__PURE__ */ e.jsx("span", { role: "status", className: "aio-muted-text", children: "暂时无法检测，可重新检测。" }),
    Hn.map((b) => {
      const u = t ? i?.find(({ engineId: f }) => f === b.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: b.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: b.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${u?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u ? Io(u) : i === void 0 ? "检测中…" : "未检测" })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-muted-text", children: b.licenseSummaryZh }),
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("code", { children: b.installHintCommand }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": `external-engine-copy-${b.engineId}`,
              "aria-label": `复制 ${b.displayName} 安装命令`,
              onClick: () => void g(b.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, b.engineId);
    }),
    !i?.some(({ ready: b }) => b) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: Wn }),
    c && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${c.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: c.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const _o = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Ha = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, Wa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function To(t) {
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
function rr({
  open: t,
  locale: a,
  modelPoolConfig: s = Zs,
  budgetGuard: n = Ws,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: c = 0,
  initialVaultRecords: p,
  initialEncryptionAvailable: g = !1,
  onClose: b,
  onUpdateModelPool: u,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: m,
  onSearchFalModels: y,
  onProbeExternalCodeVideoEngines: k,
  onCopyText: N,
  onUpsertVaultSecret: T,
  onDeleteVaultSecret: O,
  onVerifyVaultSecret: W
}) {
  const [E, F] = r.useState("fal"), [I, D] = r.useState(p ?? []), [A, ae] = r.useState(
    g
  ), [G, _] = r.useState(""), [w, te] = r.useState(!1), [K, Y] = r.useState(null), q = !!(m && T), V = q && A, [ee, J] = r.useState(!1), [he, Z] = r.useState(""), [xe, ce] = r.useState(""), [S, De] = r.useState(
    "video"
  ), [U, ie] = r.useState("0.28"), [ue, we] = r.useState(
    null
  ), [Ge, Oe] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [ct, _e] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [Ve, Xe] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [Se, fe] = r.useState(
    n.cyclePeriod
  ), [ze, pe] = r.useState(null);
  r.useEffect(() => {
    Oe(n.runCostCapUsd.toFixed(2)), _e(n.projectCostCapUsd.toFixed(2)), Xe(n.cycleCostCapUsd.toFixed(2)), fe(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !m) return;
    let j = !0;
    return m().then((X) => {
      j && (ae(X.encryptionAvailable), D(X.records));
    }).catch(() => {
    }), () => {
      j = !1;
    };
  }, [t, m]);
  const ke = r.useMemo(
    () => Vs(
      s.customFalEndpoints,
      Us
    ),
    [s.customFalEndpoints]
  ), P = r.useMemo(
    () => Hs(i),
    [i]
  ), be = Math.max(o ?? 0, P), ge = r.useMemo(
    () => Un({
      budgetGuard: n,
      runSpentUsd: c,
      projectSpentUsd: P,
      cycleSpentUsd: be
    }),
    [n, c, P, be]
  );
  if (!t) return null;
  const Pe = I.find((j) => j.providerId === E) ?? null, rt = async () => {
    if (!m) return;
    const j = await m();
    ae(j.encryptionAvailable), D(j.records);
  }, lt = async () => {
    if (!V || !T) return;
    const j = G.trim();
    if (!j) {
      Y("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    te(!0), Y(null);
    try {
      const X = await T({
        providerId: E,
        rawApiKey: j
      });
      _(""), Y(X.messageZh), X.ok && X.record ? D((se) => [
        ...se.filter((ve) => ve.providerId !== X.record.providerId),
        X.record
      ]) : await rt();
    } finally {
      te(!1);
    }
  }, Nt = async () => {
    if (!W) {
      Y("当前预览环境未连接连通性测试通道。");
      return;
    }
    te(!0), Y(null);
    try {
      const j = await W(E);
      Y(j.messageZh), j.record ? D((X) => [
        ...X.filter((se) => se.providerId !== j.record.providerId),
        j.record
      ]) : await rt();
    } finally {
      te(!1);
    }
  }, Qe = async () => {
    if (O) {
      te(!0), Y(null);
      try {
        await O(E), D(
          (j) => j.filter((X) => X.providerId !== E)
        ), _(""), Y(`已清除 ${E} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        te(!1);
      }
    }
  }, et = (j) => {
    const se = s.enabledModelIds.includes(j) ? s.enabledModelIds.filter((ve) => ve !== j) : [...s.enabledModelIds, j];
    u({ enabledModelIds: se });
  }, Ue = () => {
    we(null);
    const j = he.trim().toLowerCase();
    if (!Vn(j)) {
      we(
        `端点 ID 格式需为 ${Wa}。`
      );
      return;
    }
    const X = Number(U);
    if (!Number.isFinite(X) || X < 0 || X > 100) {
      we("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const se = Zn.parse({
      modelId: j,
      displayName: xe.trim() || `自定义 · ${j}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: X,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), ve = [
      ...s.customFalEndpoints.filter(
        (je) => je.modelId !== se.modelId
      ),
      se
    ], Ze = s.enabledModelIds.includes(se.modelId) ? s.enabledModelIds : [...s.enabledModelIds, se.modelId];
    u({
      customFalEndpoints: ve,
      enabledModelIds: Ze
    }), Z(""), ce(""), J(!1);
  }, Te = (j) => {
    u(j === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : j === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ee = () => {
    const j = Number(Ge), X = Number(ct), se = Number(Ve), ve = Gn.safeParse({
      ...n,
      runCostCapUsd: j,
      projectCostCapUsd: X,
      cycleCostCapUsd: se,
      cyclePeriod: Se,
      autoFallbackToAskOnCap: !0
    });
    if (!ve.success) {
      pe({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(ve.data), pe({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${ve.data.runCostCapUsd.toFixed(2)} / 工程 $${ve.data.projectCostCapUsd.toFixed(2)} / ${Ha[ve.data.cyclePeriod]} $${ve.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, Re = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", Be = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: ge.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: ge.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Ha[ge.cyclePeriod]}）`,
      usage: ge.cycle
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
              onClick: b,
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
                      className: `ovs-vault-hw-badge ${V ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: q ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                q && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: _o.map((j) => {
                    const X = I.find((se) => se.providerId === j.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": E === j.id,
                        "data-testid": `vault-provider-tab-${j.id}`,
                        className: `ovs-provider-tab ${E === j.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          F(j.id), _(""), Y(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: j.labelZh }),
                          X && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      j.id
                    );
                  }) }),
                  Pe ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${Pe.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: Pe.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: Pe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const j = To(
                            Pe.verifyStatus
                          );
                          return /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `ovs-verify-pill ovs-verify-${j.tone}`,
                              "data-testid": "vault-verify-status",
                              children: j.text
                            }
                          );
                        })()
                      ]
                    }
                  ) : /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-empty-hint", children: [
                    "当前未配置 ",
                    E,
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
                        placeholder: E === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${E} API Key（硬件加密，永不写入工程文件）`,
                        value: G,
                        disabled: !V || w,
                        onChange: (j) => _(j.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !V || w,
                        onClick: () => void lt(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !W || w,
                        onClick: () => void Nt(),
                        children: "测试连通"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-delete-key-btn",
                        disabled: !O || w || !Pe,
                        onClick: () => void Qe(),
                        children: "清除"
                      }
                    )
                  ] }),
                  K && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: K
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
                        onChange: (j) => u({
                          preferMotionGraphicForGraphics: j.target.checked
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
                      ].map((j) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `compare-mode-${j.id}`,
                          className: `ovs-mode-pill ${Re === j.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Te(j.id),
                          children: j.label
                        },
                        j.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: ke.map((j) => {
                  const X = Ya(j.modelId), se = s.enabledModelIds.includes(
                    j.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${se ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${j.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: se,
                            onChange: () => et(j.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: j.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Xa[j.modality],
                              j.isCustomEndpoint ? " · 自定义" : ""
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-meta", children: [
                            /* @__PURE__ */ e.jsx(
                              "code",
                              {
                                className: "ovs-model-endpoint-id",
                                title: j.modelId,
                                children: j.modelId
                              }
                            ),
                            !X && /* @__PURE__ */ e.jsxs("span", { children: [
                              mn(
                                j.unitPriceUsd ?? j.estimatedUnitCostUsd ?? void 0,
                                j.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              j.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(hn, { endpointId: j.modelId })
                        ] })
                      ]
                    },
                    j.modelId
                  );
                }) }),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-custom-endpoint-bar", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": "toggle-custom-endpoint-btn",
                      "aria-label": `添加自定义模型：${Wa}`,
                      onClick: () => {
                        J((j) => !j), we(null);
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
                ee && /* @__PURE__ */ e.jsxs(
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
                          placeholder: Wa,
                          value: he,
                          onChange: (j) => Z(j.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "ovs-settings-input",
                          "data-testid": "custom-endpoint-name-input",
                          placeholder: "显示名称（例如 Seedance 定制模型）",
                          value: xe,
                          onChange: (j) => ce(j.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (j) => De(j.target.value),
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
                          value: U,
                          onChange: (j) => ie(j.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Ue,
                          children: "确认添加"
                        }
                      ),
                      ue && /* @__PURE__ */ e.jsx("div", { className: "ovs-inline-error", role: "alert", children: ue })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(
            So,
            {
              search: y,
              modelPool: s,
              updateModelPool: u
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
                      children: ["daily", "weekly", "monthly"].map((j) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          "data-testid": `cycle-period-${j}`,
                          className: `ovs-mode-pill ${Se === j ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => fe(j),
                          children: Ha[j]
                        },
                        j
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
                        value: Ge,
                        onChange: (j) => Oe(j.target.value)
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
                        value: ct,
                        onChange: (j) => _e(j.target.value)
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
                        value: Ve,
                        onChange: (j) => Xe(j.target.value)
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-cap-save-cell", children: /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": "save-budget-caps-btn",
                      onClick: Ee,
                      children: "保存额度设置"
                    }
                  ) })
                ] }),
                ze && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: ze.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: ze.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: Be.map(({ key: j, labelZh: X, usage: se }) => {
                  const ve = Math.min(100, Math.round(se.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${j}`,
                      "data-tone": se.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: X }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            se.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            se.capUsd.toFixed(2),
                            " · 剩余 $",
                            se.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${se.tone}`,
                            style: { width: `${ve}%` }
                          }
                        ) })
                      ]
                    },
                    j
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx(Mo, { probe: k, copyText: N })
        ] })
      ] })
    }
  );
}
function lr({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: c = null,
  statusTone: p = "info",
  handoffPromptText: g = null,
  autoExpandPrompt: b = !1,
  onClose: u,
  onRefresh: f,
  onAuthorizeBot: m,
  onSetDefaultLead: y,
  onProposeNewBot: k,
  onCopyPrompt: N
}) {
  const [T, O] = r.useState(!1), [W, E] = r.useState(!1), [F, I] = r.useState(b), [D, A] = r.useState(b);
  b && !D ? (A(!0), I(!0)) : !b && D && A(!1);
  const [ae, G] = r.useState("idle"), [_, w] = r.useState("VideoDirectorBot"), [te, K] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    G("idle");
  }, [g]), !t) return null;
  const Y = Array.isArray(s) ? s : [], q = Y.filter((S) => S.origin === "orca_real_bot"), V = q.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), ee = q.filter(
    (S) => S.linkState === "capable_unbound"
  ), J = q.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), he = Y.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), Z = (S) => {
    S.preventDefault();
    const De = _.trim(), U = te.trim();
    !De || !U || (G("idle"), k(De, U));
  }, xe = async () => {
    if (!g || !N) return;
    let S = !1;
    try {
      S = !!await N(g);
    } catch {
      S = !1;
    }
    S ? G("copied") : (G("failed"), I(!0));
  }, ce = (S) => {
    const De = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: De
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
                onClick: f,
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
                onClick: u,
                children: "×"
              }
            )
          ] })
        ] }),
        c && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${p}`,
            role: p === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": p,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: c }),
              g && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": F,
                    onClick: () => I((S) => !S),
                    children: F ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                F && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: g
                    }
                  ),
                  N && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: ae === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": ae,
                      onClick: () => {
                        xe();
                      },
                      children: ae === "copied" ? "已重新复制 ✓" : ae === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: V.length })
                ] }),
                V.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: he.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: V.map((S) => {
                  const De = S.botId === n, U = S.linkState === "linked_ready" && !S.paused;
                  return /* @__PURE__ */ e.jsxs(
                    "li",
                    {
                      className: "ovs-bot-row",
                      "data-testid": `manage-bot-row-${S.botId}`,
                      "data-link-state": S.linkState,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${U ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              ce(S),
                              De && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !De && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => y(S.botId),
                              children: "设为默认"
                            }
                          ),
                          S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${S.botId}`,
                              onClick: () => m(S.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => m(S.botId, "unbind"),
                              children: "移出"
                            }
                          )
                        ] })
                      ]
                    },
                    S.botId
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: ee.length })
                ] }),
                ee.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ee.map((S) => /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: "ovs-bot-row",
                    "data-testid": `manage-bot-row-${S.botId}`,
                    "data-link-state": S.linkState,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-active", "aria-hidden": "true" }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                            ce(S),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-signal-tag", children: S.signals.hasVideoStudioMcp ? "视频工具已就绪" : S.signals.installedOvsSkills.length > 0 ? `含 ${S.signals.installedOvsSkills.length} 项视频技能` : "已声明视频协作能力" })
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": `manage-bot-bind-${S.botId}`,
                          onClick: () => m(
                            S.botId,
                            "bind",
                            !S.signals.hasVideoStudioMcp
                          ),
                          children: "一键加入协作"
                        }
                      ) })
                    ]
                  },
                  S.botId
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
                    "aria-expanded": T,
                    onClick: () => O((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        J.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: T ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                T && /* @__PURE__ */ e.jsx(
                  "ul",
                  {
                    className: "ovs-bots-list",
                    "data-testid": "unrelated-bots-list",
                    children: J.length === 0 ? /* @__PURE__ */ e.jsx("li", { className: "ovs-bots-empty-note", children: "当前无其他项目 Bot。" }) : J.map((S) => /* @__PURE__ */ e.jsxs(
                      "li",
                      {
                        className: "ovs-bot-row ovs-bot-row-muted",
                        "data-testid": `manage-bot-row-${S.botId}`,
                        "data-link-state": S.linkState,
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "aio-status-dot dot-muted", "aria-hidden": "true" }),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                                /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                                ce(S),
                                /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge", children: "其他项目" })
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-authorize-unrelated-${S.botId}`,
                              onClick: () => m(S.botId, "bind", !0),
                              children: "授权加入"
                            }
                          ) })
                        ]
                      },
                      S.botId
                    ))
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: W ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: Z,
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-propose-bot-fields", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-name-input",
                    placeholder: "新 Bot 名称（例如 VideoDirectorBot）",
                    value: _,
                    onChange: (S) => w(S.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: te,
                    onChange: (S) => K(S.target.value)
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
                    onClick: () => E(!1),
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
            onClick: () => E(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const Eo = Object.freeze([]), zs = Object.freeze({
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
function $o(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function Fo(t) {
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
function Ut(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((o) => n.has(o.botId));
  return i.find((o) => o.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function Na(t) {
  return t.filter((a) => !a.isRemoteHost && $o(a)).map((a) => a.botId);
}
function dr({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = Eo,
  loadingGroups: c = !1,
  busy: p = !1,
  provisioningResult: g = null,
  statusMessage: b = null,
  statusTone: u = "info",
  errorMessage: f = null,
  autoExpandPrompt: m = !1,
  onClose: y,
  onRefreshGroups: k,
  onImportGroup: N,
  onProvisionTemplate: T,
  onRefreshTemplateStatus: O,
  onCopyGuidedSetup: W
}) {
  const E = r.useMemo(
    () => i.filter((d) => d.groupKind !== "custom_bots"),
    [i]
  ), F = r.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    for (const v of o)
      v.origin === "orca_real_bot" && !d.has(v.botId) && d.set(v.botId, Fo(v));
    for (const v of i)
      for (const M of v.members)
        d.has(M.botId) || d.set(M.botId, M);
    return Array.from(d.values());
  }, [o, i]), I = E.length > 0, D = E.find((d) => d.isVideoStudioCapable !== !1) ?? E[0] ?? null, [A, ae] = r.useState(a), [G, _] = r.useState(
    () => I ? "orca-group" : "custom-bots"
  ), [w, te] = r.useState(!1), [K, Y] = r.useState("all"), [q, V] = r.useState(
    () => D?.groupId ?? ""
  ), [ee, J] = r.useState(
    () => I && D ? D.members.map((d) => d.botId) : Na(F)
  ), [he, Z] = r.useState(() => {
    const d = I && D ? D.members.map((M) => M.botId) : Na(F), v = I && D ? D.members : F;
    return Ut(v, d, "");
  }), [xe, ce] = r.useState(!1), [S, De] = r.useState(""), [U, ie] = r.useState("ai-ad-4bot-crew"), ue = r.useMemo(
    () => xa.find(
      (d) => d.templateId === U
    ) ?? xa[0],
    [U]
  ), [we, Ge] = r.useState(
    ue.defaultGroupName
  ), [Oe, ct] = r.useState(""), [_e, Ve] = r.useState(
    () => ue.members.map((d) => d.roleKey)
  ), [Xe, Se] = r.useState(
    () => Object.fromEntries(
      ue.members.map((d) => [d.roleKey, d.defaultName])
    )
  ), [fe, ze] = r.useState(
    () => ue.members.find((d) => d.isDefaultLead)?.roleKey ?? ue.members[0].roleKey
  ), [pe, ke] = r.useState(!1), [P, be] = r.useState(m), [ge, Pe] = r.useState(m);
  m && !ge ? (Pe(!0), be(!0)) : !m && ge && Pe(!1);
  const [rt, lt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (ae(a), te(!1));
  }, [t, a]);
  const Nt = r.useMemo(() => {
    const d = E.map((M) => `${M.groupId}:${M.members.map((de) => de.botId).join(",")}`).join("|"), v = F.map((M) => M.botId).join(",");
    return `${d}::${v}`;
  }, [E, F]);
  r.useEffect(() => {
    if (!w) {
      const d = E.length > 0 ? "orca-group" : "custom-bots";
      if (_(d), d === "orca-group") {
        const v = E.find((M) => M.groupId === q) ?? E.find((M) => M.isVideoStudioCapable !== !1) ?? E[0];
        if (v) {
          V(v.groupId);
          const M = v.members.map((de) => de.botId);
          J(M), Z(
            (de) => Ut(v.members, M, de)
          );
        }
      } else {
        const v = Na(F);
        J(v), Z(
          (M) => Ut(F, v, M)
        );
      }
    }
  }, [Nt, w]);
  const Qe = (d) => {
    const v = xa.find(
      (M) => M.templateId === d
    );
    v && (ie(v.templateId), Ge(v.defaultGroupName), Ve(v.members.map((M) => M.roleKey)), Se(
      Object.fromEntries(v.members.map((M) => [M.roleKey, M.defaultName]))
    ), ze(
      v.members.find((M) => M.isDefaultLead)?.roleKey ?? v.members[0].roleKey
    ), lt("idle"));
  }, et = (d) => {
    Ve((v) => {
      if (v.includes(d)) {
        if (v.length <= 1) return v;
        const M = v.filter((de) => de !== d);
        return fe === d && M[0] && ze(M[0]), M;
      }
      return [...v, d];
    });
  };
  if (!t) return null;
  const Ue = E.filter(
    (d) => d.isVideoStudioCapable !== !1
  ), Te = E.filter(
    (d) => d.isVideoStudioCapable === !1
  ), Ee = S.trim().toLowerCase(), Re = Ee ? Te.map((d) => ({
    ...d,
    members: d.members.filter(
      (v) => v.displayName.toLowerCase().includes(Ee) || v.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (d) => d.name.toLowerCase().includes(Ee) || d.members.length > 0
  ) : Te, Be = Ue.length > 0 ? xe ? [...Ue, ...Re] : Ue : xe ? Re : [], j = Be.find((d) => d.groupId === q) ?? Be[0] ?? null, X = (d) => {
    if (te(!0), _(d), d === "custom-bots") {
      const v = Na(F);
      J(v), Z(Ut(F, v, ""));
    } else if (j) {
      const v = j.members.map((M) => M.botId);
      J(v), Z(Ut(j.members, v, ""));
    }
  }, se = (d) => {
    V(d.groupId);
    const v = d.members.map((M) => M.botId);
    J(v), Z(Ut(d.members, v, ""));
  }, ve = G === "orca-group" ? j?.members ?? [] : F, Ze = G === "custom-bots" && K === "local" ? F.filter((d) => !d.isRemoteHost) : ve, je = new Set(ee), me = ve.filter(
    (d) => je.has(d.botId)
  ), He = me.length, Ie = ve.length, zt = ve.some((d) => !d.isRemoteHost), ft = ve.some((d) => d.isRemoteHost === !0), gt = zt && ft, Ye = (d) => {
    J((v) => {
      const M = v.includes(d), de = M ? v.filter((Ke) => Ke !== d) : [...v, d];
      return M && he === d ? Z(Ut(ve, de, "")) : !M && !he && Z(d), de;
    });
  }, $e = (d) => {
    J((v) => v.includes(d) ? v : [...v, d]), Z(d);
  }, Ce = () => {
    const d = Ze.map((v) => v.botId);
    J((v) => {
      const M = Array.from(/* @__PURE__ */ new Set([...v, ...d]));
      return Z(
        (de) => Ut(ve, M, de)
      ), M;
    });
  }, tt = () => {
    J([]), Z("");
  }, We = () => {
    const d = ve.filter((v) => !v.isRemoteHost).map((v) => v.botId);
    J(d), Z(
      (v) => Ut(ve, d, v)
    );
  }, Le = () => {
    if (He === 0) return;
    const d = me.map((M) => M.botId), v = he && d.includes(he) ? he : d[0] ?? null;
    if (G === "orca-group" && j) {
      N({
        groupId: j.groupId,
        groupName: j.name,
        memberBotIds: d,
        defaultResponderBotId: v
      });
      return;
    }
    N({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: d,
      defaultResponderBotId: v
    });
  }, it = () => {
    const d = {};
    for (const M of _e) {
      const de = (Xe[M] ?? "").trim();
      de && (d[M] = de);
    }
    const v = Oe.trim();
    lt("idle"), T({
      templateId: ue.templateId,
      groupName: we.trim() || ue.defaultGroupName,
      selectedRoleKeys: [..._e],
      memberNameOverrides: d,
      defaultLeadRoleKey: fe,
      ...v ? { worktreeSelector: v } : {}
    });
  }, at = () => {
    const d = ue.members.filter((v) => _e.includes(v.roleKey)).map((v) => ({
      roleKey: v.roleKey,
      requestedName: (Xe[v.roleKey] ?? v.defaultName).trim(),
      isDefaultLead: v.roleKey === fe
    }));
    O({
      templateId: ue.templateId,
      groupName: we.trim() || ue.defaultGroupName,
      memberRequests: d
    });
  }, mt = g?.botPromptText ?? g?.guidedGroupSetupPayload?.starterPromptZh ?? null, wt = async () => {
    if (!mt || !W) return;
    let d = !1;
    try {
      d = !!await W(mt);
    } catch {
      d = !1;
    }
    d ? lt("copied") : (lt("failed"), be(!0));
  }, dt = g?.memberStatuses ?? [], Fe = dt.filter(
    (d) => d.state === "ready_linked" || d.state === "created_missing_mcp"
  ).length, x = dt.length, L = E.length === 0 && F.length === 0, St = p ? "正在接入本工程…" : G === "orca-group" && j ? `导入「${j.name}」（${He} 位成员）` : `接入已选 ${He} 位 Bot`, Bt = (d) => /* @__PURE__ */ e.jsxs(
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
                onClick: Ce,
                children: "全选"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-clear-all-btn",
                onClick: tt,
                children: "清空"
              }
            ),
            gt && /* @__PURE__ */ e.jsx(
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
            He,
            " / ",
            Ie,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Ze.map((v) => {
          const M = je.has(v.botId), de = M && v.botId === he, Ke = v.hostLabel ?? (v.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${M ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${v.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${v.botId}`,
                      "aria-label": `选择 ${v.displayName}`,
                      checked: M,
                      onChange: () => Ye(v.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${v.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: v.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${v.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${v.botId}`,
                          children: Ke
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${v.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: v.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: v.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${de ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${v.botId}`,
                    "aria-pressed": de,
                    onClick: () => $e(v.botId),
                    children: de ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            v.botId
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
              onClick: y,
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
              onClick: () => ae("import-group"),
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
              onClick: () => ae("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        b && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${u}`,
            role: u === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": u,
            children: b
          }
        ),
        f && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-hub-banner aio-hub-banner-error",
            role: "alert",
            "data-testid": "team-wizard-error-banner",
            "data-banner-tone": "error",
            children: f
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
                          className: `ovs-import-mode-btn ${G === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": G === "orca-group",
                          onClick: () => X("orca-group"),
                          children: "选择 Orca Group"
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `ovs-import-mode-btn ${G === "custom-bots" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-custom-bots",
                          "aria-pressed": G === "custom-bots",
                          onClick: () => X("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  G === "orca-group" && Te.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    xe && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (d) => De(d.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": xe,
                        onClick: () => ce((d) => !d),
                        children: xe ? "收起其他项目群组" : `展开其他项目群组 (${Te.length})`
                      }
                    )
                  ] }),
                  G === "custom-bots" && /* @__PURE__ */ e.jsxs(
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
                            className: `ovs-import-mode-btn ${K === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": K === "local",
                            onClick: () => Y("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${K === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": K === "all",
                            onClick: () => Y("all"),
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
                      disabled: c,
                      onClick: k,
                      children: c ? "刷新中…" : "刷新发现"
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
                        onClick: () => ae("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : G === "orca-group" ? Be.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      F.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => X("custom-bots"),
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
                    children: Be.map((d) => {
                      const v = j?.groupId === d.groupId, M = d.hostLabel ?? (d.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${v ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${d.groupId}`,
                          "aria-pressed": v,
                          onClick: () => se(d),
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
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: d.members.map((de) => de.displayName).join(" · ") })
                          ]
                        },
                        d.groupId
                      );
                    })
                  }
                ),
                j && Bt(`成员勾选：${j.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: p || !j || He === 0,
                    onClick: Le,
                    children: St
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                Bt("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: p || He === 0,
                    onClick: Le,
                    children: St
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
                  children: xa.map((d) => {
                    const v = d.templateId === ue.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${v ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${d.templateId}`,
                        "aria-pressed": v,
                        onClick: () => Qe(d.templateId),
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
                  "aria-expanded": pe,
                  onClick: () => ke((d) => !d),
                  children: pe ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              pe && /* @__PURE__ */ e.jsxs(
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
                            value: we,
                            onChange: (d) => Ge(d.target.value),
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
                            value: Oe,
                            onChange: (d) => ct(d.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: ue.members.map((d) => {
                      const v = _e.includes(d.roleKey), M = d.roleKey === fe;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${v ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${d.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${d.roleKey}`,
                                checked: v,
                                onChange: () => et(d.roleKey)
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
                                    disabled: !v,
                                    value: Xe[d.roleKey] ?? d.defaultName,
                                    onChange: (de) => Se((Ke) => ({
                                      ...Ke,
                                      [d.roleKey]: de.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !v,
                                    className: `ovs-crown-btn ${M ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${d.roleKey}`,
                                    onClick: () => ze(d.roleKey),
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
                    disabled: p || _e.length === 0,
                    onClick: it,
                    children: p ? "正在生成建队指令…" : "复制建队指令并打开 Orca"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-secondary",
                    "data-testid": "team-wizard-refresh-status-btn",
                    disabled: p,
                    onClick: at,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              dt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Fe,
                            " / ",
                            x
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: dt.map((d) => {
                      const v = zs[d.state] ?? zs.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${d.roleKey}`,
                          "data-approval-state": d.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: d.isDefaultLead ? `★ ${d.displayName}` : d.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${v.cls}`, children: v.label })
                          ]
                        },
                        d.roleKey
                      );
                    }) })
                  ]
                }
              ),
              mt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => be((d) => !d),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs(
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
                          children: mt
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: rt === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": rt,
                          onClick: () => {
                            wt();
                          },
                          children: rt === "copied" ? "已重新复制 ✓" : rt === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function Do(t) {
  return Lt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function cr({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: c,
  conflictAuditLog: p,
  rolledBackAuditIds: g,
  activeComparePatchId: b,
  activeCompareCandidateId: u,
  onClose: f,
  onAcceptPatch: m,
  onRejectPatch: y,
  onToggleComparePatch: k,
  onSelectNeedsMeOption: N,
  onFreeformNeedsMeReply: T,
  onToggleSplitCompareCandidate: O,
  onToggleAutoApprovePolicy: W,
  onRollbackConflictAudit: E
}) {
  if (!t) return null;
  const F = new Set(g), I = [...p].reverse().find((D) => !F.has(D.auditId));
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
              onClick: f,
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
              const A = D.conflictId ? o.find((ae) => ae.conflictId === D.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                ln,
                {
                  locale: a,
                  card: D,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: c,
                  conflictAuditLog: p,
                  rolledBackAuditIds: g,
                  activeCompareCandidateId: u,
                  onSelectOption: N,
                  onFreeformReply: T,
                  onToggleSplitComparePatch: O,
                  onToggleAutoApprovePolicy: W,
                  onRollbackConflictAudit: E
                },
                D.decisionId
              );
            })
          }
        ),
        I && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-audit-rollback-bar",
            "data-testid": "plugin-conflict-rollback-bar",
            children: [
              /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                "最近合并：",
                I.scoreDeltaSummary
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "plugin-rollback-audit-btn",
                  onClick: () => E(I.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((D) => {
          const A = Do(D.authorBotId), ae = b === D.patchId;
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
                      onClick: () => m(D.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                      onClick: () => k(D.patchId),
                      children: ae ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => y(D.patchId),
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
const Ro = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function ur({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: c, audition: p, openSettings: g, focusPrompt: b }) {
  const [u, f] = r.useState(!1), [m, y] = r.useState([]), [k, N] = r.useState(""), T = r.useRef(null);
  r.useEffect(() => {
    b && T.current?.focus();
  }, [b]);
  const [O, W] = r.useState(5), [E, F] = r.useState("480p"), [I, D] = r.useState("16:9"), [A, ae] = r.useState(!1), [G, _] = r.useState({}), [w, te] = r.useState(), [K, Y] = r.useState(!1), [q, V] = r.useState(), ee = t.modelPoolConfig ?? Zs, J = r.useMemo(() => Vs(ee.customFalEndpoints).filter((U) => U.modality === "video" && ee.enabledModelIds.includes(U.modelId)), [ee]), he = a?.id ?? "new-shot", Z = r.useMemo(() => {
    const U = m.filter((ue) => J.some((we) => we.modelId === ue)), ie = (ue) => G[ue]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: he,
      prompt: k.trim(),
      endpointIds: (U.length ? U : J.slice(0, 1).map((ue) => ue.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: O,
      resolution: E,
      aspectRatio: I,
      audio: A,
      startImageUrl: G.startImageUrl?.trim() || void 0,
      endImageUrl: G.endImageUrl?.trim() || void 0,
      videoUrl: G.videoUrl?.trim() || void 0,
      referenceImageUrls: ie("referenceImageUrls"),
      referenceVideoUrls: ie("referenceVideoUrls"),
      referenceAudioUrls: ie("referenceAudioUrls")
    };
  }, [k, J, m, u, he, t.id, O, E, I, A, G]);
  r.useEffect(() => {
    if (!s || !n || !i || !Z.prompt || !Z.endpointIds.length || !Z.durationSec || Z.durationSec < 2 || Z.durationSec > 45) return;
    let U = !0;
    const ie = setTimeout(() => {
      i(Z).then((ue) => {
        U && te({ request: Z, quote: ue });
      }).catch(() => {
        U && te({ request: Z, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      U = !1, clearTimeout(ie);
    };
  }, [s, n, i, Z, t.costLedger, t.budgetGuard]);
  const xe = w?.request === Z ? w.quote : void 0, ce = xe?.ok ? xe.reservedCostUsd : xe?.estimatedCostUsd, S = t.tracks.filter((U) => U.kind === "take-candidates").flatMap((U) => U.clips.flatMap((ie) => ie.takes.filter((ue) => ue.mediaRef.metadata?.gatewayProviderId === "fal").map((ue) => ({ carrier: ie, take: ue })))), De = async () => {
    if (!(K || !xe?.ok)) {
      Y(!0), V(void 0);
      try {
        V(await o({ ...Z, confirmedMaxCostUsd: xe.reservedCostUsd }));
      } catch {
        V({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        Y(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: T, value: k, maxLength: 4e3, disabled: K, onChange: (U) => N(U.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: K, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: u, onChange: (U) => f(U.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...Z.endpointIds] : Z.endpointIds[0] ?? "",
            onChange: (U) => y(Array.from(U.target.selectedOptions, (ie) => ie.value).slice(0, 3)),
            children: [
              !J.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              J.map((U) => /* @__PURE__ */ e.jsx("option", { value: U.modelId, children: U.displayName }, U.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: O, onChange: (U) => W(Number(U.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: E, onChange: (U) => F(cs.parse(U.target.value)), children: cs.options.map((U) => /* @__PURE__ */ e.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: I, onChange: (U) => D(us.parse(U.target.value)), children: us.options.map((U) => /* @__PURE__ */ e.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (U) => ae(U.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Ro.map(([U, ie]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          ie,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: G[U] ?? "",
              placeholder: U.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ue) => _({ ...G, [U]: ue.target.value })
            }
          )
        ] }, U))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        ce !== void 0 && `预占 $${ce.toFixed(2)} · `,
        xe?.ok ? "预算充足" : xe?.messageZh ?? "填写生成参数后显示预算与费用。",
        xe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void De(), disabled: !xe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (K || q) && /* @__PURE__ */ e.jsx("p", { role: "status", children: K ? "正在生成并下载候选镜头…" : q?.messageZh }),
    q?.lanes?.filter((U) => !U.ok).map((U) => /* @__PURE__ */ e.jsxs("small", { children: [
      U.endpointId,
      "：",
      U.errorMessage ?? "生成失败"
    ] }, U.endpointId)),
    S.map(({ carrier: U, take: ie }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: ie.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => p(U.id, ie.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => c(ie.id), children: "采用到主轨 V1" })
    ] }, ie.id))
  ] });
}
export {
  Yo as A,
  Ko as B,
  Uo as D,
  or as E,
  ur as F,
  nr as G,
  Wo as I,
  Jo as M,
  sr as O,
  cr as P,
  ir as S,
  dr as T,
  vs as W,
  oi as a,
  ja as b,
  gs as c,
  Go as d,
  Bo as e,
  zo as f,
  ca as g,
  Ho as h,
  mi as i,
  rn as j,
  er as k,
  Xo as l,
  Zo as m,
  tr as n,
  ar as o,
  Lo as p,
  Qo as q,
  fs as r,
  Vo as s,
  rr as t,
  qo as u,
  lr as v,
  No as w,
  po as x,
  Os as y
};
