/* Bundled offline from IcestoneTech/video-studio-core@7c3a81e45148ee3790e2f6e7fc440e006552b5b6 (@ovs/workbench-ui) */
import { $ as la, E as Le, a0 as Ia, u as on, z as rn, i as Rt, J as Es, B as Na, a1 as ln, a2 as dn, a3 as cn, a4 as un, h as Ja, a5 as Jt, a6 as Yt, a7 as Qa, a8 as es, a9 as mn, aa as Ts, ab as ts, ac as pn, BROADCAST_MENTION_ALIASES as hn, ad as bn, ae as $s, af as fn, ag as xn, I as as, ah as vn, ai as gn, getMathExplainerTemplate as ya, e as Nn, d as yn, MATH_EXPLAINER_TEMPLATES as ss, aj as jn, D as kn, ak as Cn, al as wn, am as Sn, an as Ua, ao as In, ap as Ma, aq as Fs, ar as Mn, as as _n, at as En, au as Ds, av as Rs, aw as Tn, ax as $n, ay as Fn, az as Dn, aA as ba, H as ns, k as is } from "./core-schema.js";
import { r, j as e } from "./react-vendor.js";
import { c as Rn, a as An, e as As, N as On, r as _a, C as Pn, b as Ea, W as zn, p as Ln, d as Bn, g as Os, f as Hn, h as Wn, i as fa, j as Un, k as Vn, l as Zn, m as ja, n as Ps, o as Ta, M as os, P as rs } from "./ovs-engines.js";
const Kn = Rn();
function da(t) {
  const a = /* @__PURE__ */ new Set(), s = [];
  for (const n of [...t, ...Kn])
    a.has(n.id) || (a.add(n.id), s.push(n));
  return s;
}
function ls(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: As(t) };
  } catch (a) {
    return a instanceof On ? {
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
function ds() {
  return new zn();
}
function fo(t) {
  return Ln(t);
}
function zs(t, a, s) {
  const n = t ? a?.[t] : void 0;
  if (!n) return;
  const i = s?.fromSeed ? a?.[s.fromSeed] : n, o = s?.toSeed ? a?.[s.toSeed] : n;
  if (!(!s?.fadeFromBlack && !i || !s?.fadeToBlack && !o))
    return { source: n, from: i, to: o };
}
function za(t, a, s) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const n = An(a, s);
  if (typeof document > "u") return n;
  const i = document.createElement("canvas");
  i.width = a, i.height = s;
  const o = i.getContext("2d");
  if (!o) return n;
  const u = o.createImageData(a, s);
  u.data.set(n.data), o.putImageData(u, 0, 0);
  const b = a * 0.075, v = a - 2 * b, p = Math.min(a, s);
  o.save(), o.beginPath(), o.rect(b, 0, v, s * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${p * 0.036}px monospace`, o.fillText(`STORYBOARD · ${la(t.timelineStart)} · ${Le(t.sourceRange.duration).toFixed(2)}s`, b, s * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${p * 0.08}px system-ui`;
  const d = [""];
  for (const { segment: f } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const h = d.length - 1, N = d[h] + f;
    if (o.measureText(N).width <= v) d[h] = N;
    else if (h === 0 && d[h] && o.measureText(f).width <= v) d.push(f.trimStart());
    else {
      const w = Array.from(new Intl.Segmenter().segment(N.trimEnd()), (M) => M.segment);
      for (; w.length && o.measureText(w.join("") + "…").width > v; ) w.pop();
      d[h] = w.join("") + "…";
      break;
    }
  }
  return d.forEach((f, h) => o.fillText(f, b, s * (0.25 + h * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${p * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", b, s * (0.26 + d.length * 0.092), v), o.restore(), { width: a, height: s, data: o.getImageData(0, 0, a, s).data };
}
function cs(t) {
  const a = t.width ?? 320, s = t.height ?? 180, n = t.transitionBlend, i = zs(t.activeClip?.id, t.decodedFrames, n), o = i ? void 0 : za(t.activeClip, a, s);
  if (o) {
    const v = { graph: t.graph, sourceFrame: o, luts: da(t.luts) };
    return t.renderer?.renderFrame(v) ?? _a(v, t.capability);
  }
  if (!i)
    return {
      frame: Ea(a, s, [10, 14, 24, 255]),
      plan: As(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Pn,
      renderTimeMs: 0
    };
  const { source: u } = i, b = da(t.luts);
  if (n) {
    const v = i.from && !n.fadeFromBlack ? i.from : Ea(a, s, [10, 14, 24, 255]), p = i.to && !n.fadeToBlack ? i.to : Ea(a, s, [10, 14, 24, 255]), d = t.graph.nodes.find((h) => h.kind === "output"), f = d ? t.graph.edges.find((h) => h.toNodeId === d.id) : void 0;
    if (d && f) {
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
            position: { x: d.position.x - 120, y: d.position.y },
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
          ...t.graph.edges.filter((N) => N.id !== f.id),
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
            toNodeId: d.id,
            toPort: f.toPort
          }
        ]
      };
      return t.renderer ? t.renderer.renderFrame({
        graph: h,
        sourceFrame: v,
        secondarySources: { secondary: p },
        luts: b
      }) : _a(
        {
          graph: h,
          sourceFrame: v,
          secondarySources: { secondary: p },
          luts: b
        },
        t.capability
      );
    }
  }
  return t.renderer ? t.renderer.renderFrame({
    graph: t.graph,
    sourceFrame: u,
    luts: b
  }) : _a(
    {
      graph: t.graph,
      sourceFrame: u,
      luts: b
    },
    t.capability
  );
}
function Ls(t) {
  return t.tracks.find((a) => a.kind === "video")?.clips.filter((a) => a.enabled && (a.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(a.mediaRef.uri))) ?? [];
}
function Gn(t, a) {
  const [s, n] = r.useState();
  r.useEffect(() => {
    if (!a) {
      n(void 0);
      return;
    }
    let o = !0;
    const u = t.tracks.find((v) => v.kind === "video")?.clips.filter((v) => v.enabled) ?? [], b = /* @__PURE__ */ new Set();
    return Promise.all(u.map(async (v) => {
      if (v.mediaRef.kind === "missing") b.add(v.id);
      else try {
        await a(v.mediaRef.uri);
      } catch {
        b.add(v.id);
      }
    })).then(() => {
      o && n({ project: t, ids: b });
    }), () => {
      o = !1;
    };
  }, [t, a]);
  const i = t.tracks.find((o) => o.kind === "video")?.clips.filter((o) => o.enabled) ?? [];
  return {
    pending: !!a && s?.project !== t,
    empty: !i.length,
    missing: a && s?.project === t ? i.filter((o) => s.ids.has(o.id)) : Ls(t)
  };
}
const qn = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Va = null;
function Za(t, a = {}) {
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
function Xn(t, a, s) {
  const n = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, u = i.reduce(
    (f, h) => f + h.clips.length,
    0
  ), b = t.tracks.reduce((f, h) => f + h.clips.length, 0);
  if (a === "otio") {
    const f = us(t, "otio", s);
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
        { label: "Schema", value: `OTIO ${f.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = us(t, "fcpxml", s);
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
            committedClips: u,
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
        { label: "Committed Clips", value: String(u) },
        {
          label: "Excluded Take Tracks",
          value: String(o)
        }
      ]
    };
  }
  const v = Za(t, s.localRender), p = s.alphaMode ?? "none", d = s.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: v.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: d,
        alphaMode: p,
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
      { label: "Alpha", value: p }
    ]
  };
}
function ga(t, a, s = {}) {
  const n = s.provider !== void 0 ? s.provider : Va;
  if (!n)
    return Xn(t, a, s);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const f = n.serializeProjectToOtio(t, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), h = n.validateOtioDocument(f.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((N) => `${N.path}: ${N.message}`),
      warnings: f.warnings,
      metrics: [
        { label: "Tracks", value: String(h.summary.trackCount) },
        { label: "Clips", value: String(h.summary.clipCount) },
        { label: "Gaps", value: String(h.summary.gapCount) },
        { label: "Markers", value: String(h.summary.markerCount) }
      ]
    };
  }
  if (a === "fcpxml") {
    const f = n.exportProjectToFcpxml(t, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), h = n.validateFcpxmlDocument(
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
      validationValid: h.valid,
      validationIssues: h.issues.map((N) => `${N.path}: ${N.message}`),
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
  ), u = s.outputDir ?? ".work/renders";
  let b = s.overlayAssets;
  if (!b && s.captureOverlayAssets) {
    const f = s.captureOverlayAssets(t, o, { outputDir: u });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (b = f);
  }
  const v = b !== void 0 && Object.keys(b).length > 0, p = n.planFfmpegRender(t, o, {
    outputDir: u,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...v ? { commercialMotionOverlayMap: b } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), d = [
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
    content: d.join(`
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
async function Yn(t, a, s = {}) {
  if (a === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return ga(t, a, {
        ...s,
        captureOverlayAssets: void 0
      });
    const n = s.provider !== void 0 ? s.provider : Va, i = n ? n.createDefaultLocalRenderSpec(t, s.localRender) : Za(t, s.localRender), o = s.outputDir ?? ".work/renders", b = {
      ...await s.captureOverlayAssets(t, i, {
        outputDir: o,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return ga(t, a, {
      ...s,
      overlayAssets: b
    });
  }
  return ga(t, a, s);
}
function us(t, a, s = {}) {
  const n = s.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Ia.parse({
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
    return Ia.parse({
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
  const o = s.provider !== void 0 ? s.provider : Va, u = o ? o.createDefaultLocalRenderSpec(t, s.localRender) : Za(t, s.localRender);
  return Ia.parse({
    id: n,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: u,
    createdAt: i
  });
}
const qt = 0.25, Xt = 8, $a = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Jn(t, a) {
  const s = Na(t), n = Na(a);
  return s.num === n.num && s.den === n.den;
}
function La(t, a) {
  return Jn(t.rate, a) ? { value: t.value, rate: a } : Es(t, a, "nearest");
}
function xo(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const s = a.clips.find((n) => n.id === t.selectedClipId);
    if (s) return s;
  }
  return null;
}
function Ut(t, a) {
  return La(t.sourceRange.duration, a).value;
}
function Qn(t, a = 15) {
  const s = t.settings.fps, n = Math.max(1, Math.round(s));
  let i = n * a;
  for (const o of t.tracks)
    for (const u of o.clips) {
      const b = u.timelineStart.value + Ut(u, s);
      b > i && (i = b);
    }
  return Math.max(n, i);
}
function ms(t, a) {
  if (a === "in")
    return $a.find((n) => n > t + 1e-6) ?? Xt;
  for (let s = $a.length - 1; s >= 0; s--) {
    const n = $a[s];
    if (n < t - 1e-6)
      return n;
  }
  return qt;
}
function ei(t) {
  const a = t.settings.fps, s = [];
  for (const n of t.tracks)
    if (n.kind === "audio") {
      for (const i of n.markers)
        if (i.kind === "beat" && i.beat) {
          const o = La(i.time, a);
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
        const o = La(i.sourceRange.duration, a);
        for (const u of i.beatMarkers) {
          if (u.time.value < 0 || on(u.time, o) > 0) continue;
          const b = rn(i.timelineStart, u.time, a);
          b.value >= 0 && s.push({
            id: u.id,
            frame: b.value,
            time: b,
            isDownbeat: u.isDownbeat,
            strength: u.strength,
            barIndex: u.barIndex,
            beatIndex: u.beatIndex,
            trackId: n.id,
            clipId: i.id
          });
        }
      }
    }
  return s.sort((n, i) => n.frame !== i.frame ? n.frame - i.frame : n.isDownbeat !== i.isDownbeat ? n.isDownbeat ? -1 : 1 : n.strength !== i.strength ? i.strength - n.strength : n.id.localeCompare(i.id)), s;
}
function ti(t, a, s) {
  const n = Math.max(0, Math.floor(t)), i = Math.max(1, n), o = Math.max(1, Math.round(a)), u = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, b = Math.max(1, Math.round(o * u)), v = [4, 5, 3, 2].find(
    (h) => b >= h && b % h === 0
  ), p = v ?? (b >= 4 ? 4 : Math.max(1, b)), d = [];
  let f = -1;
  for (let h = 0; h <= n; h += b) {
    h !== f && (d.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: la(Rt(h, a)),
      isMajor: !0
    }), f = h);
    for (let N = 1; N < p; N += 1) {
      const w = v ? h + b / v * N : h + Math.round(b * N / p);
      w <= f || w >= h + b || w > n || (d.push({
        frame: w,
        pct: Math.min(100, w / i * 100),
        label: "",
        isMajor: !1
      }), f = w);
    }
  }
  return d;
}
function ai(t, a = 48) {
  let s = 2166136261;
  for (let o = 0; o < t.length; o++)
    s ^= t.charCodeAt(o), s = Math.imul(s, 16777619);
  const n = [], i = Math.max(8, a);
  for (let o = 0; o < i; o++) {
    s = Math.imul(s ^ o + 1, 1664525) + 1013904223;
    const u = (s >>> 0) % 1e3 / 1e3, b = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), v = 0.2 + (0.45 * u + 0.3 * b);
    n.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return n;
}
function vo(t) {
  return ln(t);
}
function go(t, a) {
  return dn(t, a);
}
const ps = Object.freeze([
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
]), No = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), yo = Object.freeze([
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
function jo(t, a = 120, s = 48e3) {
  const n = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), o = Math.round(n * s), u = new Float32Array(o), b = Math.round(60 / i * s), v = Math.round(0.025 * s);
  for (let p = 0; p < o; p += b) {
    const d = Math.min(o, p + v);
    for (let f = p; f < d; f += 1) {
      const h = 1 - (f - p) / v, N = (f - p) / s;
      u[f] = 0.85 * h * Math.sin(2 * Math.PI * 120 * N);
    }
  }
  return u;
}
const Bs = "ovs.workbench.layout.v1", Hs = 356, Vt = 304, si = 580, Ws = 312, Zt = 240, ni = 540, Us = 260, Fa = 168, ii = 52, ra = 8, Vs = 42, oi = 360, ri = 260, li = 300, Zs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function St(t, a, s) {
  const n = Math.max(a, s), i = Math.round(t);
  return Math.max(a, Math.min(n, i));
}
function Ks(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function di(t, a, s) {
  const n = (a ? ra : 0) + (s ? ra : 0), u = (a ? Vt : 0) + (s ? Zt : Vs) + n, b = Math.min(
    oi,
    Math.max(ri, t - u)
  );
  return t < 480 ? Math.min(b, Math.max(180, Math.floor(t * 0.45))) : b;
}
function Da(t, a, s, n) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(a) && a > 0 ? a : 900, u = n?.leftHubActive ?? !0, b = n?.rightDrawerOpen ?? !0, v = (u ? ra : 0) + (b ? ra : 0), p = di(
    i,
    u,
    b
  ), d = Math.max(
    180,
    Math.min(si, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(ni, Math.floor(i * 0.4))
  );
  let h, N, w, M, L, B;
  if (u && b) {
    const Y = Math.max(
      0,
      Math.floor(i - v - p)
    ), V = Math.min(Vt, d), E = Math.min(Zt, f);
    h = St(s.leftHubWidth, V, d), N = St(
      s.rightDrawerWidth,
      E,
      f
    );
    let C = h + N - Y;
    if (C > 0) {
      const X = Math.max(0, N - E), Z = Math.min(C, X);
      N -= Z, C -= Z;
    }
    if (C > 0) {
      const X = Math.max(0, h - V), Z = Math.min(C, X);
      h -= Z, C -= Z;
    }
    if (C > 0) {
      const X = Math.min(C, Math.max(0, N - 160));
      N -= X, C -= X;
    }
    if (C > 0) {
      const X = Math.min(C, Math.max(0, h - 180));
      h -= X, C -= X;
    }
    if (C > 0) {
      const X = Math.min(C, N);
      N -= X, C -= X, h = Math.max(0, h - C);
    }
    const q = Math.max(
      0,
      Math.floor(i - N - v - p)
    ), te = Math.max(
      0,
      Math.floor(i - h - v - p)
    );
    M = Math.max(h, Math.min(d, q)), w = Math.min(Vt, M), B = Math.max(N, Math.min(f, te)), L = Math.min(Zt, B);
  } else if (u) {
    const Y = Math.max(
      0,
      Math.floor(
        i - Vs - v - p
      )
    );
    M = Math.max(
      Math.min(Vt, Y),
      Math.min(d, Y)
    ), w = Math.min(Vt, M), h = St(s.leftHubWidth, w, M), B = f, L = Math.min(Zt, B), N = St(s.rightDrawerWidth, L, B);
  } else if (b) {
    const Y = Math.max(
      0,
      Math.floor(i - v - p)
    );
    B = Math.max(
      Math.min(Zt, Y),
      Math.min(f, Y)
    ), L = Math.min(Zt, B), N = St(s.rightDrawerWidth, L, B), M = d, w = Math.min(Vt, M), h = St(s.leftHubWidth, w, M);
  } else
    M = d, w = Math.min(Vt, M), h = St(s.leftHubWidth, w, M), B = f, L = Math.min(Zt, B), N = St(s.rightDrawerWidth, L, B);
  const G = ii + ra, D = Math.max(
    0,
    Math.floor(o - G - Fa)
  ), P = Math.min(
    li,
    D
  ), _ = Math.max(
    Fa,
    Math.floor(o - G - P)
  ), R = Math.min(Fa, _), A = St(
    s.timelineHeight,
    R,
    _
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: N,
    timelineHeight: A,
    bounds: {
      leftMin: w,
      leftMax: M,
      rightMin: L,
      rightMax: B,
      timelineMin: R,
      timelineMax: _
    }
  };
}
function ci() {
  const t = {
    leftHubWidth: Hs,
    rightDrawerWidth: Ws,
    timelineHeight: Us,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(Bs);
    if (!a) return t;
    const s = JSON.parse(a);
    if (!s || typeof s != "object") return t;
    const n = s, i = typeof n.leftHubWidth == "number" && Number.isFinite(n.leftHubWidth) && n.leftHubWidth > 0 ? Math.round(n.leftHubWidth) : t.leftHubWidth, o = typeof n.rightDrawerWidth == "number" && Number.isFinite(n.rightDrawerWidth) && n.rightDrawerWidth > 0 ? Math.round(n.rightDrawerWidth) : t.rightDrawerWidth, u = typeof n.timelineHeight == "number" && Number.isFinite(n.timelineHeight) && n.timelineHeight > 0 ? Math.round(n.timelineHeight) : t.timelineHeight, b = Ks(n.trackDensity) ? n.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: u,
      trackDensity: b
    };
  } catch {
    return t;
  }
}
function ui(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Bs,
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
function hs() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function ko(t, a) {
  const s = a?.leftHubActive ?? !0, n = a?.rightDrawerOpen ?? !0, [i, o] = r.useState(
    () => ci()
  ), [u, b] = r.useState(() => hs()), [v, p] = r.useState("none"), [d, f] = r.useState(!1);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const J = t.current?.getBoundingClientRect(), ae = hs(), Q = J && Number.isFinite(J.width) && J.width > 0 ? Math.round(J.width) : ae.width, ue = J && Number.isFinite(J.height) && J.height > 0 ? Math.round(J.height) : ae.height;
      b(
        (be) => be.width === Q && be.height === ue ? be : { width: Q, height: ue }
      );
    };
    Z(), window.addEventListener("resize", Z);
    let U = null;
    return typeof ResizeObserver < "u" && t.current && (U = new ResizeObserver((K) => {
      const J = K[0];
      if (!J) return;
      const { width: ae, height: Q } = J.contentRect;
      if (ae > 0 && Q > 0) {
        const ue = Math.round(ae), be = Math.round(Q);
        b(
          (S) => S.width === ue && S.height === be ? S : { width: ue, height: be }
        );
      }
    }), U.observe(t.current)), () => {
      window.removeEventListener("resize", Z), U?.disconnect();
    };
  }, [t]);
  const h = r.useMemo(
    () => Da(
      u.width,
      u.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: n }
    ),
    [
      u.width,
      u.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      s,
      n
    ]
  ), { bounds: N, leftHubWidth: w, rightDrawerWidth: M, timelineHeight: L } = h, B = i.trackDensity, G = Zs[B], D = r.useCallback(
    (Z) => {
      o((U) => {
        const K = Z(U);
        return ui(K), K;
      });
    },
    []
  ), P = r.useCallback(
    (Z) => {
      Number.isFinite(Z) && D((U) => {
        const K = Da(
          u.width,
          u.height,
          {
            leftHubWidth: U.leftHubWidth,
            rightDrawerWidth: U.rightDrawerWidth,
            timelineHeight: U.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), J = St(
          Z,
          K.bounds.leftMin,
          K.bounds.leftMax
        ), ae = s && n && U.rightDrawerWidth > K.rightDrawerWidth ? K.rightDrawerWidth : U.rightDrawerWidth;
        return U.leftHubWidth === J && U.rightDrawerWidth === ae ? U : { ...U, leftHubWidth: J, rightDrawerWidth: ae };
      });
    },
    [u.width, u.height, s, n, D]
  ), _ = r.useCallback(() => {
    P(Hs);
  }, [P]), R = r.useCallback(
    (Z) => {
      Number.isFinite(Z) && D((U) => {
        const K = Da(
          u.width,
          u.height,
          {
            leftHubWidth: U.leftHubWidth,
            rightDrawerWidth: U.rightDrawerWidth,
            timelineHeight: U.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: n }
        ), J = St(
          Z,
          K.bounds.rightMin,
          K.bounds.rightMax
        ), ae = s && n && U.leftHubWidth > K.leftHubWidth ? K.leftHubWidth : U.leftHubWidth;
        return U.rightDrawerWidth === J && U.leftHubWidth === ae ? U : { ...U, leftHubWidth: ae, rightDrawerWidth: J };
      });
    },
    [u.width, u.height, s, n, D]
  ), A = r.useCallback(() => {
    R(Ws);
  }, [R]), Y = r.useCallback(
    (Z) => {
      if (!Number.isFinite(Z)) return;
      const U = St(
        Z,
        N.timelineMin,
        N.timelineMax
      );
      D(
        (K) => K.timelineHeight === U ? K : { ...K, timelineHeight: U }
      );
    },
    [N.timelineMin, N.timelineMax, D]
  ), V = r.useCallback(() => {
    const Z = St(
      Us,
      N.timelineMin,
      N.timelineMax
    );
    D((U) => ({ ...U, timelineHeight: Z }));
  }, [N.timelineMin, N.timelineMax, D]), E = r.useCallback(
    (Z) => {
      Ks(Z) && D(
        (U) => U.trackDensity === Z ? U : { ...U, trackDensity: Z }
      );
    },
    [D]
  ), C = r.useCallback(() => {
    p((Z) => Z === "preview" ? "none" : "preview");
  }, []), q = r.useCallback(() => {
    p((Z) => Z === "timeline" ? "none" : "timeline");
  }, []), te = r.useCallback(() => {
    p("none");
  }, []), X = r.useMemo(
    () => ({
      "--aio-left-hub-width": `${w}px`,
      "--aio-right-drawer-width": `${M}px`,
      "--aio-timeline-height": `${L}px`,
      "--aio-track-row-height": `${G}px`
    }),
    [w, M, L, G]
  );
  return {
    leftHubWidth: w,
    rightDrawerWidth: M,
    timelineHeight: L,
    trackDensity: B,
    trackRowHeight: G,
    bounds: N,
    expandedZone: v,
    isResizing: d,
    layoutStyle: X,
    setLeftHubWidth: P,
    resetLeftHubWidth: _,
    setRightDrawerWidth: R,
    resetRightDrawerWidth: A,
    setTimelineHeight: Y,
    resetTimelineHeight: V,
    setTrackDensity: E,
    toggleExpandPreview: C,
    toggleExpandTimeline: q,
    restoreExpandedZone: te,
    setIsResizing: f
  };
}
const mi = 16;
function Co({
  testId: t,
  orientation: a,
  ariaLabel: s,
  value: n,
  min: i,
  max: o,
  reverseDelta: u = !1,
  stepPx: b = mi,
  title: v,
  onResizeStart: p,
  onResize: d,
  onResizeEnd: f,
  onReset: h
}) {
  const [N, w] = r.useState(!1), M = r.useRef(null), L = r.useRef(null), B = r.useRef({
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: f
  });
  B.current = {
    min: i,
    max: o,
    reverseDelta: u,
    orientation: a,
    onResize: d,
    onResizeEnd: f
  };
  const G = r.useCallback(() => {
    const _ = M.current;
    if (_) {
      if (M.current = null, L.current = null, _.cleanup(), _.captureElement && typeof _.captureElement.releasePointerCapture == "function")
        try {
          _.captureElement.releasePointerCapture(_.pointerId);
        } catch {
        }
      w(!1), B.current.onResizeEnd?.();
    }
  }, []);
  r.useEffect(() => () => {
    G();
  }, [G]);
  const D = (_) => {
    if (typeof _.button == "number" && _.button !== 0) return;
    _.preventDefault(), _.stopPropagation(), G();
    const R = _.currentTarget, A = _.pointerId;
    if (L.current = A, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(A);
      } catch {
      }
    const Y = a === "vertical" ? _.clientX : _.clientY, V = n, E = (q) => {
      const te = q;
      if (L.current !== null && typeof te.pointerId == "number" && te.pointerId !== L.current)
        return;
      const X = B.current, Z = X.orientation === "vertical" ? te.clientX : te.clientY;
      if (!Number.isFinite(Z)) return;
      const U = Z - Y, K = X.reverseDelta ? -U : U, J = Math.max(
        X.min,
        Math.min(Math.max(X.min, X.max), Math.round(V + K))
      );
      X.onResize(J);
    }, C = (q) => {
      q.type !== "blur" && L.current !== null && typeof q.pointerId == "number" && q.pointerId !== L.current || G();
    };
    typeof window < "u" && (window.addEventListener("pointermove", E), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C), window.addEventListener("blur", C)), M.current = {
      startPos: Y,
      startValue: V,
      pointerId: _.pointerId,
      captureElement: R,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), window.removeEventListener("blur", C));
      }
    }, w(!0), p?.();
  }, P = (_) => {
    let R = 0;
    if (a === "vertical" ? _.key === "ArrowRight" ? R = 1 : _.key === "ArrowLeft" && (R = -1) : _.key === "ArrowDown" ? R = 1 : _.key === "ArrowUp" && (R = -1), R === 0) return;
    _.preventDefault();
    const A = (u ? -R : R) * b, Y = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(n + A))
    );
    d(Y);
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
      title: v ?? s,
      "data-testid": t,
      "data-dragging": N ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${N ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: D,
      onKeyDown: P,
      onDoubleClick: (_) => {
        _.preventDefault(), _.stopPropagation(), h();
      }
    }
  );
}
function pi(t, a) {
  const s = a?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function hi(t, a, s, n, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const u = s?.liveSyncPhase;
  return u === "bots_active" || n > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(n, s?.connectedBotNames.length ?? 0)} live` : u === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : u === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function bi(t, a) {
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
function wo({
  projectName: t,
  locale: a,
  carrierMode: s = "desktop-standalone",
  linkedGroupLabel: n = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: u = !1,
  orcaConnection: b,
  orcaHostProbe: v,
  activeBotCount: p,
  pendingProposalCount: d,
  pendingNeedsMeCount: f = 0,
  githubBinding: h,
  orcaPopoverOpen: N,
  githubPopoverOpen: w,
  systemPopoverOpen: M,
  onRenameProject: L,
  onToggleOrcaPopover: B,
  onToggleGitHubPopover: G,
  onToggleSplitCompare: D,
  onTogglePluginProposals: P,
  onOpenExportModal: _,
  onToggleLocale: R,
  onToggleSystemPopover: A
}) {
  const [Y, V] = r.useState(!1), [E, C] = r.useState(t), q = () => {
    V(!1);
    const K = E.trim();
    K && K !== t ? L(K) : C(t);
  }, te = pi(v, b), X = hi(
    a,
    v,
    b,
    p,
    d,
    f
  ), Z = bi(a, h), U = d + f;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": s,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          Y ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: E,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (K) => C(K.target.value),
              onBlur: q,
              onKeyDown: (K) => {
                K.key === "Enter" && q(), K.key === "Escape" && (C(t), V(!1));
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
                C(t), V(!0);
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${te}`, "aria-hidden": "true" }),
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
              className: `aio-pill-btn ${u ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": u,
              "aria-haspopup": "dialog",
              onClick: P,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${U})` : `Proposals / Needs Me (${U})` })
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
              onClick: D,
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
              className: `aio-icon-btn ${M ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": M,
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
              className: `aio-pill-btn ${N ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": N,
              "aria-haspopup": "dialog",
              onClick: B,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${te}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: X })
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
              onClick: G,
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
              onClick: R,
              children: a === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${M ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": a === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": M,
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
const fi = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function xi(t, a, s) {
  const n = s?.x ?? 0.5, i = s?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return {
      x: Math.round(360 + a * 110 + n * 80),
      y: Math.round(555 + i * 24)
    };
  const o = fi[t] ?? { x: 480 + a * 90, y: 260 };
  return {
    x: Math.round(o.x + (n - 0.5) * 90),
    y: Math.round(o.y + (i - 0.5) * 40)
  };
}
function vi(t, a, s) {
  if (t && typeof t.querySelector == "function") {
    const n = a.targetAnchor.replace(/"/g, '\\"'), i = t.querySelector(
      `[data-ovs-target="${n}"]`
    );
    if (i) {
      const o = t.getBoundingClientRect(), u = i.getBoundingClientRect();
      if (u.width > 0 && u.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, v = a.relativeOffset?.y ?? 0.5, p = u.left - o.left + u.width * b, d = u.top - o.top + u.height * v, f = Math.max(24, o.width - 320), h = Math.max(24, o.height - 68);
        return {
          x: Math.round(Math.max(12, Math.min(f, p))),
          y: Math.round(Math.max(12, Math.min(h, d)))
        };
      }
    }
  }
  return xi(a.targetAnchor, s, a.relativeOffset);
}
function Gs(t, a) {
  const s = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const n = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - s <= n;
}
function So({
  presence: t,
  containerRef: a,
  hidden: s = !1,
  nowMs: n
}) {
  const [i, o] = r.useState(
    () => n ?? Date.now()
  ), [u, b] = r.useState(0), v = n ?? i;
  r.useEffect(() => {
    if (n !== void 0 || t.length === 0) return;
    o(Date.now());
    const d = setInterval(() => {
      o(Date.now());
    }, 1e3);
    return () => clearInterval(d);
  }, [n, t]), r.useEffect(() => {
    if (typeof window > "u") return;
    const d = () => b((h) => h + 1);
    window.addEventListener("resize", d);
    const f = typeof requestAnimationFrame == "function" ? requestAnimationFrame(d) : null;
    return () => {
      window.removeEventListener("resize", d), f !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(f);
    };
  }, [t, s]);
  const p = r.useMemo(
    () => t.filter((d) => Gs(d, v)).map((d, f) => ({
      bot: d,
      point: vi(a?.current, d, f)
    })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, v, a, u]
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
      children: p.map(({ bot: d, point: f }) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${d.status}`,
          "data-testid": `bot-cursor-${d.botId}`,
          "data-bot-role": d.role,
          "data-target-anchor": d.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${f.x}px, ${f.y}px, 0)`,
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
                    fill: d.colorHex,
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
                  background: d.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: d.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: d.actionBubbleZh })
                ]
              }
            )
          ]
        },
        d.botId
      ))
    }
  );
}
const gi = 8, na = 0.05, Ni = 184;
function bs(t) {
  let a = !0, s = !1;
  const n = () => {
    s || (s = !0, t.onEndTransaction?.());
  }, i = (v) => {
    a && t.onMove(v);
  }, o = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", b), t.windowTarget.removeEventListener("pointercancel", u), t.windowTarget.removeEventListener("blur", u), t.windowTarget.removeEventListener("lostpointercapture", u), t.captureTarget?.removeEventListener("lostpointercapture", u);
  }, u = () => {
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
      } catch (v) {
        t.onCommitError?.(v);
      } finally {
        n();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", b), t.windowTarget.addEventListener("pointercancel", u), t.windowTarget.addEventListener("blur", u), t.windowTarget.addEventListener("lostpointercapture", u), t.captureTarget?.addEventListener("lostpointercapture", u), {
    isActive: () => a,
    dispose: () => {
      u();
    }
  };
}
function yi() {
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
function ji(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function ki(t, a) {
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
      const u = `V${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? o === 1 ? "V1 主画面" : `${u} 叠加画面` : `${u} Video`
      });
    } else if (i.kind === "take-candidates") {
      const u = `T${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 候选镜头` : `${u} Takes`
      });
    } else if (i.kind === "audio") {
      const u = `A${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? o === 1 ? i.markers.some((b) => b.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${u} 辅助音频` : `${u} Audio`
      });
    } else {
      const u = `S${o}`;
      n.set(i.id, {
        anchor: `track:${u}`,
        code: u,
        shortLabel: a === "zh-CN" ? `${u} 字幕` : `${u} Captions`
      });
    }
  }
  return n;
}
function Ci(t) {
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
function wi(t, a) {
  const s = Math.max(1, Ut(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + s;
  if (t.mediaRef.availableRange) {
    const u = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, u);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function Si(t, a) {
  const s = t >= 0 ? "+" : "", n = (t / Math.max(1, a)).toFixed(2);
  return `${s}${t}f / ${s}${n}s`;
}
function fs(t) {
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
function Io({
  onImportMedia: t,
  importingMedia: a,
  locale: s,
  project: n,
  tracks: i,
  playhead: o,
  selectedClipId: u,
  botPresence: b,
  botActions: v,
  canUndo: p = !1,
  canRedo: d = !1,
  lastTimelineError: f = null,
  nowMs: h,
  onSelectClip: N,
  onScrubPlayhead: w,
  onSplitAtPlayhead: M,
  onSplitClipAtFrame: L,
  onMoveClip: B,
  onTrimClip: G,
  onRippleDeleteClip: D,
  onCloseTrackGaps: P,
  onSnapCutsToBeats: _,
  onToggleTrackSolo: R,
  onToggleTrackMute: A,
  onToggleTrackLock: Y,
  onAddVideoTrack: V,
  onAddAudioTrack: E,
  onInsertMediaClip: C,
  onUpsertSubtitleCue: q,
  onUndo: te,
  onRedo: X,
  onBeginTimelineTransaction: Z,
  onEndTimelineTransaction: U,
  trackDensity: K,
  onChangeTrackDensity: J,
  isExpanded: ae = !1,
  onToggleExpand: Q
}) {
  const [ue, be] = r.useState("select"), [S, He] = r.useState(!0), [T, ye] = r.useState(1), [me, $e] = r.useState("standard"), We = K ?? me, Ke = r.useCallback(
    (c) => {
      J ? J(c) : $e(c);
    },
    [J]
  ), Ge = r.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const F = Math.max(qt, Math.min(Xt, c)), $ = Math.round(F / na) * na, W = Math.max(qt, Math.min(Xt, $));
    return Number(W.toFixed(2));
  }, []), [Ue, Xe] = r.useState(!1), [Fe, De] = r.useState(null), [ve, Ve] = r.useState(
    null
  ), [he, Ce] = r.useState(null), [H, de] = r.useState(null), [Se, qe] = r.useState(null), [tt, bt] = r.useState(
    () => h ?? Date.now()
  ), it = r.useRef(null), mt = r.useRef(null), ct = r.useRef(null), Me = r.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Ye = r.useRef(null), Ee = r.useRef(null), ze = r.useRef(null);
  ze.current = he;
  const pe = r.useRef(null);
  pe.current = H;
  const y = r.useRef(
    yi()
  ), oe = r.useRef(null), re = r.useRef(null), xe = h ?? tt;
  r.useEffect(() => {
    if (h !== void 0 || b.length === 0) return;
    bt(Date.now());
    const c = setInterval(() => {
      bt(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [h, b]), r.useEffect(() => () => {
    oe.current?.dispose(), oe.current = null, Ye.current && clearTimeout(Ye.current), Ee.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Ee.current);
  }, []);
  const Be = r.useCallback((c) => {
    qe(c), Ye.current && clearTimeout(Ye.current), Ye.current = setTimeout(() => {
      qe(null);
    }, 3200);
  }, []);
  r.useEffect(() => {
    if (!f) {
      re.current = null;
      return;
    }
    f !== re.current && (re.current = f, Be(f));
  }, [f, Be]);
  const le = n.settings.fps, at = Qn(n, 15), je = T < 1 ? Math.max(at, Math.round(at / T)) : at, ft = r.useMemo(
    () => i.reduce((c, F) => c + F.clips.length, 0),
    [i]
  ) === 0, xt = r.useMemo(
    () => ki(i, s),
    [i, s]
  ), ot = r.useMemo(() => ei(n), [n]), Ze = r.useMemo(
    () => ot.filter((c) => c.isDownbeat).map((c) => c.frame),
    [ot]
  ), Ae = r.useMemo(
    () => cn(n),
    [n]
  ), Ie = r.useMemo(
    () => ti(je, le, T),
    [je, le, T]
  ), pt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, je) * 100)
  );
  Me.current = { zoom: T, displayTotalFrames: je, playheadPct: pt };
  const rt = r.useCallback(
    (c, F) => {
      const $ = c.getBoundingClientRect(), W = it.current?.getBoundingClientRect() ?? null, ne = c.scrollLeft, ie = c.clientWidth > 0 ? c.clientWidth : $.width, I = W && W.width > 0 ? Math.max(0, W.left - $.left + ne) : Ni, Ne = W && W.width > 0 ? W.width : c.scrollWidth > I ? c.scrollWidth - I : ie > I ? Math.max(
        1,
        (F > 1 ? ie * F : ie) - I
      ) : 0, Re = c.scrollWidth > ie ? c.scrollWidth - ie : F > 1 && ie > 0 ? Math.max(0, Math.round(ie * F) - ie) : 0;
      return {
        scrollRect: $,
        rulerRect: W,
        oldScrollLeft: ne,
        viewportWidth: ie,
        gutterWidth: I,
        trackWidth: Ne,
        maxScrollLeft: Re
      };
    },
    []
  ), st = r.useCallback(
    (c) => {
      const F = mt.current;
      if (!F) return;
      const $ = Me.current, W = rt(F, $.zoom);
      if (W.trackWidth <= 0) return;
      let ne;
      if (typeof c == "number" && Number.isFinite(c))
        ne = c;
      else {
        const Re = W.scrollRect.left + W.gutterWidth - W.oldScrollLeft + $.playheadPct / 100 * W.trackWidth, ht = W.scrollRect.left + W.gutterWidth, jt = W.scrollRect.left + W.viewportWidth;
        Re >= ht && Re <= jt ? ne = Re : ne = ht + Math.max(0, jt - ht) / 2;
      }
      const ie = ne - W.scrollRect.left - W.gutterWidth, Ne = (W.oldScrollLeft + ie) / W.trackWidth * Math.max(1, $.displayTotalFrames);
      ct.current = {
        anchorFrame: Ne,
        anchorViewportOffset: ie,
        gutterWidth: W.gutterWidth
      };
    },
    [rt]
  ), Qe = r.useCallback(
    (c, F) => {
      ct.current || st(F), ye(($) => {
        const W = typeof c == "function" ? c($) : c;
        return Ge(W);
      });
    },
    [st, Ge]
  );
  r.useLayoutEffect(() => {
    const c = ct.current;
    if (!c) return;
    ct.current = null;
    const F = mt.current;
    if (!F) return;
    const $ = rt(F, T);
    if ($.trackWidth <= 0) return;
    const ne = c.anchorFrame / Math.max(1, je) * $.trackWidth - c.anchorViewportOffset, ie = Math.max(
      0,
      Math.min($.maxScrollLeft, Math.round(ne))
    );
    F.scrollLeft = ie;
  }, [T, je, rt]), r.useEffect(() => {
    const c = mt.current;
    if (!c) return;
    const F = ($) => {
      if (!($.ctrlKey || $.metaKey)) return;
      $.preventDefault();
      const W = $.deltaY < 0, ne = W ? 1.2 : 1 / 1.2;
      Qe((ie) => {
        let I = Ge(ie * ne);
        return W && I <= ie && ie < Xt ? I = Ge(ie + na) : !W && I >= ie && ie > qt && (I = Ge(ie - na)), I;
      }, $.clientX);
    };
    return c.addEventListener("wheel", F, { passive: !1 }), () => {
      c.removeEventListener("wheel", F);
    };
  }, [Ge, Qe]);
  const ut = r.useCallback(
    (c) => {
      const F = c && c > 0 ? c : it.current?.getBoundingClientRect().width || 960, $ = Math.max(1, je / Math.max(1, le));
      return Math.max(10, F / $);
    },
    [je, le]
  ), gt = r.useCallback(
    (c) => {
      const F = [];
      for (const $ of i)
        for (const W of $.clips) {
          if (c && W.id === c) continue;
          const ne = W.timelineStart.value, ie = ne + Ut(W, le);
          F.push(ne, ie);
        }
      return F;
    },
    [i, le]
  ), et = r.useCallback(
    (c, F) => un({
      rawFrame: c,
      snappingEnabled: S,
      snapTolerancePx: gi,
      zoomPxPerSec: ut(F?.laneWidthPx),
      fps: le,
      playheadFrame: F?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: gt(F?.excludeClipId),
      downbeatFrames: Ze
    }),
    [
      S,
      ut,
      le,
      o.value,
      gt,
      Ze
    ]
  ), lt = r.useCallback(
    (c) => c ? i.find((F) => F.clips.some(($) => $.id === c)) ?? null : null,
    [i]
  ), Oe = r.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const $ = xt.get(c.id)?.shortLabel ?? c.name;
      return Be(
        s === "zh-CN" ? `「${$}」轨道已锁定，请先解锁后再编辑` : `Track "${$}" is locked. Unlock it before editing.`
      ), !0;
    },
    [xt, Be, s]
  ), x = r.useCallback(() => {
    if (!u) return;
    const c = lt(u);
    Oe(c) || M(u);
  }, [u, lt, Oe, M]), z = r.useCallback(() => {
    if (!u || !D) return;
    const c = lt(u);
    Oe(c) || (D(u), Be(
      s === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    u,
    D,
    lt,
    Oe,
    Be,
    s
  ]), j = r.useCallback(() => {
    const c = lt(u), F = c && c.kind === "video" ? c : i.find(($) => $.kind === "video") ?? i[0];
    F && (Oe(F) || P(F.id));
  }, [u, lt, i, Oe, P]);
  r.useEffect(() => {
    if (typeof window > "u") return;
    const c = (F) => {
      if (ji(F.target)) return;
      const $ = F.key.toLowerCase();
      if ((F.metaKey || F.ctrlKey) && $ === "b") {
        F.preventDefault(), x();
        return;
      }
      if (!(F.metaKey || F.ctrlKey || F.altKey)) {
        if (F.shiftKey && $ === "z") {
          F.preventDefault(), ye(1);
          return;
        }
        if ($ === "a" || $ === "v") {
          F.preventDefault(), be("select"), De(null);
          return;
        }
        if ($ === "b") {
          F.preventDefault(), be("blade");
          return;
        }
        if ($ === "n") {
          F.preventDefault(), He((W) => !W);
          return;
        }
        (F.key === "Delete" || F.key === "Backspace") && u && D && (F.preventDefault(), z());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    x,
    z,
    u,
    D
  ]);
  const ee = r.useCallback(
    (c, F) => {
      const $ = Math.max(1, F.width), W = Math.min(1, Math.max(0, (c - F.left) / $)), ne = Math.min(at, Math.round(W * je)), ie = et(ne, {
        excludePlayhead: !0,
        laneWidthPx: $
      });
      Ve(ie.guideFrame), w(Rt(ie.frame, le));
    },
    [at, je, et, w, le]
  ), m = (c) => {
    if (c.button !== 0) return;
    const F = it.current;
    if (!F) return;
    c.preventDefault(), oe.current?.dispose(), oe.current = null;
    let $ = null;
    const W = () => {
      Ee.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Ee.current), Ee.current = null), $ = null;
    }, ne = () => {
      Ee.current = null, !($ === null || !it.current) && (ee($, it.current.getBoundingClientRect()), $ = null);
    }, ie = bs({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: Z,
      onEndTransaction: () => {
        oe.current = null, U?.();
      },
      onMove: (I) => {
        $ = I.clientX, typeof requestAnimationFrame == "function" ? Ee.current === null && (Ee.current = requestAnimationFrame(ne)) : ne();
      },
      onCommit: () => {
        const I = $;
        W(), I !== null && it.current && ee(I, it.current.getBoundingClientRect()), Ve(null);
      },
      onAbort: () => {
        W(), Ve(null);
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", I);
      }
    });
    oe.current = ie;
    try {
      const I = F.getBoundingClientRect();
      ee(c.clientX, I);
    } catch (I) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", I), ie.dispose();
    }
  }, g = (c, F, $, W) => {
    if (c.button !== 0 || ue === "blade" && F === "move" || (c.stopPropagation(), Oe($))) return;
    oe.current?.dispose(), oe.current = null;
    const ie = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), I = Math.max(1, ie?.width ?? 960), Ne = W.timelineStart.value, Re = Math.max(1, Ut(W, le)), ht = Ne + Re, jt = Math.max(0, W.sourceRange.startTime.value), Pt = wi(W, le);
    let Ct = 0, fe;
    if ($.kind === "video" || $.kind === "subtitle")
      for (const we of $.clips) {
        if (we.id === W.id) continue;
        const ce = we.timelineStart.value, Ft = ce + Ut(we, le);
        Ft <= Ne && Ft > Ct && (Ct = Ft), ce >= ht && (fe === void 0 || ce < fe) && (fe = ce);
      }
    N(W.id);
    const _e = {
      kind: F,
      clipId: W.id,
      sourceTrackId: $.id,
      sourceTrackKind: $.kind,
      startClientX: c.clientX,
      origStartFrame: Ne,
      origDurationFrames: Re,
      origSourceInFrame: jt,
      mediaDurationFrames: Pt,
      minNeighborStartFrame: Ct,
      maxNeighborEndFrame: fe,
      laneWidthPx: I,
      currentStartFrame: Ne,
      currentDurationFrames: Re,
      targetTrackId: $.id,
      targetTrackKind: $.kind,
      deltaFrames: 0
    };
    Ce(_e), ze.current = _e;
    const Pe = (we) => {
      const ce = ze.current;
      if (!ce) return;
      const Ft = we.clientX - ce.startClientX, Kt = Math.round(Ft / ce.laneWidthPx * je);
      if (ce.kind === "move") {
        const zt = Math.max(0, ce.origStartFrame + Kt), It = et(zt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        });
        Ve(It.guideFrame);
        let wt = ce.targetTrackId, Mt = ce.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ka = document.elementsFromPoint(
            we.clientX,
            we.clientY
          );
          for (const Ca of ka) {
            const ea = Ca.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ea) {
              const ta = i.find((aa) => aa.id === ea);
              ta && (wt = ta.id, Mt = ta.kind);
              break;
            }
          }
        }
        const Wt = {
          ...ce,
          currentStartFrame: It.frame,
          targetTrackId: wt,
          targetTrackKind: Mt,
          deltaFrames: It.frame - ce.origStartFrame
        };
        ze.current = Wt, Ce(Wt);
      } else if (ce.kind === "trim-in") {
        const zt = ce.origStartFrame + Kt, It = et(zt, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), wt = es({
          edge: "in",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: ce.origStartFrame + ce.origDurationFrames,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: It.frame,
          fps: le,
          minStartFrame: ce.minNeighborStartFrame
        });
        Ve(It.snapped ? wt.clampedFrame : null);
        const Mt = {
          ...ce,
          currentStartFrame: wt.nextStartFrame,
          currentDurationFrames: wt.nextEndFrame - wt.nextStartFrame,
          deltaFrames: wt.nextStartFrame - ce.origStartFrame
        };
        ze.current = Mt, Ce(Mt);
      } else {
        const zt = ce.origStartFrame + ce.origDurationFrames, It = zt + Kt, wt = et(It, {
          excludeClipId: ce.clipId,
          laneWidthPx: ce.laneWidthPx
        }), Mt = es({
          edge: "out",
          currentStartFrame: ce.origStartFrame,
          currentEndFrame: zt,
          currentSourceInFrame: ce.origSourceInFrame,
          currentSourceOutFrame: ce.origSourceInFrame + ce.origDurationFrames,
          mediaDurationFrames: ce.mediaDurationFrames,
          requestedFrame: wt.frame,
          fps: le,
          maxEndFrame: ce.maxNeighborEndFrame
        });
        Ve(wt.snapped ? Mt.clampedFrame : null);
        const Wt = {
          ...ce,
          currentDurationFrames: Mt.nextEndFrame - Mt.nextStartFrame,
          deltaFrames: Mt.nextEndFrame - zt
        };
        ze.current = Wt, Ce(Wt);
      }
    }, kt = bs({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: Z,
      onEndTransaction: () => {
        oe.current = null, U?.();
      },
      onMove: Pe,
      onAbort: () => {
        ze.current = null, Ce(null), Ve(null);
      },
      onCommit: () => {
        const we = ze.current;
        if (ze.current = null, Ce(null), Ve(null), !!we)
          if (we.kind === "move") {
            const ce = i.find(
              (Ft) => Ft.id === we.targetTrackId
            );
            ce && ce.kind !== we.sourceTrackKind ? Be(
              s === "zh-CN" ? `「${fs(we.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${we.sourceTrackKind} clip onto ${ce.kind} track`
            ) : ce && ce.locked ? Oe(ce) : B && (we.currentStartFrame !== we.origStartFrame || we.targetTrackId !== we.sourceTrackId) && B(
              we.clipId,
              we.targetTrackId,
              Rt(we.currentStartFrame, le)
            );
          } else we.kind === "trim-in" && G ? we.deltaFrames !== 0 && G(
            we.clipId,
            "in",
            Rt(we.deltaFrames, le)
          ) : we.kind === "trim-out" && G && we.deltaFrames !== 0 && G(
            we.clipId,
            "out",
            Rt(we.deltaFrames, le)
          );
      },
      onCommitError: (we) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", we), Be(
          s === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    oe.current = kt;
  }, O = (c, F) => {
    const $ = F.timelineStart.value, W = Math.max(1, Ut(F, le)), ne = $ + W, I = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let Ne;
    if (I && I.width > 0) {
      const jt = Math.min(
        1,
        Math.max(0, (c.clientX - I.left) / I.width)
      );
      Ne = Math.round(jt * je);
    } else
      Ne = Math.round($ + W / 2);
    const Re = et(Ne, {
      excludeClipId: F.id,
      laneWidthPx: I?.width
    }), ht = Qa(le);
    return W >= ht * 2 ? Math.min(ne - ht, Math.max($ + ht, Re.frame)) : Math.min(ne - 1, Math.max($ + 1, Re.frame));
  }, ge = (c, F, $) => {
    if (ue === "blade") {
      if (c.stopPropagation(), Oe(F)) return;
      const W = $.timelineStart.value, ne = Math.max(1, Ut($, le)), ie = W + ne, I = Qa(le), Ne = Fe && Fe.clipId === $.id ? Fe.frame : O(c, $);
      if (ne < I * 2 || Ne - W < I || ie - Ne < I) {
        Be(
          s === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${I} 帧` : `Cannot split: both resulting segments must be at least ${I} frames`
        ), De(null);
        return;
      }
      L ? L($.id, Ne) : (w(Rt(Ne, le)), M($.id)), De(null);
      return;
    }
    N($.id);
  }, nt = (c, F, $) => {
    if (!C) return;
    const W = c.kind === "audio" ? "audio" : "video", ne = F ? i.find((I) => I.id === F) : (() => {
      const I = i.filter((Re) => Re.kind === W);
      return I.find((Re) => !Re.locked) ?? I[0];
    })();
    if (!ne) return;
    if (ne.kind !== W) {
      Be(
        s === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${fs(ne.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Oe(ne)) return;
    C(ne.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: $ ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(le * 4)),
      mode: "insert"
    });
    const ie = xt.get(ne.id);
    Be(
      s === "zh-CN" ? `已将素材插入到 ${ie?.shortLabel ?? ne.name}` : `Inserted media onto ${ie?.shortLabel ?? ne.name}`
    );
  }, At = (c, F) => {
    c.preventDefault();
    const $ = c.dataTransfer?.getData("application/x-ovs-media");
    if ($)
      try {
        const W = JSON.parse($), ne = c.currentTarget.getBoundingClientRect(), ie = ne.width > 0 ? Math.min(1, Math.max(0, (c.clientX - ne.left) / ne.width)) : 0, I = Math.round(ie * je);
        nt(W, F.id, I);
      } catch {
      }
  }, Et = r.useCallback(() => {
    const c = pe.current;
    if (!c || !q) {
      pe.current = null, de(null);
      return;
    }
    const F = c.text.trim();
    if (!F) {
      pe.current = null, de(null);
      return;
    }
    const $ = Math.max(0, Math.round(c.startFrame)), W = Math.max($ + 1, Math.round(c.endFrame));
    pe.current = null, de(null), q(c.trackId, c.clipId, {
      id: c.cueId,
      range: Ja(
        Rt($, le),
        Rt(W - $, le)
      ),
      text: F
    });
  }, [q, le]), dt = r.useCallback(() => {
    pe.current = null, de(null);
  }, []), Ot = (c) => {
    if (Oe(c) || !q) return;
    const F = c.clips[0];
    if (!F) return;
    const $ = Math.max(0, o.value), W = Math.max(12, Math.round(le * 2)), ne = `cue_custom_${Date.now().toString(36).slice(-5)}`, ie = {
      id: ne,
      range: Ja(
        Rt($, le),
        Rt(W, le)
      ),
      text: s === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    q(c.id, F.id, ie), y.current.open();
    const I = {
      trackId: c.id,
      clipId: F.id,
      cueId: ne,
      text: ie.text,
      startFrame: $,
      endFrame: $ + W
    };
    pe.current = I, de(I);
  }, Tt = b.filter(
    (c) => Gs(c, xe)
  ), Bt = v.slice(-3).reverse(), $t = Bt.length > 0 ? Bt.map((c) => ({
    id: c.id,
    name: Jt[c.role].displayNameZh,
    color: Jt[c.role].colorHex,
    text: c.summaryZh
  })) : Tt.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), Ht = (c) => Tt.find((F) => F.targetAnchor === c) ?? null, ca = (c) => {
    const F = ai(c.id, 36), $ = F.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${$} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: F.map((W, ne) => {
          const ie = Math.max(2, W * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: ne * 4 + 0.5,
              y: (14 - ie) / 2,
              width: 2.5,
              height: ie,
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
      className: `aio-timeline-dock ${ue === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": ue,
      "data-snapping-enabled": S ? "true" : "false",
      "data-track-density": We,
      style: {
        "--aio-track-row-height": `${Zs[We]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: $t.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: s === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : $t.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Se && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Se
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
                    be("select"), De(null);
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
                  onClick: () => be("blade"),
                  children: s === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${S ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": S,
                title: "磁吸对齐开关 (N)",
                onClick: () => He((c) => !c),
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
                disabled: ft || !u,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: x,
                children: s === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: ft || !u || !D,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: z,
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
                onClick: j,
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
                disabled: !p || !te,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => te?.(),
                children: s === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !d || !X,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => X?.(),
                children: s === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ue ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ue,
                onClick: () => Xe((c) => !c),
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
                children: la(o)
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
                max: at,
                step: 1,
                value: o.value,
                onChange: (c) => w(Rt(Number(c.target.value), le))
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
                ].map((c) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${We === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": We === c.id,
                    title: `${s === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => Ke(c.id),
                    children: s === "zh-CN" ? c.zh : c.en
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
                  "aria-label": s === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: s === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: T <= qt,
                  onClick: () => Qe((c) => ms(c, "out")),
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
                  min: qt,
                  max: Xt,
                  step: na,
                  value: T,
                  onChange: (c) => Qe(Number(c.target.value))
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
                  disabled: T >= Xt,
                  onClick: () => Qe((c) => ms(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(T * 100),
                "%"
              ] }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => ye(1),
                  children: s === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ae ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ae,
                title: ae ? s === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Q?.(),
                children: ae ? s === "zh-CN" ? "还原布局" : "Restore Layout" : s === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ue && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: s === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: Ae.map((c) => {
            const F = Yt(c.label), $ = (c.durationFrames / Math.max(1, le)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (W) => {
                  W.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: F }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    $,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => nt(c),
                      children: s === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        ft && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: s === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: mt, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: T > 1 ? `${Math.round(T * 100)}%` : "100%" },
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
                    "aria-valuemax": at,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: m,
                    children: [
                      Ie.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      ve !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ve / Math.max(1, je) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${pt}%` },
                          title: la(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const F = xt.get(c.id), $ = F?.anchor ?? `track:${c.id}`, W = F?.shortLabel ?? c.name, ne = Ht($), ie = he !== null && he.kind === "move" && he.targetTrackId === c.id && he.sourceTrackId !== c.id;
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${ie ? "aio-track-drop-target" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": $,
                    style: ne ? {
                      boxShadow: `inset 0 0 0 1.5px ${ne.colorHex}`,
                      background: `${ne.colorHex}12`
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: W }),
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
                          c.kind === "subtitle" && q && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Ot(c),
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
                              onClick: () => A(c.id),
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
                          onDragOver: (I) => I.preventDefault(),
                          onDrop: (I) => At(I, c),
                          onMouseLeave: () => {
                            Fe?.trackId === c.id && De(null);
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
                            ot.filter((I) => I.isDownbeat).map((I) => {
                              const Ne = Math.min(
                                100,
                                I.frame / Math.max(1, je) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Ne}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${I.id}`
                              );
                            }),
                            ve !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ve / Math.max(1, je) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Fe && Fe.trackId === c.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Fe.frame / Math.max(1, je) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${pt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (I) => I.subtitleCues.map((Ne) => {
                                const Re = Ne.range.startTime.value, ht = Math.max(1, Ne.range.duration.value), jt = Re / Math.max(1, je) * 100, Pt = Math.max(
                                  8,
                                  ht / Math.max(1, je) * 100
                                ), Ct = H !== null && H.cueId === Ne.id;
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Ct ? "aio-subtitle-editing" : ""}`,
                                    "data-testid": `subtitle-cue-${Ne.id}`,
                                    style: {
                                      left: `${jt}%`,
                                      width: `${Pt}%`,
                                      opacity: c.muted ? 0.45 : 1
                                    },
                                    onClick: () => N(I.id),
                                    onDoubleClick: (fe) => {
                                      if (fe.stopPropagation(), Oe(c)) return;
                                      y.current.open();
                                      const _e = {
                                        trackId: c.id,
                                        clipId: I.id,
                                        cueId: Ne.id,
                                        text: Ne.text,
                                        startFrame: Re,
                                        endFrame: Re + ht
                                      };
                                      pe.current = _e, de(_e);
                                    },
                                    children: Ct ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (fe) => fe.stopPropagation(),
                                        onPointerDown: (fe) => fe.stopPropagation(),
                                        onBlur: (fe) => {
                                          const _e = fe.relatedTarget, Pe = !!(_e && fe.currentTarget.contains(_e));
                                          y.current.handleBlur(
                                            Pe,
                                            Et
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
                                              value: H.text,
                                              onChange: (fe) => {
                                                const _e = fe.target.value;
                                                de((Pe) => {
                                                  const kt = Pe ? { ...Pe, text: _e } : null;
                                                  return pe.current = kt, kt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
                                                  Et,
                                                  dt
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
                                              value: H.startFrame,
                                              onChange: (fe) => {
                                                const _e = Number(fe.target.value);
                                                de((Pe) => {
                                                  const kt = Pe ? { ...Pe, startFrame: _e } : null;
                                                  return pe.current = kt, kt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
                                                  Et,
                                                  dt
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
                                              value: H.endFrame,
                                              onChange: (fe) => {
                                                const _e = Number(fe.target.value);
                                                de((Pe) => {
                                                  const kt = Pe ? { ...Pe, endFrame: _e } : null;
                                                  return pe.current = kt, kt;
                                                });
                                              },
                                              onKeyDown: (fe) => {
                                                (fe.key === "Enter" || fe.key === "Escape") && (fe.preventDefault(), y.current.handleKeyDown(
                                                  fe.key,
                                                  Et,
                                                  dt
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
                                                  Et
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
                            ) : c.clips.map((I) => {
                              const Ne = he?.clipId === I.id, Re = Ne ? he.currentStartFrame : I.timelineStart.value, ht = Ne ? he.currentDurationFrames : Math.max(1, Ut(I, le)), jt = Re / Math.max(1, je) * 100, Pt = Math.max(
                                4,
                                ht / Math.max(1, je) * 100
                              ), Ct = I.id === u, fe = `clip:${I.id}`, _e = Ht(fe);
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Ct,
                                  "data-testid": `timeline-clip-${I.id}`,
                                  "data-clip-start-frame": Re,
                                  "data-clip-duration-frames": ht,
                                  "data-ovs-target": fe,
                                  className: `timeline-clip ${Ci(c.kind)} ${Ct ? "clip-selected" : ""} ${Ne ? "clip-dragging" : ""}`,
                                  style: {
                                    left: `${jt}%`,
                                    width: `${Pt}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ..._e ? {
                                      borderColor: _e.colorHex,
                                      boxShadow: `0 0 0 1.5px ${_e.colorHex}`
                                    } : {}
                                  },
                                  onPointerDown: (Pe) => g(Pe, "move", c, I),
                                  onMouseMove: (Pe) => {
                                    if (ue !== "blade" || c.locked) return;
                                    const kt = O(Pe, I);
                                    De({
                                      trackId: c.id,
                                      clipId: I.id,
                                      frame: kt
                                    });
                                  },
                                  onClick: (Pe) => ge(Pe, c, I),
                                  onKeyDown: (Pe) => {
                                    (Pe.key === "Enter" || Pe.key === " ") && (Pe.preventDefault(), N(I.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${I.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (Pe) => g(Pe, "trim-in", c, I)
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
                                      _e && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${I.id}`,
                                          style: { background: _e.colorHex },
                                          children: _e.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && ca(I),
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
                                    Ne && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: Si(he.deltaFrames, le)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${I.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (Pe) => g(Pe, "trim-out", c, I)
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
const Ii = {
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
function Mi(t, a) {
  return a ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function qs({
  locale: t,
  card: a,
  activePlan: s,
  conflictSession: n,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: u = [],
  activeCompareCandidateId: b,
  onSelectOption: v,
  onFreeformReply: p,
  onToggleSplitComparePatch: d,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: h
}) {
  const [N, w] = r.useState(""), [M, L] = r.useState({}), B = Ii[a.triggerKind], G = i ?? mn, D = [...a.options].sort((E, C) => E.recommended && !C.recommended ? -1 : !E.recommended && C.recommended ? 1 : 0), P = s ? Math.round(
    s.steps.reduce((E, C) => {
      const q = M[C.stepId], te = q?.enabledByUser ?? C.enabledByUser, X = !!q?.downgradeToLocal;
      return !te || X || C.routeTier !== "external_paid_hero" ? E : E + C.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, _ = (E) => {
    E.preventDefault();
    const C = N.trim();
    C && (p(a, C), w(""));
  }, R = n?.candidates[0] ?? null, A = Yt(a.pausedNodeId), Y = new Set(u), V = (o ?? []).filter(
    (E) => !Y.has(E.auditId)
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
                    (P ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((E) => {
                const C = M[E.stepId], q = C?.enabledByUser ?? E.enabledByUser, te = !!C?.downgradeToLocal, X = Mi(E, te);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${E.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : E.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: q,
                            onChange: (Z) => L((U) => ({
                              ...U,
                              [E.stepId]: {
                                ...U[E.stepId],
                                enabledByUser: Z.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: E.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${X.cls}`, children: X.label }),
                        E.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${E.stepId}`,
                            onClick: () => L((Z) => ({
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
              R && n.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    R.score.weightedTotal,
                    " 分"
                  ] }),
                  d && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${b === R.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => d(
                        R.candidateId,
                        R.patchPayload
                      ),
                      children: b === R.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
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
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: n.candidates.map((E, C) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${E.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      C + 1,
                      " ",
                      E.origin === "hybrid_merged" ? "融合最优" : E.authorBotIds.map((q) => Yt(q)).join(" + "),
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
                        checked: G.mode === "authorized_bot_auto",
                        onChange: (E) => f(E.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      G.mode === "authorized_bot_auto" ? `开启 · >=${G.minOutcomeScore}分且领先+${G.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              V.length > 0 && h && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: V.slice(-2).map((E, C) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  C + 1,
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
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: D.map((E) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${E.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${E.optionId}`,
            "data-action-type": E.actionType,
            onClick: () => v(a, E, M),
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
              value: N,
              onChange: (E) => w(E.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function _i(t) {
  const a = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(a) || a !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function Qt(t, a = 0) {
  if (a >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const s = new Uint8Array(t.length), n = new Int32Array(t.length), i = [];
  for (let d = 0; d < t.length; d++)
    t[d] === "\\" && /[\\`*_[\]()]/.test(t[d + 1] ?? "") ? s[++d] = 1 : t[d] === "(" ? i.push(d) : t[d] === ")" && i.length && (n[i.pop()] = d);
  const o = new Int32Array(t.length + 1), u = new Int32Array(t.length + 1), b = new Int32Array(t.length + 1);
  for (let d = t.length - 1; d >= 0; d--)
    o[d] = t[d] === "`" ? d : o[d + 1], u[d] = !s[d] && t[d] === "*" ? d : u[d + 1], b[d] = !s[d] && t[d] === "]" ? d : b[d + 1];
  const v = [];
  let p = 0;
  for (let d = 0; d < t.length; d++) {
    let f, h;
    if (s[d + 1])
      h = d + 1, f = t[h];
    else if (t[d] === "`" && o[d + 1] > d + 1)
      h = o[d + 1], f = /* @__PURE__ */ e.jsx("code", { children: t.slice(d + 1, h) }, d);
    else if (t[d] === "[") {
      const N = b[d + 1];
      if (N <= d + 1 || t[N + 1] !== "(" || (h = n[N + 1], h <= N + 2)) continue;
      const w = _i(t.slice(N + 2, h)), M = Qt(t.slice(d + 1, N), a + 1);
      f = w ? /* @__PURE__ */ e.jsx("a", { href: w, target: "_blank", rel: "noopener noreferrer", children: M }, d) : /* @__PURE__ */ e.jsx(r.Fragment, { children: M }, d);
    } else if (t[d] === "*") {
      const N = t[d + 1] === "*", w = d + (N ? 2 : 1), M = u[w] ?? 0;
      if (M <= w || N && t[M + 1] !== "*") continue;
      const L = Qt(t.slice(w, M), a + 1);
      h = M + (N ? 1 : 0), f = N ? /* @__PURE__ */ e.jsx("strong", { children: L }, d) : /* @__PURE__ */ e.jsx("em", { children: L }, d);
    } else continue;
    v.push(t.slice(p, d), f), p = h + 1, d = h;
  }
  return v.push(t.slice(p)), v;
}
const Xs = /^\s*```/, Ys = /^\s*(#{1,6})\s+(.+)$/, Ba = /^\s*([-*]|(\d+)\.)\s+(.+)$/, oa = /^\s*>\s?/, xs = (t) => Xs.test(t) || Ys.test(t) || Ba.test(t) || oa.test(t);
function Ha(t) {
  const a = t.trim(), s = [];
  let n = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && s.push(a.slice(n, i).trim()), n = i + 1);
  return n < a.length && s.push(a.slice(n).trim()), s;
}
function Ei(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const s = Ha(t), n = Ha(a);
  if (!s.length || s.length !== n.length || !n.every((o) => /^:?-+:?$/.test(o))) return;
  const i = n.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: s, align: i };
}
const vs = (t) => Qt(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function gs(t) {
  return t.map((a, s) => /* @__PURE__ */ e.jsxs(r.Fragment, { children: [
    s > 0 && /* @__PURE__ */ e.jsx("br", {}),
    Qt(a)
  ] }, s));
}
function Ti({ text: t }) {
  const a = t.split(/\r\n?|\n/), s = [];
  let n = 0;
  for (; n < a.length; ) {
    const i = n, o = a[n++];
    if (!o.trim()) continue;
    const u = o.match(Ys), b = o.match(Ba), v = Ei(o, a[n]);
    if (Xs.test(o)) {
      const p = [];
      for (; n < a.length && !/^\s*```\s*$/.test(a[n]); ) p.push(a[n++]);
      n < a.length && n++, s.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: p.join(`
`) }) }, i));
    } else if (u) {
      const p = u[1].length === 1 ? "h1" : u[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ e.jsx(p, { children: Qt(u[2]) }, i));
    } else if (b) {
      const p = b[2] !== void 0, d = [b[3]];
      for (; ; ) {
        const h = a[n]?.match(Ba);
        if (!h || p !== (h[2] !== void 0)) break;
        d.push(h[3]), n++;
      }
      const f = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ e.jsx(f, { start: p ? Number(b[2]) : void 0, children: d.map((h, N) => /* @__PURE__ */ e.jsx("li", { children: Qt(h) }, N)) }, i));
    } else if (oa.test(o)) {
      const p = [o.replace(oa, "")];
      for (; n < a.length && oa.test(a[n]); ) p.push(a[n++].replace(oa, ""));
      s.push(/* @__PURE__ */ e.jsx("blockquote", { children: gs(p) }, i));
    } else if (v) {
      n++;
      const p = [];
      for (; n < a.length && a[n].trim() && !xs(a[n]); )
        p.push(Ha(a[n++]));
      s.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: v.cells.map((d, f) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: v.align[f] }, children: vs(d) }, f)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: p.map((d, f) => /* @__PURE__ */ e.jsx("tr", { children: v.cells.map((h, N) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: v.align[N] }, children: vs(d[N] ?? "") }, N)) }, f)) })
      ] }) }, i));
    } else {
      const p = [o];
      for (; n < a.length && a[n].trim() && !xs(a[n]); ) p.push(a[n++]);
      s.push(/* @__PURE__ */ e.jsx("p", { children: gs(p) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function $i(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Fi(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function Di({ messageId: t, steps: a, live: s }) {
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
function Ri(t, a) {
  const s = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && s.set(o.label, (s.get(o.label) ?? 0) + 1);
  const i = [Array.from(s, ([o, u]) => u > 1 ? `${o} ×${u}` : o).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Ai = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ns = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Oi = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Pi(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function zi(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function Mo({
  locale: t,
  demoBusy: a,
  demoStatusMessage: s,
  pendingPatches: n,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: u = null,
  guardrailMessage: b,
  permissionMode: v = "ask_before_generating",
  budgetGuard: p = $s,
  costLedger: d = [],
  activeExecutionPlan: f = null,
  pendingNeedsMeCards: h = [],
  conflictSessions: N = [],
  autoApprovePolicy: w,
  conflictAuditLog: M = [],
  rolledBackAuditIds: L = [],
  initialCostLedgerOpen: B = !1,
  roomTitle: G = null,
  roomMode: D = "local_builtin_studio",
  orcaGroupTitle: P,
  orcaConnected: _ = !1,
  discoveredBots: R,
  defaultResponderBotId: A = "director-bot",
  roomMessages: Y = [],
  harnessManifest: V,
  continueInOrcaNote: E = null,
  orcaDispatchFeedback: C,
  queuedFollowUps: q = [],
  nativeFollowUp: te = !1,
  canRetryOrcaReply: X,
  onRetryOrcaReply: Z,
  canUndoChatActions: U,
  onUndoChatActions: K,
  onAdoptChatActions: J,
  onConfirmChatMedia: ae,
  teamLiveStatus: Q = [],
  initialTeamMenuOpen: ue = !1,
  initialMoreMenuOpen: be = !1,
  initialMembersPopoverOpen: S = !1,
  onSetDefaultResponderBotId: He,
  onOpenManageBotsDrawer: T,
  onOpenImportOrcaGroupWizard: ye,
  onOpenCreateTeamTemplateWizard: me,
  onContinueInOrca: $e,
  onRetryOrcaDispatch: We,
  onPickAttachments: Ke,
  onDropAttachments: Ge,
  onSendRoomMessage: Ue,
  onInterruptTurn: Xe,
  onQueueFollowUp: Fe,
  onRunFourBotDemo: De,
  onSendInstruction: ve,
  onAcceptPatch: Ve,
  onRetryPatch: he,
  onRejectPatch: Ce,
  onToggleComparePatch: H,
  onPromoteTakeProposal: de,
  onChangePermissionMode: Se,
  onUpdateBudgetCap: qe,
  onSelectNeedsMeOption: tt,
  onFreeformNeedsMeReply: bt,
  onToggleSplitCompareCandidate: it,
  onToggleAutoApprovePolicy: mt,
  onRollbackConflictAudit: ct,
  shotRoutingPreview: Me = null,
  onOpenModelSettings: Ye
}) {
  const [Ee, ze] = r.useState(""), [pe, y] = r.useState(ue), [oe, re] = r.useState(be), [xe, Be] = r.useState(
    S
  ), [le, at] = r.useState(B), [je, _t] = r.useState([]), [ft, xt] = r.useState(null), [ot, Ze] = r.useState(!1), [Ae, Ie] = r.useState(!1), [pt, rt] = r.useState(!1), [st, Qe] = r.useState(), [ut, gt] = r.useState(-1), [et, lt] = r.useState([]), Oe = r.useRef(), [x, z] = r.useState({}), j = r.useRef(null), ee = r.useRef(null), m = r.useRef(null), g = r.useRef(null), O = r.useRef(!0), ge = r.useRef(0), nt = Y.some((l) => l.turnTrace?.state === "working"), [At, Et] = r.useState(Date.now), dt = r.useRef(null), Ot = r.useRef(null), Tt = Ts(d);
  r.useEffect(() => {
    const l = g.current;
    l && O.current && l.scrollTo({ top: l.scrollHeight, behavior: "smooth" });
  }, [Y]), r.useEffect(() => {
    const l = g.current;
    if (!l || typeof ResizeObserver > "u") return;
    const k = new ResizeObserver(() => {
      O.current && (l.scrollTop = l.scrollHeight);
    });
    return k.observe(l), () => k.disconnect();
  }, []), r.useEffect(() => {
    if (!nt) return;
    Et(Date.now());
    const l = setInterval(() => Et(Date.now()), 1e3);
    return () => clearInterval(l);
  }, [nt]);
  const Bt = R?.filter((l) => l.origin === "orca_real_bot") ?? [], $t = D === "orca_linked_group" ? Bt.filter(ts) : [], Ht = $t.length > 0 ? $t : pn(A), ca = st?.query ?? "", c = $t.filter(({ displayName: l }) => l.toLowerCase().includes(ca)), F = /* @__PURE__ */ new Set([...et, ...[...Y].reverse().flatMap((l) => l.senderType === "bot" ? [l.senderId] : l.mentions)]), W = [
    ...hn.some((l) => l.includes(ca)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(F).flatMap((l) => c.filter(({ botId: k }) => k === l))
  ], ne = c.filter(({ botId: l }) => !F.has(l)), ie = [...W, ...ne], I = !!(st && ie.length);
  r.useEffect(() => {
    if (Oe.current === void 0 || !dt.current) return;
    const l = Oe.current;
    Oe.current = void 0, dt.current.focus(), dt.current.setSelectionRange(l, l);
  }, [Ee]);
  const Ne = $t.filter((l) => !l.paused).length, Re = $t.length > 0 ? "orca_linked_group" : "local_builtin_studio", ht = Re === "local_builtin_studio" && Bt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Bt.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: ye, children: "导入已有团队" })
  ] }), jt = Ht.find((l) => l.botId === A) ?? Ht[0] ?? null, Pt = V ?? bn({
    roomMode: Re,
    orcaConnected: _,
    linkedBotCount: Ne
  }), Ct = [...Y].reverse().find(
    (l) => l.turnTrace && (l.turnTrace.state === "working" || l.turnTrace.state === "thinking" || l.turnTrace.state === "queued")
  ), fe = () => {
    y(!1), re(!1), Be(!1);
  }, _e = () => {
    Qe(void 0), Ie(!1), rt(!1), at(!1);
  }, Pe = pe || oe || xe || I || Ae || pt || le;
  r.useEffect(() => {
    if (!Pe) return;
    const l = (se) => {
      se.key === "Escape" && (fe(), _e());
    }, k = (se) => {
      const ke = se.target;
      if (ke instanceof Node) {
        if (!j.current?.contains(ke)) {
          fe(), _e();
          return;
        }
        ee.current?.contains(ke) || fe(), m.current?.contains(ke) || _e();
      }
    };
    return document.addEventListener("keydown", l), document.addEventListener("mousedown", k), () => {
      document.removeEventListener("keydown", l), document.removeEventListener("mousedown", k);
    };
  }, [Pe]);
  const kt = (l) => {
    l && (l.style.height = "auto", l.style.height = `${Math.min(120, Math.max(40, l.scrollHeight))}px`);
  }, we = (l, k) => {
    const se = l.slice(0, k), ke = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(se), Je = ke?.[1]?.toLowerCase();
    if (Je === void 0 || Je.includes(" ") && !$t.some(({ displayName: ma }) => ma.toLowerCase().startsWith(Je))) {
      Qe(void 0);
      return;
    }
    const vt = k - (ke?.[1]?.length ?? 0) - 1, Dt = l[vt - 1];
    if (Dt && /[._%+@-]/.test(Dt)) {
      Qe(void 0);
      return;
    }
    st?.start === vt && st.end === k && st.query === Je || (Qe({ start: vt, end: k, query: Je }), gt(-1), rt(!1), at(!1));
  }, ce = (l, k) => {
    ze(l), l.startsWith("/") ? (Ie(!0), Qe(void 0), rt(!1), at(!1)) : (Ie(!1), we(l, k));
  }, Ft = async (l) => {
    xt(null);
    try {
      const k = await l();
      _t((se) => [...new Map(
        [...se, ...k].map((ke) => [ke.filePath, ke])
      ).values()].slice(0, 16));
    } catch (k) {
      xt(k instanceof Error ? k.message : String(k));
    }
  }, Kt = (l) => Ft(
    async () => l.map((k) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: xn(k.name),
      filePath: k.name,
      displayName: k.name,
      ...k.type ? { mimeType: k.type } : {},
      sizeBytes: k.size
    }))
  ), zt = (l) => {
    l.preventDefault(), Ze(!1);
    const k = Array.from(l.dataTransfer.files);
    k.length && (Ge ? Ft(() => Ge(k)) : Kt(k));
  }, It = (l = !1) => {
    const k = Ee.trim();
    if (!(!k && je.length === 0)) {
      if (l && !te && Fe) {
        Fe(k), ze(""), dt.current && (dt.current.style.height = "auto");
        return;
      }
      Ue ? Ue({
        content: k,
        ...je.length > 0 ? { attachments: je } : {}
      }) : ve(k), ze(""), _t([]), _e(), dt.current && (dt.current.style.height = "auto");
    }
  }, wt = (l) => {
    l.preventDefault(), It(!1);
  }, Mt = (l) => {
    if (!l.nativeEvent.isComposing) {
      if (I) {
        if (l.key === "Escape") {
          l.preventDefault(), Qe(void 0);
          return;
        }
        if (l.key === "ArrowDown" || l.key === "ArrowUp") {
          l.preventDefault();
          const k = ie.length, se = ut < 0 ? l.key === "ArrowDown" ? 0 : k - 1 : (ut + (l.key === "ArrowDown" ? 1 : -1) + k) % k;
          gt(se), document.getElementById(`mention-option-${ie[se]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (l.key === "Enter" && !l.shiftKey || l.key === "Tab") {
          l.preventDefault();
          const k = ie[Math.max(ut, 0)];
          k && Wt(k);
          return;
        }
      }
      l.key === "Enter" && !l.shiftKey && !l.nativeEvent.isComposing && (l.preventDefault(), It(!!Ct));
    }
  }, Wt = (l) => {
    if (!st) return;
    const k = `@${l.displayName} `, se = Ee.slice(st.end).replace(/^ +/, "");
    Oe.current = st.start + k.length, ze(Ee.slice(0, st.start) + k + se), l.botId !== "everyone" && lt((ke) => [l.botId, ...ke.filter((Je) => Je !== l.botId)]), Qe(void 0);
  }, ka = (l) => {
    z((k) => ({
      ...k,
      [l]: !k[l]
    }));
  }, Ca = () => {
    Se?.(v === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Gt = jt ? jt.displayName : "分镜导演", ea = new Map(Q.map((l) => [l.botId, l])), ta = Q.filter(({ state: l }) => l === "working").length, aa = Pt.mcpServers[0], qa = G?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ua = Re === "orca_linked_group" ? `${Ne} 位真实 Bot 已连接 · ${ta} 位工作中 · 默认负责人：${Gt}` : `本地协作模式 · 默认负责人：${Gt}（连接 Orca 后可切换真实团队）`, tn = new Set(L), sa = [...M].reverse().find((l) => !tn.has(l.auditId)), an = n.length > 0 || i.length > 0, Xa = Y.length > 0 || h.length > 0 || !!(Me && Me.length > 0) || !!(sa && ct), wa = `$${Tt.toFixed(2)}/$${zi(
    p.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: j,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Re,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: ee,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ne > 0 && _ ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ne > 0 && _ ? "green" : "muted",
                    title: P ? `${P} · ${ua}` : ua,
                    "aria-label": P ? `${P} · ${ua}` : ua
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": P ? !0 : void 0, title: P ?? qa, children: P ? `Orca Group · ${P}` : qa }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": xe,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Gt}）`,
                    onClick: () => {
                      const l = !xe;
                      fe(), Be(l);
                    },
                    children: [
                      Re === "local_builtin_studio" ? "内置预览 · " : "",
                      Ht.length,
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
                    className: `ovs-header-icon-btn ${pe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": pe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !pe;
                      fe(), y(l);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${oe ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": oe,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const l = !oe;
                      fe(), re(l);
                    },
                    children: "···"
                  }
                )
              ] }),
              xe && /* @__PURE__ */ e.jsxs(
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
                        Gt,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: Re === "orca_linked_group" ? `${Ne} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Ht.map((l) => {
                      const k = l.botId === jt?.botId, se = _ && l.origin === "orca_real_bot" && ts(l) && !l.paused, ke = ea.get(l.botId), Je = ke?.state === "waiting" ? "dot-warn" : ke?.state === "offline" ? "dot-muted" : se ? "dot-ok" : l.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${k ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${l.botId}`,
                          "data-origin": l.origin,
                          "data-link-state": l.linkState,
                          "data-default-lead": String(k),
                          "data-online-dot": se ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Je}`,
                                  "data-testid": `member-dot-${l.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: l.displayName }),
                              l.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                l.isRemoteHost ? `远端${l.hostLabel ? ` · ${l.hostLabel}` : ""}` : "本机",
                                " · ",
                                l.paused ? "暂停" : ke ? Ns[ke.state] : se ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${k ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${l.botId}`,
                                title: k ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${l.displayName}）`,
                                "aria-label": `设 ${l.displayName} 为默认负责人`,
                                "aria-pressed": k,
                                onClick: () => {
                                  He?.(l.botId), Be(!1);
                                },
                                children: k ? "★ 默认" : "☆ 设为默认"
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
              pe && /* @__PURE__ */ e.jsxs(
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
                          y(!1), ye?.();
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
                          y(!1), T?.();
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
                          y(!1), $e?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    aa && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${aa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: aa.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              oe && /* @__PURE__ */ e.jsxs(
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
                          re(!1), De("brand-15s-flagship");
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
                          re(!1), De("tech-unboxing-15s");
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
                          re(!1), De("mood-color-demo");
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
                          re(!1), _e(), at((l) => !l);
                        },
                        children: [
                          "费用账本（",
                          wa,
                          "）"
                        ]
                      }
                    ),
                    Ye && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          re(!1), Ye();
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
        Q.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Ht.map(({ botId: l, displayName: k }) => {
          const se = ea.get(l);
          return se && /* @__PURE__ */ e.jsxs("div", { "data-state": se.state, title: se.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              k,
              " · ",
              Ns[se.state]
            ] }),
            se.activeSummary && /* @__PURE__ */ e.jsx("small", { children: se.activeSummary })
          ] }, l);
        }) }),
        ht,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: g,
            onScroll: ({ currentTarget: l }) => {
              l.scrollHeight - l.scrollTop - l.clientHeight <= 64 ? O.current = !0 : l.scrollTop < ge.current && (O.current = !1), ge.current = l.scrollTop;
            },
            onClick: fe,
            children: [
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
              !Xa && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                ht,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ai.map((l) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ue ? Ue({ content: l }) : ve(l);
                    },
                    children: l
                  },
                  l
                )) })
              ] }),
              Y.map((l) => {
                const k = l.turnTrace, se = k?.actionExecution, ke = C?.[l.messageId], Je = !!x[l.messageId], vt = k?.state === "working", Dt = k?.activitySteps?.length ? k.activitySteps : k ? $i(k) : [], ma = [...Dt].reverse().find((Te) => Te.kind === "tool" && Te.state === "running"), Ya = [...Dt].reverse().find((Te) => Te.kind === "assistant_note"), pa = vt && k.agentStatusDetail === "waiting_approval", Sa = Fi(k?.startedAtMs, vt ? Math.max(At, k.startedAtMs ?? 0) : k?.completedAtMs), sn = pa ? "等待确认中" : ma ? `正在执行：${ma.label}` : "思考中", nn = !vt || l.content !== Ya?.label && l.content !== Ya?.detail && !(k.orcaChatId && Dt.length && l.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${l.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${l.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: l.senderName }),
                        k && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${k.state}`,
                            "data-testid": `turn-state-pill-${l.messageId}`,
                            children: Oi[k.state]
                          }
                        )
                      ] }),
                      vt && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${l.messageId}`, title: k.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        sn,
                        Dt.length > 0 && ` · ${Dt.length} 步`,
                        Sa !== void 0 && ` · ${Sa}s`
                      ] }),
                      Dt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !vt && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${l.messageId}`,
                            "aria-expanded": Je,
                            onClick: () => ka(l.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Je ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Ri(Dt, Sa) })
                            ]
                          }
                        ),
                        (vt || Je) && /* @__PURE__ */ e.jsx(Di, { messageId: l.messageId, steps: Dt, live: vt })
                      ] }),
                      nn && (k?.state === "done" && l.senderType === "bot" ? /* @__PURE__ */ e.jsx(Ti, { text: l.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: l.content })),
                      se && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: se.summaryZh }),
                        se.status === "applied" && U?.(se.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => K?.(l.messageId), children: "撤销" }),
                        se.pendingActions?.some((Te) => Te.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => J?.(l.messageId), children: "采纳到时间轴" }),
                        se.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          se.skippedCount,
                          " 项：",
                          se.warnings?.at(-1)
                        ] }),
                        se.pendingMediaAuthorizations?.map((Te) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (ha) => {
                              ha.preventDefault(), ae?.(l.messageId, Te.requestId, new FormData(ha.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: Te.title ?? Te.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: Te.filePath, children: Te.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[Te.mediaKind],
                                " · ",
                                Te.sizeBytes.toLocaleString(),
                                " B · ",
                                Te.targetTrack ?? (Te.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                Te.startFrame !== void 0 ? `${Te.startFrame} 帧` : Te.startSec !== void 0 ? `${Te.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ae, children: "确认授权并导入时间轴" })
                            ]
                          },
                          Te.requestId
                        )),
                        se.pendingActions?.map((Te, ha) => Te.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          Te.prompt
                        ] }, ha))
                      ] }),
                      l.senderType === "system" && l.content === fn && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: ye,
                          children: "导入已有团队"
                        }
                      ),
                      k?.orcaChatId && (k.state === "blocked" || pa) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        pa && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        k.state === "blocked" && X?.(l.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => Z?.(l.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => $e?.({
                          botId: l.senderId,
                          chatId: k.orcaChatId,
                          environment: k.orcaChatEnvironment
                        }), children: pa ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ke && /* @__PURE__ */ e.jsxs("div", { role: "error" in ke ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ke ? `未能派单到 Orca：${ke.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ke.messageId}`,
                        "error" in ke && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => We?.(l), children: "重试" }),
                        "error" in ke && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => $e?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      l.attachments && l.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: l.attachments.map((Te) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        Te.displayName
                      ] }, Te.attachmentId)) }),
                      k?.thinkingSummary && !vt && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${l.messageId}`,
                          children: [
                            "💭 ",
                            k.thinkingSummary
                          ]
                        }
                      ),
                      k?.artifactLinks && k.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${l.messageId}`,
                          children: k.artifactLinks.map((Te) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            Te.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            Te.labelZh
                          ] }, Te.artifactId))
                        }
                      ),
                      k && !k.orcaChatId && (k.state === "working" || k.state === "thinking" || k.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${l.messageId}`,
                          onClick: () => Xe?.(l.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  l.messageId
                );
              }),
              Me && Me.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        Me.reduce((l, k) => l + k.estimatedCostUsd, 0).toFixed(2),
                        Me.some((l) => l.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: Me.map((l, k) => {
                      const se = l.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${k + 1}`,
                          "data-channel": l.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              k + 1,
                              " 镜 ·",
                              " ",
                              l.shotSemanticClass === "title_typography" ? "标题字卡" : l.shotSemanticClass === "infographic_motion" ? "数据动效" : l.shotSemanticClass === "brand_endcard" ? "品牌落版" : l.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: se ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: se ? "本地动效 / AE · $0.00" : `${l.selectedModelIds.map((ke) => Yt(ke)).join(" + ")} · $${l.estimatedCostUsd.toFixed(2)}`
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
                const k = l.conflictId ? N.find(
                  (ke) => ke.conflictId === l.conflictId
                ) ?? null : null, se = (l.planId && f?.planId === l.planId, f);
                return /* @__PURE__ */ e.jsx(
                  qs,
                  {
                    locale: t,
                    card: l,
                    activePlan: se,
                    conflictSession: k,
                    autoApprovePolicy: w,
                    conflictAuditLog: M,
                    rolledBackAuditIds: L,
                    activeCompareCandidateId: u,
                    onSelectOption: (ke, Je, vt) => tt?.(ke, Je, vt),
                    onFreeformReply: (ke, Je) => bt?.(ke, Je),
                    onToggleSplitComparePatch: it,
                    onToggleAutoApprovePolicy: mt,
                    onRollbackConflictAudit: ct
                  },
                  l.decisionId
                );
              }) }),
              sa && ct && /* @__PURE__ */ e.jsxs(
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
                        onClick: () => ct(sa.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Xa && an && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: n.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  n.map((l) => {
                    const k = Pi(l.authorBotId), se = o === l.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${l.patchId}`,
                        style: { borderLeftColor: k.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${k.colorHex}26`,
                                  color: k.colorHex,
                                  borderColor: `${k.colorHex}66`
                                },
                                children: k.displayNameZh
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
                                onClick: () => Ve(l.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${se ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${l.patchId}`,
                                onClick: () => H(l.patchId),
                                children: se ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${l.patchId}`,
                                onClick: () => he(l.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${l.patchId}`,
                                onClick: () => Ce(l.patchId),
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
                        borderLeftColor: Jt["director-bot"].colorHex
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
                              children: Jt["director-bot"].displayNameZh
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
                            onClick: () => de(l.clipId, l.takeId),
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
            ref: m,
            className: `ovs-composer-dock${ot ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: wt,
            onDragOver: (l) => {
              l.dataTransfer.types.includes("Files") && (l.preventDefault(), Ze(!0));
            },
            onDragLeave: (l) => {
              (!(l.relatedTarget instanceof Node) || !l.currentTarget.contains(l.relatedTarget)) && Ze(!1);
            },
            onDrop: zt,
            children: [
              le && /* @__PURE__ */ e.jsxs(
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
                        wa
                      ] })
                    ] }),
                    qe && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((l) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${p.runCostCapUsd === l.run ? "aio-btn-active" : ""}`,
                          onClick: () => qe(l.run, l.proj),
                          children: l.label
                        },
                        l.label
                      )),
                      Ye && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Ye,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    d.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: d.slice(-6).map((l) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        Yt(l.stepId),
                        " ·",
                        " ",
                        Yt(l.providerId)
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
                  ref: Ot,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (l) => {
                    Kt(Array.from(l.currentTarget.files ?? [])), l.currentTarget.value = "";
                  }
                }
              ),
              ft && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                ft
              ] }),
              I && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", W], ["BOTS", ne]].map(([l, k]) => k.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": l, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: l }),
                    k.map((se, ke) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${se.botId}`,
                        "data-testid": `mention-option-${se.botId}`,
                        "aria-selected": ie[Math.max(ut, 0)]?.botId === se.botId,
                        onMouseDown: (Je) => Je.preventDefault(),
                        onClick: () => Wt(se),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ke % 3}`, children: se.botId === "everyone" ? "👥" : se.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: se.displayName }),
                          se.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      se.botId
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
                  children: Pt.slashCommands.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${l.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${l.command.slice(1)}`,
                      disabled: !l.available,
                      onClick: () => {
                        ze(`${l.command} `), Ie(!1);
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
              pt && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: Pt.installedSkills.map((l) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${l.skillId}`,
                      onClick: () => {
                        ze(l.triggerPromptZh), rt(!1);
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
                je.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: je.map((l) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => _t(
                                (k) => k.filter(
                                  (se) => se.attachmentId !== l.attachmentId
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
                q.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      q.length,
                      "）：",
                      q[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: dt,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Gt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Ee,
                    "aria-autocomplete": "list",
                    "aria-controls": I ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": I && ut >= 0 ? `mention-option-${ie[ut]?.botId}` : void 0,
                    onChange: (l) => {
                      ce(l.target.value, l.target.selectionStart), kt(l.target);
                    },
                    onSelect: (l) => {
                      const k = l.currentTarget;
                      k.selectionStart === k.selectionEnd && !k.value.startsWith("/") ? we(k.value, k.selectionStart) : Qe(void 0);
                    },
                    onKeyDown: Mt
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
                              _e(), Ke ? Ft(Ke) : Ot.current?.click();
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
                              const l = dt.current;
                              if (!l || (l.focus(), I)) return;
                              _e();
                              const { selectionStart: k, selectionEnd: se } = l, ke = Ee.slice(0, k), Je = ke + (ke && !/[\s\p{P}]$/u.test(ke) ? " @" : "@"), vt = Je + Ee.slice(se);
                              Oe.current = Je.length, ze(vt), we(vt, Je.length);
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
                              _e(), Ie(l);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${pt ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const l = !pt;
                              _e(), rt(l);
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
                            className: `ovs-composer-pill-btn ${v === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": v,
                            "aria-pressed": v === "generate_without_asking",
                            title: v === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: Ca,
                            children: v === "plan_only" ? "仅计划" : v === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        Se && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": v === "plan_only",
                            onClick: () => Se(v === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${le ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": le,
                            title: `点击展开费用账本（单次上限 $${p.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const l = !le;
                              _e(), at(l);
                            },
                            children: wa
                          }
                        ),
                        Ct ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Xe?.(Ct.messageId),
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
                              onClick: () => It(!0),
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
function Li(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function ys(t, a, s, n, i, o, u, b, v) {
  const p = Li(t) ? t.mediaRef.uri : void 0, d = t?.mediaRef.kind === "image", f = p ? u?.[p] : void 0, [h, N] = r.useState(), w = f ?? (h?.uri === p && h?.projectFilePath === v ? h?.url : void 0), [M, L] = r.useState(), B = r.useRef(null), G = t ? Le(t.sourceRange.startTime) + Math.min(Math.max(0, Le(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, D = r.useRef({ sourceTime: G, playing: s, muted: n });
  return D.current = { sourceTime: G, playing: s, muted: n }, r.useEffect(() => {
    if (!p || f || !b) return;
    let P = !0;
    return b(p).then((_) => {
      P && N({ uri: p, url: _, projectFilePath: v });
    }).catch(() => {
    }), () => {
      P = !1;
    };
  }, [p, f, b, v]), r.useEffect(() => {
    if (!w || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(w)) return;
    const P = document.createElement("canvas");
    P.width = i, P.height = o;
    const _ = P.getContext("2d", { willReadFrequently: !0 });
    if (!_) return;
    const R = (C, q, te) => {
      if (!q || !te) return;
      const X = Math.min(i / q, o / te);
      _.fillStyle = "#000", _.fillRect(0, 0, i, o), _.drawImage(C, (i - q * X) / 2, (o - te * X) / 2, q * X, te * X), L({ url: w, frame: _.getImageData(0, 0, i, o) });
    };
    if (d) {
      const C = new Image();
      return C.crossOrigin = "anonymous", C.onload = () => R(C, C.naturalWidth, C.naturalHeight), C.src = w, () => {
        C.onload = null, C.removeAttribute("src");
      };
    }
    const A = document.createElement("video");
    B.current = A, A.playsInline = !0, A.crossOrigin = "anonymous", A.preload = "auto";
    let Y;
    const V = () => {
      !A.seeking && A.readyState >= 2 && R(A, A.videoWidth, A.videoHeight);
    }, E = () => {
      B.current === A && (V(), Y = A.requestVideoFrameCallback(E));
    };
    return A.onloadedmetadata = () => js(A, D.current, !0), A.onloadeddata = V, A.onseeked = V, A.requestVideoFrameCallback ? Y = A.requestVideoFrameCallback(E) : A.ontimeupdate = V, A.src = w, () => {
      B.current = null, Y !== void 0 && A.cancelVideoFrameCallback(Y), A.pause(), A.onloadedmetadata = A.onloadeddata = A.onseeked = A.ontimeupdate = null, A.removeAttribute("src"), A.load();
    };
  }, [w, d, i, o]), r.useEffect(() => {
    B.current && js(B.current, D.current);
  }, [w, t?.id, G, s, n]), M?.url === w ? M?.frame : void 0;
}
function js(t, { sourceTime: a, playing: s, muted: n }, i = !1) {
  if (t.muted = n, s || t.pause(), !t.readyState) return;
  const o = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (s && !i ? 0.15 : 2e-3) && (t.currentTime = o), s && t.paused && t.play().catch(() => {
  });
}
const Ka = 0.25, Ga = 4, Ra = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], ks = [0.5, 1, 1.5, 2, 3], Nt = 480, yt = 270;
function Cs(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Ka, Math.min(Ga, t));
  return Math.round(a * 100) / 100;
}
function ws(t, a) {
  if (a === "in")
    return Ra.find((n) => n > t + 1e-4) ?? Ga;
  for (let s = Ra.length - 1; s >= 0; s -= 1) {
    const n = Ra[s];
    if (n < t - 1e-4)
      return n;
  }
  return Ka;
}
function Bi(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Hi(t, a) {
  const s = Na(t.rate), n = Na(a);
  return s.num === n.num && s.den === n.den ? t.value : Es(t, a, "nearest").value;
}
function Wi(t, a, s) {
  const n = Number.isFinite(s) && s > 0 ? s : 24, i = Math.max(0, Hi(a, n));
  return gn(t, n).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function Ui(t, a, s) {
  const n = Math.max(0, Le(s));
  let i = null;
  for (const N of t.tracks)
    if (!(N.kind !== "video" || N.muted)) {
      for (const w of N.clips) {
        if (!w.enabled) continue;
        const M = Le(w.timelineStart), L = M + Math.max(0.04, Le(w.sourceRange.duration));
        if (n >= M - 1e-4 && n <= L + 1e-4) {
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
  const o = Le(i.timelineStart), u = Math.max(0.04, Le(i.sourceRange.duration)), b = o + u;
  if (n < o - 1e-4 || n > b + 1e-4)
    return null;
  const v = t.tracks.find(
    (N) => N.clips.some((w) => w.id === i.id)
  ), p = v ? [...v.clips].sort(
    (N, w) => Le(N.timelineStart) - Le(w.timelineStart)
  ) : [], d = p.findIndex((N) => N.id === i.id), f = d > 0 ? p[d - 1] ?? null : null, h = d >= 0 && d < p.length - 1 ? p[d + 1] ?? null : null;
  if (i.transitionIn) {
    const N = i.transitionIn, w = Math.max(0.04, Math.min(N.durationSec, u * 0.5)), M = n - o;
    if (M >= -1e-4 && M <= w + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, M / w)), B = as(N.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: N,
        progress: L,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: L,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: f?.id,
          toSeed: i.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const N = i.transitionOut, w = Math.max(0.04, Math.min(N.durationSec, u * 0.5)), M = b - w;
    if (n >= M - 1e-4 && n <= b + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, (n - M) / w)), B = as(N.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: N,
        progress: L,
        displayNameZh: B.displayNameZh,
        displayNameEn: B.displayNameEn,
        blendOptions: {
          presetId: N.presetId,
          progress: L,
          easing: N.easing,
          smoothness: N.params?.smoothness,
          strength: N.params?.strength,
          squaresX: N.params?.squaresX,
          squaresY: N.params?.squaresY,
          fromSeed: i.id,
          toSeed: h?.id,
          fadeToBlack: h === null
        }
      };
    }
  }
  return null;
}
function Ss(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Bn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Os(n.data), o = Hn.safeParse({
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
function Vi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  let o = null, u = null;
  for (const p of t.tracks)
    if (!(p.kind !== "video" || p.muted)) {
      for (const d of p.clips) {
        if (!d.enabled) continue;
        const f = Le(d.timelineStart), h = Math.max(0.04, Le(d.sourceRange.duration)), N = f + h;
        if (i >= f - 1e-4 && i <= N + 1e-4) {
          const w = Ss(d);
          if (w) {
            o = d, u = w;
            break;
          }
        }
      }
      if (o && u)
        break;
    }
  if (o && u) {
    const p = Le(o.timelineStart), d = Math.max(0, i - p), f = Math.min(u.params.durationSec, d);
    return {
      ...u,
      clipId: o.id,
      mode: n ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (n)
    return null;
  const b = Ss(a);
  if (!a || !b)
    return null;
  const v = Math.min(
    b.params.durationSec,
    Math.max(0.35, b.params.durationSec * 0.35)
  );
  return {
    ...b,
    clipId: a.id,
    mode: "audition",
    localTimeSec: v
  };
}
function Is(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const s = a, n = Nn.safeParse(s.templateId);
  if (!n.success) return null;
  const i = Ps(n.data), o = yn.safeParse({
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
function Zi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const b of u.clips) {
        if (!b.enabled || !b.mathExplainer) continue;
        const v = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + p + 1e-4) {
          const d = ya(b.mathExplainer.templateId);
          return {
            clipId: b.id,
            scene: b.mathExplainer,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(
              b.mathExplainer.durationSec,
              Math.max(0, i - v)
            )
          };
        }
      }
  if (n || !a?.mathExplainer) return null;
  const o = ya(a.mathExplainer.templateId);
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
function Ki(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const b of u.clips) {
        if (!b.enabled || !b.motion3D) continue;
        const v = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + p + 1e-4) {
          const d = ja(b.motion3D.presetId);
          return {
            clipId: b.id,
            scene: b.motion3D,
            titleZh: d.title,
            titleEn: d.titleEn,
            mode: n ? "playback" : "scrub",
            localTimeSec: Math.min(b.motion3D.durationSec, Math.max(0, i - v))
          };
        }
      }
  if (n || !a?.motion3D) return null;
  const o = ja(a.motion3D.presetId);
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
function Gi(t, a, s, n) {
  const i = Math.max(0, Le(s));
  for (const u of t.tracks)
    if (!(u.kind !== "video" || u.muted))
      for (const b of u.clips) {
        if (!b.enabled) continue;
        const v = Le(b.timelineStart), p = Math.max(0.04, Le(b.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + p + 1e-4) {
          const d = Is(b);
          if (d)
            return {
              clipId: b.id,
              ...d,
              mode: n ? "playback" : "scrub",
              localTimeSec: Math.min(d.params.durationSec, Math.max(0, i - v))
            };
        }
      }
  if (n) return null;
  const o = Is(a);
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
function _o({
  locale: t,
  embedBotChat: a = !0,
  project: s,
  activeClip: n,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: u,
  resolveMediaPlaybackUrl: b,
  projectFilePath: v,
  luts: p,
  playhead: d,
  isPlaying: f,
  canUndo: h,
  canRedo: N,
  cursorsHidden: w,
  splitCompareOpen: M,
  splitPositionPct: L,
  comparePatch: B,
  isExpanded: G = !1,
  onToggleExpand: D,
  onImportMedia: P,
  onOpenProject: _,
  onGenerateFirstShot: R,
  onTogglePlay: A,
  onUndo: Y,
  onRedo: V,
  onToggleCursorsHidden: E,
  onToggleSplitCompare: C,
  onChangeSplitPosition: q
}) {
  const [te, X] = r.useState("16:9"), [Z, U] = r.useState(!1), [K, J] = r.useState("fit"), [ae, Q] = r.useState(1), [ue, be] = r.useState({
    x: 0,
    y: 0
  }), [S, He] = r.useState(!1), [T, ye] = r.useState({ width: 0, height: 0 }), me = r.useRef(null), $e = r.useRef(null), We = r.useRef(null), Ke = r.useRef(null), Ge = r.useRef(null), Ue = r.useRef(null), Xe = r.useRef(null), Fe = r.useRef(null), De = r.useRef(null), ve = r.useRef(null), [Ve, he] = r.useState(!1);
  r.useEffect(() => {
    const j = me.current;
    if (!j) return;
    (() => {
      const g = j.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const O = Math.floor(g.width), ge = Math.floor(g.height);
        ye(
          (nt) => nt.width === O && nt.height === ge ? nt : { width: O, height: ge }
        );
      }
    })();
    let m = null;
    return typeof ResizeObserver < "u" && (m = new ResizeObserver((g) => {
      const O = g[0];
      if (!O) return;
      const ge = Math.floor(O.contentRect.width), nt = Math.floor(O.contentRect.height);
      ge > 0 && nt > 0 && ye(
        (At) => At.width === ge && At.height === nt ? At : { width: ge, height: nt }
      );
    }), m.observe(j)), () => {
      m?.disconnect();
    };
  }, []);
  const Ce = r.useMemo(() => {
    if (T.width <= 0 || T.height <= 0) return null;
    const j = Bi(te), ee = Math.max(1, T.width - 4), m = Math.max(1, T.height - 4), g = Math.max(1, Math.floor(Math.min(ee, m * j))), O = Math.max(1, Math.floor(g / j));
    return { width: g, height: O };
  }, [T.width, T.height, te]), H = K === "fit" ? 1 : ae, de = K === "custom" && ae > 1, Se = r.useMemo(() => {
    if (!de) return { maxX: 0, maxY: 0 };
    const j = Ce?.width ?? Nt, ee = Ce?.height ?? yt, m = T.width > 0 ? T.width : j, g = T.height > 0 ? T.height : ee;
    return {
      maxX: Math.max(0, Math.round((j * ae - m) / 2)),
      maxY: Math.max(0, Math.round((ee * ae - g) / 2))
    };
  }, [de, Ce, T.width, T.height, ae]), qe = r.useCallback(
    (j, ee) => ({
      x: Math.max(-Se.maxX, Math.min(Se.maxX, Math.round(j))),
      y: Math.max(-Se.maxY, Math.min(Se.maxY, Math.round(ee)))
    }),
    [Se.maxX, Se.maxY]
  ), tt = r.useMemo(
    () => de ? qe(ue.x, ue.y) : { x: 0, y: 0 },
    [de, qe, ue.x, ue.y]
  ), bt = r.useCallback(() => {
    J("fit"), Q(1), be({ x: 0, y: 0 });
  }, []), it = r.useCallback((j) => {
    const ee = Cs(j);
    J("custom"), Q(ee), ee <= 1 && be({ x: 0, y: 0 });
  }, []);
  r.useEffect(() => {
    const j = me.current;
    if (!j) return;
    const ee = (m) => {
      if (!(m.ctrlKey || m.metaKey)) return;
      m.preventDefault();
      const g = m.deltaY < 0 ? 1.2 : 1 / 1.2;
      J("custom"), Q((O) => {
        const ge = Cs(O * g);
        return ge <= 1 && be({ x: 0, y: 0 }), ge;
      });
    };
    return j.addEventListener("wheel", ee, { passive: !1 }), () => {
      j.removeEventListener("wheel", ee);
    };
  }, []), r.useEffect(() => () => {
    Fe.current?.(), Fe.current = null;
  }, []);
  const mt = r.useMemo(() => da(p), [p]), ct = r.useMemo(
    () => Wi(
      s.tracks,
      d,
      s.settings.fps
    ),
    [s.tracks, d, s.settings.fps]
  ), Me = r.useMemo(
    () => Ui(s, n, d),
    [s, n, d]
  ), Ye = Le(d), Ee = (j) => j ? s.tracks.flatMap((ee) => ee.clips).find((ee) => ee.id === j && ee.enabled) : void 0, ze = s.tracks.filter((j) => j.kind === "video" && !j.muted).flatMap((j) => j.clips).find((j) => {
    const ee = Ye - Le(j.timelineStart);
    return j.enabled && ee >= 0 && ee < Le(j.sourceRange.duration);
  }), pe = i && !f ? n : ze, y = !!pe, oe = Me?.blendOptions, re = pe && (pe.id === oe?.fromSeed || pe.id === oe?.toSeed) ? oe : void 0, xe = re ? Ee(pe?.id === re.fromSeed ? re.toSeed : re.fromSeed) : void 0, Be = ys(
    pe,
    pe ? Ye - Le(pe.timelineStart) : 0,
    f,
    !1,
    Nt,
    yt,
    u,
    b,
    v
  ), le = Me?.transition.durationSec ?? 0, at = xe ? Le(xe.sourceRange.duration) : 0, je = (xe?.id === re?.fromSeed ? at - le : 0) + le * (re?.progress ?? 0), _t = ys(
    xe?.id !== pe?.id ? xe : null,
    je,
    !1,
    !0,
    Nt,
    yt,
    u,
    b,
    v
  ), ft = r.useMemo(() => ({
    ...pe ? { [pe.id]: Be ?? za(pe, Nt, yt) } : {},
    ...xe ? { [xe.id]: _t ?? za(xe, Nt, yt) } : {}
  }), [pe, Be, xe, _t]), xt = !!(zs(pe?.id, ft, re) || pe?.metadata?.storyboard === !0), ot = r.useMemo(
    () => Vi(
      s,
      n,
      d,
      f
    ),
    [s, n, d, f]
  ), Ze = r.useMemo(
    () => Ki(s, n, d, f),
    [s, n, d, f]
  ), Ae = r.useMemo(
    () => Zi(
      s,
      n,
      d,
      f
    ),
    [s, n, d, f]
  ), Ie = r.useMemo(
    () => Gi(
      s,
      n,
      d,
      f
    ),
    [s, n, d, f]
  ), pt = r.useMemo(() => {
    if (!M || !o)
      return null;
    const j = B ?? {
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
      const ee = vn(s, {
        ...j,
        mode: "human_confirmed_apply",
        expectedRevision: s.revision
      });
      return {
        graph: ee.nodeGraphs.find((g) => g.id === o.id) ?? ee.nodeGraphs[0] ?? o,
        luts: da(ee.luts),
        label: j.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: mt,
        label: j.summaryZh ?? "Bot 新方案"
      };
    }
  }, [M, o, B, s, mt]);
  r.useEffect(() => {
    let j = !1;
    const ee = ds(), m = ds();
    return Ue.current = ee, Xe.current = m, Promise.all([
      ee.initialize(We.current),
      m.initialize(Ge.current)
    ]).then(() => {
      j || he(!0);
    }), () => {
      j = !0, ee.dispose(), m.dispose(), Ue.current = null, Xe.current = null;
    };
  }, []), r.useEffect(() => {
    const j = s.nodeGraphs.find((m) => m.id === pe?.nodeGraphId) ?? o;
    !Ve || !j || !xt || !ls(j)?.ok || (cs({
      graph: j,
      luts: mt,
      activeClip: pe ?? null,
      width: Nt,
      height: yt,
      renderer: Ue.current ?? void 0,
      transitionBlend: re,
      decodedFrames: ft
    }), M && pt && Ge.current && (Xe.current?.attachFallbackCanvas(Ge.current), ls(pt.graph)?.ok && cs({
      graph: pt.graph,
      luts: pt.luts,
      activeClip: pe ?? null,
      width: Nt,
      height: yt,
      renderer: Xe.current ?? void 0,
      transitionBlend: re,
      decodedFrames: ft
    })));
  }, [
    Ve,
    xt,
    o,
    mt,
    pe,
    s.nodeGraphs,
    ft,
    d,
    M,
    pt,
    re
  ]), r.useEffect(() => {
    const j = Ke.current;
    if (!j) return;
    const ee = j.getContext("2d");
    if (!ee) return;
    if (Ae) {
      const g = Wn({
        scene: Ae.scene,
        timeSec: Ae.localTimeSec,
        width: Nt,
        height: yt
      });
      fa(ee, g);
      return;
    }
    if (Ze) {
      const g = Un({
        scene: Ze.scene,
        timeSec: Ze.localTimeSec,
        width: Nt,
        height: yt
      });
      fa(ee, g);
      return;
    }
    if (Ie) {
      const g = Vn({
        templateId: Ie.templateId,
        timeSec: Ie.localTimeSec,
        params: Ie.params,
        width: Nt,
        height: yt
      });
      fa(ee, g);
      return;
    }
    if (!ot) {
      ee.clearRect(0, 0, Nt, yt);
      return;
    }
    const m = Zn({
      templateId: ot.templateId,
      timeSec: ot.localTimeSec,
      params: ot.params,
      width: Nt,
      height: yt
    });
    fa(ee, m);
  }, [Ae, Ze, Ie, ot]);
  const rt = (j) => {
    const ee = $e.current;
    if (!ee) return;
    const m = ee.getBoundingClientRect();
    if (m.width <= 0) return;
    const g = Math.round(
      Math.max(0, Math.min(100, (j - m.left) / m.width * 100))
    );
    q(g);
  }, st = (j) => {
    if (j.stopPropagation(), j.preventDefault(), ve.current = j.pointerId, U(!0), typeof j.currentTarget.setPointerCapture == "function")
      try {
        j.currentTarget.setPointerCapture(j.pointerId);
      } catch {
      }
    rt(j.clientX);
  }, Qe = (j) => {
    Z && (ve.current !== null && typeof j.pointerId == "number" && j.pointerId !== ve.current || (j.stopPropagation(), rt(j.clientX)));
  }, ut = (j) => {
    if (Z && !(ve.current !== null && typeof j.pointerId == "number" && j.pointerId !== ve.current) && (j.stopPropagation(), ve.current = null, U(!1), typeof j.currentTarget.releasePointerCapture == "function"))
      try {
        j.currentTarget.releasePointerCapture(j.pointerId);
      } catch {
      }
  }, gt = (j) => {
    if (!de || typeof j.button == "number" && j.button !== 0 || j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]'))
      return;
    j.preventDefault(), Fe.current?.(), Fe.current = null;
    const ee = j.currentTarget, m = j.pointerId;
    if (De.current = m, typeof ee.setPointerCapture == "function")
      try {
        ee.setPointerCapture(m);
      } catch {
      }
    const g = j.clientX, O = j.clientY, ge = tt.x, nt = tt.y, At = (Ot) => {
      const Tt = Ot;
      if (De.current !== null && typeof Tt.pointerId == "number" && Tt.pointerId !== De.current || !Number.isFinite(Tt.clientX) || !Number.isFinite(Tt.clientY))
        return;
      const Bt = Tt.clientX - g, $t = Tt.clientY - O;
      be(qe(ge + Bt, nt + $t));
    }, Et = () => {
      if (De.current = null, typeof window < "u" && (window.removeEventListener("pointermove", At), window.removeEventListener("pointerup", dt), window.removeEventListener("pointercancel", dt), window.removeEventListener("blur", dt)), typeof ee.releasePointerCapture == "function")
        try {
          ee.releasePointerCapture(m);
        } catch {
        }
    }, dt = (Ot) => {
      Ot.type !== "blur" && De.current !== null && typeof Ot.pointerId == "number" && Ot.pointerId !== De.current || (Fe.current = null, Et(), He(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", At), window.addEventListener("pointerup", dt), window.addEventListener("pointercancel", dt), window.addEventListener("blur", dt)), Fe.current = Et, He(!0);
  }, et = Math.max(0, Math.min(100, L)), lt = Ls(s).length, Oe = K === "custom" && ks.some((j) => Math.abs(j - ae) < 1e-4), x = K === "fit" ? "fit" : String(ae), z = {
    ...Ce ? {
      width: `${Ce.width}px`,
      height: `${Ce.height}px`
    } : {},
    ...K === "custom" ? {
      transform: `translate3d(${tt.x}px, ${tt.y}px, 0) scale(${H})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: n?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: K === "custom" && ae <= Ka,
                  onClick: () => it(ws(H, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: x,
                  onChange: (j) => {
                    const ee = j.target.value;
                    ee === "fit" ? bt() : it(Number(ee));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    K === "custom" && !Oe && /* @__PURE__ */ e.jsxs("option", { value: String(ae), children: [
                      Math.round(ae * 100),
                      "%"
                    ] }),
                    ks.map((j) => /* @__PURE__ */ e.jsxs("option", { value: String(j), children: [
                      Math.round(j * 100),
                      "%"
                    ] }, j))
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
                  disabled: K === "custom" && ae >= Ga,
                  onClick: () => it(ws(H, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${K === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: bt,
                  children: t === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${M ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": M,
                onClick: C,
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
                className: `btn btn-secondary btn-compact ${G ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": G,
                title: G ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => D?.(),
                children: G ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!lt && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => P?.(),
            children: [
              "含未绑定占位分镜 (",
              lt,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: me,
              className: `aio-viewport-stage-box ${de ? "aio-viewport-pannable" : ""} ${S ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: $e,
                  className: `aio-viewport-frame aio-aspect-${te.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": K,
                  "data-preview-zoom-scale": H.toFixed(2),
                  "data-preview-pan-x": String(tt.x),
                  "data-preview-pan-y": String(tt.y),
                  style: z,
                  onDragOver: (j) => {
                    !y && P && j.dataTransfer.types.includes("Files") && j.preventDefault();
                  },
                  onDrop: (j) => {
                    !y && P && j.dataTransfer.files.length && (j.preventDefault(), P(Array.from(j.dataTransfer.files)));
                  },
                  onPointerDown: gt,
                  onDoubleClick: (j) => {
                    j.target instanceof Element && j.target.closest('[data-testid="split-compare-divider"]') || bt();
                  },
                  children: [
                    !y && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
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
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: R, children: "AI 生成首镜" }),
                        _ && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: _, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    y && !xt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: pe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: We,
                        width: Nt,
                        height: yt,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": pe?.metadata?.storyboard === !0 ? pe.name : void 0,
                        "data-decoded-media": Be ? "true" : void 0,
                        "data-active-transition-preset": Me?.transition.presetId ?? "",
                        hidden: !xt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Ke,
                        width: Nt,
                        height: yt,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": ot?.templateId ?? "",
                        "data-motion-window-mode": ot?.mode ?? "",
                        hidden: !y,
                        "aria-hidden": "true"
                      }
                    ),
                    y && Me && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Me.displayNameZh} ${Math.round(Me.progress * 100)}%` : `Transition · ${Me.displayNameEn} ${Math.round(Me.progress * 100)}%`
                      }
                    ),
                    y && !Me && Ae && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ae.titleZh}` : `Math Motion · ${Ae.titleEn}`
                      }
                    ),
                    y && !Me && !Ae && Ze && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${Ze.titleZh}` : `3D · ${Ze.titleEn}`
                      }
                    ),
                    y && !Me && !Ae && !Ze && Ie && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ie.titleZh}` : `Motion Canvas · ${Ie.titleEn}`
                      }
                    ),
                    y && !Me && !Ae && !Ze && !Ie && ot && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${ot.nameZh}` : `Motion · ${ot.nameEn}`
                      }
                    ),
                    y && ct.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", children: ct.map((j, ee) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            "data-testid": `preview-subtitle-cue-${j.id}`,
                            children: [
                              ee > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              j.text
                            ]
                          },
                          j.id
                        )) })
                      }
                    ),
                    y && M && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${et}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Ge,
                                  width: Nt,
                                  height: yt,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !xt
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
                              "aria-valuenow": et,
                              tabIndex: 0,
                              style: { left: `${et}%` },
                              onMouseDown: (j) => j.stopPropagation(),
                              onDoubleClick: (j) => j.stopPropagation(),
                              onPointerDown: st,
                              onPointerMove: Qe,
                              onPointerUp: ut,
                              onPointerCancel: ut,
                              onKeyDown: (j) => {
                                j.key === "ArrowLeft" ? (j.preventDefault(), q(Math.max(0, et - 5))) : j.key === "ArrowRight" && (j.preventDefault(), q(Math.min(100, et + 5)));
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
          y && M && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: et,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (j) => q(Number(j.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              et,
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
                onClick: Y,
                children: t === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !N,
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
                children: f ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: la(d) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((j) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${te === j ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${j}`,
              onClick: () => X(j),
              children: j
            },
            j
          )) })
        ] })
      ]
    }
  );
}
function Eo({
  generationCard: t,
  locale: a,
  open: s,
  connectedMemberCount: n = 0,
  project: i,
  activeClip: o,
  activeGraph: u,
  luts: b,
  onToggleOpen: v,
  onUpdateColorGrade: p,
  onUpdateLut3d: d,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: h,
  onApplyMotionTemplate: N,
  onSetClipTransition: w,
  onApplyCommercialMotion: M,
  onClearCommercialMotion: L,
  onApplyMotion3D: B,
  onClearMotion3D: G,
  onApplyProgrammaticMotion: D,
  onClearProgrammaticMotion: P,
  manimProbe: _ = null,
  onApplyMathExplainer: R,
  onClearMathExplainer: A,
  onUpdateSubtitleCue: Y
}) {
  const [V, E] = r.useState(
    ps[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [C, q] = r.useState("in"), [te, X] = r.useState("circleopen"), [Z, U] = r.useState(0.6), [K, J] = r.useState("kinetic_title"), [ae, Q] = r.useState(
    Ta[0].defaultParams.title
  ), [ue, be] = r.useState(
    Ta[0].defaultParams.subtitle
  ), [S, He] = r.useState(320), [T, ye] = r.useState("#38BDF8"), me = os[0], [$e, We] = r.useState(me.id), [Ke, Ge] = r.useState(
    me.defaultScene.headline
  ), [Ue, Xe] = r.useState(
    me.defaultScene.subtitle
  ), [Fe, De] = r.useState(
    me.defaultScene.accentColor
  ), [ve, Ve] = r.useState(
    me.defaultScene.cameraOrbitDeg
  ), [he, Ce] = r.useState(
    me.defaultPostprocessing
  ), H = rs[0], [de, Se] = r.useState(H.id), [qe, tt] = r.useState(
    H.defaultParams.title
  ), [bt, it] = r.useState(
    H.defaultParams.subtitle
  ), [mt, ct] = r.useState(H.defaultParams.bpm), [Me, Ye] = r.useState(
    H.defaultParams.accentColor
  ), Ee = ss[0], [ze, pe] = r.useState(Ee.id), [y, oe] = r.useState(
    Ee.defaultScene.title
  ), [re, xe] = r.useState(
    Ee.defaultScene.subtitle
  ), [Be, le] = r.useState(
    Ee.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [at, je] = r.useState(
    Ee.defaultScene.accentColor
  ), _t = (x) => {
    pe(x);
    const z = ya(x);
    oe(z.defaultScene.title), xe(z.defaultScene.subtitle), le(
      z.defaultScene.equations[0] ?? z.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), je(z.defaultScene.accentColor);
  }, ft = (x) => {
    We(x);
    const z = ja(x);
    Ge(z.defaultScene.headline), Xe(z.defaultScene.subtitle), De(z.defaultScene.accentColor), Ve(z.defaultScene.cameraOrbitDeg), Ce(z.defaultPostprocessing);
  }, xt = (x) => {
    Se(x);
    const z = Ps(x);
    tt(z.defaultParams.title), it(z.defaultParams.subtitle), ct(z.defaultParams.bpm), Ye(z.defaultParams.accentColor);
  }, ot = (x) => {
    J(x);
    const z = Os(x);
    Q(z.defaultParams.title), be(z.defaultParams.subtitle), He(z.defaultParams.kpiValue), ye(z.defaultParams.accentColor);
  }, Ze = u?.nodes.find((x) => x.kind === "color_grade"), Ae = u?.nodes.find((x) => x.kind === "lut_3d"), Ie = Ze && Ze.kind === "color_grade" ? Ze.params : jn, pt = da(b), rt = i.audioMixSpec, st = rt && rt.targetLufs <= -15 ? -16 : -14, Qe = rt?.ducking.enabled ?? !0, ut = rt?.ducking.attenuationDb ?? -8, gt = i.tracks.find((x) => x.kind === "subtitle"), et = gt?.clips[0] ?? null, lt = et?.subtitleCues[0] ?? null, Oe = (x) => {
    !u || !Ze || Ze.kind !== "color_grade" || p(u.id, Ze.id, {
      ...Ie,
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
            onClick: v,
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
                      onChange: (x) => Oe({ exposure: Number(x.target.value) })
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
                      onChange: (x) => Oe({ contrast: Number(x.target.value) })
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
                      onChange: (x) => Oe({ saturation: Number(x.target.value) })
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
                      onChange: (x) => Oe({ temperature: Number(x.target.value) })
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
                      onChange: (x) => {
                        const z = Number(x.target.value);
                        Oe({ lift: [z, z, z] });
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
                      onChange: (x) => {
                        const z = Number(x.target.value);
                        Oe({ gamma: [z, z, z] });
                      }
                    }
                  )
                ] }),
                Ae && Ae.kind === "lut_3d" && u && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: Ae.params.lutId ?? "__none__",
                        onChange: (x) => d(
                          u.id,
                          Ae.id,
                          x.target.value === "__none__" ? null : x.target.value,
                          Ae.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          pt.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.id, children: x.title }, x.id))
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
                        onChange: (x) => d(
                          u.id,
                          Ae.id,
                          Ae.params.lutId,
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
                      className: `btn btn-secondary btn-compact ${st === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, Qe, ut),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${st === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, Qe, ut),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Qe,
                      onChange: (x) => f(
                        st,
                        x.target.checked,
                        ut
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    ut,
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
                            className: `btn btn-secondary btn-compact ${C === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => q("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${C === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => q("out"),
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
                            value: te,
                            onChange: (x) => X(
                              x.target.value
                            ),
                            children: kn.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.presetId, children: a === "zh-CN" ? `${x.displayNameZh} (${x.presetId})` : x.displayNameEn }, x.presetId))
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
                            onChange: (x) => U(Number(x.target.value))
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
                              o && w?.(o.id, C, {
                                id: `tr_${o.id}_${C}`,
                                presetId: te,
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
                            disabled: !o || !(C === "in" ? o.transitionIn : o.transitionOut),
                            onClick: () => {
                              o && w?.(o.id, C, null);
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
                          children: Ta.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${K === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${x.id}`,
                              onClick: () => ot(x.id),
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
                            value: ae,
                            onChange: (x) => Q(x.target.value)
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
                            onChange: (x) => be(x.target.value)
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
                              onChange: (x) => He(Math.max(0, Number(x.target.value) || 0))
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
                              value: T,
                              onChange: (x) => ye(x.target.value)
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
                              o && M?.(o.id, K, {
                                title: ae.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ue,
                                kpiValue: S,
                                accentColor: T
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
                              o && L?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: os.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${$e === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${x.id}`,
                              onClick: () => ft(x.id),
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
                                value: Ke,
                                onChange: (x) => Ge(x.target.value)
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
                                  value: Ue,
                                  onChange: (x) => Xe(x.target.value)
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
                                  value: Fe,
                                  onChange: (x) => De(x.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              ve,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: ve,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (x) => Ve(Number(x.target.value))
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
                                  checked: he.bloom.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    bloom: { ...z.bloom, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                he.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            he.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: he.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  bloom: { ...z.bloom, intensity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: he.glitch.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    glitch: { ...z.glitch, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(he.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            he.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: he.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  glitch: { ...z.glitch, intensity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: he.noise.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    noise: { ...z.noise, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(he.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            he.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: he.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  noise: { ...z.noise, opacity: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: he.depthOfField.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    depthOfField: {
                                      ...z.depthOfField,
                                      enabled: x.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                he.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            he.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: he.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  depthOfField: {
                                    ...z.depthOfField,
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
                                  checked: he.vignette.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    vignette: { ...z.vignette, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(he.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            he.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: he.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  vignette: { ...z.vignette, darkness: Number(x.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: he.godRays.enabled,
                                  onChange: (x) => Ce((z) => ({
                                    ...z,
                                    godRays: { ...z.godRays, enabled: x.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                he.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            he.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: he.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (x) => Ce((z) => ({
                                  ...z,
                                  godRays: { ...z.godRays, exposure: Number(x.target.value) }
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
                                  const x = ja($e);
                                  B?.(o.id, {
                                    ...x.defaultScene,
                                    presetId: $e,
                                    headline: Ke.trim() || "ORCA STUDIO 3D",
                                    subtitle: Ue,
                                    accentColor: Fe,
                                    cameraOrbitDeg: ve,
                                    postprocessing: he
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
                                  o && G?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: rs.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${de === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${x.id}`,
                              onClick: () => xt(x.id),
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
                                value: qe,
                                onChange: (x) => tt(x.target.value)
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
                                  onChange: (x) => ct(Math.max(40, Math.min(240, Number(x.target.value) || 120)))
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
                                  value: Me,
                                  onChange: (x) => Ye(x.target.value)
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
                                  o && D?.(o.id, de, {
                                    title: qe.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: bt,
                                    bpm: mt,
                                    accentColor: Me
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
                                  o && P?.(o.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: ss.map((x) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${ze === x.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${x.id}`,
                              onClick: () => _t(x.id),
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
                                value: y,
                                onChange: (x) => oe(x.target.value)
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
                                  value: Be,
                                  onChange: (x) => le(x.target.value)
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
                                  value: at,
                                  onChange: (x) => je(x.target.value)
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
                                  const x = ya(ze), z = Be.trim(), j = z ? [z, ...x.defaultScene.equations.slice(1)] : [...x.defaultScene.equations];
                                  R?.(o.id, {
                                    ...x.defaultScene,
                                    templateId: ze,
                                    title: y.trim() || x.defaultScene.title,
                                    subtitle: re,
                                    equations: j,
                                    accentColor: at,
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
                          onChange: (x) => E(x.target.value),
                          children: ps.map((x) => /* @__PURE__ */ e.jsx("option", { value: x.id, children: x.name }, x.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !o,
                          onClick: () => {
                            o && N(o.id, V);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    gt && et && lt && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: lt.text,
                          onChange: (x) => Y(gt.id, et.id, {
                            ...lt,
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
const qi = {
  unbound: "未绑定本地工程文件",
  watching: "已开启实时监听（Live Sync）",
  bots_active: "多 Bot 正在实时协作写入",
  proposals_pending: "收到新 Bot 提案，等待确认",
  sync_retrying: "文件写入中，正在自动重试",
  sync_error: "同步异常（请检查工程文件）"
};
function To({
  open: t,
  locale: a,
  projectName: s,
  orcaHostProbe: n,
  orcaConnection: i,
  discoveredBots: o,
  boundProjectPath: u,
  probing: b,
  onClose: v,
  onRecheckHost: p,
  onOpenOrcaApp: d,
  onImportTeam: f,
  onBindAndWatchProject: h,
  onCopyText: N
}) {
  const [w, M] = r.useState(null), [L, B] = r.useState(
    "优化 15 秒品牌短片节奏、暖色调色、重拍卡点与中文主字幕"
  );
  if (!t) return null;
  const G = n?.status ?? "not_installed", D = n?.installPluginCommand ?? Cn, P = u ?? i?.boundProjectPath ?? null, _ = i?.liveSyncPhase ?? (P ? "watching" : "unbound"), R = o.filter((C) => C.origin === "orca_real_bot"), A = R.filter((C) => C.signals.explicitProjectBinding || C.linkState === "linked_ready"), Y = /* @__PURE__ */ e.jsx(
    "button",
    {
      type: "button",
      className: "btn btn-primary btn-compact",
      "data-testid": "orca-open-app-btn",
      onClick: () => void d().then(M),
      children: "在 Orca 中打开"
    }
  ), V = async () => {
    const C = await N(D);
    M(
      C ? "已复制插件安装命令（安装时将保留 Orca 原生 --approve 权限审批）" : `请手动复制命令：${D}`
    );
  }, E = async () => {
    let C = P;
    if (C || (C = await h()), !C) return;
    const q = C, te = wn({
      projectFilePath: q,
      projectName: s,
      userIntentZh: L.trim() || "请四位 Bot 协同优化当前视频工程"
    }), X = await N(te);
    M(
      X ? `已复制多 Bot 协作指令（已嵌入工程路径：${q}）` : "已生成协作指令，请在支持剪贴板的环境中粘贴到 Orca。"
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-orca-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "Orca Bots 协同状态" : "Orca Bots Collaboration",
      "data-testid": "orca-bots-popover",
      "data-orca-readiness": G,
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
              onClick: v,
              children: "×"
            }
          )
        ] }),
        G === "not_installed" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-installed", children: [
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
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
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
        G === "installed_not_running" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-not-running", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "已检测到本机 Orca，启动后即可开启实时协同" }),
          /* @__PURE__ */ e.jsx("p", { className: "aio-muted-text", children: "本地已安装 Orca，但桌面端运行服务尚未启动。点击下方一键打开 Orca，或继续在本地离线编辑。" }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            Y,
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
        G === "plugin_missing" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-plugin-missing", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Orca 已运行，还差最后一步：安装视频协同插件" }),
          /* @__PURE__ */ e.jsxs("p", { className: "aio-muted-text", children: [
            "请复制以下命令到终端或 Orca 中执行；安装过程完整保留 Orca 原生",
            " ",
            /* @__PURE__ */ e.jsx("code", { children: "--approve" }),
            " 安全权限确认，不会绕过任何审批。"
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-cmd-box", children: [
            /* @__PURE__ */ e.jsx("code", { "data-testid": "orca-plugin-install-cmd", children: D }),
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
        G === "ready" && /* @__PURE__ */ e.jsxs("div", { className: "aio-onboarding-card", "data-testid": "orca-onboarding-ready", children: [
          /* @__PURE__ */ e.jsx("div", { className: "aio-sync-banner", children: A.length > 0 ? qi[_] ?? _ : `Orca 已就绪，尚未绑定当前团队 · 已发现 ${R.length} 位本机/远端真实 Bot` }),
          A.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-bot-roster", children: A.map((C) => /* @__PURE__ */ e.jsxs("div", { className: "aio-bot-roster-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-name", children: C.displayName }),
            /* @__PURE__ */ e.jsx("span", { children: C.isRemoteHost ? `远端 · ${C.hostLabel ?? C.server?.name ?? C.server?.on ?? "Orca"}` : "本机" }),
            /* @__PURE__ */ e.jsx("span", { className: "aio-bot-roster-state", children: C.paused ? "暂停" : C.linkState === "linked_ready" && n?.runtimeReachable ? "在线" : "待命" })
          ] }, C.botId)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-path-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "绑定工程：" }),
            /* @__PURE__ */ e.jsx("code", { className: "aio-path-code", "data-testid": "orca-bound-project-path", children: P ?? "尚未保存为本地 .ovs.json" })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
            /* @__PURE__ */ e.jsx("span", { children: "本次协同意图" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "text",
                className: "aio-text-input",
                value: L,
                onChange: (C) => B(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-actions", children: [
            Y,
            A.length === 0 && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: f, children: "导入 Orca 团队" }),
            !P && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "orca-bind-watch-btn",
                onClick: () => {
                  h().then((C) => {
                    C && M(`已绑定并开启 Live Sync：${C}`);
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
const Xi = {
  not_connected: "尚未绑定 GitHub 仓库",
  auth_required: "需要本机 GitHub 登录认证",
  bound_clean: "已绑定 · 工作区干净",
  dirty_changes: "已绑定 · 有待提交改动",
  syncing: "Bot 正在同步版本…",
  error: "同步遇到问题"
}, Js = /Error invoking remote method|DesktopSecurityError|ConnectorError|UNTRUSTED_REPO_PATH|UNAUTHORIZED_PATH|UNSAFE_BROAD_ROOT_DIRECTORY|SANDBOX_VIOLATION|MEDIA_BINARY_TOO_LARGE|AUTH_REQUIRED|REMOTE_CONFLICT|INVALID_REPO_SLUG|INVALID_BRANCH_NAME|NOTHING_TO_COMMIT|NOT_A_GIT_REPO|GH_COMMAND_FAILED|GIT_COMMAND_FAILED|non-fast-forward|updates were rejected|ETIMEDOUT|ECONNREFUSED|Could not resolve host|\n\s+at\s+/i;
function Yi(t, a) {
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
  const u = s.replace(/Error invoking remote method ['"][^'"]+['"]:\s*/gi, "").replace(/\b(?:DesktopSecurityError|ConnectorError|Error):\s*/gi, "").split(/\r?\n/)[0]?.replace(/`/g, "").trim();
  return !u || Js.test(u) ? "GitHub 版本同步暂未完成，请先保存独立工程目录并确认本机已完成 gh auth login 后重试。" : u;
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
function $o({
  open: t,
  locale: a,
  githubBinding: s,
  boundProjectPath: n,
  busy: i,
  statusMessage: o,
  onClose: u,
  onBindProject: b,
  onRunAction: v
}) {
  const [p, d] = r.useState(s?.repoFullName ?? ""), [f, h] = r.useState("variant/warm-cut"), [N, w] = r.useState("保存当前剪辑版本"), M = r.useRef(s?.repoFullName);
  if (r.useEffect(() => {
    const _ = s?.repoFullName;
    _ && _ !== M.current && (M.current = _, d((R) => R.trim().length === 0 ? _ : R));
  }, [s?.repoFullName]), !t) return null;
  const L = s?.status ?? "not_connected", B = s?.pendingChangeSummary ?? [], G = {
    repoSlug: p,
    commitMessage: N,
    branchName: f
  }, D = s?.repoFullName ? `ovs-offline://github.com/${s.repoFullName}` : null, P = o ? Js.test(o) ? Yi(o) : o.replace(/`/g, "") : null;
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "aio-popover aio-github-popover",
      role: "dialog",
      "aria-label": a === "zh-CN" ? "GitHub 版本托管" : "GitHub Version Sync",
      "data-testid": "github-sync-popover",
      "data-github-status": L,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-popover-head", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: a === "zh-CN" ? "GitHub 版本托管（Bot 代管）" : "GitHub Sync" }),
            /* @__PURE__ */ e.jsx("div", { className: "aio-popover-sub", children: Xi[L] ?? L })
          ] }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "aio-close-btn",
              "aria-label": "关闭",
              onClick: u,
              children: "×"
            }
          )
        ] }),
        L === "auth_required" && /* @__PURE__ */ e.jsxs(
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
          D && /* @__PURE__ */ e.jsxs("div", { className: "aio-kv-row", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "仓库地址" }),
            /* @__PURE__ */ e.jsx("span", { "data-testid": "github-repo-url", children: D })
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
                onChange: (_) => d(_.target.value)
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
                value: N,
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
                value: f,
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
              onClick: () => v(
                "init_backup",
                ia("init_backup", G)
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
              onClick: () => v(
                "connect_repo",
                ia("connect_repo", G)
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
              onClick: () => v(
                "commit_version",
                ia("commit_version", G)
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
              onClick: () => v(
                "create_variant_branch",
                ia("create_variant_branch", G)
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
              onClick: () => v(
                "open_review_pr",
                ia("open_review_pr", G)
              ),
              children: "发起团队评审 PR"
            }
          )
        ] }),
        P && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: "aio-popover-feedback",
            role: "status",
            "data-testid": "github-popover-status",
            children: P
          }
        )
      ]
    }
  );
}
function Fo({
  open: t,
  locale: a,
  revision: s,
  invariantsValid: n,
  boundProjectPath: i,
  diagnostics: o,
  statusNote: u,
  onClose: b,
  onOpenProjectFile: v,
  onNewProject: p,
  onSaveProjectFile: d,
  onSaveProjectFileAs: f,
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
          v && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "desktop-open-project-btn",
              onClick: v,
              children: "打开本地工程 (.ovs.json)"
            }
          ),
          d && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "desktop-save-project-btn",
              onClick: d,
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
        u && /* @__PURE__ */ e.jsx("div", { className: "aio-popover-feedback", "data-testid": "desktop-file-status", children: u })
      ]
    }
  ) : null;
}
const Ji = [
  { value: "h264_videotoolbox", label: "H.264（硬件加速）" },
  { value: "hevc_videotoolbox", label: "HEVC（硬件加速）" },
  { value: "libx264", label: "H.264（软件编码）" },
  { value: "prores_ks", label: "Apple ProRes" }
], Aa = {
  colorScheme: "dark",
  backgroundColor: "var(--bg-panel, #141821)",
  color: "var(--text-primary, #eef2ff)"
};
function Do({
  project: t,
  open: a,
  initialFormat: s = "otio",
  manifests: n = t.exportManifests,
  outputDir: i = ".work/renders",
  overlayAssets: o,
  captureOverlayAssets: u,
  provider: b,
  onClose: v,
  onPlanExport: p,
  hostAdapter: d
}) {
  const [f, h] = r.useState(s), [N, w] = r.useState(!0), [M, L] = r.useState(!0), [B, G] = r.useState(
    "relative"
  ), [D, P] = r.useState("h264_videotoolbox"), [_, R] = r.useState(!1), [A, Y] = r.useState("mp4"), [V, E] = r.useState(null), [C, q] = r.useState(!1), [te, X] = r.useState(!1), [Z, U] = r.useState(""), [K, J] = r.useState(), ae = r.useRef(), Q = f === "local-render", ue = !!d?.runLocalFfmpegExport, be = Q ? d?.runLocalFfmpegExport : void 0, S = Gn(t, a && be ? d?.resolveMediaPlaybackUrl : void 0), [He, T] = r.useState(), ye = He === t.revision;
  r.useEffect(() => {
    T(void 0), J(void 0);
  }, [a, t.id, Q]);
  const me = S.pending || S.empty || !!S.missing.length && !ye, $e = D === "prores_ks" ? "mov" : A, We = r.useMemo(() => ({
    videoCodec: D,
    container: $e,
    audioCodec: D === "prores_ks" ? "pcm_s16le" : "aac",
    outputFileName: `orca-video-rev${t.revision}.${$e}`
  }), [$e, t.revision, D]), Ke = D === "prores_ks" && _, Ge = r.useMemo(
    () => ga(t, f, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: M, mediaPathMode: B },
      localRender: We,
      alphaMode: Ke ? "straight" : "none",
      outputDir: i,
      overlayAssets: o,
      // Only the main process can supply authorized media and temporary stills.
      provider: be ? null : b
    }),
    [
      t,
      f,
      be,
      N,
      M,
      B,
      We,
      Ke,
      i,
      o,
      b
    ]
  ), [Ue, Xe] = r.useState(
    null
  ), [Fe, De] = r.useState(!1);
  r.useEffect(() => {
    if (!a || be || f !== "local-render" || !u || o) {
      Xe(null), De(!1);
      return;
    }
    let H = !1;
    const de = typeof AbortController < "u" ? new AbortController() : null;
    return Xe(null), De(!0), Yn(t, f, {
      otio: { includeTakeCandidates: N },
      fcpxml: { includeSubtitles: M, mediaPathMode: B },
      localRender: We,
      alphaMode: Ke ? "straight" : "none",
      outputDir: i,
      captureOverlayAssets: u,
      ...de ? { signal: de.signal } : {},
      provider: b
    }).then((Se) => {
      H || de?.signal.aborted || Xe(Se);
    }).catch(() => {
      H || de?.signal.aborted || Xe(null);
    }).finally(() => {
      H || de?.signal.aborted || De(!1);
    }), () => {
      H = !0, de?.abort();
    };
  }, [
    a,
    t,
    f,
    N,
    M,
    B,
    We,
    be,
    Ke,
    i,
    o,
    u,
    b
  ]);
  const ve = Ue ?? Ge;
  r.useEffect(() => d?.onLocalFfmpegExportProgress?.(({ jobId: H, percent: de }) => {
    ae.current?.id === H && Number.isFinite(de) && E((Se) => Se === null ? null : Math.max(Se, Math.min(de, 100)));
  }), [d]);
  const Ve = async () => {
    if (!(!p || te)) {
      X(!0), U("");
      try {
        Q ? (await p(f, {
          localRender: We,
          alphaMode: Ke ? "straight" : "none",
          outputDir: i,
          overlayAssets: o
        }), U("已生成离线导出方案。")) : await p(f);
      } catch {
        U("无法保存导出方案，请重试。");
      } finally {
        X(!1);
      }
    }
  }, he = () => {
    ae.current && (q(!0), ae.current.abort.abort(), d?.cancelLocalFfmpegExport?.(ae.current.id).catch(() => {
    }));
  }, Ce = async () => {
    if (!be || ae.current || me) return;
    const H = crypto.randomUUID(), de = new AbortController();
    ae.current = { id: H, abort: de }, E(0), J(void 0);
    try {
      const Se = {
        ...We,
        container: $e,
        videoCodec: D,
        outputFileName: We.outputFileName,
        audioCodec: We.audioCodec,
        width: t.settings.width,
        height: t.settings.height,
        fps: t.settings.fps,
        bitrateKbps: 18e3,
        pixelFormat: "yuv420p"
      }, qe = o ?? await u?.(t, Se, { outputDir: i, signal: de.signal });
      de.signal.throwIfAborted(), J(await be({
        jobId: H,
        project: t,
        spec: Se,
        overlayAssets: qe,
        includeSubtitles: M,
        allowSyntheticFallback: !1,
        allowStoryboardDraft: ye && !!S.missing.length,
        alphaMode: Ke ? "straight" : "none"
      }));
    } catch (Se) {
      J(de.signal.aborted ? { ok: !1, code: "CANCELLED", message: "已取消导出。" } : { ok: !1, code: "EXPORT_FAILED", message: Se instanceof Error ? Se.message : "导出失败。" });
    } finally {
      ae.current = void 0, E(null), q(!1);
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
                    Fe && /* @__PURE__ */ e.jsx(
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
                        className: `badge ${be && me ? "" : ve.validationValid ? "badge-ok" : "badge-error"}`,
                        "data-testid": "export-validation-badge",
                        children: be && me ? S.pending ? "检查素材" : "待绑定素材" : ve.validationValid ? "参数有效" : "参数无效"
                      }
                    ),
                    v && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary",
                        onClick: v,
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
                children: qn.map((H) => {
                  const de = H.format === f;
                  return /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": de,
                      className: `btn ${de ? "btn-primary" : "btn-secondary"}`,
                      onClick: () => {
                        h(H.format), U("");
                      },
                      disabled: V !== null || te,
                      children: H.format === "local-render" ? "MP4 / MOV" : H.label
                    },
                    H.format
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
                        checked: N,
                        onChange: (H) => w(H.target.checked)
                      }
                    ),
                    "Include take-candidates & provenance metadata"
                  ] }),
                  be && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          "data-testid": "burn-subtitles",
                          checked: M,
                          disabled: V !== null,
                          onChange: (H) => L(H.target.checked)
                        }
                      ),
                      " 烧录字幕 (S1)"
                    ] }),
                    S.empty && /* @__PURE__ */ e.jsx("span", { children: "请先向主轨添加视频素材" }),
                    !!S.missing.length && /* @__PURE__ */ e.jsxs("div", { style: { width: "100%", overflowWrap: "anywhere" }, children: [
                      /* @__PURE__ */ e.jsxs("div", { style: { maxHeight: 80, overflow: "auto", color: "#edbd82" }, children: [
                        "请先导入/授权真实视频素材替换分镜占位：",
                        S.missing.map((H) => H.name).join("、")
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            "data-testid": "storyboard-draft",
                            checked: ye,
                            disabled: V !== null,
                            onChange: (H) => T(H.target.checked ? t.revision : void 0)
                          }
                        ),
                        " 导出纯分镜草稿（离线深色分镜帧，不含实拍画面）"
                      ] })
                    ] })
                  ] }),
                  f === "fcpxml" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: M,
                          onChange: (H) => L(H.target.checked)
                        }
                      ),
                      "Include subtitle captions"
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      "Media paths:",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Aa,
                          value: B,
                          onChange: (H) => G(
                            H.target.value === "absolute" ? "absolute" : "relative"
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
                  Q && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      "格式：",
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          style: Aa,
                          value: $e,
                          disabled: D === "prores_ks" || V !== null,
                          onChange: (H) => Y(H.target.value === "mov" ? "mov" : "mp4"),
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
                          style: Aa,
                          value: D,
                          disabled: V !== null,
                          onChange: (H) => P(
                            H.target.value
                          ),
                          children: Ji.map((H) => /* @__PURE__ */ e.jsx("option", { value: H.value, children: H.label }, H.value))
                        }
                      )
                    ] }),
                    D === "prores_ks" && /* @__PURE__ */ e.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: _,
                          disabled: V !== null,
                          onChange: (H) => R(H.target.checked)
                        }
                      ),
                      "保留透明背景"
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: [
              !Q && ve.metrics.map((H) => /* @__PURE__ */ e.jsxs("span", { className: "badge badge-tech", children: [
                H.label,
                ": ",
                H.value
              ] }, H.label)),
              /* @__PURE__ */ e.jsxs("span", { className: "badge badge-muted", children: [
                "文件：",
                ve.fileName
              ] })
            ] }),
            (Q ? !ue : ve.warnings.length > 0) && /* @__PURE__ */ e.jsx(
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
                children: Q ? "本地 MP4 直接导出仅在桌面端应用中可用。当前为插件或浏览器环境，可生成离线导出方案，在桌面端完成渲染。" : ve.warnings.map((H, de) => /* @__PURE__ */ e.jsx("div", { children: H }, de))
              }
            ),
            ve.validationIssues.length > 0 && /* @__PURE__ */ e.jsx(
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
                children: Q ? "导出参数无效，请检查项目和所选格式。" : ve.validationIssues.map((H, de) => /* @__PURE__ */ e.jsx("div", { children: H }, de))
              }
            ),
            !Q && /* @__PURE__ */ e.jsx(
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
                children: ve.content
              }
            ),
            be && V !== null && /* @__PURE__ */ e.jsxs("div", { role: "status", children: [
              /* @__PURE__ */ e.jsx("progress", { "aria-label": "导出进度", value: V, max: 100 }),
              " ",
              V,
              "%",
              /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", disabled: C, onClick: he, children: C ? "正在取消…" : "取消导出" })
            ] }),
            be && K && /* @__PURE__ */ e.jsx("div", { role: "status", style: { overflowWrap: "anywhere" }, children: K.ok ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx("p", { children: K.outputPath }),
              /* @__PURE__ */ e.jsxs("p", { children: [
                (K.fileSizeBytes / 1024).toFixed(1),
                " KiB · ",
                K.durationSeconds.toFixed(2),
                " 秒 · ",
                K.width,
                " × ",
                K.height
              ] }),
              d?.revealExportedFile && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => {
                d?.revealExportedFile?.(K.outputPath).catch((H) => {
                  J({ ok: !1, code: "REVEAL_FAILED", message: H instanceof Error ? H.message : "无法显示导出文件。" });
                });
              }, children: "在 Finder 中显示" })
            ] }) : K.message }),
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
                  /* @__PURE__ */ e.jsx("span", { style: { fontSize: 12, color: "var(--text-secondary, #98a4be)" }, children: Z ? /* @__PURE__ */ e.jsx("span", { role: "status", children: Z }) : Q ? ue ? "桌面端视频导出" : "离线导出方案" : `${ve.title} (${ve.mimeType})` }),
                  /* @__PURE__ */ e.jsx("div", { style: { display: "flex", gap: 8 }, children: be ? /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: me || !ve.validationValid || V !== null,
                      onClick: () => void Ce(),
                      children: [
                        "导出 ",
                        $e.toUpperCase()
                      ]
                    }
                  ) : p && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: !ve.validationValid || te || Fe,
                      onClick: () => void Ve(),
                      children: Q ? "生成离线导出方案" : `生成 ${f.toUpperCase()} 导出方案`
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
const Wa = {
  image: "图像",
  video: "视频",
  audio: "音频",
  "3d": "3D"
}, Ms = {
  generation: "次",
  second: "秒",
  video: "视频",
  image: "图像",
  megapixel: "百万像素"
};
function Qs(t, a) {
  const s = a && Object.hasOwn(Ms, a) ? Ms[a] : void 0;
  return t === void 0 || t > 100 || !s ? "报价未知" : `$${t}/${s}`;
}
const Qi = [void 0, "video", "image", "audio", "3d"], xa = { limit: 5, includePricing: !0 }, eo = Object.entries(Sn).map(([t, a]) => `$${a.toFixed(2)}/s ${t}`).join(" · ");
function en({ endpointId: t }) {
  const a = Ua(t);
  return a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx("span", { className: "ovs-model-card-meta", children: eo }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
      a !== "edit-video" && /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
        In,
        "s 长镜头"
      ] }),
      (a === "reference-to-video" || a === "edit-video") && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "70 路多模态参考" }),
      /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: "原生音画" })
    ] })
  ] }) : null;
}
function to(t, a) {
  const s = a.endpointId;
  if (t.enabledModelIds.includes(s))
    return {
      enabledModelIds: t.enabledModelIds.filter((o) => o !== s),
      customFalEndpoints: t.customFalEndpoints.filter((o) => o.modelId !== s)
    };
  const n = Fs.some((o) => o.modelId === s) || t.customFalEndpoints.some((o) => o.modelId === s), i = {
    modelId: s,
    displayName: a.displayName,
    modality: a.modality,
    category: a.category,
    isCustomEndpoint: !0,
    supportsImageToVideo: a.category === "image-to-video",
    ...a.unitPriceUsd !== void 0 ? { unitPriceUsd: a.unitPriceUsd } : {},
    pricingUnit: a.pricingUnit ?? "unknown",
    estimatedUnitCostUsd: Mn(a.unitPriceUsd, a.pricingUnit),
    typicalLatencySec: 30,
    strengthTags: a.modality === "video" ? ["cinematic_motion"] : ["photoreal"]
  };
  return {
    enabledModelIds: [...t.enabledModelIds, s],
    customFalEndpoints: n ? t.customFalEndpoints : [...t.customFalEndpoints, i]
  };
}
function ao({ search: t, modelPool: a, updateModelPool: s }) {
  const [n, i] = r.useState(""), [o, u] = r.useState(xa), [b, v] = r.useState(() => ({
    result: Ma(xa),
    visitedCursors: /* @__PURE__ */ new Set()
  })), { result: p } = b, [d, f] = r.useState(!1);
  return r.useEffect(() => {
    let h = !0;
    const N = t ?? Ma;
    return f(!0), Promise.resolve().then(() => N(o)).catch(() => Ma(o)).then((w) => {
      h && (v((M) => {
        const L = !!o.cursor && M.result.source === w.source, B = new Set(L ? M.visitedCursors : []);
        o.cursor && B.add(o.cursor);
        const G = new Map(L ? M.result.models.map((P) => [P.endpointId, P]) : []);
        for (const P of w.models.slice(0, o.limit ?? 10)) G.set(P.endpointId, P);
        const D = w.hasMore && w.nextCursor && !B.has(w.nextCursor) ? w.nextCursor : null;
        return {
          result: { ...w, models: [...G.values()], nextCursor: D, hasMore: D !== null },
          visitedCursors: B
        };
      }), f(!1));
    }), () => {
      h = !1;
    };
  }, [o, t]), /* @__PURE__ */ e.jsxs("section", { className: "ovs-settings-section", "data-testid": "fal-model-discovery", children: [
    /* @__PURE__ */ e.jsx("div", { className: "ovs-settings-section-head", children: /* @__PURE__ */ e.jsx("h4", { children: "按模态搜索 fal 全量模型" }) }),
    /* @__PURE__ */ e.jsxs("form", { className: "ovs-fal-discovery-controls", onSubmit: (h) => {
      h.preventDefault(), u({ ...xa, q: n.trim(), modality: o.modality });
    }, children: [
      /* @__PURE__ */ e.jsx("div", { className: "ovs-compare-mode-group", role: "group", "aria-label": "模型模态", children: Qi.map((h) => /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: `ovs-mode-pill ${o.modality === h ? "ovs-mode-pill-active" : ""}`,
          "aria-pressed": o.modality === h,
          onClick: () => u({ ...xa, q: n.trim(), modality: h }),
          children: h ? Wa[h] : "全部"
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
    /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", "data-testid": "fal-discovery-notice", role: "status", children: d ? "正在搜索…" : p.notice }),
    /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-grid", children: [
      p.models.map((h) => {
        const N = a.enabledModelIds.includes(h.endpointId);
        return /* @__PURE__ */ e.jsx("article", { className: "ovs-model-card", "data-testid": `fal-discovered-${h.endpointId}`, children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
          /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: h.displayName }),
          /* @__PURE__ */ e.jsx("code", { className: "ovs-model-endpoint-id", title: h.endpointId, children: h.endpointId }),
          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-badges", children: [
            /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Wa[h.modality] }),
            h.licenseType && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: h.licenseType }),
            !Ua(h.endpointId) && /* @__PURE__ */ e.jsx("span", { className: "ovs-modality-tag", children: Qs(h.unitPriceUsd, h.pricingUnit?.trim().toLowerCase()) })
          ] }),
          /* @__PURE__ */ e.jsx(en, { endpointId: h.endpointId }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              onClick: () => s(to(a, h)),
              children: N ? "移出" : "加入并启用"
            }
          )
        ] }) }, h.endpointId);
      }),
      !d && p.models.length === 0 && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "本页没有匹配模型。" })
    ] }),
    p.hasMore && p.nextCursor && /* @__PURE__ */ e.jsx(
      "button",
      {
        type: "button",
        className: "btn btn-secondary btn-compact",
        disabled: d,
        onClick: () => u({ ...o, cursor: p.nextCursor ?? void 0 }),
        children: "加载更多"
      }
    )
  ] });
}
function so(t) {
  return t.ready ? "已就绪" : t.skillInstalled ? "仅 Skill 已装" : t.cliAvailable ? "仅 CLI 可用" : "未安装";
}
function no({ probe: t, copyText: a }) {
  const [s, n] = r.useState(0), [i, o] = r.useState(), [u, b] = r.useState();
  r.useEffect(() => {
    if (!t) return;
    let p = !0;
    return o(void 0), Promise.resolve().then(() => t()).then(
      (d) => {
        p && o(d.engines);
      },
      () => {
        p && o(null);
      }
    ), () => {
      p = !1;
    };
  }, [t, s]), r.useEffect(() => {
    if (!u) return;
    const p = setTimeout(() => b(void 0), 2e3);
    return () => clearTimeout(p);
  }, [u]);
  const v = async (p) => {
    let d = !1;
    try {
      a ? d = await a(p) : navigator.clipboard?.writeText && (await navigator.clipboard.writeText(p), d = !0);
    } catch {
    }
    b({ copied: d });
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
    _n.map((p) => {
      const d = t ? i?.find(({ engineId: f }) => f === p.engineId) : void 0;
      return /* @__PURE__ */ e.jsxs("div", { className: "ovs-external-engine", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-settings-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: p.displayName }),
          /* @__PURE__ */ e.jsx("span", { children: p.recommended ? "推荐 · Apache-2.0" : "BYO 许可：<= 3 人免费 / >= 4 人需商业授权" }),
          t && /* @__PURE__ */ e.jsx("span", { className: `ovs-vault-hw-badge ${d?.ready ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: d ? so(d) : i === void 0 ? "检测中…" : "未检测" })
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
              onClick: () => void v(p.installHintCommand),
              children: "复制安装命令"
            }
          )
        ] })
      ] }, p.engineId);
    }),
    !i?.some(({ ready: p }) => p) && /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: En }),
    u && /* @__PURE__ */ e.jsx("span", { role: "status", className: `ovs-external-engine-feedback ${u.copied ? "ovs-badge-ok" : "ovs-badge-warn"}`, children: u.copied ? "已复制安装命令" : "无法自动复制，请选中命令手动复制。" })
  ] });
}
const io = [
  { id: "fal", labelZh: "fal（推荐主网关）" },
  { id: "veo", labelZh: "Veo 直连" },
  { id: "kling", labelZh: "Kling 直连" },
  { id: "runway", labelZh: "Runway 直连" },
  { id: "flux", labelZh: "FLUX 直连" },
  { id: "comfyui", labelZh: "本地 ComfyUI" }
], Oa = {
  daily: "按日",
  weekly: "按周",
  monthly: "按月"
}, Pa = "owner/app（例如 fal-ai/... 或 alibaba/happy-wan/...）";
function oo(t) {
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
function Ro({
  open: t,
  locale: a,
  modelPoolConfig: s = Rs,
  budgetGuard: n = $s,
  costLedger: i = [],
  cycleSpentUsd: o,
  currentRunSpentUsd: u = 0,
  initialVaultRecords: b,
  initialEncryptionAvailable: v = !1,
  onClose: p,
  onUpdateModelPool: d,
  onUpdateBudgetGuard: f,
  onListVaultSecrets: h,
  onSearchFalModels: N,
  onProbeExternalCodeVideoEngines: w,
  onCopyText: M,
  onUpsertVaultSecret: L,
  onDeleteVaultSecret: B,
  onVerifyVaultSecret: G
}) {
  const [D, P] = r.useState("fal"), [_, R] = r.useState(b ?? []), [A, Y] = r.useState(
    v
  ), [V, E] = r.useState(""), [C, q] = r.useState(!1), [te, X] = r.useState(null), Z = !!(h && L), U = Z && A, [K, J] = r.useState(!1), [ae, Q] = r.useState(""), [ue, be] = r.useState(""), [S, He] = r.useState(
    "video"
  ), [T, ye] = r.useState("0.28"), [me, $e] = r.useState(
    null
  ), [We, Ke] = r.useState(
    n.runCostCapUsd.toFixed(2)
  ), [Ge, Ue] = r.useState(
    n.projectCostCapUsd.toFixed(2)
  ), [Xe, Fe] = r.useState(
    n.cycleCostCapUsd.toFixed(2)
  ), [De, ve] = r.useState(
    n.cyclePeriod
  ), [Ve, he] = r.useState(null);
  r.useEffect(() => {
    Ke(n.runCostCapUsd.toFixed(2)), Ue(n.projectCostCapUsd.toFixed(2)), Fe(n.cycleCostCapUsd.toFixed(2)), ve(n.cyclePeriod);
  }, [
    n.runCostCapUsd,
    n.projectCostCapUsd,
    n.cycleCostCapUsd,
    n.cyclePeriod
  ]), r.useEffect(() => {
    if (!t || !h) return;
    let y = !0;
    return h().then((oe) => {
      y && (Y(oe.encryptionAvailable), R(oe.records));
    }).catch(() => {
    }), () => {
      y = !1;
    };
  }, [t, h]);
  const Ce = r.useMemo(
    () => Ds(
      s.customFalEndpoints,
      Fs
    ),
    [s.customFalEndpoints]
  ), H = r.useMemo(
    () => Ts(i),
    [i]
  ), de = Math.max(o ?? 0, H), Se = r.useMemo(
    () => Tn({
      budgetGuard: n,
      runSpentUsd: u,
      projectSpentUsd: H,
      cycleSpentUsd: de
    }),
    [n, u, H, de]
  );
  if (!t) return null;
  const qe = _.find((y) => y.providerId === D) ?? null, tt = async () => {
    if (!h) return;
    const y = await h();
    Y(y.encryptionAvailable), R(y.records);
  }, bt = async () => {
    if (!U || !L) return;
    const y = V.trim();
    if (!y) {
      X("请输入有效的 API 密钥后再加密保存。");
      return;
    }
    q(!0), X(null);
    try {
      const oe = await L({
        providerId: D,
        rawApiKey: y
      });
      E(""), X(oe.messageZh), oe.ok && oe.record ? R((re) => [
        ...re.filter((xe) => xe.providerId !== oe.record.providerId),
        oe.record
      ]) : await tt();
    } finally {
      q(!1);
    }
  }, it = async () => {
    if (!G) {
      X("当前预览环境未连接连通性测试通道。");
      return;
    }
    q(!0), X(null);
    try {
      const y = await G(D);
      X(y.messageZh), y.record ? R((oe) => [
        ...oe.filter((re) => re.providerId !== y.record.providerId),
        y.record
      ]) : await tt();
    } finally {
      q(!1);
    }
  }, mt = async () => {
    if (B) {
      q(!0), X(null);
      try {
        await B(D), R(
          (y) => y.filter((oe) => oe.providerId !== D)
        ), E(""), X(`已清除 ${D} 加密密钥，后续远程调用已自动阻断。`);
      } finally {
        q(!1);
      }
    }
  }, ct = (y) => {
    const re = s.enabledModelIds.includes(y) ? s.enabledModelIds.filter((xe) => xe !== y) : [...s.enabledModelIds, y];
    d({ enabledModelIds: re });
  }, Me = () => {
    $e(null);
    const y = ae.trim().toLowerCase();
    if (!$n(y)) {
      $e(
        `端点 ID 格式需为 ${Pa}。`
      );
      return;
    }
    const oe = Number(T);
    if (!Number.isFinite(oe) || oe < 0 || oe > 100) {
      $e("预估单价需在 $0.00–$100.00 之间。");
      return;
    }
    const re = Fn.parse({
      modelId: y,
      displayName: ue.trim() || `自定义 · ${y}`,
      modality: S,
      isCustomEndpoint: !0,
      supportsImageToVideo: S === "video",
      estimatedUnitCostUsd: oe,
      typicalLatencySec: S === "video" ? 30 : 6,
      strengthTags: S === "video" ? ["cinematic_motion"] : ["photoreal", "product_sku"]
    }), xe = [
      ...s.customFalEndpoints.filter(
        (le) => le.modelId !== re.modelId
      ),
      re
    ], Be = s.enabledModelIds.includes(re.modelId) ? s.enabledModelIds : [...s.enabledModelIds, re.modelId];
    d({
      customFalEndpoints: xe,
      enabledModelIds: Be
    }), Q(""), be(""), J(!1);
  }, Ye = (y) => {
    d(y === "single" ? {
      defaultDispatchMode: "single",
      maxConcurrentCompareModels: 1
    } : y === "compare_2" ? {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 2
    } : {
      defaultDispatchMode: "multi_model",
      maxConcurrentCompareModels: 3
    });
  }, Ee = () => {
    const y = Number(We), oe = Number(Ge), re = Number(Xe), xe = Dn.safeParse({
      ...n,
      runCostCapUsd: y,
      projectCostCapUsd: oe,
      cycleCostCapUsd: re,
      cyclePeriod: De,
      autoFallbackToAskOnCap: !0
    });
    if (!xe.success) {
      he({
        ok: !1,
        text: "额度设置无效：需满足 $0.10 ≤ 单次任务上限（≤ $100）≤ 当前工程上限 ≤ 周期累计上限。"
      });
      return;
    }
    f(xe.data), he({
      ok: !0,
      text: `已保存自定义三档上限：单次 $${xe.data.runCostCapUsd.toFixed(2)} / 工程 $${xe.data.projectCostCapUsd.toFixed(2)} / ${Oa[xe.data.cyclePeriod]} $${xe.data.cycleCostCapUsd.toFixed(2)}。`
    });
  }, ze = s.defaultDispatchMode === "single" ? "single" : s.maxConcurrentCompareModels >= 3 ? "compare_3" : "compare_2", pe = [
    {
      key: "run",
      labelZh: "单次任务额度",
      usage: Se.run
    },
    {
      key: "project",
      labelZh: "当前工程额度",
      usage: Se.project
    },
    {
      key: "cycle",
      labelZh: `周期累计额度（${Oa[Se.cyclePeriod]}）`,
      usage: Se.cycle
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
                      className: `ovs-vault-hw-badge ${U ? "ovs-badge-ok" : "ovs-badge-warn"}`,
                      "data-testid": "vault-encryption-status",
                      children: Z ? A ? "硬件钥匙串已启用" : "只读环境变量模式" : "桌面端加密钥匙串未连接（仅在桌面端应用可用）"
                    }
                  )
                ] }),
                Z && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsx("div", { className: "ovs-provider-tabs", role: "tablist", "aria-label": "选择模型服务商", children: io.map((y) => {
                    const oe = _.find((re) => re.providerId === y.id);
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": D === y.id,
                        "data-testid": `vault-provider-tab-${y.id}`,
                        className: `ovs-provider-tab ${D === y.id ? "ovs-provider-tab-active" : ""}`,
                        onClick: () => {
                          P(y.id), E(""), X(null);
                        },
                        children: [
                          /* @__PURE__ */ e.jsx("span", { children: y.labelZh }),
                          oe && /* @__PURE__ */ e.jsx("span", { className: "ovs-dot-configured", "aria-hidden": "true" })
                        ]
                      },
                      y.id
                    );
                  }) }),
                  qe ? /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-vault-stored-row",
                      "data-testid": `vault-stored-record-${qe.providerId}`,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-vault-stored-meta", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "已加密保存：" }),
                          /* @__PURE__ */ e.jsx(
                            "code",
                            {
                              className: "ovs-masked-key-preview",
                              "data-testid": "vault-masked-preview",
                              children: qe.maskedPreview
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-backend-pill", children: qe.storageBackend === "electron_safe_storage_keychain" ? "钥匙串硬件加密" : "环境变量只读" })
                        ] }),
                        (() => {
                          const y = oo(
                            qe.verifyStatus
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
                    D,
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
                        placeholder: D === "fal" ? "输入 fal API Key（密码掩码输入，保存后仅显示脱敏尾号）" : `输入 ${D} API Key（硬件加密，永不写入工程文件）`,
                        value: V,
                        disabled: !U || C,
                        onChange: (y) => E(y.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "vault-save-key-btn",
                        disabled: !U || C,
                        onClick: () => void bt(),
                        children: "加密保存"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "vault-verify-key-btn",
                        disabled: !G || C,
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
                        disabled: !B || C || !qe,
                        onClick: () => void mt(),
                        children: "清除"
                      }
                    )
                  ] }),
                  te && /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "ovs-settings-feedback",
                      role: "status",
                      "data-testid": "vault-feedback",
                      children: te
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
                        onChange: (y) => d({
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
                          className: `ovs-mode-pill ${ze === y.id ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => Ye(y.id),
                          children: y.label
                        },
                        y.id
                      ))
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-model-grid", "data-testid": "fal-model-pool-list", children: Ce.map((y) => {
                  const oe = Ua(y.modelId), re = s.enabledModelIds.includes(
                    y.modelId
                  );
                  return /* @__PURE__ */ e.jsxs(
                    "label",
                    {
                      className: `ovs-model-card ${re ? "ovs-model-card-checked" : ""}`,
                      "data-testid": `model-pool-item-${y.modelId}`,
                      children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: re,
                            onChange: () => ct(y.modelId)
                          }
                        ),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-body", children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-model-card-top", children: [
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-model-name", children: y.displayName }),
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-modality-tag", children: [
                              Wa[y.modality],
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
                            !oe && /* @__PURE__ */ e.jsxs("span", { children: [
                              Qs(
                                y.unitPriceUsd ?? y.estimatedUnitCostUsd ?? void 0,
                                y.pricingUnit?.trim().toLowerCase() ?? "generation"
                              ),
                              " ",
                              "· ~",
                              y.typicalLatencySec,
                              "s"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx(en, { endpointId: y.modelId })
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
                      "aria-label": `添加自定义模型：${Pa}`,
                      onClick: () => {
                        J((y) => !y), $e(null);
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
                K && /* @__PURE__ */ e.jsxs(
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
                          placeholder: Pa,
                          value: ae,
                          onChange: (y) => Q(y.target.value)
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
                          onChange: (y) => be(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "ovs-settings-select",
                          "data-testid": "custom-endpoint-modality-select",
                          value: S,
                          onChange: (y) => He(y.target.value),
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
                          value: T,
                          onChange: (y) => ye(y.target.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-primary btn-compact",
                          "data-testid": "confirm-custom-endpoint-btn",
                          onClick: Me,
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
            ao,
            {
              search: N,
              modelPool: s,
              updateModelPool: d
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
                          className: `ovs-mode-pill ${De === y ? "ovs-mode-pill-active" : ""}`,
                          onClick: () => ve(y),
                          children: Oa[y]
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
                        value: We,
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
                        value: Ge,
                        onChange: (y) => Ue(y.target.value)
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
                        value: Xe,
                        onChange: (y) => Fe(y.target.value)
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
                Ve && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: Ve.ok ? "ovs-settings-feedback" : "ovs-inline-error",
                    role: "status",
                    "data-testid": "budget-caps-feedback",
                    children: Ve.text
                  }
                ),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-bars", "data-testid": "three-tier-budget-bars", children: pe.map(({ key: y, labelZh: oe, usage: re }) => {
                  const xe = Math.min(100, Math.round(re.ratio * 100));
                  return /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: "ovs-budget-bar-row",
                      "data-testid": `budget-bar-${y}`,
                      "data-tone": re.tone,
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-budget-bar-labels", children: [
                          /* @__PURE__ */ e.jsx("span", { children: oe }),
                          /* @__PURE__ */ e.jsxs("span", { className: "ovs-budget-bar-nums", children: [
                            "已用 $",
                            re.effectiveUsedUsd.toFixed(2),
                            " / 上限 $",
                            re.capUsd.toFixed(2),
                            " · 剩余 $",
                            re.remainingUsd.toFixed(2)
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsx("div", { className: "ovs-budget-track", children: /* @__PURE__ */ e.jsx(
                          "div",
                          {
                            className: `ovs-budget-fill ovs-budget-fill-${re.tone}`,
                            style: { width: `${xe}%` }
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
          /* @__PURE__ */ e.jsx(no, { probe: w, copyText: M })
        ] })
      ] })
    }
  );
}
function Ao({
  open: t,
  locale: a,
  discoveredBots: s,
  defaultResponderBotId: n,
  probeDurationMs: i,
  refreshing: o = !1,
  statusMessage: u = null,
  statusTone: b = "info",
  handoffPromptText: v = null,
  autoExpandPrompt: p = !1,
  onClose: d,
  onRefresh: f,
  onAuthorizeBot: h,
  onSetDefaultLead: N,
  onProposeNewBot: w,
  onCopyPrompt: M
}) {
  const [L, B] = r.useState(!1), [G, D] = r.useState(!1), [P, _] = r.useState(p), [R, A] = r.useState(p);
  p && !R ? (A(!0), _(!0)) : !p && R && A(!1);
  const [Y, V] = r.useState("idle"), [E, C] = r.useState("VideoDirectorBot"), [q, te] = r.useState(
    "负责品牌短片分镜编排、镜头调色与节奏审核"
  );
  if (r.useEffect(() => {
    V("idle");
  }, [v]), !t) return null;
  const X = Array.isArray(s) ? s : [], Z = X.filter((S) => S.origin === "orca_real_bot"), U = Z.filter(
    (S) => S.linkState === "linked_ready" || S.linkState === "needs_mcp_setup"
  ), K = Z.filter(
    (S) => S.linkState === "capable_unbound"
  ), J = Z.filter(
    (S) => S.linkState === "unrelated_hidden"
  ), ae = X.filter(
    (S) => S.origin === "builtin_local_perspective"
  ), Q = (S) => {
    S.preventDefault();
    const He = E.trim(), T = q.trim();
    !He || !T || (V("idle"), w(He, T));
  }, ue = async () => {
    if (!v || !M) return;
    let S = !1;
    try {
      S = !!await M(v);
    } catch {
      S = !1;
    }
    S ? V("copied") : (V("failed"), _(!0));
  }, be = (S) => {
    const He = S.hostLabel ?? (S.isRemoteHost ? "远端主机" : "本机");
    return /* @__PURE__ */ e.jsx(
      "span",
      {
        className: `ovs-host-badge ${S.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
        "data-testid": `manage-bot-host-${S.botId}`,
        children: He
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
                onClick: d,
                children: "×"
              }
            )
          ] })
        ] }),
        u && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${b}`,
            role: b === "error" ? "alert" : "status",
            "data-testid": "manage-bots-status-banner",
            "data-banner-tone": b,
            children: [
              /* @__PURE__ */ e.jsx("div", { children: u }),
              v && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "manage-bots-toggle-prompt-btn",
                    "aria-expanded": P,
                    onClick: () => _((S) => !S),
                    children: P ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                P && /* @__PURE__ */ e.jsxs("div", { style: { marginTop: 6 }, children: [
                  /* @__PURE__ */ e.jsx(
                    "pre",
                    {
                      className: "ovs-guided-prompt-pre",
                      "data-testid": "manage-bots-prompt-preview",
                      children: v
                    }
                  ),
                  M && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: Y === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                      style: { marginTop: 6 },
                      "data-testid": "manage-bots-recopy-prompt-btn",
                      "data-copy-state": Y,
                      onClick: () => {
                        ue();
                      },
                      children: Y === "copied" ? "已重新复制 ✓" : Y === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: U.length })
                ] }),
                U.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: ae.length > 0 ? "当前未绑定真实 Orca Bot，正使用内置本地视角（离线模式）。连接 Orca 后可一键加入下方具备视频能力的 Bot。" : "暂无已绑定的真实 Orca Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: U.map((S) => {
                  const He = S.botId === n, T = S.linkState === "linked_ready" && !S.paused;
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
                              className: `aio-status-dot ${T ? "dot-ok" : S.paused ? "dot-warn" : "dot-error"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: S.displayName }),
                              be(S),
                              He && /* @__PURE__ */ e.jsx("span", { className: "ovs-lead-badge", children: "★ 默认负责人" }),
                              S.paused && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-warn", children: "已暂停" }),
                              S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx("span", { className: "ovs-state-badge ovs-state-error", children: "待补齐视频工具" })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: S.specialtySummary })
                          ] })
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-actions", children: [
                          S.linkState === "linked_ready" && !He && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-set-lead-${S.botId}`,
                              onClick: () => N(S.botId),
                              children: "设为默认"
                            }
                          ),
                          S.linkState === "needs_mcp_setup" && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": `manage-bot-fix-mcp-${S.botId}`,
                              onClick: () => h(S.botId, "bind", !0),
                              children: "补齐工具连接"
                            }
                          ),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-secondary btn-compact",
                              "data-testid": `manage-bot-unbind-${S.botId}`,
                              onClick: () => h(S.botId, "unbind"),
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", children: K.length })
                ] }),
                K.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-empty-note", children: "未发现待加入的视频能力 Bot，可点击下方按钮复制指令并在 Orca 中新建专属 Bot。" }) : /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: K.map((S) => /* @__PURE__ */ e.jsxs(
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
                            be(S),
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
                          onClick: () => h(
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
                    "aria-expanded": L,
                    onClick: () => B((S) => !S),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        "其他项目无关 Bot（默认折叠 · ",
                        J.length,
                        " 个已隔离）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { children: L ? "收起 ▲" : "展开查看 ▼" })
                    ]
                  }
                ),
                L && /* @__PURE__ */ e.jsx(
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
                                be(S),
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
                              onClick: () => h(S.botId, "bind", !0),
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
        /* @__PURE__ */ e.jsx("div", { className: "ovs-bots-drawer-footer", children: G ? /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "ovs-propose-bot-form",
            "data-testid": "propose-new-bot-form",
            onSubmit: Q,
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
                    onChange: (S) => C(S.target.value)
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "text",
                    className: "aio-text-input",
                    "data-testid": "propose-bot-purpose-input",
                    placeholder: "职责说明（例如：负责品牌短片分镜编排、调色与节奏审核）",
                    value: q,
                    onChange: (S) => te(S.target.value)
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
                    onClick: () => D(!1),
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
            onClick: () => D(!0),
            children: "新建专属 Bot（复制指令并打开 Orca）"
          }
        ) })
      ] })
    }
  );
}
const ro = Object.freeze([]), _s = Object.freeze({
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
function lo(t) {
  return t.hasVideoStudioMcp || t.installedOvsSkills.length > 0 || !!t.soulCapabilityTag || t.linkState === "linked_ready" || t.linkState === "capable_unbound" || t.linkState === "needs_mcp_setup";
}
function co(t) {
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
function Lt(t, a, s) {
  if (a.length === 0) return "";
  if (s && a.includes(s))
    return s;
  const n = new Set(a), i = t.filter((o) => n.has(o.botId));
  return i.find((o) => o.hasVideoStudioMcp)?.botId ?? i[0]?.botId ?? a[0] ?? "";
}
function va(t) {
  return t.filter((a) => !a.isRemoteHost && lo(a)).map((a) => a.botId);
}
function Oo({
  open: t,
  initialTab: a = "import-group",
  locale: s,
  provisioningMode: n,
  existingGroups: i,
  discoveredBots: o = ro,
  loadingGroups: u = !1,
  busy: b = !1,
  provisioningResult: v = null,
  statusMessage: p = null,
  statusTone: d = "info",
  errorMessage: f = null,
  autoExpandPrompt: h = !1,
  onClose: N,
  onRefreshGroups: w,
  onImportGroup: M,
  onProvisionTemplate: L,
  onRefreshTemplateStatus: B,
  onCopyGuidedSetup: G
}) {
  const D = r.useMemo(
    () => i.filter((m) => m.groupKind !== "custom_bots"),
    [i]
  ), P = r.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const g of o)
      g.origin === "orca_real_bot" && !m.has(g.botId) && m.set(g.botId, co(g));
    for (const g of i)
      for (const O of g.members)
        m.has(O.botId) || m.set(O.botId, O);
    return Array.from(m.values());
  }, [o, i]), _ = D.length > 0, R = D.find((m) => m.isVideoStudioCapable !== !1) ?? D[0] ?? null, [A, Y] = r.useState(a), [V, E] = r.useState(
    () => _ ? "orca-group" : "custom-bots"
  ), [C, q] = r.useState(!1), [te, X] = r.useState("all"), [Z, U] = r.useState(
    () => R?.groupId ?? ""
  ), [K, J] = r.useState(
    () => _ && R ? R.members.map((m) => m.botId) : va(P)
  ), [ae, Q] = r.useState(() => {
    const m = _ && R ? R.members.map((O) => O.botId) : va(P), g = _ && R ? R.members : P;
    return Lt(g, m, "");
  }), [ue, be] = r.useState(!1), [S, He] = r.useState(""), [T, ye] = r.useState("ai-ad-4bot-crew"), me = r.useMemo(
    () => ba.find(
      (m) => m.templateId === T
    ) ?? ba[0],
    [T]
  ), [$e, We] = r.useState(
    me.defaultGroupName
  ), [Ke, Ge] = r.useState(""), [Ue, Xe] = r.useState(
    () => me.members.map((m) => m.roleKey)
  ), [Fe, De] = r.useState(
    () => Object.fromEntries(
      me.members.map((m) => [m.roleKey, m.defaultName])
    )
  ), [ve, Ve] = r.useState(
    () => me.members.find((m) => m.isDefaultLead)?.roleKey ?? me.members[0].roleKey
  ), [he, Ce] = r.useState(!1), [H, de] = r.useState(h), [Se, qe] = r.useState(h);
  h && !Se ? (qe(!0), de(!0)) : !h && Se && qe(!1);
  const [tt, bt] = r.useState(
    "idle"
  );
  r.useEffect(() => {
    t && (Y(a), q(!1));
  }, [t, a]);
  const it = r.useMemo(() => {
    const m = D.map((O) => `${O.groupId}:${O.members.map((ge) => ge.botId).join(",")}`).join("|"), g = P.map((O) => O.botId).join(",");
    return `${m}::${g}`;
  }, [D, P]);
  r.useEffect(() => {
    if (!C) {
      const m = D.length > 0 ? "orca-group" : "custom-bots";
      if (E(m), m === "orca-group") {
        const g = D.find((O) => O.groupId === Z) ?? D.find((O) => O.isVideoStudioCapable !== !1) ?? D[0];
        if (g) {
          U(g.groupId);
          const O = g.members.map((ge) => ge.botId);
          J(O), Q(
            (ge) => Lt(g.members, O, ge)
          );
        }
      } else {
        const g = va(P);
        J(g), Q(
          (O) => Lt(P, g, O)
        );
      }
    }
  }, [it, C]);
  const mt = (m) => {
    const g = ba.find(
      (O) => O.templateId === m
    );
    g && (ye(g.templateId), We(g.defaultGroupName), Xe(g.members.map((O) => O.roleKey)), De(
      Object.fromEntries(g.members.map((O) => [O.roleKey, O.defaultName]))
    ), Ve(
      g.members.find((O) => O.isDefaultLead)?.roleKey ?? g.members[0].roleKey
    ), bt("idle"));
  }, ct = (m) => {
    Xe((g) => {
      if (g.includes(m)) {
        if (g.length <= 1) return g;
        const O = g.filter((ge) => ge !== m);
        return ve === m && O[0] && Ve(O[0]), O;
      }
      return [...g, m];
    });
  };
  if (!t) return null;
  const Me = D.filter(
    (m) => m.isVideoStudioCapable !== !1
  ), Ye = D.filter(
    (m) => m.isVideoStudioCapable === !1
  ), Ee = S.trim().toLowerCase(), ze = Ee ? Ye.map((m) => ({
    ...m,
    members: m.members.filter(
      (g) => g.displayName.toLowerCase().includes(Ee) || g.specialtySummary.toLowerCase().includes(Ee)
    )
  })).filter(
    (m) => m.name.toLowerCase().includes(Ee) || m.members.length > 0
  ) : Ye, pe = Me.length > 0 ? ue ? [...Me, ...ze] : Me : ue ? ze : [], y = pe.find((m) => m.groupId === Z) ?? pe[0] ?? null, oe = (m) => {
    if (q(!0), E(m), m === "custom-bots") {
      const g = va(P);
      J(g), Q(Lt(P, g, ""));
    } else if (y) {
      const g = y.members.map((O) => O.botId);
      J(g), Q(Lt(y.members, g, ""));
    }
  }, re = (m) => {
    U(m.groupId);
    const g = m.members.map((O) => O.botId);
    J(g), Q(Lt(m.members, g, ""));
  }, xe = V === "orca-group" ? y?.members ?? [] : P, Be = V === "custom-bots" && te === "local" ? P.filter((m) => !m.isRemoteHost) : xe, le = new Set(K), at = xe.filter(
    (m) => le.has(m.botId)
  ), je = at.length, _t = xe.length, ft = xe.some((m) => !m.isRemoteHost), xt = xe.some((m) => m.isRemoteHost === !0), ot = ft && xt, Ze = (m) => {
    J((g) => {
      const O = g.includes(m), ge = O ? g.filter((nt) => nt !== m) : [...g, m];
      return O && ae === m ? Q(Lt(xe, ge, "")) : !O && !ae && Q(m), ge;
    });
  }, Ae = (m) => {
    J((g) => g.includes(m) ? g : [...g, m]), Q(m);
  }, Ie = () => {
    const m = Be.map((g) => g.botId);
    J((g) => {
      const O = Array.from(/* @__PURE__ */ new Set([...g, ...m]));
      return Q(
        (ge) => Lt(xe, O, ge)
      ), O;
    });
  }, pt = () => {
    J([]), Q("");
  }, rt = () => {
    const m = xe.filter((g) => !g.isRemoteHost).map((g) => g.botId);
    J(m), Q(
      (g) => Lt(xe, m, g)
    );
  }, st = () => {
    if (je === 0) return;
    const m = at.map((O) => O.botId), g = ae && m.includes(ae) ? ae : m[0] ?? null;
    if (V === "orca-group" && y) {
      M({
        groupId: y.groupId,
        groupName: y.name,
        memberBotIds: m,
        defaultResponderBotId: g
      });
      return;
    }
    M({
      groupId: "orca-custom-bots-selection",
      groupName: "自定义协作编队",
      memberBotIds: m,
      defaultResponderBotId: g
    });
  }, Qe = () => {
    const m = {};
    for (const O of Ue) {
      const ge = (Fe[O] ?? "").trim();
      ge && (m[O] = ge);
    }
    const g = Ke.trim();
    bt("idle"), L({
      templateId: me.templateId,
      groupName: $e.trim() || me.defaultGroupName,
      selectedRoleKeys: [...Ue],
      memberNameOverrides: m,
      defaultLeadRoleKey: ve,
      ...g ? { worktreeSelector: g } : {}
    });
  }, ut = () => {
    const m = me.members.filter((g) => Ue.includes(g.roleKey)).map((g) => ({
      roleKey: g.roleKey,
      requestedName: (Fe[g.roleKey] ?? g.defaultName).trim(),
      isDefaultLead: g.roleKey === ve
    }));
    B({
      templateId: me.templateId,
      groupName: $e.trim() || me.defaultGroupName,
      memberRequests: m
    });
  }, gt = v?.botPromptText ?? v?.guidedGroupSetupPayload?.starterPromptZh ?? null, et = async () => {
    if (!gt || !G) return;
    let m = !1;
    try {
      m = !!await G(gt);
    } catch {
      m = !1;
    }
    m ? bt("copied") : (bt("failed"), de(!0));
  }, lt = v?.memberStatuses ?? [], Oe = lt.filter(
    (m) => m.state === "ready_linked" || m.state === "created_missing_mcp"
  ).length, x = lt.length, z = D.length === 0 && P.length === 0, j = b ? "正在接入本工程…" : V === "orca-group" && y ? `导入「${y.name}」（${je} 位成员）` : `接入已选 ${je} 位 Bot`, ee = (m) => /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "ovs-bots-section",
      "data-testid": "team-wizard-group-preview",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "ovs-bots-section-head", children: [
          /* @__PURE__ */ e.jsx("strong", { children: m }),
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
                onClick: pt,
                children: "清空"
              }
            ),
            ot && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "aio-chip-btn",
                "data-testid": "team-wizard-select-local-btn",
                onClick: rt,
                children: "仅选本机"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", "data-testid": "team-wizard-selected-count", children: [
            "已选 ",
            je,
            " / ",
            _t,
            " 位"
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: Be.map((g) => {
          const O = le.has(g.botId), ge = O && g.botId === ae, nt = g.hostLabel ?? (g.isRemoteHost ? "远端主机" : "本机");
          return /* @__PURE__ */ e.jsxs(
            "li",
            {
              className: `ovs-bot-row ${O ? "" : "ovs-bot-row-muted"}`,
              "data-testid": `team-wizard-member-row-${g.botId}`,
              children: [
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-main", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      className: "ovs-member-checkbox",
                      "data-testid": `team-wizard-member-checkbox-${g.botId}`,
                      "aria-label": `选择 ${g.displayName}`,
                      checked: O,
                      onChange: () => Ze(g.botId)
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `aio-status-dot ${g.hasVideoStudioMcp ? "dot-ok" : "dot-warn"}`,
                      "aria-hidden": "true"
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-info", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-bot-row-title", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: g.displayName }),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-host-badge ${g.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                          "data-testid": `team-wizard-host-badge-${g.botId}`,
                          children: nt
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: `ovs-signal-tag ${g.hasVideoStudioMcp ? "" : "ovs-state-warn"}`,
                          children: g.hasVideoStudioMcp ? "视频工具已就绪" : "待补齐视频工具"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: g.specialtySummary })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-bot-row-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-crown-btn ${ge ? "ovs-crown-active" : ""}`,
                    "data-testid": `team-wizard-pick-lead-${g.botId}`,
                    "aria-pressed": ge,
                    onClick: () => Ae(g.botId),
                    children: ge ? "★ 默认负责人" : "☆ 设为默认"
                  }
                ) })
              ]
            },
            g.botId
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
              onClick: N,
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
              onClick: () => Y("import-group"),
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
              onClick: () => Y("create-template"),
              children: "从模板创建团队"
            }
          )
        ] }),
        p && /* @__PURE__ */ e.jsx(
          "div",
          {
            className: `aio-hub-banner aio-hub-banner-${d}`,
            role: d === "error" ? "alert" : "status",
            "data-testid": "team-wizard-status-banner",
            "data-banner-tone": d,
            children: p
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
                          className: `ovs-import-mode-btn ${V === "orca-group" ? "ovs-import-mode-active" : ""}`,
                          "data-testid": "team-wizard-mode-orca-group",
                          "aria-pressed": V === "orca-group",
                          onClick: () => oe("orca-group"),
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
                          onClick: () => oe("custom-bots"),
                          children: "按 Bot 自选"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsxs("div", { className: "ovs-wizard-toolbar-right", children: [
                  V === "orca-group" && Ye.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    ue && /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "search",
                        className: "aio-text-input ovs-wizard-search-input",
                        "data-testid": "team-wizard-other-search-input",
                        placeholder: "搜索其他项目群组…",
                        value: S,
                        onChange: (m) => He(m.target.value)
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "aio-chip-btn",
                        "data-testid": "team-wizard-toggle-other-groups-btn",
                        "aria-expanded": ue,
                        onClick: () => be((m) => !m),
                        children: ue ? "收起其他项目群组" : `展开其他项目群组 (${Ye.length})`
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
                            className: `ovs-import-mode-btn ${te === "local" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-local",
                            "aria-pressed": te === "local",
                            onClick: () => X("local"),
                            children: "仅本机"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-import-mode-btn ${te === "all" ? "ovs-import-mode-active" : ""}`,
                            "data-testid": "team-wizard-filter-all",
                            "aria-pressed": te === "all",
                            onClick: () => X("all"),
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
                      disabled: u,
                      onClick: w,
                      children: u ? "刷新中…" : "刷新发现"
                    }
                  )
                ] })
              ] }),
              z ? /* @__PURE__ */ e.jsxs(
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
                        onClick: () => Y("create-template"),
                        children: "去「从模板创建团队」→"
                      }
                    )
                  ]
                }
              ) : V === "orca-group" ? pe.length === 0 ? /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-wizard-empty-box",
                  "data-testid": "team-wizard-no-orca-groups",
                  children: [
                    /* @__PURE__ */ e.jsx("strong", { children: "暂未发现已创建的 Orca Group" }),
                    /* @__PURE__ */ e.jsxs("p", { className: "ovs-bots-empty-note", children: [
                      "已发现 ",
                      P.length,
                      " 位可用 Bot，你可以直接切换到「按 Bot 自选」勾选所需成员，或先在 Orca 中建群。"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-primary btn-compact",
                        "data-testid": "team-wizard-switch-to-custom-bots-btn",
                        onClick: () => oe("custom-bots"),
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
                    children: pe.map((m) => {
                      const g = y?.groupId === m.groupId, O = m.hostLabel ?? (m.isRemoteHost ? "远端主机" : "本机");
                      return /* @__PURE__ */ e.jsxs(
                        "button",
                        {
                          type: "button",
                          className: `ovs-group-select-card ${g ? "ovs-group-select-active" : ""}`,
                          "data-testid": `team-wizard-group-item-${m.groupId}`,
                          "aria-pressed": g,
                          onClick: () => re(m),
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-head", children: [
                              /* @__PURE__ */ e.jsx("strong", { children: m.name }),
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-group-card-badges", children: [
                                /* @__PURE__ */ e.jsx(
                                  "span",
                                  {
                                    className: `ovs-host-badge ${m.isRemoteHost ? "ovs-host-badge-remote" : ""}`,
                                    "data-testid": `team-wizard-group-host-${m.groupId}`,
                                    children: O
                                  }
                                ),
                                /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                                  m.members.length,
                                  " 位成员"
                                ] })
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.members.map((ge) => ge.displayName).join(" · ") })
                          ]
                        },
                        m.groupId
                      );
                    })
                  }
                ),
                y && ee(`成员勾选：${y.name}`),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || !y || je === 0,
                    onClick: st,
                    children: j
                  }
                ) })
              ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                ee("按 Bot 自由勾选成员"),
                /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn btn-primary",
                    "data-testid": "team-wizard-import-submit-btn",
                    disabled: b || je === 0,
                    onClick: st,
                    children: j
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
                  children: ba.map((m) => {
                    const g = m.templateId === me.templateId;
                    return /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        className: `ovs-template-card ${g ? "ovs-template-card-active" : ""}`,
                        "data-testid": `team-template-card-${m.templateId}`,
                        "aria-pressed": g,
                        onClick: () => mt(m.templateId),
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-card-head", children: [
                            /* @__PURE__ */ e.jsx("strong", { children: m.titleZh }),
                            /* @__PURE__ */ e.jsxs("span", { className: "aio-soft-pill", children: [
                              m.members.length,
                              " 人"
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "ovs-template-card-desc", children: m.summaryZh }),
                          /* @__PURE__ */ e.jsx("div", { className: "ovs-template-role-pills", children: m.members.map((O) => /* @__PURE__ */ e.jsx("span", { className: "ovs-role-capsule", children: O.isDefaultLead ? `★ ${O.defaultName}` : O.defaultName }, O.roleKey)) })
                        ]
                      },
                      m.templateId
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
                  "aria-expanded": he,
                  onClick: () => Ce((m) => !m),
                  children: he ? "高级选项：自定义成员名称 ▾" : "高级选项：自定义成员名称 ▸"
                }
              ),
              he && /* @__PURE__ */ e.jsxs(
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
                            value: $e,
                            onChange: (m) => We(m.target.value),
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
                            onChange: (m) => Ge(m.target.value),
                            placeholder: "留空则不绑定特定分支"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-bots-list", children: me.members.map((m) => {
                      const g = Ue.includes(m.roleKey), O = m.roleKey === ve;
                      return /* @__PURE__ */ e.jsx(
                        "li",
                        {
                          className: `ovs-bot-row ovs-template-member-row ${g ? "" : "ovs-bot-row-muted"}`,
                          "data-testid": `team-template-member-${m.roleKey}`,
                          children: /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-left", children: [
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "checkbox",
                                "data-testid": `team-member-toggle-${m.roleKey}`,
                                checked: g,
                                onChange: () => ct(m.roleKey)
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-fields", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "ovs-template-member-top", children: [
                                /* @__PURE__ */ e.jsx(
                                  "input",
                                  {
                                    type: "text",
                                    className: "aio-text-input ovs-member-name-input",
                                    "data-testid": `team-member-name-input-${m.roleKey}`,
                                    disabled: !g,
                                    value: Fe[m.roleKey] ?? m.defaultName,
                                    onChange: (ge) => De((nt) => ({
                                      ...nt,
                                      [m.roleKey]: ge.target.value
                                    }))
                                  }
                                ),
                                /* @__PURE__ */ e.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: !g,
                                    className: `ovs-crown-btn ${O ? "ovs-crown-active" : ""}`,
                                    "data-testid": `team-member-lead-btn-${m.roleKey}`,
                                    onClick: () => Ve(m.roleKey),
                                    children: O ? "★ 默认" : "☆"
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-bot-row-desc", children: m.purposeOneLine })
                            ] })
                          ] })
                        },
                        m.roleKey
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
                    disabled: b || Ue.length === 0,
                    onClick: Qe,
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
                    onClick: ut,
                    children: "已完成创建 · 刷新并绑定"
                  }
                )
              ] }),
              lt.length > 0 && /* @__PURE__ */ e.jsxs(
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
                            Oe,
                            " / ",
                            x
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-member-status-chips", children: lt.map((m) => {
                      const g = _s[m.state] ?? _s.awaiting_bot_chat_handoff;
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-member-status-chip",
                          "data-testid": `team-member-status-${m.roleKey}`,
                          "data-approval-state": m.state,
                          children: [
                            /* @__PURE__ */ e.jsx("span", { children: m.isDefaultLead ? `★ ${m.displayName}` : m.displayName }),
                            /* @__PURE__ */ e.jsx("span", { className: `ovs-prov-state-badge ${g.cls}`, children: g.label })
                          ]
                        },
                        m.roleKey
                      );
                    }) })
                  ]
                }
              ),
              gt && /* @__PURE__ */ e.jsxs("div", { "data-testid": "team-wizard-prompt-disclosure", children: [
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-wizard-disclosure-btn",
                    "data-testid": "team-wizard-toggle-prompt-btn",
                    "aria-expanded": H,
                    onClick: () => de((m) => !m),
                    children: H ? "收起指令内容 ▾" : "查看指令内容 ▸"
                  }
                ),
                H && /* @__PURE__ */ e.jsxs(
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
                          children: gt
                        }
                      ),
                      /* @__PURE__ */ e.jsx("div", { className: "ovs-wizard-footer-actions", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: tt === "failed" ? "btn btn-compact ovs-btn-copy-failed" : "btn btn-secondary btn-compact",
                          "data-testid": "team-wizard-copy-guided-btn",
                          "data-copy-state": tt,
                          onClick: () => {
                            et();
                          },
                          children: tt === "copied" ? "已重新复制 ✓" : tt === "failed" ? "复制失败，请手动 Cmd+C" : "重新复制指令"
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
function uo(t) {
  return Jt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Po({
  open: t,
  locale: a,
  pendingPatches: s,
  pendingNeedsMeCards: n,
  activeExecutionPlan: i,
  conflictSessions: o,
  autoApprovePolicy: u,
  conflictAuditLog: b,
  rolledBackAuditIds: v,
  activeComparePatchId: p,
  activeCompareCandidateId: d,
  onClose: f,
  onAcceptPatch: h,
  onRejectPatch: N,
  onToggleComparePatch: w,
  onSelectNeedsMeOption: M,
  onFreeformNeedsMeReply: L,
  onToggleSplitCompareCandidate: B,
  onToggleAutoApprovePolicy: G,
  onRollbackConflictAudit: D
}) {
  if (!t) return null;
  const P = new Set(v), _ = [...b].reverse().find((R) => !P.has(R.auditId));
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
            children: n.map((R) => {
              const A = R.conflictId ? o.find((Y) => Y.conflictId === R.conflictId) ?? null : null;
              return /* @__PURE__ */ e.jsx(
                qs,
                {
                  locale: a,
                  card: R,
                  activePlan: i,
                  conflictSession: A,
                  autoApprovePolicy: u,
                  conflictAuditLog: b,
                  rolledBackAuditIds: v,
                  activeCompareCandidateId: d,
                  onSelectOption: M,
                  onFreeformReply: L,
                  onToggleSplitComparePatch: B,
                  onToggleAutoApprovePolicy: G,
                  onRollbackConflictAudit: D
                },
                R.decisionId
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
                  onClick: () => D(_.auditId),
                  children: "一键回滚"
                }
              )
            ]
          }
        ),
        s.length === 0 && n.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-empty-inbox", children: "当前暂无待采纳提案。请在左侧 Orca 原生协作群中向 Bots 下达剪辑或调色指令。" }) : /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-list", children: s.map((R) => {
          const A = uo(R.authorBotId), Y = p === R.patchId;
          return /* @__PURE__ */ e.jsxs(
            "article",
            {
              className: "aio-proposal-card",
              "data-testid": `plugin-proposal-card-${R.patchId}`,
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
                /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: R.summaryZh ?? "Bot 参数调整提案" }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-primary btn-compact",
                      "data-testid": `plugin-proposal-accept-${R.patchId}`,
                      onClick: () => h(R.patchId),
                      children: "采纳"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${Y ? "aio-btn-active" : ""}`,
                      onClick: () => w(R.patchId),
                      children: Y ? "退出对比" : "分屏对比"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      onClick: () => N(R.patchId),
                      children: "忽略"
                    }
                  )
                ] })
              ]
            },
            R.patchId
          );
        }) })
      ]
    }
  );
}
const mo = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function zo({ project: t, clip: a, queueAvailable: s, ready: n, quote: i, run: o, adopt: u, audition: b, openSettings: v, focusPrompt: p }) {
  const [d, f] = r.useState(!1), [h, N] = r.useState([]), [w, M] = r.useState(""), L = r.useRef(null);
  r.useEffect(() => {
    p && L.current?.focus();
  }, [p]);
  const [B, G] = r.useState(5), [D, P] = r.useState("480p"), [_, R] = r.useState("16:9"), [A, Y] = r.useState(!1), [V, E] = r.useState({}), [C, q] = r.useState(), [te, X] = r.useState(!1), [Z, U] = r.useState(), K = t.modelPoolConfig ?? Rs, J = r.useMemo(() => Ds(K.customFalEndpoints).filter((T) => T.modality === "video" && K.enabledModelIds.includes(T.modelId)), [K]), ae = a?.id ?? "new-shot", Q = r.useMemo(() => {
    const T = h.filter((me) => J.some(($e) => $e.modelId === me)), ye = (me) => V[me]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ae,
      prompt: w.trim(),
      endpointIds: (T.length ? T : J.slice(0, 1).map((me) => me.modelId)).slice(0, d ? 3 : 1),
      dispatchMode: d ? "multi_model" : "single",
      durationSec: B,
      resolution: D,
      aspectRatio: _,
      audio: A,
      startImageUrl: V.startImageUrl?.trim() || void 0,
      endImageUrl: V.endImageUrl?.trim() || void 0,
      videoUrl: V.videoUrl?.trim() || void 0,
      referenceImageUrls: ye("referenceImageUrls"),
      referenceVideoUrls: ye("referenceVideoUrls"),
      referenceAudioUrls: ye("referenceAudioUrls")
    };
  }, [w, J, h, d, ae, t.id, B, D, _, A, V]);
  r.useEffect(() => {
    if (!s || !n || !i || !Q.prompt || !Q.endpointIds.length || !Q.durationSec || Q.durationSec < 2 || Q.durationSec > 45) return;
    let T = !0;
    const ye = setTimeout(() => {
      i(Q).then((me) => {
        T && q({ request: Q, quote: me });
      }).catch(() => {
        T && q({ request: Q, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      T = !1, clearTimeout(ye);
    };
  }, [s, n, i, Q, t.costLedger, t.budgetGuard]);
  const ue = C?.request === Q ? C.quote : void 0, be = ue?.ok ? ue.reservedCostUsd : ue?.estimatedCostUsd, S = t.tracks.filter((T) => T.kind === "take-candidates").flatMap((T) => T.clips.flatMap((ye) => ye.takes.filter((me) => me.mediaRef.metadata?.gatewayProviderId === "fal").map((me) => ({ carrier: ye, take: me })))), He = async () => {
    if (!(te || !ue?.ok)) {
      X(!0), U(void 0);
      try {
        U(await o({ ...Q, confirmedMaxCostUsd: ue.reservedCostUsd }));
      } catch {
        U({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        X(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: L, value: w, maxLength: 4e3, disabled: te, onChange: (T) => M(T.target.value) })
    ] }),
    s ? n ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: te, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: d, onChange: (T) => f(T.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: d,
            value: d ? [...Q.endpointIds] : Q.endpointIds[0] ?? "",
            onChange: (T) => N(Array.from(T.target.selectedOptions, (ye) => ye.value).slice(0, 3)),
            children: [
              !J.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              J.map((T) => /* @__PURE__ */ e.jsx("option", { value: T.modelId, children: T.displayName }, T.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: B, onChange: (T) => G(Number(T.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: D, onChange: (T) => P(ns.parse(T.target.value)), children: ns.options.map((T) => /* @__PURE__ */ e.jsx("option", { children: T }, T)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: _, onChange: (T) => R(is.parse(T.target.value)), children: is.options.map((T) => /* @__PURE__ */ e.jsx("option", { children: T }, T)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: A, onChange: (T) => Y(T.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        mo.map(([T, ye]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          ye,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: V[T] ?? "",
              placeholder: T.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (me) => E({ ...V, [T]: me.target.value })
            }
          )
        ] }, T))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        be !== void 0 && `预占 $${be.toFixed(2)} · `,
        ue?.ok ? "预算充足" : ue?.messageZh ?? "填写生成参数后显示预算与费用。",
        ue?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void He(), disabled: !ue?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (te || Z) && /* @__PURE__ */ e.jsx("p", { role: "status", children: te ? "正在生成并下载候选镜头…" : Z?.messageZh }),
    Z?.lanes?.filter((T) => !T.ok).map((T) => /* @__PURE__ */ e.jsxs("small", { children: [
      T.endpointId,
      "：",
      T.errorMessage ?? "生成失败"
    ] }, T.endpointId)),
    S.map(({ carrier: T, take: ye }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: ye.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => b(T.id, ye.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => u(ye.id), children: "采用到主轨 V1" })
    ] }, ye.id))
  ] });
}
export {
  wo as A,
  Kn as B,
  yo as D,
  Do as E,
  zo as F,
  $o as G,
  No as I,
  So as M,
  To as O,
  Po as P,
  Fo as S,
  Oo as T,
  ps as W,
  vo as a,
  ga as b,
  us as c,
  Qn as d,
  go as e,
  xo as f,
  da as g,
  Mo as h,
  Gs as i,
  Co as j,
  _o as k,
  Eo as l,
  Io as m,
  Ro as n,
  Ao as o,
  fo as p,
  Yi as q,
  cs as r,
  jo as s,
  Ui as t,
  ko as u,
  Ss as v
};
