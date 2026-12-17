/* Bundled offline from IcestoneTech/video-studio-core@c40f20e52d73e9434c3722e76c3987d998444e8d (@ovs/workbench-ui) */
import { a1 as la, J as ve, a2 as Sa, E as Aa, u as es, z as ts, i as Et, K as Dn, B as ga, a3 as as, a4 as ns, a5 as Gt, a6 as ss, a7 as is, h as Xa, a8 as ta, a9 as Ga, aa as Ja, ab as rs, ac as os, ad as Ya, ae as ls, BROADCAST_MENTION_ALIASES as cs, af as ds, ag as us, ah as ms, ai as hs, I as Wt, N as Qa, aj as ps, ak as fs, al as bs, getMathExplainerTemplate as xa, e as gs, d as xs, MATH_EXPLAINER_TEMPLATES as en, am as vs, D as ys, an as Ns, ao as ks, H as tn, k as an } from "./core-schema.js";
import { r as d, j as e } from "./react-vendor.js";
import { c as Cs, a as ws, e as $n, N as Ss, r as Ma, C as Ms, b as ja, W as js, p as Is, d as Ts, g as Fn, f as _s, h as Es, i as ba, j as Ds, k as $s, l as Fs, m as va, n as An, o as Ia, M as nn, P as sn } from "./ovs-engines.js";
const As = Cs();
function ca(t) {
  const a = /* @__PURE__ */ new Set(), n = [];
  for (const s of [...t, ...As])
    a.has(s.id) || (a.add(s.id), n.push(s));
  return n;
}
function rn(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: $n(t) };
  } catch (a) {
    return a instanceof Ss ? {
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
function on() {
  return new js();
}
function Yi(t) {
  return Is(t);
}
function Rn(t, a, n) {
  const s = t ? a?.[t] : void 0;
  if (!s) return;
  const i = n?.fromSeed ? a?.[n.fromSeed] : s, r = n?.toSeed ? a?.[n.toSeed] : s;
  if (!(!n?.fadeFromBlack && !i || !n?.fadeToBlack && !r))
    return { source: s, from: i, to: r };
}
function Ra(t, a, n) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const s = ws(a, n);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = a, i.height = n;
  const r = i.getContext("2d");
  if (!r) return s;
  const l = r.createImageData(a, n);
  l.data.set(s.data), r.putImageData(l, 0, 0);
  const p = a * 0.075, x = a - 2 * p, b = Math.min(a, n);
  r.save(), r.beginPath(), r.rect(p, 0, x, n * 0.55), r.clip(), r.fillStyle = "#ceac87", r.font = `600 ${b * 0.036}px monospace`, r.fillText(`STORYBOARD · ${la(t.timelineStart)} · ${ve(t.sourceRange.duration).toFixed(2)}s`, p, n * 0.14, x), r.fillStyle = "#f1ede7", r.font = `600 ${b * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: f } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const h = u.length - 1, g = u[h] + f;
    if (r.measureText(g).width <= x) u[h] = g;
    else if (h === 0 && u[h] && r.measureText(f).width <= x) u.push(f.trimStart());
    else {
      let k = u[h].trimEnd();
      for (; k.includes(" ") && r.measureText(k + "…").width > x; )
        k = k.slice(0, k.lastIndexOf(" ")).trimEnd();
      const N = Array.from(new Intl.Segmenter().segment(k || g.trimEnd()), (D) => D.segment);
      for (; N.length && r.measureText(N.join("") + "…").width > x; ) N.pop();
      u[h] = N.join("") + "…";
      break;
    }
  }
  return u.forEach((f, h) => r.fillText(f, p, n * (0.25 + h * 0.092), x)), r.fillStyle = "#c3bbb1", r.font = `${b * 0.04}px system-ui`, r.fillText("待绑定实拍或渲染视频素材", p, n * (0.26 + u.length * 0.092), x), r.restore(), { width: a, height: n, data: r.getImageData(0, 0, a, n).data };
}
function ln(t) {
  const a = t.width ?? 320, n = t.height ?? 180, s = t.transitionBlend, i = Rn(t.activeClip?.id, t.decodedFrames, s), r = i ? void 0 : Ra(t.activeClip, a, n);
  if (r) {
    const x = { graph: t.graph, sourceFrame: r, luts: ca(t.luts) };
    return t.renderer?.renderFrame(x) ?? Ma(x, t.capability);
  }
  if (!i)
    return {
      frame: ja(a, n, [10, 14, 24, 255]),
      plan: $n(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? Ms,
      renderTimeMs: 0
    };
  const { source: l } = i, p = ca(t.luts);
  if (s) {
    const x = i.from && !s.fadeFromBlack ? i.from : ja(a, n, [10, 14, 24, 255]), b = i.to && !s.fadeToBlack ? i.to : ja(a, n, [10, 14, 24, 255]), u = t.graph.nodes.find((h) => h.kind === "output"), f = u ? t.graph.edges.find((h) => h.toNodeId === u.id) : void 0;
    if (u && f) {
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
          ...t.graph.edges.filter((g) => g.id !== f.id),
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
        graph: h,
        sourceFrame: x,
        secondarySources: { secondary: b },
        luts: p
      }) : Ma(
        {
          graph: h,
          sourceFrame: x,
          secondarySources: { secondary: b },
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
  }) : Ma(
    {
      graph: t.graph,
      sourceFrame: l,
      luts: p
    },
    t.capability
  );
}
function Pn(t) {
  return Aa(t.tracks).all.filter((a) => a.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(a.mediaRef.uri));
}
function Qi(t, a) {
  const [n, s] = d.useState();
  d.useEffect(() => {
    if (!a) {
      s(void 0);
      return;
    }
    let p = !0;
    const x = Aa(t.tracks).all, b = /* @__PURE__ */ new Set();
    return Promise.all(x.map(async (u) => {
      if (u.mediaRef.kind === "missing") b.add(u.id);
      else try {
        await a(u.mediaRef.uri);
      } catch {
        b.add(u.id);
      }
    })).then(() => {
      p && s({ project: t, ids: b });
    }), () => {
      p = !1;
    };
  }, [t, a]);
  const { video: i, all: r } = Aa(t.tracks), l = a && n?.project === t ? r.filter((p) => n.ids.has(p.id)) : Pn(t);
  return {
    pending: !!a && n?.project !== t,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < r.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const er = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ha = null;
function Wa(t, a = {}) {
  const n = a.videoCodec ?? "h264_videotoolbox", s = a.container ?? (n === "prores_ks" ? "mov" : "mp4");
  return {
    container: s,
    videoCodec: n,
    audioCodec: a.audioCodec ?? (n === "prores_ks" ? "pcm_s16le" : "aac"),
    width: a.width ?? t.settings.width,
    height: a.height ?? t.settings.height,
    fps: a.fps ?? t.settings.fps,
    bitrateKbps: a.bitrateKbps ?? 18e3,
    pixelFormat: a.pixelFormat ?? (n === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: a.outputFileName ?? `${t.id}-rev${t.revision}.${s}`
  };
}
function Rs(t, a, n) {
  const s = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (f) => f.kind !== "take-candidates"
  ), r = t.tracks.length - i.length, l = i.reduce(
    (f, h) => f + h.clips.length,
    0
  ), p = t.tracks.reduce((f, h) => f + h.clips.length, 0);
  if (a === "otio") {
    const f = cn(t, "otio", n);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "OpenTimelineIO 0.16 JSON (Stage-A Seam Preview)",
      fileName: `${s}.otio`,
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
    const f = cn(t, "fcpxml", n);
    return {
      format: a,
      mode: "stage-a-preview",
      title: "DaVinci Resolve FCPXML v1.10 (Stage-A Seam Preview)",
      fileName: `${s}.fcpxml`,
      mimeType: "application/xml",
      content: JSON.stringify(
        {
          seamStatus: "awaiting-provider-registration",
          expectedProvider: "@ovs/export-interop",
          manifest: f,
          nonLeakagePolicy: {
            committedTracks: i.length,
            committedClips: l,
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
        { label: "Committed Clips", value: String(l) },
        {
          label: "Excluded Take Tracks",
          value: String(r)
        }
      ]
    };
  }
  const x = Wa(t, n.localRender), b = n.alphaMode ?? "none", u = n.outputDir ?? ".work/renders";
  return {
    format: a,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: x.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: b,
        localRender: x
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
      { label: "Codec", value: x.videoCodec },
      { label: "Container", value: x.container },
      { label: "Alpha", value: b }
    ]
  };
}
function Ta(t, a, n = {}) {
  const s = n.provider !== void 0 ? n.provider : Ha;
  if (!s)
    return Rs(t, a, n);
  const i = `${t.id}-rev${t.revision}`;
  if (a === "otio") {
    const f = s.serializeProjectToOtio(t, {
      schemaVersion: n.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
      includeMarkers: n.otio?.includeMarkers ?? !0,
      prettyPrint: n.otio?.prettyPrint ?? !0
    }), h = s.validateOtioDocument(f.json);
    return {
      format: a,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: f.json,
      validationValid: h.valid,
      validationIssues: h.issues.map((g) => `${g.path}: ${g.message}`),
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
    const f = s.exportProjectToFcpxml(t, {
      version: n.fcpxml?.version ?? "1.10",
      targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
    }), h = s.validateFcpxmlDocument(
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
      validationIssues: h.issues.map((g) => `${g.path}: ${g.message}`),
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
  const r = s.createDefaultLocalRenderSpec(
    t,
    n.localRender
  ), l = n.outputDir ?? ".work/renders";
  let p = n.overlayAssets;
  if (!p && n.captureOverlayAssets) {
    const f = n.captureOverlayAssets(t, r, { outputDir: l });
    f && typeof f == "object" && !("then" in f && typeof f.then == "function") && (p = f);
  }
  const x = p !== void 0 && Object.keys(p).length > 0, b = s.planFfmpegRender(t, r, {
    outputDir: l,
    alphaMode: n.alphaMode,
    ...n.mediaPathMap ? { mediaPathMap: n.mediaPathMap } : {},
    ...x ? { commercialMotionOverlayMap: p } : {},
    ...n.overlayFpsMap && Object.keys(n.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: n.overlayFpsMap } : {}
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
    fileName: r.outputFileName,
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
async function tr(t, a, n = {}) {
  if (a === "local-render" && n.captureOverlayAssets) {
    if (n.signal?.aborted)
      return Ta(t, a, {
        ...n,
        captureOverlayAssets: void 0
      });
    const s = n.provider !== void 0 ? n.provider : Ha, i = s ? s.createDefaultLocalRenderSpec(t, n.localRender) : Wa(t, n.localRender), r = n.outputDir ?? ".work/renders", p = {
      ...await n.captureOverlayAssets(t, i, {
        outputDir: r,
        ...n.signal ? { signal: n.signal } : {}
      }) ?? {},
      ...n.overlayAssets ?? {}
    };
    return Ta(t, a, {
      ...n,
      overlayAssets: p
    });
  }
  return Ta(t, a, n);
}
function cn(t, a, n = {}) {
  const s = n.id ?? `exp_${a}_${t.exportManifests.length + 1}`, i = n.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (a === "otio")
    return Sa.parse({
      id: s,
      projectId: t.id,
      projectRevision: t.revision,
      format: "otio",
      otio: {
        schemaVersion: n.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: n.otio?.includeTakeCandidates ?? !0,
        includeMarkers: n.otio?.includeMarkers ?? !0,
        prettyPrint: n.otio?.prettyPrint ?? !0
      },
      createdAt: i
    });
  if (a === "fcpxml")
    return Sa.parse({
      id: s,
      projectId: t.id,
      projectRevision: t.revision,
      format: "fcpxml",
      fcpxml: {
        version: n.fcpxml?.version ?? "1.10",
        targetApp: n.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: n.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: n.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: i
    });
  const r = n.provider !== void 0 ? n.provider : Ha, l = r ? r.createDefaultLocalRenderSpec(t, n.localRender) : Wa(t, n.localRender);
  return Sa.parse({
    id: s,
    projectId: t.id,
    projectRevision: t.revision,
    format: "local-render",
    localRender: l,
    createdAt: i
  });
}
const Yt = 0.25, Qt = 8, _a = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Ps(t, a) {
  const n = ga(t), s = ga(a);
  return n.num === s.num && n.den === s.den;
}
function Pa(t, a) {
  return Ps(t.rate, a) ? { value: t.value, rate: a } : Dn(t, a, "nearest");
}
function ar(t) {
  if (!t.selectedClipId) return null;
  for (const a of t.tracks) {
    const n = a.clips.find((s) => s.id === t.selectedClipId);
    if (n) return n;
  }
  return null;
}
function Ht(t, a) {
  return Pa(t.sourceRange.duration, a).value;
}
function Os(t, a = 15) {
  const n = t.settings.fps, s = Math.max(1, Math.round(n));
  let i = s * a;
  for (const r of t.tracks)
    for (const l of r.clips) {
      const p = l.timelineStart.value + Ht(l, n);
      p > i && (i = p);
    }
  return Math.max(s, i);
}
function dn(t, a) {
  if (a === "in")
    return _a.find((s) => s > t + 1e-6) ?? Qt;
  for (let n = _a.length - 1; n >= 0; n--) {
    const s = _a[n];
    if (s < t - 1e-6)
      return s;
  }
  return Yt;
}
function Ls(t) {
  const a = t.settings.fps, n = [];
  for (const s of t.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const r = Pa(i.time, a);
          r.value >= 0 && n.push({
            id: i.beat.id,
            frame: r.value,
            time: r,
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
        const r = Pa(i.sourceRange.duration, a);
        for (const l of i.beatMarkers) {
          if (l.time.value < 0 || es(l.time, r) > 0) continue;
          const p = ts(i.timelineStart, l.time, a);
          p.value >= 0 && n.push({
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
  return n.sort((s, i) => s.frame !== i.frame ? s.frame - i.frame : s.isDownbeat !== i.isDownbeat ? s.isDownbeat ? -1 : 1 : s.strength !== i.strength ? i.strength - s.strength : s.id.localeCompare(i.id)), n;
}
function Bs(t, a, n) {
  const s = Math.max(0, Math.floor(t)), i = Math.max(1, s), r = Math.max(1, Math.round(a)), l = n >= 4 ? 0.5 : n >= 2 ? 1 : n >= 1 ? 2 : n >= 0.5 ? 3 : 5, p = Math.max(1, Math.round(r * l)), x = [4, 5, 3, 2].find(
    (h) => p >= h && p % h === 0
  ), b = x ?? (p >= 4 ? 4 : Math.max(1, p)), u = [];
  let f = -1;
  for (let h = 0; h <= s; h += p) {
    h !== f && (u.push({
      frame: h,
      pct: Math.min(100, h / i * 100),
      label: la(Et(h, a)),
      isMajor: !0
    }), f = h);
    for (let g = 1; g < b; g += 1) {
      const k = x ? h + p / x * g : h + Math.round(p * g / b);
      k <= f || k >= h + p || k > s || (u.push({
        frame: k,
        pct: Math.min(100, k / i * 100),
        label: "",
        isMajor: !1
      }), f = k);
    }
  }
  return u;
}
function zs(t, a = 48) {
  let n = 2166136261;
  for (let r = 0; r < t.length; r++)
    n ^= t.charCodeAt(r), n = Math.imul(n, 16777619);
  const s = [], i = Math.max(8, a);
  for (let r = 0; r < i; r++) {
    n = Math.imul(n ^ r + 1, 1664525) + 1013904223;
    const l = (n >>> 0) % 1e3 / 1e3, p = 0.5 + 0.5 * Math.sin(r / i * Math.PI * 6), x = 0.2 + (0.45 * l + 0.3 * p);
    s.push(Number(Math.min(0.95, Math.max(0.18, x)).toFixed(3)));
  }
  return s;
}
function nr(t) {
  return as(t);
}
function sr(t, a) {
  return ns(t, a);
}
const un = Object.freeze([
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
]), ir = Object.freeze({
  status: "not_installed",
  platform: "darwin",
  version: null,
  aerenderPath: null,
  installedPlugins: [],
  remoteNodeConfigured: !1,
  remoteNodeHealthy: !1,
  activeTier: "native_motion_webgpu"
}), rr = Object.freeze([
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
function or(t, a = 120, n = 48e3) {
  const s = Math.max(1, Math.min(30, t)), i = Math.max(60, Math.min(200, a)), r = Math.round(s * n), l = new Float32Array(r), p = Math.round(60 / i * n), x = Math.round(0.025 * n);
  for (let b = 0; b < r; b += p) {
    const u = Math.min(r, b + x);
    for (let f = b; f < u; f += 1) {
      const h = 1 - (f - b) / x, g = (f - b) / n;
      l[f] = 0.85 * h * Math.sin(2 * Math.PI * 120 * g);
    }
  }
  return l;
}
const Hs = 220, mn = 750, hn = 864e5, pn = 9e4, fn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ea = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Ea = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Va(t) {
  let a = 2166136261;
  for (let n = 0; n < t.length; n++)
    a ^= t.charCodeAt(n), a = Math.imul(a, 16777619);
  return a >>> 0;
}
function Ws(t) {
  const a = Date.parse(t.createdAtIso), n = t.turnTrace?.startedAtMs, s = Number.isFinite(a), i = typeof n == "number" && Number.isFinite(n) && n > 0;
  if (s && i)
    return Math.max(a, n);
  if (s) return a;
  if (i) return n;
}
function On(t, a) {
  return t < a ? -1 : t > a ? 1 : 0;
}
function Ln(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function Vs(t, a) {
  if (Ln(t)) return t;
  const n = `${t} ${a ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(n) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(n) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(n) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(n) ? "director-bot" : fn[Va(t) % fn.length];
}
function bn(t) {
  return Ln(t) ? Gt[t].colorHex : ea[Va(t) % ea.length];
}
const Zs = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, Us = {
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
}, Ks = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]);
function qs(t, a) {
  const n = t?.trim().toLowerCase();
  if (!n) return null;
  const s = a ? Zs.exec(a) : null, i = s ? s[1] : null, r = Us[n];
  if (r)
    return i ?? r;
  if (!Ks.has(n))
    return null;
  if (i) return i;
  const l = (a ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function Oa(t, a = 12) {
  const n = t.replace(/\s+/g, " ").trim();
  return n.length <= a ? n : `${n.slice(0, a - 1)}…`;
}
function Xs(t, a, n) {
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
    const r = i.split(/[。；;\n]/)[0]?.trim() || i;
    return Oa(r, 16);
  }
  if (n && s[n]) return s[n];
  if (i && s[i]) return s[i];
  if (i && i.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(i))
    return i;
  switch (a) {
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
function Gs(t) {
  if (t.length <= 1) return [...t];
  const a = [...t].sort((r, l) => On(r.botId, l.botId)), n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const r of a)
    n.has(r.colorHex) ? i.push(r) : (n.add(r.colorHex), s.set(r.botId, r.colorHex));
  for (const r of i) {
    const l = Va(r.botId) % ea.length;
    let p = r.colorHex;
    for (let x = 0; x < ea.length; x++) {
      const b = ea[(l + x) % ea.length];
      if (!n.has(b)) {
        p = b;
        break;
      }
    }
    n.add(p), s.set(r.botId, p);
  }
  return t.map((r) => {
    const l = s.get(r.botId) ?? r.colorHex;
    return l === r.colorHex ? r : { ...r, colorHex: l };
  });
}
function Js(t) {
  return t.length <= 16 ? t : `${t.slice(0, 8)}…${t.slice(-6)}`;
}
function Ys(t) {
  if (t.length <= 1) return [...t];
  const a = /* @__PURE__ */ new Map();
  for (const n of t)
    a.set(n.displayNameZh, (a.get(n.displayNameZh) ?? 0) + 1);
  return t.map((n) => (a.get(n.displayNameZh) ?? 0) <= 1 ? n : {
    ...n,
    displayNameZh: `${n.displayNameZh} · ${Js(n.botId)}`
  });
}
function ra(t) {
  if (t.length <= 1) return [...t];
  const a = /* @__PURE__ */ new Map();
  t.forEach((s, i) => {
    const r = a.get(s.targetAnchor) ?? [];
    r.push(i), a.set(s.targetAnchor, r);
  });
  const n = t.map((s) => s);
  for (const s of a.values()) {
    if (s.length < 2) continue;
    s.sort(
      (r, l) => On(t[r].botId, t[l].botId)
    );
    let i = !1;
    for (let r = 0; r < s.length; r++) {
      const l = t[s[r]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let p = r + 1; p < s.length; p++) {
        const x = t[s[p]].relativeOffset;
        if (!x || Math.abs(l.x - x.x) < 0.16 && Math.abs(l.y - x.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((r, l) => {
      const p = Ea[l % Ea.length], x = Math.floor(l / Ea.length), b = Math.min(0.92, Math.max(0.08, p.x + x * 0.04)), u = Math.min(0.88, Math.max(0.12, p.y));
      n[r] = {
        ...n[r],
        relativeOffset: { x: Number(b.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return Ys(Gs(n));
}
const Qs = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function La(t, a, n, s) {
  const i = Math.max(24, n - 320), r = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, t))),
    y: Math.round(Math.max(12, Math.min(r, a)))
  };
}
function ei(t, a, n, s, i) {
  const r = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return La(360 + a * 110 + r * 80, 555 + l * 24, n, s);
  const p = Qs[t] ?? { x: 480 + a * 90, y: 260 };
  return La(p.x + (r - 0.5) * 90, p.y + (l - 0.5) * 40, n, s);
}
function ti(t, a, n, s, i) {
  if (t && typeof t.querySelector == "function") {
    const r = a.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${r}"]`
    );
    if (l) {
      const p = t.getBoundingClientRect(), x = l.getBoundingClientRect();
      if (x.width > 0 && x.height > 0) {
        const b = a.relativeOffset?.x ?? 0.5, u = a.relativeOffset?.y ?? 0.5, f = x.left - p.left + x.width * b, h = x.top - p.top + x.height * u;
        return La(f, h, s, i);
      }
    }
  }
  return ei(
    a.targetAnchor,
    n,
    s,
    i,
    a.relativeOffset
  );
}
function Bn(t, a) {
  if (t.status === "idle")
    return !1;
  const n = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(n))
    return !0;
  const s = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return a - n <= s;
}
function ai(t, a, n) {
  const s = ra(
    t.filter((b) => Bn(b, n))
  );
  if (s.length === 0) return [];
  const i = a?.getBoundingClientRect(), r = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, p = Math.max(24, l - 88), x = [];
  for (let b = 0; b < s.length; b++) {
    const u = s[b];
    let { x: f, y: h } = ti(a, u, b, r, l);
    for (let g = 0; g < 6 && x.some(
      (D) => Math.abs(D.point.x - f) < 156 && Math.abs(D.point.y - h) < 42
    ); g++) {
      const N = f + 164;
      N <= Math.max(40, r - 200) ? f = N : (f = Math.max(12, f - 164), h = Math.min(p, Math.max(12, h + (g % 2 === 0 ? 44 : -44))));
    }
    x.push({ bot: u, point: { x: f, y: h } });
  }
  return x;
}
function lr(t, a) {
  const n = t ?? [], s = a ?? [];
  if (n.length === 0 && s.length === 0) return [];
  if (s.length === 0) return ra(n);
  if (n.length === 0) return ra(s);
  const i = /* @__PURE__ */ new Map();
  for (const r of n) i.set(r.botId, r);
  for (const r of s) i.set(r.botId, r);
  return ra(Array.from(i.values()));
}
function ni(t) {
  const a = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, n = /* @__PURE__ */ new Map();
  for (const s of t) {
    a[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    n.set(s.id, `${i}${a[s.kind]}`);
  }
  return n;
}
function cr(t, a) {
  const n = [], s = {};
  let i = 0;
  const r = new Map(t.tracks.map((f) => [f.id, f])), l = /* @__PURE__ */ new Map();
  for (const f of t.tracks)
    for (const h of f.clips)
      l.set(h.id, h);
  const p = ni(a.tracks);
  for (const f of a.tracks) {
    const h = r.get(f.id), g = p.get(f.id) ?? "V1", k = `track:${g}`;
    h || (s[f.id] = i++, f.clips.length === 0 && n.push({
      targetId: f.id,
      targetAnchor: k,
      role: f.kind === "audio" ? "audio-beat-bot" : f.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${g}`
    }));
    for (const N of f.clips) {
      const D = l.get(N.id);
      if (f.kind === "subtitle") {
        const H = new Map(
          (D?.subtitleCues ?? []).map((S) => [S.id, S])
        );
        for (const S of N.subtitleCues) {
          const U = H.get(S.id);
          (!D || !U || S.text !== U.text || JSON.stringify(S.range) !== JSON.stringify(U.range)) && (s[S.id] = i++, n.push({
            targetId: S.id,
            targetAnchor: `clip:${S.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!D) {
        s[N.id] = i++;
        const H = Oa(N.name, 10);
        f.kind === "audio" ? n.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${H}`
        }) : f.kind === "take-candidates" ? n.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${H}`
        }) : n.push({
          targetId: N.id,
          targetAnchor: `clip:${N.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${H}`
        });
        continue;
      }
      const O = JSON.stringify(N.transitionIn) !== JSON.stringify(D.transitionIn) || JSON.stringify(N.transitionOut) !== JSON.stringify(D.transitionOut), J = JSON.stringify(N.motion3D) !== JSON.stringify(D.motion3D) || JSON.stringify(N.metadata?.commercialMotion) !== JSON.stringify(D.metadata?.commercialMotion), Y = JSON.stringify(N.timelineStart) !== JSON.stringify(D.timelineStart) || JSON.stringify(N.sourceRange) !== JSON.stringify(D.sourceRange);
      (O || J || Y) && (s[N.id] = i++, n.push({
        targetId: N.id,
        targetAnchor: `clip:${N.id}`,
        role: O || J ? "edit-export-bot" : "director-bot",
        actionBubbleZh: O ? "添加转场动效" : J ? "应用动效参数" : `调整 ${Oa(N.name, 10)}`
      }));
    }
  }
  const x = /* @__PURE__ */ new Map();
  for (const f of t.nodeGraphs)
    for (const h of f.nodes)
      (h.kind === "color_grade" || h.kind === "lut_3d") && x.set(`${f.id}:${h.id}`, h.params);
  let b = !1, u = "更新调色";
  for (const f of a.nodeGraphs)
    for (const h of f.nodes) {
      if (h.kind !== "color_grade" && h.kind !== "lut_3d") continue;
      const g = x.get(`${f.id}:${h.id}`);
      if (JSON.stringify(g) !== JSON.stringify(h.params) && (b = !0, h.kind === "color_grade")) {
        const k = Number(h.params.temperature ?? 0), N = Number(g?.temperature ?? 0);
        k > N ? u = "应用暖色调" : k < N ? u = "应用冷色调" : u = "调整调色参数";
      }
    }
  return b && (s["zone:pro_inspector"] = i++, n.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: u
  })), a.audioMixSpec && JSON.stringify(t.audioMixSpec) !== JSON.stringify(a.audioMixSpec) && n.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), n.length === 0 ? null : { steps: n, enteringTargets: s };
}
function gn(t, a, n, s) {
  const i = s?.find((l) => l.botId === t)?.displayName, r = (n || i || "").trim();
  return r && r !== t ? r : Gt[a].displayNameZh;
}
class dr {
  constructor(a, n) {
    this.onChange = a, this.reducedMotionOverride = n;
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
  syncLiveState(a, n = !0) {
    this.disposed || (this.teamLiveStatus = a.teamLiveStatus, this.roomMessages = a.roomMessages, a.discoveredBots && (this.discoveredBots = a.discoveredBots), this.recompute(Date.now(), n));
  }
  startChoreography(a, n, s = !0) {
    if (this.disposed || a.steps.length === 0) return;
    if (this.clearChoreoTimer(), this.isReducedMotion()) {
      this.activeChoreo = null, this.recompute(Date.now(), s);
      return;
    }
    const i = Date.now();
    this.activeChoreo = {
      steps: a.steps,
      enteringTargets: a.enteringTargets,
      actor: n,
      stepIndex: 0,
      phase: a.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: i
    }, this.scheduleNextChoreoTick(), this.recompute(i, s);
  }
  cancelChoreography(a = !0) {
    this.clearChoreoTimer(), this.activeChoreo && (this.activeChoreo = null, this.recompute(Date.now(), a));
  }
  setPaused(a) {
    if (this.disposed || this.paused === a) return;
    if (this.paused = a, a) {
      this.clearChoreoTimer();
      return;
    }
    const n = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(n, !0);
  }
  reset(a = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [];
    const n = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, a && n && this.onChange();
  }
  dispose() {
    this.disposed = !0, this.clearChoreoTimer(), this.activeChoreo = null, this.cachedPresence = [], this.cachedEnteringTargets = {};
  }
  clearChoreoTimer() {
    this.choreoTimer !== null && (clearTimeout(this.choreoTimer), this.choreoTimer = null);
  }
  scheduleNextChoreoTick() {
    this.clearChoreoTimer();
    const a = this.activeChoreo;
    if (this.disposed || this.paused || !a) return;
    const n = a.phase === "stepping" ? Hs : mn;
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
    }, n);
  }
  buildWorkingCursors(a) {
    const n = /* @__PURE__ */ new Map();
    for (const l of this.roomMessages)
      l.senderType === "bot" && n.set(l.senderId, l);
    const s = /* @__PURE__ */ new Map();
    for (const l of this.teamLiveStatus)
      s.set(l.botId, l);
    const i = new Map(
      this.discoveredBots.map((l) => [l.botId, l])
    ), r = [];
    for (const [l, p] of n.entries()) {
      const x = s.get(l);
      if (x && x.state !== "working") continue;
      const b = p.turnTrace?.state;
      if (b !== "working" && b !== "thinking") continue;
      const u = p.turnTrace?.activitySteps ?? [], f = p.turnTrace?.toolCalls ?? [], h = [...u].reverse().find((F) => F.kind === "tool" && F.state === "running"), g = [...f].reverse().find((F) => F.status === "running");
      if (!h && !g) continue;
      const k = h?.toolName ?? g?.toolName, N = h?.label ?? h?.detail ?? g?.outputSummary ?? g?.argsPreview, D = qs(k, N);
      if (!D) continue;
      const O = Ws(p);
      if (O === void 0) continue;
      const J = Math.min(O, a);
      if (!x && a - J > pn) continue;
      const Y = i.get(l), H = Y ? `${Y.role ?? ""} ${Y.displayName}` : void 0, S = Vs(l, H), U = x?.state === "working";
      r.push({
        botId: l,
        role: S,
        displayNameZh: gn(
          l,
          S,
          p.senderName,
          this.discoveredBots
        ),
        colorHex: bn(l),
        status: "working",
        targetAnchor: D,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Xs(N, S, k),
        updatedAtIso: U ? new Date(a).toISOString() : new Date(J).toISOString(),
        ttlMs: U ? hn : pn
      });
    }
    return r;
  }
  buildChoreographyCursors(a) {
    const n = this.activeChoreo;
    if (!n || n.steps.length === 0) return [];
    const s = n.steps[n.stepIndex], i = new Date(a).toISOString(), r = n.phase === "dwelling", l = n.actor?.botId, p = n.actor?.bots ?? this.discoveredBots, x = n.steps[0].role, b = /* @__PURE__ */ new Map();
    for (let f = 0; f <= n.stepIndex; f++) {
      const h = n.steps[f];
      b.set(h.role, h);
    }
    const u = [];
    for (const [f, h] of b.entries()) {
      const g = !!l && l !== "bot" && (f === x || b.size === 1), k = g ? l : f, N = gn(
        k,
        f,
        g ? n.actor?.displayName : void 0,
        p
      );
      u.push({
        botId: k,
        role: f,
        displayNameZh: N,
        colorHex: bn(k),
        status: "working",
        targetAnchor: h.targetAnchor,
        relativeOffset: h.role === s.role && h.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: h.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: r ? mn : hn
      });
    }
    return u;
  }
  recompute(a, n) {
    const s = this.buildWorkingCursors(a), i = this.buildChoreographyCursors(a), r = /* @__PURE__ */ new Map();
    for (const b of s) r.set(b.botId, b);
    for (const b of i) r.set(b.botId, b);
    const l = ra(Array.from(r.values())), p = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, x = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(p);
    this.cachedPresence = l, this.cachedEnteringTargets = p, n && x && this.onChange();
  }
}
const zn = "ovs.workbench.layout.v1", Hn = 356, qt = 304, si = 580, Wn = 312, Xt = 240, ii = 540, Vn = 260, Da = 168, ri = 52, oa = 8, Zn = 42, oi = 360, li = 260, ci = 300, Un = {
  compact: 38,
  standard: 52,
  wide: 74
};
function kt(t, a, n) {
  const s = Math.max(a, n), i = Math.round(t);
  return Math.max(a, Math.min(s, i));
}
function Kn(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function di(t, a, n) {
  const s = (a ? oa : 0) + (n ? oa : 0), l = (a ? qt : 0) + (n ? Xt : Zn) + s, p = Math.min(
    oi,
    Math.max(li, t - l)
  );
  return t < 480 ? Math.min(p, Math.max(180, Math.floor(t * 0.45))) : p;
}
function $a(t, a, n, s) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, r = Number.isFinite(a) && a > 0 ? a : 900, l = s?.leftHubActive ?? !0, p = s?.rightDrawerOpen ?? !0, x = (l ? oa : 0) + (p ? oa : 0), b = di(
    i,
    l,
    p
  ), u = Math.max(
    180,
    Math.min(si, Math.floor(i * 0.45))
  ), f = Math.max(
    180,
    Math.min(ii, Math.floor(i * 0.4))
  );
  let h, g, k, N, D, O;
  if (l && p) {
    const re = Math.max(
      0,
      Math.floor(i - x - b)
    ), le = Math.min(qt, u), M = Math.min(Xt, f);
    h = kt(n.leftHubWidth, le, u), g = kt(
      n.rightDrawerWidth,
      M,
      f
    );
    let T = h + g - re;
    if (T > 0) {
      const q = Math.max(0, g - M), W = Math.min(T, q);
      g -= W, T -= W;
    }
    if (T > 0) {
      const q = Math.max(0, h - le), W = Math.min(T, q);
      h -= W, T -= W;
    }
    if (T > 0) {
      const q = Math.min(T, Math.max(0, g - 160));
      g -= q, T -= q;
    }
    if (T > 0) {
      const q = Math.min(T, Math.max(0, h - 180));
      h -= q, T -= q;
    }
    if (T > 0) {
      const q = Math.min(T, g);
      g -= q, T -= q, h = Math.max(0, h - T);
    }
    const Q = Math.max(
      0,
      Math.floor(i - g - x - b)
    ), Z = Math.max(
      0,
      Math.floor(i - h - x - b)
    );
    N = Math.max(h, Math.min(u, Q)), k = Math.min(qt, N), O = Math.max(g, Math.min(f, Z)), D = Math.min(Xt, O);
  } else if (l) {
    const re = Math.max(
      0,
      Math.floor(
        i - Zn - x - b
      )
    );
    N = Math.max(
      Math.min(qt, re),
      Math.min(u, re)
    ), k = Math.min(qt, N), h = kt(n.leftHubWidth, k, N), O = f, D = Math.min(Xt, O), g = kt(n.rightDrawerWidth, D, O);
  } else if (p) {
    const re = Math.max(
      0,
      Math.floor(i - x - b)
    );
    O = Math.max(
      Math.min(Xt, re),
      Math.min(f, re)
    ), D = Math.min(Xt, O), g = kt(n.rightDrawerWidth, D, O), N = u, k = Math.min(qt, N), h = kt(n.leftHubWidth, k, N);
  } else
    N = u, k = Math.min(qt, N), h = kt(n.leftHubWidth, k, N), O = f, D = Math.min(Xt, O), g = kt(n.rightDrawerWidth, D, O);
  const J = ri + oa, Y = Math.max(
    0,
    Math.floor(r - J - Da)
  ), H = Math.min(
    ci,
    Y
  ), S = Math.max(
    Da,
    Math.floor(r - J - H)
  ), U = Math.min(Da, S), F = kt(
    n.timelineHeight,
    U,
    S
  );
  return {
    leftHubWidth: h,
    rightDrawerWidth: g,
    timelineHeight: F,
    bounds: {
      leftMin: k,
      leftMax: N,
      rightMin: D,
      rightMax: O,
      timelineMin: U,
      timelineMax: S
    }
  };
}
function ui() {
  const t = {
    leftHubWidth: Hn,
    rightDrawerWidth: Wn,
    timelineHeight: Vn,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const a = window.localStorage.getItem(zn);
    if (!a) return t;
    const n = JSON.parse(a);
    if (!n || typeof n != "object") return t;
    const s = n, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : t.leftHubWidth, r = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : t.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : t.timelineHeight, p = Kn(s.trackDensity) ? s.trackDensity : t.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: r,
      timelineHeight: l,
      trackDensity: p
    };
  } catch {
    return t;
  }
}
function mi(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        zn,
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
function xn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, a = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: a };
}
function ur(t, a) {
  const n = a?.leftHubActive ?? !0, s = a?.rightDrawerOpen ?? !0, [i, r] = d.useState(
    () => ui()
  ), [l, p] = d.useState(() => xn()), [x, b] = d.useState("none"), [u, f] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const W = () => {
      const te = t.current?.getBoundingClientRect(), ge = xn(), ee = te && Number.isFinite(te.width) && te.width > 0 ? Math.round(te.width) : ge.width, ke = te && Number.isFinite(te.height) && te.height > 0 ? Math.round(te.height) : ge.height;
      p(
        (pe) => pe.width === ee && pe.height === ke ? pe : { width: ee, height: ke }
      );
    };
    W(), window.addEventListener("resize", W);
    let B = null;
    return typeof ResizeObserver < "u" && t.current && (B = new ResizeObserver((G) => {
      const te = G[0];
      if (!te) return;
      const { width: ge, height: ee } = te.contentRect;
      if (ge > 0 && ee > 0) {
        const ke = Math.round(ge), pe = Math.round(ee);
        p(
          (Re) => Re.width === ke && Re.height === pe ? Re : { width: ke, height: pe }
        );
      }
    }), B.observe(t.current)), () => {
      window.removeEventListener("resize", W), B?.disconnect();
    };
  }, [t]);
  const h = d.useMemo(
    () => $a(
      l.width,
      l.height,
      {
        leftHubWidth: i.leftHubWidth,
        rightDrawerWidth: i.rightDrawerWidth,
        timelineHeight: i.timelineHeight
      },
      { leftHubActive: n, rightDrawerOpen: s }
    ),
    [
      l.width,
      l.height,
      i.leftHubWidth,
      i.rightDrawerWidth,
      i.timelineHeight,
      n,
      s
    ]
  ), { bounds: g, leftHubWidth: k, rightDrawerWidth: N, timelineHeight: D } = h, O = i.trackDensity, J = Un[O], Y = d.useCallback(
    (W) => {
      r((B) => {
        const G = W(B);
        return mi(G), G;
      });
    },
    []
  ), H = d.useCallback(
    (W) => {
      Number.isFinite(W) && Y((B) => {
        const G = $a(
          l.width,
          l.height,
          {
            leftHubWidth: B.leftHubWidth,
            rightDrawerWidth: B.rightDrawerWidth,
            timelineHeight: B.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: s }
        ), te = kt(
          W,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), ge = n && s && B.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : B.rightDrawerWidth;
        return B.leftHubWidth === te && B.rightDrawerWidth === ge ? B : { ...B, leftHubWidth: te, rightDrawerWidth: ge };
      });
    },
    [l.width, l.height, n, s, Y]
  ), S = d.useCallback(() => {
    H(Hn);
  }, [H]), U = d.useCallback(
    (W) => {
      Number.isFinite(W) && Y((B) => {
        const G = $a(
          l.width,
          l.height,
          {
            leftHubWidth: B.leftHubWidth,
            rightDrawerWidth: B.rightDrawerWidth,
            timelineHeight: B.timelineHeight
          },
          { leftHubActive: n, rightDrawerOpen: s }
        ), te = kt(
          W,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), ge = n && s && B.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : B.leftHubWidth;
        return B.rightDrawerWidth === te && B.leftHubWidth === ge ? B : { ...B, leftHubWidth: ge, rightDrawerWidth: te };
      });
    },
    [l.width, l.height, n, s, Y]
  ), F = d.useCallback(() => {
    U(Wn);
  }, [U]), re = d.useCallback(
    (W) => {
      if (!Number.isFinite(W)) return;
      const B = kt(
        W,
        g.timelineMin,
        g.timelineMax
      );
      Y(
        (G) => G.timelineHeight === B ? G : { ...G, timelineHeight: B }
      );
    },
    [g.timelineMin, g.timelineMax, Y]
  ), le = d.useCallback(() => {
    const W = kt(
      Vn,
      g.timelineMin,
      g.timelineMax
    );
    Y((B) => ({ ...B, timelineHeight: W }));
  }, [g.timelineMin, g.timelineMax, Y]), M = d.useCallback(
    (W) => {
      Kn(W) && Y(
        (B) => B.trackDensity === W ? B : { ...B, trackDensity: W }
      );
    },
    [Y]
  ), T = d.useCallback(() => {
    b((W) => W === "preview" ? "none" : "preview");
  }, []), Q = d.useCallback(() => {
    b((W) => W === "timeline" ? "none" : "timeline");
  }, []), Z = d.useCallback(() => {
    b("none");
  }, []), q = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${k}px`,
      "--aio-right-drawer-width": `${N}px`,
      "--aio-timeline-height": `${D}px`,
      "--aio-track-row-height": `${J}px`
    }),
    [k, N, D, J]
  );
  return {
    leftHubWidth: k,
    rightDrawerWidth: N,
    timelineHeight: D,
    trackDensity: O,
    trackRowHeight: J,
    bounds: g,
    expandedZone: x,
    isResizing: u,
    layoutStyle: q,
    setLeftHubWidth: H,
    resetLeftHubWidth: S,
    setRightDrawerWidth: U,
    resetRightDrawerWidth: F,
    setTimelineHeight: re,
    resetTimelineHeight: le,
    setTrackDensity: M,
    toggleExpandPreview: T,
    toggleExpandTimeline: Q,
    restoreExpandedZone: Z,
    setIsResizing: f
  };
}
const hi = 16;
function mr({
  testId: t,
  orientation: a,
  ariaLabel: n,
  value: s,
  min: i,
  max: r,
  reverseDelta: l = !1,
  stepPx: p = hi,
  title: x,
  onResizeStart: b,
  onResize: u,
  onResizeEnd: f,
  onReset: h
}) {
  const [g, k] = d.useState(!1), N = d.useRef(null), D = d.useRef(null), O = d.useRef({
    min: i,
    max: r,
    reverseDelta: l,
    orientation: a,
    onResize: u,
    onResizeEnd: f
  });
  O.current = {
    min: i,
    max: r,
    reverseDelta: l,
    orientation: a,
    onResize: u,
    onResizeEnd: f
  };
  const J = d.useCallback(() => {
    const S = N.current;
    if (S) {
      if (N.current = null, D.current = null, S.cleanup(), S.captureElement && typeof S.captureElement.releasePointerCapture == "function")
        try {
          S.captureElement.releasePointerCapture(S.pointerId);
        } catch {
        }
      k(!1), O.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    J();
  }, [J]);
  const Y = (S) => {
    if (typeof S.button == "number" && S.button !== 0) return;
    S.preventDefault(), S.stopPropagation(), J();
    const U = S.currentTarget, F = S.pointerId;
    if (D.current = F, typeof U.setPointerCapture == "function")
      try {
        U.setPointerCapture(F);
      } catch {
      }
    const re = a === "vertical" ? S.clientX : S.clientY, le = s, M = (Q) => {
      const Z = Q;
      if (D.current !== null && typeof Z.pointerId == "number" && Z.pointerId !== D.current)
        return;
      const q = O.current, W = q.orientation === "vertical" ? Z.clientX : Z.clientY;
      if (!Number.isFinite(W)) return;
      const B = W - re, G = q.reverseDelta ? -B : B, te = Math.max(
        q.min,
        Math.min(Math.max(q.min, q.max), Math.round(le + G))
      );
      q.onResize(te);
    }, T = (Q) => {
      Q.type !== "blur" && D.current !== null && typeof Q.pointerId == "number" && Q.pointerId !== D.current || J();
    };
    typeof window < "u" && (window.addEventListener("pointermove", M), window.addEventListener("pointerup", T), window.addEventListener("pointercancel", T), window.addEventListener("blur", T)), N.current = {
      startPos: re,
      startValue: le,
      pointerId: S.pointerId,
      captureElement: U,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", M), window.removeEventListener("pointerup", T), window.removeEventListener("pointercancel", T), window.removeEventListener("blur", T));
      }
    }, k(!0), b?.();
  }, H = (S) => {
    let U = 0;
    if (a === "vertical" ? S.key === "ArrowRight" ? U = 1 : S.key === "ArrowLeft" && (U = -1) : S.key === "ArrowDown" ? U = 1 : S.key === "ArrowUp" && (U = -1), U === 0) return;
    S.preventDefault();
    const F = (l ? -U : U) * p, re = Math.max(
      i,
      Math.min(Math.max(i, r), Math.round(s + F))
    );
    u(re);
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": a,
      "aria-label": n,
      "aria-valuemin": i,
      "aria-valuemax": Math.max(i, r),
      "aria-valuenow": Math.round(s),
      tabIndex: 0,
      title: x ?? n,
      "data-testid": t,
      "data-dragging": g ? "true" : "false",
      className: `aio-split-resize-handle ${a === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${g ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: Y,
      onKeyDown: H,
      onDoubleClick: (S) => {
        S.preventDefault(), S.stopPropagation(), h();
      }
    }
  );
}
function pi(t, a) {
  const n = a?.liveSyncPhase;
  return n === "sync_error" ? "dot-error" : n === "proposals_pending" || n === "bots_active" ? "dot-active" : n === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function fi(t, a, n, s, i, r) {
  if (r > 0)
    return `Orca Bots · Needs Me ${r}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = n?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(s, n?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, n?.connectedBotNames.length ?? 0)} live` : l === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : a?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : a?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : a?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function bi(t, a) {
  const n = a?.status ?? "not_connected", s = a?.branch ? ` · ${a.branch}` : "", i = a?.pendingChangeSummary?.length ?? 0;
  switch (n) {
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
function hr({
  projectName: t,
  locale: a,
  carrierMode: n = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: r = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: p,
  orcaHostProbe: x,
  activeBotCount: b,
  pendingProposalCount: u,
  pendingNeedsMeCount: f = 0,
  githubBinding: h,
  orcaPopoverOpen: g,
  githubPopoverOpen: k,
  systemPopoverOpen: N,
  onRenameProject: D,
  onToggleOrcaPopover: O,
  onToggleGitHubPopover: J,
  onToggleSplitCompare: Y,
  onTogglePluginProposals: H,
  onOpenExportModal: S,
  onToggleLocale: U,
  onToggleSystemPopover: F
}) {
  const [re, le] = d.useState(!1), [M, T] = d.useState(t), Q = () => {
    le(!1);
    const G = M.trim();
    G && G !== t ? D(G) : T(t);
  }, Z = pi(x, p), q = fi(
    a,
    x,
    p,
    b,
    u,
    f
  ), W = bi(a, h), B = u + f;
  return /* @__PURE__ */ e.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": n,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ e.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          re ? /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: M,
              "aria-label": a === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => T(G.target.value),
              onBlur: Q,
              onKeyDown: (G) => {
                G.key === "Enter" && Q(), G.key === "Escape" && (T(t), le(!1));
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
                T(t), le(!0);
              },
              children: /* @__PURE__ */ e.jsx("span", { className: "aio-title-text", children: t })
            }
          )
        ] }),
        n === "orca-plugin" ? /* @__PURE__ */ e.jsxs("div", { className: "aio-topbar-controls", "data-testid": "plugin-topbar-controls", children: [
          /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: "aio-pill-btn ovs-readonly-group-badge",
              "data-topbar-control": "orca-group-badge",
              "data-testid": "plugin-orca-group-badge",
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Z}`, "aria-hidden": "true" }),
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
              onClick: H,
              children: /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? `待采纳提案 / Needs Me (${B})` : `Proposals / Needs Me (${B})` })
            }
          ),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${r ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": r,
              onClick: Y,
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
              onClick: S,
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
              className: `aio-pill-btn ${g ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": g,
              "aria-haspopup": "dialog",
              onClick: O,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${Z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsx("span", { children: q })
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
              onClick: J,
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
              onClick: S,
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
              onClick: U,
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
function pr({
  presence: t,
  containerRef: a,
  hidden: n = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [r, l] = d.useState(
    () => s ?? Date.now()
  ), [p, x] = d.useState(0), b = s ?? r, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || n || t.length === 0) return;
    l(Date.now());
    const h = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(h);
  }, [s, n, t]), d.useEffect(() => {
    if (typeof window > "u" || n) return;
    const h = () => x((k) => k + 1);
    window.addEventListener("resize", h);
    const g = typeof requestAnimationFrame == "function" ? requestAnimationFrame(h) : null;
    return () => {
      window.removeEventListener("resize", h), g !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(g);
    };
  }, [t, n]);
  const f = d.useMemo(
    () => n ? [] : ai(t, a?.current, b),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, b, a, p, n]
  );
  return n || f.length === 0 ? null : /* @__PURE__ */ e.jsx(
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
      children: f.map(({ bot: h, point: g }) => /* @__PURE__ */ e.jsxs(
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
            transform: `translate3d(${g.x}px, ${g.y}px, 0)`,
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
                    fill: h.colorHex,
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
                  background: h.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-name", children: h.displayNameZh }),
                  /* @__PURE__ */ e.jsx("span", { className: "bot-cursor-bubble", children: h.actionBubbleZh })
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
const gi = 8, sa = 0.05, xi = 184;
function vn(t) {
  let a = !0, n = !1;
  const s = () => {
    n || (n = !0, t.onEndTransaction?.());
  }, i = (x) => {
    a && t.onMove(x);
  }, r = () => {
    t.windowTarget.removeEventListener("pointermove", i), t.windowTarget.removeEventListener("pointerup", p), t.windowTarget.removeEventListener("pointercancel", l), t.windowTarget.removeEventListener("blur", l), t.windowTarget.removeEventListener("lostpointercapture", l), t.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (a) {
      a = !1, r();
      try {
        t.onAbort();
      } finally {
        s();
      }
    }
  }, p = () => {
    if (a) {
      a = !1, r();
      try {
        t.onCommit();
      } catch (x) {
        t.onCommitError?.(x);
      } finally {
        s();
      }
    }
  };
  return t.onBeginTransaction?.(), t.windowTarget.addEventListener("pointermove", i), t.windowTarget.addEventListener("pointerup", p), t.windowTarget.addEventListener("pointercancel", l), t.windowTarget.addEventListener("blur", l), t.windowTarget.addEventListener("lostpointercapture", l), t.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => a,
    dispose: () => {
      l();
    }
  };
}
function vi() {
  let t = !1;
  return {
    open: () => {
      t = !1;
    },
    handleKeyDown: (a, n, s) => a === "Enter" ? t ? !1 : (t = !0, n(), !0) : a === "Escape" ? t ? !1 : (t = !0, s(), !0) : !1,
    handleExplicitSave: (a) => t ? !1 : (t = !0, a(), !0),
    handleBlur: (a, n) => t || a ? !1 : (t = !0, n(), !0)
  };
}
function yi(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const a = t.tagName;
  return a === "INPUT" || a === "TEXTAREA" || a === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function Ni(t, a) {
  const n = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, s = /* @__PURE__ */ new Map();
  for (const i of t) {
    n[i.kind] += 1;
    const r = n[i.kind];
    if (i.kind === "video") {
      const l = `V${r}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? r === 1 ? "V1 主画面" : `${l} 叠加画面` : `${l} Video`
      });
    } else if (i.kind === "take-candidates") {
      const l = `T${r}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? `${l} 候选镜头` : `${l} Takes`
      });
    } else if (i.kind === "audio") {
      const l = `A${r}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? r === 1 ? i.markers.some((p) => p.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
      });
    } else {
      const l = `S${r}`;
      s.set(i.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: a === "zh-CN" ? `${l} 字幕` : `${l} Captions`
      });
    }
  }
  return s;
}
function ki(t) {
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
function Ci(t, a) {
  const n = Math.max(1, Ht(t, a)), i = Math.max(0, t.sourceRange.startTime.value) + n;
  if (t.mediaRef.availableRange) {
    const l = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const r = t.metadata?.mediaDurationFrames;
  return typeof r == "number" && Number.isFinite(r) && r > 0 ? Math.max(i, Math.round(r)) : i;
}
function wi(t, a) {
  const n = t >= 0 ? "+" : "", s = (t / Math.max(1, a)).toFixed(2);
  return `${n}${t}f / ${n}${s}s`;
}
function yn(t) {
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
function fr({
  onImportMedia: t,
  importingMedia: a,
  locale: n,
  project: s,
  tracks: i,
  playhead: r,
  selectedClipId: l,
  botPresence: p,
  botActions: x,
  choreoEnteringTargets: b,
  canUndo: u = !1,
  canRedo: f = !1,
  lastTimelineError: h = null,
  nowMs: g,
  onSelectClip: k,
  onScrubPlayhead: N,
  onSplitAtPlayhead: D,
  onSplitClipAtFrame: O,
  onMoveClip: J,
  onTrimClip: Y,
  onRippleDeleteClip: H,
  onCloseTrackGaps: S,
  onSnapCutsToBeats: U,
  onToggleTrackSolo: F,
  onToggleTrackMute: re,
  onToggleTrackLock: le,
  onAddVideoTrack: M,
  onAddAudioTrack: T,
  onInsertMediaClip: Q,
  onUpsertSubtitleCue: Z,
  onUndo: q,
  onRedo: W,
  onBeginTimelineTransaction: B,
  onEndTimelineTransaction: G,
  trackDensity: te,
  onChangeTrackDensity: ge,
  isExpanded: ee = !1,
  onToggleExpand: ke
}) {
  const [pe, Re] = d.useState("select"), [lt, A] = d.useState(!0), [K, fe] = d.useState(1), [nt, Bt] = d.useState("standard"), ct = te ?? nt, Dt = d.useCallback(
    (c) => {
      ge ? ge(c) : Bt(c);
    },
    [ge]
  ), Be = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const w = Math.max(Yt, Math.min(Qt, c)), C = Math.round(w / sa) * sa, E = Math.max(Yt, Math.min(Qt, C));
    return Number(E.toFixed(2));
  }, []), [ft, Ct] = d.useState(!1), [De, Pe] = d.useState(null), [Ye, ae] = d.useState(
    null
  ), [ye, $e] = d.useState(null), [Qe, _e] = d.useState(null), [st, Mt] = d.useState(null), [wt, $t] = d.useState(
    () => g ?? Date.now()
  ), qe = d.useRef(null), Xe = d.useRef(null), ze = d.useRef(null), Se = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), Me = d.useRef(null), je = d.useRef(null), He = d.useRef(null);
  He.current = ye;
  const Ie = d.useRef(null);
  Ie.current = Qe;
  const ne = d.useRef(
    vi()
  ), ce = d.useRef(null), dt = d.useRef(null), We = g ?? wt;
  d.useEffect(() => {
    if (g !== void 0 || p.length === 0) return;
    $t(Date.now());
    const c = setInterval(() => {
      $t(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [g, p]), d.useEffect(() => () => {
    ce.current?.dispose(), ce.current = null, Me.current && clearTimeout(Me.current), je.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(je.current);
  }, []);
  const he = d.useCallback((c) => {
    Mt(c), Me.current && clearTimeout(Me.current), Me.current = setTimeout(() => {
      Mt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!h) {
      dt.current = null;
      return;
    }
    h !== dt.current && (dt.current = h, he(h));
  }, [h, he]);
  const X = s.settings.fps, Ve = Os(s, 15), be = K < 1 ? Math.max(Ve, Math.round(Ve / K)) : Ve, bt = d.useMemo(
    () => i.reduce((c, w) => c + w.clips.length, 0),
    [i]
  ) === 0, gt = d.useMemo(
    () => Ni(i, n),
    [i, n]
  ), Oe = d.useMemo(() => Ls(s), [s]), xe = d.useMemo(
    () => Oe.filter((c) => c.isDownbeat).map((c) => c.frame),
    [Oe]
  ), de = d.useMemo(
    () => ss(s),
    [s]
  ), Ze = d.useMemo(
    () => Bs(be, X, K),
    [be, X, K]
  ), Ce = Math.min(
    100,
    Math.max(0, r.value / Math.max(1, be) * 100)
  );
  Se.current = { zoom: K, displayTotalFrames: be, playheadPct: Ce };
  const we = d.useCallback(
    (c, w) => {
      const C = c.getBoundingClientRect(), E = qe.current?.getBoundingClientRect() ?? null, P = c.scrollLeft, V = c.clientWidth > 0 ? c.clientWidth : C.width, L = E && E.width > 0 ? Math.max(0, E.left - C.left + P) : xi, j = E && E.width > 0 ? E.width : c.scrollWidth > L ? c.scrollWidth - L : V > L ? Math.max(
        1,
        (w > 1 ? V * w : V) - L
      ) : 0, oe = c.scrollWidth > V ? c.scrollWidth - V : w > 1 && V > 0 ? Math.max(0, Math.round(V * w) - V) : 0;
      return {
        scrollRect: C,
        rulerRect: E,
        oldScrollLeft: P,
        viewportWidth: V,
        gutterWidth: L,
        trackWidth: j,
        maxScrollLeft: oe
      };
    },
    []
  ), Ke = d.useCallback(
    (c) => {
      const w = Xe.current;
      if (!w) return;
      const C = Se.current, E = we(w, C.zoom);
      if (E.trackWidth <= 0) return;
      let P;
      if (typeof c == "number" && Number.isFinite(c))
        P = c;
      else {
        const oe = E.scrollRect.left + E.gutterWidth - E.oldScrollLeft + C.playheadPct / 100 * E.trackWidth, Le = E.scrollRect.left + E.gutterWidth, at = E.scrollRect.left + E.viewportWidth;
        oe >= Le && oe <= at ? P = oe : P = Le + Math.max(0, at - Le) / 2;
      }
      const V = P - E.scrollRect.left - E.gutterWidth, j = (E.oldScrollLeft + V) / E.trackWidth * Math.max(1, C.displayTotalFrames);
      ze.current = {
        anchorFrame: j,
        anchorViewportOffset: V,
        gutterWidth: E.gutterWidth
      };
    },
    [we]
  ), Ue = d.useCallback(
    (c, w) => {
      ze.current || Ke(w), fe((C) => {
        const E = typeof c == "function" ? c(C) : c;
        return Be(E);
      });
    },
    [Ke, Be]
  );
  d.useLayoutEffect(() => {
    const c = ze.current;
    if (!c) return;
    ze.current = null;
    const w = Xe.current;
    if (!w) return;
    const C = we(w, K);
    if (C.trackWidth <= 0) return;
    const P = c.anchorFrame / Math.max(1, be) * C.trackWidth - c.anchorViewportOffset, V = Math.max(
      0,
      Math.min(C.maxScrollLeft, Math.round(P))
    );
    w.scrollLeft = V;
  }, [K, be, we]), d.useEffect(() => {
    const c = Xe.current;
    if (!c) return;
    const w = (C) => {
      if (!(C.ctrlKey || C.metaKey)) return;
      C.preventDefault();
      const E = C.deltaY < 0, P = E ? 1.2 : 1 / 1.2;
      Ue((V) => {
        let L = Be(V * P);
        return E && L <= V && V < Qt ? L = Be(V + sa) : !E && L >= V && V > Yt && (L = Be(V - sa)), L;
      }, C.clientX);
    };
    return c.addEventListener("wheel", w, { passive: !1 }), () => {
      c.removeEventListener("wheel", w);
    };
  }, [Be, Ue]);
  const jt = d.useCallback(
    (c) => {
      const w = c && c > 0 ? c : qe.current?.getBoundingClientRect().width || 960, C = Math.max(1, be / Math.max(1, X));
      return Math.max(10, w / C);
    },
    [be, X]
  ), It = d.useCallback(
    (c) => {
      const w = [];
      for (const C of i)
        for (const E of C.clips) {
          if (c && E.id === c) continue;
          const P = E.timelineStart.value, V = P + Ht(E, X);
          w.push(P, V);
        }
      return w;
    },
    [i, X]
  ), ut = d.useCallback(
    (c, w) => is({
      rawFrame: c,
      snappingEnabled: lt,
      snapTolerancePx: gi,
      zoomPxPerSec: jt(w?.laneWidthPx),
      fps: X,
      playheadFrame: w?.excludePlayhead ? -1 : r.value,
      clipEdgeFrames: It(w?.excludeClipId),
      downbeatFrames: xe
    }),
    [
      lt,
      jt,
      X,
      r.value,
      It,
      xe
    ]
  ), Ne = d.useCallback(
    (c) => c ? i.find((w) => w.clips.some((C) => C.id === c)) ?? null : null,
    [i]
  ), m = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const C = gt.get(c.id)?.shortLabel ?? c.name;
      return he(
        n === "zh-CN" ? `「${C}」轨道已锁定，请先解锁后再编辑` : `Track "${C}" is locked. Unlock it before editing.`
      ), !0;
    },
    [gt, he, n]
  ), _ = d.useCallback(() => {
    if (!l) return;
    const c = Ne(l);
    m(c) || D(l);
  }, [l, Ne, m, D]), Ft = d.useCallback(() => {
    if (!l || !H) return;
    const c = Ne(l);
    m(c) || (H(l), he(
      n === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    H,
    Ne,
    m,
    he,
    n
  ]), Jt = d.useCallback(() => {
    const c = Ne(l), w = c && c.kind === "video" ? c : i.find((C) => C.kind === "video") ?? i[0];
    w && (m(w) || S(w.id));
  }, [l, Ne, i, m, S]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (w) => {
      if (yi(w.target)) return;
      const C = w.key.toLowerCase();
      if ((w.metaKey || w.ctrlKey) && C === "b") {
        w.preventDefault(), _();
        return;
      }
      if (!(w.metaKey || w.ctrlKey || w.altKey)) {
        if (w.shiftKey && C === "z") {
          w.preventDefault(), fe(1);
          return;
        }
        if (C === "a" || C === "v") {
          w.preventDefault(), Re("select"), Pe(null);
          return;
        }
        if (C === "b") {
          w.preventDefault(), Re("blade");
          return;
        }
        if (C === "n") {
          w.preventDefault(), A((E) => !E);
          return;
        }
        (w.key === "Delete" || w.key === "Backspace") && l && H && (w.preventDefault(), Ft());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    _,
    Ft,
    l,
    H
  ]);
  const v = d.useCallback(
    (c, w) => {
      const C = Math.max(1, w.width), E = Math.min(1, Math.max(0, (c - w.left) / C)), P = Math.min(Ve, Math.round(E * be)), V = ut(P, {
        excludePlayhead: !0,
        laneWidthPx: C
      });
      ae(V.guideFrame), N(Et(V.frame, X));
    },
    [Ve, be, ut, N, X]
  ), R = (c) => {
    if (c.button !== 0) return;
    const w = qe.current;
    if (!w) return;
    c.preventDefault(), ce.current?.dispose(), ce.current = null;
    let C = null;
    const E = () => {
      je.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(je.current), je.current = null), C = null;
    }, P = () => {
      je.current = null, !(C === null || !qe.current) && (v(C, qe.current.getBoundingClientRect()), C = null);
    }, V = vn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: B,
      onEndTransaction: () => {
        ce.current = null, G?.();
      },
      onMove: (L) => {
        C = L.clientX, typeof requestAnimationFrame == "function" ? je.current === null && (je.current = requestAnimationFrame(P)) : P();
      },
      onCommit: () => {
        const L = C;
        E(), L !== null && qe.current && v(L, qe.current.getBoundingClientRect()), ae(null);
      },
      onAbort: () => {
        E(), ae(null);
      },
      onCommitError: (L) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", L);
      }
    });
    ce.current = V;
    try {
      const L = w.getBoundingClientRect();
      v(c.clientX, L);
    } catch (L) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", L), V.dispose();
    }
  }, se = (c, w, C, E) => {
    if (c.button !== 0 || pe === "blade" && w === "move" || (c.stopPropagation(), m(C))) return;
    ce.current?.dispose(), ce.current = null;
    const V = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), L = Math.max(1, V?.width ?? 960), j = E.timelineStart.value, oe = Math.max(1, Ht(E, X)), Le = j + oe, at = Math.max(0, E.sourceRange.startTime.value), Lt = Ci(E, X);
    let it = 0, Fe;
    if (C.kind === "video" || C.kind === "subtitle")
      for (const I of C.clips) {
        if (I.id === E.id) continue;
        const $ = I.timelineStart.value, Ae = $ + Ht(I, X);
        Ae <= j && Ae > it && (it = Ae), $ >= Le && (Fe === void 0 || $ < Fe) && (Fe = $);
      }
    k(E.id);
    const xt = {
      kind: w,
      clipId: E.id,
      sourceTrackId: C.id,
      sourceTrackKind: C.kind,
      startClientX: c.clientX,
      origStartFrame: j,
      origDurationFrames: oe,
      origSourceInFrame: at,
      mediaDurationFrames: Lt,
      minNeighborStartFrame: it,
      maxNeighborEndFrame: Fe,
      laneWidthPx: L,
      currentStartFrame: j,
      currentDurationFrames: oe,
      targetTrackId: C.id,
      targetTrackKind: C.kind,
      deltaFrames: 0
    };
    $e(xt), He.current = xt;
    const vt = (I) => {
      const $ = He.current;
      if (!$) return;
      const Ae = I.clientX - $.startClientX, pt = Math.round(Ae / $.laneWidthPx * be);
      if ($.kind === "move") {
        const Tt = Math.max(0, $.origStartFrame + pt), Pt = ut(Tt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        });
        ae(Pt.guideFrame);
        let yt = $.targetTrackId, Nt = $.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const ya = document.elementsFromPoint(
            I.clientX,
            I.clientY
          );
          for (const Ut of ya) {
            const ua = Ut.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (ua) {
              const Kt = i.find((ma) => ma.id === ua);
              Kt && (yt = Kt.id, Nt = Kt.kind);
              break;
            }
          }
        }
        const Zt = {
          ...$,
          currentStartFrame: Pt.frame,
          targetTrackId: yt,
          targetTrackKind: Nt,
          deltaFrames: Pt.frame - $.origStartFrame
        };
        He.current = Zt, $e(Zt);
      } else if ($.kind === "trim-in") {
        const Tt = $.origStartFrame + pt, Pt = ut(Tt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), yt = Ja({
          edge: "in",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: $.origStartFrame + $.origDurationFrames,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: Pt.frame,
          fps: X,
          minStartFrame: $.minNeighborStartFrame
        });
        ae(Pt.snapped ? yt.clampedFrame : null);
        const Nt = {
          ...$,
          currentStartFrame: yt.nextStartFrame,
          currentDurationFrames: yt.nextEndFrame - yt.nextStartFrame,
          deltaFrames: yt.nextStartFrame - $.origStartFrame
        };
        He.current = Nt, $e(Nt);
      } else {
        const Tt = $.origStartFrame + $.origDurationFrames, Pt = Tt + pt, yt = ut(Pt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), Nt = Ja({
          edge: "out",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: Tt,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: yt.frame,
          fps: X,
          maxEndFrame: $.maxNeighborEndFrame
        });
        ae(yt.snapped ? Nt.clampedFrame : null);
        const Zt = {
          ...$,
          currentDurationFrames: Nt.nextEndFrame - Nt.nextStartFrame,
          deltaFrames: Nt.nextEndFrame - Tt
        };
        He.current = Zt, $e(Zt);
      }
    }, ht = vn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: B,
      onEndTransaction: () => {
        ce.current = null, G?.();
      },
      onMove: vt,
      onAbort: () => {
        He.current = null, $e(null), ae(null);
      },
      onCommit: () => {
        const I = He.current;
        if (He.current = null, $e(null), ae(null), !!I)
          if (I.kind === "move") {
            const $ = i.find(
              (Ae) => Ae.id === I.targetTrackId
            );
            $ && $.kind !== I.sourceTrackKind ? he(
              n === "zh-CN" ? `「${yn(I.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${I.sourceTrackKind} clip onto ${$.kind} track`
            ) : $ && $.locked ? m($) : J && (I.currentStartFrame !== I.origStartFrame || I.targetTrackId !== I.sourceTrackId) && J(
              I.clipId,
              I.targetTrackId,
              Et(I.currentStartFrame, X)
            );
          } else I.kind === "trim-in" && Y ? I.deltaFrames !== 0 && Y(
            I.clipId,
            "in",
            Et(I.deltaFrames, X)
          ) : I.kind === "trim-out" && Y && I.deltaFrames !== 0 && Y(
            I.clipId,
            "out",
            Et(I.deltaFrames, X)
          );
      },
      onCommitError: (I) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", I), he(
          n === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    ce.current = ht;
  }, ue = (c, w) => {
    const C = w.timelineStart.value, E = Math.max(1, Ht(w, X)), P = C + E, L = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let j;
    if (L && L.width > 0) {
      const at = Math.min(
        1,
        Math.max(0, (c.clientX - L.left) / L.width)
      );
      j = Math.round(at * be);
    } else
      j = Math.round(C + E / 2);
    const oe = ut(j, {
      excludeClipId: w.id,
      laneWidthPx: L?.width
    }), Le = Ga(X);
    return E >= Le * 2 ? Math.min(P - Le, Math.max(C + Le, oe.frame)) : Math.min(P - 1, Math.max(C + 1, oe.frame));
  }, Ge = (c, w, C) => {
    if (pe === "blade") {
      if (c.stopPropagation(), m(w)) return;
      const E = C.timelineStart.value, P = Math.max(1, Ht(C, X)), V = E + P, L = Ga(X), j = De && De.clipId === C.id ? De.frame : ue(c, C);
      if (P < L * 2 || j - E < L || V - j < L) {
        he(
          n === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${L} 帧` : `Cannot split: both resulting segments must be at least ${L} frames`
        ), Pe(null);
        return;
      }
      O ? O(C.id, j) : (N(Et(j, X)), D(C.id)), Pe(null);
      return;
    }
    k(C.id);
  }, et = (c, w, C) => {
    if (!Q) return;
    const E = c.kind === "audio" ? "audio" : "video", P = w ? i.find((L) => L.id === w) : (() => {
      const L = i.filter((oe) => oe.kind === E);
      return L.find((oe) => !oe.locked) ?? L[0];
    })();
    if (!P) return;
    if (P.kind !== E) {
      he(
        n === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${yn(P.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (m(P)) return;
    Q(P.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: C ?? r.value,
      durationFrames: Math.min(c.durationFrames, Math.round(X * 4)),
      mode: "insert"
    });
    const V = gt.get(P.id);
    he(
      n === "zh-CN" ? `已将素材插入到 ${V?.shortLabel ?? P.name}` : `Inserted media onto ${V?.shortLabel ?? P.name}`
    );
  }, mt = (c, w) => {
    c.preventDefault();
    const C = c.dataTransfer?.getData("application/x-ovs-media");
    if (C)
      try {
        const E = JSON.parse(C), P = c.currentTarget.getBoundingClientRect(), V = P.width > 0 ? Math.min(1, Math.max(0, (c.clientX - P.left) / P.width)) : 0, L = Math.round(V * be);
        et(E, w.id, L);
      } catch {
      }
  }, Ee = d.useCallback(() => {
    const c = Ie.current;
    if (!c || !Z) {
      Ie.current = null, _e(null);
      return;
    }
    const w = c.text.trim();
    if (!w) {
      Ie.current = null, _e(null);
      return;
    }
    const C = Math.max(0, Math.round(c.startFrame)), E = Math.max(C + 1, Math.round(c.endFrame));
    Ie.current = null, _e(null), Z(c.trackId, c.clipId, {
      id: c.cueId,
      range: Xa(
        Et(C, X),
        Et(E - C, X)
      ),
      text: w
    });
  }, [Z, X]), Ot = d.useCallback(() => {
    Ie.current = null, _e(null);
  }, []), At = (c) => {
    if (m(c) || !Z) return;
    const w = c.clips[0];
    if (!w) return;
    const C = Math.max(0, r.value), E = Math.max(12, Math.round(X * 2)), P = `cue_custom_${Date.now().toString(36).slice(-5)}`, V = {
      id: P,
      range: Xa(
        Et(C, X),
        Et(E, X)
      ),
      text: n === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    Z(c.id, w.id, V), ne.current.open();
    const L = {
      trackId: c.id,
      clipId: w.id,
      cueId: P,
      text: V.text,
      startFrame: C,
      endFrame: C + E
    };
    Ie.current = L, _e(L);
  }, St = p.filter(
    (c) => Bn(c, We)
  ), tt = x.slice(-3).reverse(), Rt = tt.length > 0 ? tt.map((c) => ({
    id: c.id,
    name: Gt[c.role].displayNameZh,
    color: Gt[c.role].colorHex,
    text: c.summaryZh
  })) : St.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), zt = (c) => St.find((w) => w.targetAnchor === c) ?? null, da = (c) => {
    const w = zs(c.id, 36), C = w.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${C} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: w.map((E, P) => {
          const V = Math.max(2, E * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: P * 4 + 0.5,
              y: (14 - V) / 2,
              width: 2.5,
              height: V,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            P
          );
        })
      }
    );
  };
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${pe === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": pe,
      "data-snapping-enabled": lt ? "true" : "false",
      "data-track-density": ct,
      style: {
        "--aio-track-row-height": `${Un[ct]}px`
      },
      children: [
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-bot-ticker",
            "data-testid": "live-bot-action-ticker",
            "aria-live": "polite",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-ticker-label", children: n === "zh-CN" ? "实时播报" : "Live Feed" }),
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Rt.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: n === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Rt.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              st && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: st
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
                  className: `aio-tool-btn ${pe === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": pe === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    Re("select"), Pe(null);
                  },
                  children: n === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${pe === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": pe === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => Re("blade"),
                  children: n === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${lt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": lt,
                title: "磁吸对齐开关 (N)",
                onClick: () => A((c) => !c),
                children: n === "zh-CN" ? "N 磁吸" : "N Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-split-btn",
                disabled: bt || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: _,
                children: n === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: bt || !l || !H,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ft,
                children: n === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: bt,
                onClick: Jt,
                children: n === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: bt,
                onClick: U,
                children: n === "zh-CN" ? "一键卡点" : "Beat Snap"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-toolbar-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-undo-btn",
                disabled: !u || !q,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => q?.(),
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !f || !W,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => W?.(),
                children: n === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ft ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ft,
                onClick: () => Ct((c) => !c),
                children: n === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ e.jsx(
              "span",
              {
                className: "aio-timecode-readout",
                "data-testid": "timeline-timecode",
                children: la(r)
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
                max: Ve,
                step: 1,
                value: r.value,
                onChange: (c) => N(Et(Number(c.target.value), X))
              }
            ),
            /* @__PURE__ */ e.jsx(
              "div",
              {
                className: "aio-density-group",
                "data-testid": "timeline-track-height-control",
                role: "group",
                "aria-label": n === "zh-CN" ? "轨道高度密度" : "Track height density",
                children: [
                  { id: "compact", zh: "紧凑", en: "Compact", px: 38 },
                  { id: "standard", zh: "标准", en: "Standard", px: 52 },
                  { id: "wide", zh: "宽轨", en: "Wide", px: 74 }
                ].map((c) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${ct === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": ct === c.id,
                    title: `${n === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => Dt(c.id),
                    children: n === "zh-CN" ? c.zh : c.en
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
                  "aria-label": n === "zh-CN" ? "缩小时间轴" : "Zoom out timeline",
                  title: n === "zh-CN" ? "缩小时间轴 (Ctrl/Cmd+滚轮)" : "Zoom out timeline (Ctrl/Cmd+Wheel)",
                  disabled: K <= Yt,
                  onClick: () => Ue((c) => dn(c, "out")),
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
                  max: Qt,
                  step: sa,
                  value: K,
                  onChange: (c) => Ue(Number(c.target.value))
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "timeline-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大时间轴" : "Zoom in timeline",
                  title: n === "zh-CN" ? "放大时间轴 (Ctrl/Cmd+滚轮)" : "Zoom in timeline (Ctrl/Cmd+Wheel)",
                  disabled: K >= Qt,
                  onClick: () => Ue((c) => dn(c, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(K * 100),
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
                  children: n === "zh-CN" ? "适应" : "Fit"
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
                title: ee ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => ke?.(),
                children: ee ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        ft && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: n === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: de.map((c) => {
            const w = ta(c.label), C = (c.durationFrames / Math.max(1, X)).toFixed(1);
            return /* @__PURE__ */ e.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (E) => {
                  E.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(c)
                  );
                },
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: w }),
                  /* @__PURE__ */ e.jsxs("span", { className: "aio-media-bin-dur", children: [
                    C,
                    "s"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${c.mediaAssetId}`,
                      onClick: () => et(c),
                      children: n === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        bt && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: n === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: Xe, children: /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: K > 1 ? `${Math.round(K * 100)}%` : "100%" },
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
                      disabled: !M,
                      onClick: () => M?.(),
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
                      disabled: !T,
                      onClick: () => T?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    ref: qe,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ve,
                    "aria-valuenow": r.value,
                    tabIndex: 0,
                    onPointerDown: R,
                    children: [
                      Ze.map((c) => /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${c.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${c.pct}%` },
                          children: c.isMajor && /* @__PURE__ */ e.jsx("span", { className: "aio-ruler-tick-label", children: c.label })
                        },
                        c.frame
                      )),
                      Ye !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ye / Math.max(1, be) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Ce}%` },
                          title: la(r)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const w = gt.get(c.id), C = w?.anchor ?? `track:${c.id}`, E = w?.shortLabel ?? c.name, P = zt(C), V = ye !== null && ye.kind === "move" && ye.targetTrackId === c.id && ye.sourceTrackId !== c.id, L = b?.[c.id];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${V ? "aio-track-drop-target" : ""} ${L !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": C,
                    "data-ovs-choreo-entering": L !== void 0 ? "true" : void 0,
                    style: P || L !== void 0 ? {
                      ...P ? {
                        boxShadow: `inset 0 0 0 1.5px ${P.colorHex}`,
                        background: `${P.colorHex}12`
                      } : {},
                      ...L !== void 0 ? { "--stagger-index": L } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: E }),
                          P && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${C}`,
                              style: { background: P.colorHex },
                              children: P.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && Z && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => At(c),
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
                              onClick: () => re(c.id),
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
                              onClick: () => le(c.id),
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
                          onDragOver: (j) => j.preventDefault(),
                          onDrop: (j) => mt(j, c),
                          onMouseLeave: () => {
                            De?.trackId === c.id && Pe(null);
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
                            Oe.filter((j) => j.isDownbeat).map((j) => {
                              const oe = Math.min(
                                100,
                                j.frame / Math.max(1, be) * 100
                              );
                              return /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${oe}%` },
                                  "aria-hidden": "true"
                                },
                                `${c.id}-${j.id}`
                              );
                            }),
                            Ye !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ye / Math.max(1, be) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            De && De.trackId === c.id && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, De.frame / Math.max(1, be) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Ce}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (j) => j.subtitleCues.map((oe) => {
                                const Le = oe.range.startTime.value, at = Math.max(1, oe.range.duration.value), Lt = Le / Math.max(1, be) * 100, it = Math.max(
                                  8,
                                  at / Math.max(1, be) * 100
                                ), Fe = Qe !== null && Qe.cueId === oe.id, xt = b?.[oe.id], vt = `clip:${oe.id}`, ht = zt(vt);
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Fe ? "aio-subtitle-editing" : ""} ${xt !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${oe.id}`,
                                    "data-ovs-target": vt,
                                    "data-ovs-choreo-entering": xt !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${Lt}%`,
                                      width: `${it}%`,
                                      opacity: c.muted ? 0.45 : 1,
                                      ...ht ? {
                                        borderColor: ht.colorHex,
                                        boxShadow: `0 0 0 1.5px ${ht.colorHex}`
                                      } : {},
                                      ...xt !== void 0 ? { "--stagger-index": xt } : {}
                                    },
                                    onClick: () => k(j.id),
                                    onDoubleClick: (I) => {
                                      if (I.stopPropagation(), m(c)) return;
                                      ne.current.open();
                                      const $ = {
                                        trackId: c.id,
                                        clipId: j.id,
                                        cueId: oe.id,
                                        text: oe.text,
                                        startFrame: Le,
                                        endFrame: Le + at
                                      };
                                      Ie.current = $, _e($);
                                    },
                                    children: Fe ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (I) => I.stopPropagation(),
                                        onPointerDown: (I) => I.stopPropagation(),
                                        onBlur: (I) => {
                                          const $ = I.relatedTarget, Ae = !!($ && I.currentTarget.contains($));
                                          ne.current.handleBlur(
                                            Ae,
                                            Ee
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
                                              value: Qe.text,
                                              onChange: (I) => {
                                                const $ = I.target.value;
                                                _e((Ae) => {
                                                  const pt = Ae ? { ...Ae, text: $ } : null;
                                                  return Ie.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (I) => {
                                                (I.key === "Enter" || I.key === "Escape") && (I.preventDefault(), ne.current.handleKeyDown(
                                                  I.key,
                                                  Ee,
                                                  Ot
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
                                              value: Qe.startFrame,
                                              onChange: (I) => {
                                                const $ = Number(I.target.value);
                                                _e((Ae) => {
                                                  const pt = Ae ? { ...Ae, startFrame: $ } : null;
                                                  return Ie.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (I) => {
                                                (I.key === "Enter" || I.key === "Escape") && (I.preventDefault(), ne.current.handleKeyDown(
                                                  I.key,
                                                  Ee,
                                                  Ot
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
                                              value: Qe.endFrame,
                                              onChange: (I) => {
                                                const $ = Number(I.target.value);
                                                _e((Ae) => {
                                                  const pt = Ae ? { ...Ae, endFrame: $ } : null;
                                                  return Ie.current = pt, pt;
                                                });
                                              },
                                              onKeyDown: (I) => {
                                                (I.key === "Enter" || I.key === "Escape") && (I.preventDefault(), ne.current.handleKeyDown(
                                                  I.key,
                                                  Ee,
                                                  Ot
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
                                                ne.current.handleExplicitSave(
                                                  Ee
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
                                        children: oe.text
                                      }
                                    )
                                  },
                                  oe.id
                                );
                              })
                            ) : c.clips.map((j) => {
                              const oe = ye?.clipId === j.id, Le = oe ? ye.currentStartFrame : j.timelineStart.value, at = oe ? ye.currentDurationFrames : Math.max(1, Ht(j, X)), Lt = Le / Math.max(1, be) * 100, it = Math.max(
                                4,
                                at / Math.max(1, be) * 100
                              ), Fe = j.id === l, xt = `clip:${j.id}`, vt = zt(xt), ht = b?.[j.id];
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Fe,
                                  "data-testid": `timeline-clip-${j.id}`,
                                  "data-clip-start-frame": Le,
                                  "data-clip-duration-frames": at,
                                  "data-ovs-target": xt,
                                  "data-ovs-choreo-entering": ht !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${ki(c.kind)} ${Fe ? "clip-selected" : ""} ${oe ? "clip-dragging" : ""} ${ht !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${Lt}%`,
                                    width: `${it}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...vt ? {
                                      borderColor: vt.colorHex,
                                      boxShadow: `0 0 0 1.5px ${vt.colorHex}`
                                    } : {},
                                    ...ht !== void 0 ? { "--stagger-index": ht } : {}
                                  },
                                  onPointerDown: (I) => se(I, "move", c, j),
                                  onMouseMove: (I) => {
                                    if (pe !== "blade" || c.locked) return;
                                    const $ = ue(I, j);
                                    Pe({
                                      trackId: c.id,
                                      clipId: j.id,
                                      frame: $
                                    });
                                  },
                                  onClick: (I) => Ge(I, c, j),
                                  onKeyDown: (I) => {
                                    (I.key === "Enter" || I.key === " ") && (I.preventDefault(), k(j.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${j.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (I) => se(I, "trim-in", c, j)
                                      }
                                    ),
                                    j.transitionIn && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${j.id}`,
                                        title: `入场转场 · ${j.transitionIn.presetId} (${j.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          j.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ e.jsx("span", { className: "clip-name", children: j.name }),
                                      j.mathExplainer && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${j.id}`,
                                          title: `公式与架构动效 · ${j.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      j.motion3D && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${j.id}`,
                                          title: `3D 动效 · ${j.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!j.metadata?.programmaticMotion && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${j.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      vt && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${j.id}`,
                                          style: { background: vt.colorHex },
                                          children: vt.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && da(j),
                                    j.transitionOut && /* @__PURE__ */ e.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${j.id}`,
                                        title: `出场转场 · ${j.transitionOut.presetId} (${j.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          j.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    oe && /* @__PURE__ */ e.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: wi(ye.deltaFrames, X)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${j.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (I) => se(I, "trim-out", c, j)
                                      }
                                    )
                                  ]
                                },
                                j.id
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
const Si = {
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
function ji({
  locale: t,
  card: a,
  activePlan: n,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: r,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: p,
  onSelectOption: x,
  onFreeformReply: b,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: f,
  onRollbackConflictAudit: h
}) {
  const [g, k] = d.useState(""), [N, D] = d.useState({}), O = Si[a.triggerKind], J = i ?? rs, Y = [...a.options].sort((M, T) => M.recommended && !T.recommended ? -1 : !M.recommended && T.recommended ? 1 : 0), H = n ? Math.round(
    n.steps.reduce((M, T) => {
      const Q = N[T.stepId], Z = Q?.enabledByUser ?? T.enabledByUser, q = !!Q?.downgradeToLocal;
      return !Z || q || T.routeTier !== "external_paid_hero" ? M : M + T.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, S = (M) => {
    M.preventDefault();
    const T = g.trim();
    T && (b(a, T), k(""));
  }, U = s?.candidates[0] ?? null, F = ta(a.pausedNodeId), re = new Set(l), le = (r ?? []).filter(
    (M) => !re.has(M.auditId)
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
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${F}` : `Paused: ${F}` })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: a.contextSummaryZh }),
        a.triggerKind === "pre_generation_cost_approval" && n && /* @__PURE__ */ e.jsxs(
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
                    (H ?? n.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  n.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: n.steps.map((M) => {
                const T = N[M.stepId], Q = T?.enabledByUser ?? M.enabledByUser, Z = !!T?.downgradeToLocal, q = Mi(M, Z);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Q ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${M.stepId}`,
                    "data-route-tier": Z ? "local_zero_cost" : M.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Q,
                            onChange: (W) => D((B) => ({
                              ...B,
                              [M.stepId]: {
                                ...B[M.stepId],
                                enabledByUser: W.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: M.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${q.cls}`, children: q.label }),
                        M.routeTier === "external_paid_hero" && !Z && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${M.stepId}`,
                            onClick: () => D((W) => ({
                              ...W,
                              [M.stepId]: {
                                ...W[M.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  M.stepId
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
        a.triggerKind === "multi_bot_conflict_decision" && s && /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx("ul", { children: s.failingQcItemsZh.map((M) => /* @__PURE__ */ e.jsx("li", { children: M }, M)) })
              ] }),
              U && s.status !== "all_fail_qc" && /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ e.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    U.score.weightedTotal,
                    " 分"
                  ] }),
                  u && /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${p === U.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => u(
                        U.candidateId,
                        U.patchPayload
                      ),
                      children: p === U.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: U.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: U.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: U.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: U.score.narrativeIntegrityScore
                  }
                ].map((M) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: M.label }),
                    /* @__PURE__ */ e.jsx("span", { children: M.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${M.val}%` }
                    }
                  ) })
                ] }, M.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((M, T) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${M.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      T + 1,
                      " ",
                      M.origin === "hybrid_merged" ? "融合最优" : M.authorBotIds.map((Q) => ta(Q)).join(" + "),
                      " · ",
                      M.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      M.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                M.candidateId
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
                        checked: J.mode === "authorized_bot_auto",
                        onChange: (M) => f(M.target.checked)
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
              le.length > 0 && h && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: le.slice(-2).map((M, T) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  T + 1,
                  " · ",
                  M.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${M.auditId}`,
                    onClick: () => h(M.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, M.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: a.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: Y.map((M) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${M.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${M.optionId}`,
            "data-action-type": M.actionType,
            onClick: () => x(a, M, N),
            children: M.labelZh
          },
          M.optionId
        )) }),
        a.allowFreeformReply && /* @__PURE__ */ e.jsxs("form", { className: "needs-me-reply-form", onSubmit: S, children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${a.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: g,
              onChange: (M) => k(M.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Ii(t) {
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
  const n = new Uint8Array(t.length), s = new Int32Array(t.length), i = [];
  for (let u = 0; u < t.length; u++)
    t[u] === "\\" && /[\\`*_[\]()]/.test(t[u + 1] ?? "") ? n[++u] = 1 : t[u] === "(" ? i.push(u) : t[u] === ")" && i.length && (s[i.pop()] = u);
  const r = new Int32Array(t.length + 1), l = new Int32Array(t.length + 1), p = new Int32Array(t.length + 1);
  for (let u = t.length - 1; u >= 0; u--)
    r[u] = t[u] === "`" ? u : r[u + 1], l[u] = !n[u] && t[u] === "*" ? u : l[u + 1], p[u] = !n[u] && t[u] === "]" ? u : p[u + 1];
  const x = [];
  let b = 0;
  for (let u = 0; u < t.length; u++) {
    let f, h;
    if (n[u + 1])
      h = u + 1, f = t[h];
    else if (t[u] === "`" && r[u + 1] > u + 1)
      h = r[u + 1], f = /* @__PURE__ */ e.jsx("code", { children: t.slice(u + 1, h) }, u);
    else if (t[u] === "[") {
      const g = p[u + 1];
      if (g <= u + 1 || t[g + 1] !== "(" || (h = s[g + 1], h <= g + 2)) continue;
      const k = Ii(t.slice(g + 2, h)), N = aa(t.slice(u + 1, g), a + 1);
      f = k ? /* @__PURE__ */ e.jsx("a", { href: k, target: "_blank", rel: "noopener noreferrer", children: N }, u) : /* @__PURE__ */ e.jsx(d.Fragment, { children: N }, u);
    } else if (t[u] === "*") {
      const g = t[u + 1] === "*", k = u + (g ? 2 : 1), N = l[k] ?? 0;
      if (N <= k || g && t[N + 1] !== "*") continue;
      const D = aa(t.slice(k, N), a + 1);
      h = N + (g ? 1 : 0), f = g ? /* @__PURE__ */ e.jsx("strong", { children: D }, u) : /* @__PURE__ */ e.jsx("em", { children: D }, u);
    } else continue;
    x.push(t.slice(b, u), f), b = h + 1, u = h;
  }
  return x.push(t.slice(b)), x;
}
const qn = /^\s*```/, Xn = /^\s*(#{1,6})\s+(.+)$/, Ba = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ia = /^\s*>\s?/, Nn = (t) => qn.test(t) || Xn.test(t) || Ba.test(t) || ia.test(t);
function za(t) {
  const a = t.trim(), n = [];
  let s = 0;
  for (let i = 0; i < a.length; i++)
    a[i] === "\\" ? i++ : a[i] === "|" && (i > 0 && n.push(a.slice(s, i).trim()), s = i + 1);
  return s < a.length && n.push(a.slice(s).trim()), n;
}
function Ti(t, a) {
  if (!t.includes("|") || !a?.includes("-")) return;
  const n = za(t), s = za(a);
  if (!n.length || n.length !== s.length || !s.every((r) => /^:?-+:?$/.test(r))) return;
  const i = s.map((r) => r.endsWith(":") ? r.startsWith(":") ? "center" : "right" : r.startsWith(":") ? "left" : void 0);
  return { cells: n, align: i };
}
const kn = (t) => aa(t.replace(/\\\\|\\\|/g, (a) => a === "\\|" ? "|" : a));
function Cn(t) {
  return t.map((a, n) => /* @__PURE__ */ e.jsxs(d.Fragment, { children: [
    n > 0 && /* @__PURE__ */ e.jsx("br", {}),
    aa(a)
  ] }, n));
}
function _i({ text: t }) {
  const a = t.split(/\r\n?|\n/), n = [];
  let s = 0;
  for (; s < a.length; ) {
    const i = s, r = a[s++];
    if (!r.trim()) continue;
    const l = r.match(Xn), p = r.match(Ba), x = Ti(r, a[s]);
    if (qn.test(r)) {
      const b = [];
      for (; s < a.length && !/^\s*```\s*$/.test(a[s]); ) b.push(a[s++]);
      s < a.length && s++, n.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: b.join(`
`) }) }, i));
    } else if (l) {
      const b = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      n.push(/* @__PURE__ */ e.jsx(b, { children: aa(l[2]) }, i));
    } else if (p) {
      const b = p[2] !== void 0, u = [p[3]];
      for (; ; ) {
        const h = a[s]?.match(Ba);
        if (!h || b !== (h[2] !== void 0)) break;
        u.push(h[3]), s++;
      }
      const f = b ? "ol" : "ul";
      n.push(/* @__PURE__ */ e.jsx(f, { start: b ? Number(p[2]) : void 0, children: u.map((h, g) => /* @__PURE__ */ e.jsx("li", { children: aa(h) }, g)) }, i));
    } else if (ia.test(r)) {
      const b = [r.replace(ia, "")];
      for (; s < a.length && ia.test(a[s]); ) b.push(a[s++].replace(ia, ""));
      n.push(/* @__PURE__ */ e.jsx("blockquote", { children: Cn(b) }, i));
    } else if (x) {
      s++;
      const b = [];
      for (; s < a.length && a[s].trim() && !Nn(a[s]); )
        b.push(za(a[s++]));
      n.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: x.cells.map((u, f) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: x.align[f] }, children: kn(u) }, f)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: b.map((u, f) => /* @__PURE__ */ e.jsx("tr", { children: x.cells.map((h, g) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: x.align[g] }, children: kn(u[g] ?? "") }, g)) }, f)) })
      ] }) }, i));
    } else {
      const b = [r];
      for (; s < a.length && a[s].trim() && !Nn(a[s]); ) b.push(a[s++]);
      n.push(/* @__PURE__ */ e.jsx("p", { children: Cn(b) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: n });
}
function Ei(t) {
  return t.toolCalls.map((a) => ({
    stepId: a.callId,
    kind: "tool",
    label: a.toolName,
    toolName: a.toolName,
    state: a.status === "succeeded" ? "completed" : a.status === "running" ? "running" : a.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(a.outputSummary.trim()) ? void 0 : a.outputSummary.trim()
  }));
}
function Di(t, a) {
  if (!(t === void 0 || a === void 0 || !Number.isFinite(t) || !Number.isFinite(a) || t < 0 || a < t))
    return Math.floor((a - t) / 1e3);
}
function $i({ messageId: t, steps: a, live: n }) {
  const s = d.useRef(null);
  return d.useEffect(() => {
    n && s.current && (s.current.scrollTop = s.current.scrollHeight);
  }, [n, a]), /* @__PURE__ */ e.jsx("ul", { ref: s, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${t}`, children: a.map((i) => /* @__PURE__ */ e.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ e.jsx("span", { className: `ovs-step-icon ovs-step-${i.state ?? "info"}`, "aria-label": i.state === "running" ? "执行中" : i.state === "completed" ? "已完成" : i.state === "failed" ? "失败" : void 0, children: i.state === "completed" ? "✓" : i.state === "failed" ? "×" : i.state === "running" ? "" : "·" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      i.label,
      " ",
      i.toolName && i.toolName !== i.label && /* @__PURE__ */ e.jsx("code", { children: i.toolName }),
      i.detail && i.detail !== i.label && /* @__PURE__ */ e.jsx("div", { className: "ovs-tool-call-detail", children: i.detail })
    ] })
  ] }, i.stepId)) });
}
function Fi(t, a) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t)
    r.kind === "tool" && n.set(r.label, (n.get(r.label) ?? 0) + 1);
  const i = [Array.from(n, ([r, l]) => l > 1 ? `${r} ×${l}` : r).join("、"), a === void 0 ? "" : `耗时 ${a}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Ai = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], wn = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Ri = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Pi(t) {
  return Gt[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Oi(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function br({
  locale: t,
  demoBusy: a,
  demoStatusMessage: n,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: r,
  activeCompareCandidateId: l = null,
  guardrailMessage: p,
  permissionMode: x = "ask_before_generating",
  budgetGuard: b = us,
  costLedger: u = [],
  activeExecutionPlan: f = null,
  pendingNeedsMeCards: h = [],
  conflictSessions: g = [],
  autoApprovePolicy: k,
  conflictAuditLog: N = [],
  rolledBackAuditIds: D = [],
  initialCostLedgerOpen: O = !1,
  roomTitle: J = null,
  roomMode: Y = "local_builtin_studio",
  orcaGroupTitle: H,
  orcaConnected: S = !1,
  discoveredBots: U,
  defaultResponderBotId: F = "director-bot",
  roomMessages: re = [],
  harnessManifest: le,
  continueInOrcaNote: M = null,
  orcaDispatchFeedback: T,
  queuedFollowUps: Q = [],
  nativeFollowUp: Z = !1,
  canRetryOrcaReply: q,
  onRetryOrcaReply: W,
  canUndoChatActions: B,
  onUndoChatActions: G,
  onAdoptChatActions: te,
  onConfirmChatMedia: ge,
  teamLiveStatus: ee = [],
  initialTeamMenuOpen: ke = !1,
  initialMoreMenuOpen: pe = !1,
  initialMembersPopoverOpen: Re = !1,
  onSetDefaultResponderBotId: lt,
  onOpenManageBotsDrawer: A,
  onOpenImportOrcaGroupWizard: K,
  onOpenCreateTeamTemplateWizard: fe,
  onContinueInOrca: nt,
  onRetryOrcaDispatch: Bt,
  onPickAttachments: ct,
  onDropAttachments: Dt,
  onSendRoomMessage: Be,
  onInterruptTurn: ft,
  onQueueFollowUp: Ct,
  onRunFourBotDemo: De,
  onSendInstruction: Pe,
  onAcceptPatch: Ye,
  onRetryPatch: ae,
  onRejectPatch: ye,
  onToggleComparePatch: $e,
  onPromoteTakeProposal: Qe,
  onChangePermissionMode: _e,
  onUpdateBudgetCap: st,
  onSelectNeedsMeOption: Mt,
  onFreeformNeedsMeReply: wt,
  onToggleSplitCompareCandidate: $t,
  onToggleAutoApprovePolicy: qe,
  onRollbackConflictAudit: Xe,
  shotRoutingPreview: ze = null,
  onOpenModelSettings: Se
}) {
  const [Me, je] = d.useState(""), [He, Ie] = d.useState(ke), [ne, ce] = d.useState(pe), [dt, We] = d.useState(
    Re
  ), [he, X] = d.useState(O), [Ve, be] = d.useState([]), [Vt, bt] = d.useState(null), [gt, Oe] = d.useState(!1), [xe, de] = d.useState(!1), [Ze, Ce] = d.useState(!1), [we, Ke] = d.useState(), [Ue, jt] = d.useState(-1), [It, ut] = d.useState([]), Ne = d.useRef(), [m, _] = d.useState({}), Ft = d.useRef(null), Jt = d.useRef(null), v = d.useRef(null), R = d.useRef(null), se = d.useRef(!0), ue = d.useRef(0), Ge = re.some((o) => o.turnTrace?.state === "working"), [et, mt] = d.useState(Date.now), Ee = d.useRef(null), Ot = d.useRef(null), At = os(u);
  d.useEffect(() => {
    const o = R.current;
    o && se.current && o.scrollTo({ top: o.scrollHeight, behavior: "smooth" });
  }, [re]), d.useEffect(() => {
    const o = R.current;
    if (!o || typeof ResizeObserver > "u") return;
    const y = new ResizeObserver(() => {
      se.current && (o.scrollTop = o.scrollHeight);
    });
    return y.observe(o), () => y.disconnect();
  }, []), d.useEffect(() => {
    if (!Ge) return;
    mt(Date.now());
    const o = setInterval(() => mt(Date.now()), 1e3);
    return () => clearInterval(o);
  }, [Ge]);
  const St = U?.filter((o) => o.origin === "orca_real_bot") ?? [], tt = Y === "orca_linked_group" ? St.filter(Ya) : [], Rt = tt.length > 0 ? tt : ls(F), zt = we?.query ?? "", da = tt.filter(({ displayName: o }) => o.toLowerCase().includes(zt)), c = /* @__PURE__ */ new Set([...It, ...[...re].reverse().flatMap((o) => o.senderType === "bot" ? [o.senderId] : o.mentions)]), C = [
    ...cs.some((o) => o.includes(zt)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(c).flatMap((o) => da.filter(({ botId: y }) => y === o))
  ], E = da.filter(({ botId: o }) => !c.has(o)), P = [...C, ...E], V = !!(we && P.length);
  d.useEffect(() => {
    if (Ne.current === void 0 || !Ee.current) return;
    const o = Ne.current;
    Ne.current = void 0, Ee.current.focus(), Ee.current.setSelectionRange(o, o);
  }, [Me]);
  const L = tt.filter((o) => !o.paused).length, j = tt.length > 0 ? "orca_linked_group" : "local_builtin_studio", oe = j === "local_builtin_studio" && St.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    St.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: K, children: "导入已有团队" })
  ] }), Le = Rt.find((o) => o.botId === F) ?? Rt[0] ?? null, at = le ?? ds({
    roomMode: j,
    orcaConnected: S,
    linkedBotCount: L
  }), Lt = [...re].reverse().find(
    (o) => o.turnTrace && (o.turnTrace.state === "working" || o.turnTrace.state === "thinking" || o.turnTrace.state === "queued")
  ), it = () => {
    Ie(!1), ce(!1), We(!1);
  }, Fe = () => {
    Ke(void 0), de(!1), Ce(!1), X(!1);
  }, xt = He || ne || dt || V || xe || Ze || he;
  d.useEffect(() => {
    if (!xt) return;
    const o = (z) => {
      z.key === "Escape" && (it(), Fe());
    }, y = (z) => {
      const ie = z.target;
      if (ie instanceof Node) {
        if (!Ft.current?.contains(ie)) {
          it(), Fe();
          return;
        }
        Jt.current?.contains(ie) || it(), v.current?.contains(ie) || Fe();
      }
    };
    return document.addEventListener("keydown", o), document.addEventListener("mousedown", y), () => {
      document.removeEventListener("keydown", o), document.removeEventListener("mousedown", y);
    };
  }, [xt]);
  const vt = (o) => {
    o && (o.style.height = "auto", o.style.height = `${Math.min(120, Math.max(40, o.scrollHeight))}px`);
  }, ht = (o, y) => {
    const z = o.slice(0, y), ie = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(z), Te = ie?.[1]?.toLowerCase();
    if (Te === void 0 || Te.includes(" ") && !tt.some(({ displayName: pa }) => pa.toLowerCase().startsWith(Te))) {
      Ke(void 0);
      return;
    }
    const Je = y - (ie?.[1]?.length ?? 0) - 1, _t = o[Je - 1];
    if (_t && /[._%+@-]/.test(_t)) {
      Ke(void 0);
      return;
    }
    we?.start === Je && we.end === y && we.query === Te || (Ke({ start: Je, end: y, query: Te }), jt(-1), Ce(!1), X(!1));
  }, I = (o, y) => {
    je(o), o.startsWith("/") ? (de(!0), Ke(void 0), Ce(!1), X(!1)) : (de(!1), ht(o, y));
  }, $ = async (o) => {
    bt(null);
    try {
      const y = await o();
      be((z) => [...new Map(
        [...z, ...y].map((ie) => [ie.filePath, ie])
      ).values()].slice(0, 16));
    } catch (y) {
      bt(y instanceof Error ? y.message : String(y));
    }
  }, Ae = (o) => $(
    async () => o.map((y) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: hs(y.name),
      filePath: y.name,
      displayName: y.name,
      ...y.type ? { mimeType: y.type } : {},
      sizeBytes: y.size
    }))
  ), pt = (o) => {
    o.preventDefault(), Oe(!1);
    const y = Array.from(o.dataTransfer.files);
    y.length && (Dt ? $(() => Dt(y)) : Ae(y));
  }, Tt = (o = !1) => {
    const y = Me.trim();
    if (!(!y && Ve.length === 0)) {
      if (o && !Z && Ct) {
        Ct(y), je(""), Ee.current && (Ee.current.style.height = "auto");
        return;
      }
      Be ? Be({
        content: y,
        ...Ve.length > 0 ? { attachments: Ve } : {}
      }) : Pe(y), je(""), be([]), Fe(), Ee.current && (Ee.current.style.height = "auto");
    }
  }, Pt = (o) => {
    o.preventDefault(), Tt(!1);
  }, yt = (o) => {
    if (!o.nativeEvent.isComposing) {
      if (V) {
        if (o.key === "Escape") {
          o.preventDefault(), Ke(void 0);
          return;
        }
        if (o.key === "ArrowDown" || o.key === "ArrowUp") {
          o.preventDefault();
          const y = P.length, z = Ue < 0 ? o.key === "ArrowDown" ? 0 : y - 1 : (Ue + (o.key === "ArrowDown" ? 1 : -1) + y) % y;
          jt(z), document.getElementById(`mention-option-${P[z]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (o.key === "Enter" && !o.shiftKey || o.key === "Tab") {
          o.preventDefault();
          const y = P[Math.max(Ue, 0)];
          y && Nt(y);
          return;
        }
      }
      o.key === "Enter" && !o.shiftKey && !o.nativeEvent.isComposing && (o.preventDefault(), Tt(!!Lt));
    }
  }, Nt = (o) => {
    if (!we) return;
    const y = `@${o.displayName} `, z = Me.slice(we.end).replace(/^ +/, "");
    Ne.current = we.start + y.length, je(Me.slice(0, we.start) + y + z), o.botId !== "everyone" && ut((ie) => [o.botId, ...ie.filter((Te) => Te !== o.botId)]), Ke(void 0);
  }, Zt = (o) => {
    _((y) => ({
      ...y,
      [o]: !y[o]
    }));
  }, ya = () => {
    _e?.(x === "ask_before_generating" ? "generate_without_asking" : "ask_before_generating");
  }, Ut = Le ? Le.displayName : "分镜导演", Na = new Map(ee.map((o) => [o.botId, o])), ua = ee.filter(({ state: o }) => o === "working").length, Kt = at.mcpServers[0], ma = J?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ha = j === "orca_linked_group" ? `${L} 位真实 Bot 已连接 · ${ua} 位工作中 · 默认负责人：${Ut}` : `本地协作模式 · 默认负责人：${Ut}（连接 Orca 后可切换真实团队）`, Gn = new Set(D), na = [...N].reverse().find((o) => !Gn.has(o.auditId)), Jn = s.length > 0 || i.length > 0, Ka = re.length > 0 || h.length > 0 || !!(ze && ze.length > 0) || !!(na && Xe), ka = `$${At.toFixed(2)}/$${Oi(
    b.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: Ft,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": j,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Jt,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${L > 0 && S ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": L > 0 && S ? "green" : "muted",
                    title: H ? `${H} · ${ha}` : ha,
                    "aria-label": H ? `${H} · ${ha}` : ha
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": H ? !0 : void 0, title: H ?? ma, children: H ? `Orca Group · ${H}` : ma }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": dt,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ut}）`,
                    onClick: () => {
                      const o = !dt;
                      it(), We(o);
                    },
                    children: [
                      j === "local_builtin_studio" ? "内置预览 · " : "",
                      Rt.length,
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
                    className: `ovs-header-icon-btn ${He ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": He,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !He;
                      it(), Ie(o);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${ne ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": ne,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !ne;
                      it(), ce(o);
                    },
                    children: "···"
                  }
                )
              ] }),
              dt && /* @__PURE__ */ e.jsxs(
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
                        Ut,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: j === "orca_linked_group" ? `${L} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    Rt.map((o) => {
                      const y = o.botId === Le?.botId, z = S && o.origin === "orca_real_bot" && Ya(o) && !o.paused, ie = Na.get(o.botId), Te = ie?.state === "waiting" ? "dot-warn" : ie?.state === "offline" ? "dot-muted" : z ? "dot-ok" : o.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${y ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${o.botId}`,
                          "data-origin": o.origin,
                          "data-link-state": o.linkState,
                          "data-default-lead": String(y),
                          "data-online-dot": z ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ e.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${Te}`,
                                  "data-testid": `member-dot-${o.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: o.displayName }),
                              o.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                o.isRemoteHost ? `远端${o.hostLabel ? ` · ${o.hostLabel}` : ""}` : "本机",
                                " · ",
                                o.paused ? "暂停" : ie ? wn[ie.state] : z ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${y ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${o.botId}`,
                                title: y ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${o.displayName}）`,
                                "aria-label": `设 ${o.displayName} 为默认负责人`,
                                "aria-pressed": y,
                                onClick: () => {
                                  lt?.(o.botId), We(!1);
                                },
                                children: y ? "★ 默认" : "☆ 设为默认"
                              }
                            )
                          ]
                        },
                        o.botId
                      );
                    })
                  ]
                }
              ),
              He && /* @__PURE__ */ e.jsxs(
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
                          Ie(!1), K?.();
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
                          Ie(!1), fe?.();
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
                          Ie(!1), A?.();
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
                          Ie(!1), nt?.();
                        },
                        children: "在 Orca 中打开"
                      }
                    ),
                    Kt && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Kt.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: Kt.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              ne && /* @__PURE__ */ e.jsxs(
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
                          ce(!1), De("brand-15s-flagship");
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
                          ce(!1), De("tech-unboxing-15s");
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
                          ce(!1), De("mood-color-demo");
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
                          ce(!1), Fe(), X((o) => !o);
                        },
                        children: [
                          "费用账本（",
                          ka,
                          "）"
                        ]
                      }
                    ),
                    Se && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ce(!1), Se();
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
        ee.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: Rt.map(({ botId: o, displayName: y }) => {
          const z = Na.get(o);
          return z && /* @__PURE__ */ e.jsxs("div", { "data-state": z.state, "data-active-chat-id": z.activeChatId, title: z.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              y,
              " · ",
              wn[z.state]
            ] }),
            z.activeSummary && /* @__PURE__ */ e.jsx("small", { children: z.activeSummary })
          ] }, o);
        }) }),
        oe,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: R,
            onScroll: ({ currentTarget: o }) => {
              o.scrollHeight - o.scrollTop - o.clientHeight <= 64 ? se.current = !0 : o.scrollTop < ue.current && (se.current = !1), ue.current = o.scrollTop;
            },
            onClick: it,
            children: [
              H && /* @__PURE__ */ e.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${H}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${H}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              M && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: M
                }
              ),
              n && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "bots-hub-status",
                  "data-banner-tone": "info",
                  children: n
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
              !Ka && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                oe,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Ai.map((o) => /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Be ? Be({ content: o }) : Pe(o);
                    },
                    children: o
                  },
                  o
                )) })
              ] }),
              re.map((o) => {
                const y = o.turnTrace, z = y?.actionExecution, ie = T?.[o.messageId], Te = !!m[o.messageId], Je = y?.state === "working", _t = y?.activitySteps?.length ? y.activitySteps : y ? Ei(y) : [], pa = [..._t].reverse().find((me) => me.kind === "tool" && me.state === "running"), qa = [..._t].reverse().find((me) => me.kind === "assistant_note"), Ca = Je && y.agentStatusDetail === "waiting_approval", wa = Di(y?.startedAtMs, Je ? Math.max(et, y.startedAtMs ?? 0) : y?.completedAtMs), Yn = Ca ? "等待确认中" : pa ? `正在执行：${pa.label}` : "思考中", Qn = !Je || o.content !== qa?.label && o.content !== qa?.detail && !(y.orcaChatId && _t.length && o.content.startsWith("已发送给「"));
                return /* @__PURE__ */ e.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${o.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${o.messageId}`,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ e.jsx("strong", { children: o.senderName }),
                        y && /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${y.state}`,
                            "data-testid": `turn-state-pill-${o.messageId}`,
                            children: Ri[y.state]
                          }
                        )
                      ] }),
                      Je && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${o.messageId}`, title: y.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Yn,
                        _t.length > 0 && ` · ${_t.length} 步`,
                        wa !== void 0 && ` · ${wa}s`
                      ] }),
                      _t.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Je && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${o.messageId}`,
                            "aria-expanded": Te,
                            onClick: () => Zt(o.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: Te ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: Fi(_t, wa) })
                            ]
                          }
                        ),
                        (Je || Te) && /* @__PURE__ */ e.jsx($i, { messageId: o.messageId, steps: _t, live: Je })
                      ] }),
                      Qn && (y?.state === "done" && o.senderType === "bot" ? /* @__PURE__ */ e.jsx(_i, { text: o.content }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: o.content })),
                      z && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: z.summaryZh }),
                        z.status === "applied" && B?.(z.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => G?.(o.messageId), children: "撤销" }),
                        z.pendingActions?.some((me) => me.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => te?.(o.messageId), children: "采纳到时间轴" }),
                        z.skippedCount > 0 && /* @__PURE__ */ e.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          z.skippedCount,
                          " 项：",
                          z.warnings?.at(-1)
                        ] }),
                        z.pendingMediaAuthorizations?.map((me) => /* @__PURE__ */ e.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (fa) => {
                              fa.preventDefault(), ge?.(o.messageId, me.requestId, new FormData(fa.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ e.jsx("strong", { children: me.title ?? me.fileName }),
                              /* @__PURE__ */ e.jsx("small", { title: me.filePath, children: me.filePath }),
                              /* @__PURE__ */ e.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[me.mediaKind],
                                " · ",
                                me.sizeBytes.toLocaleString(),
                                " B · ",
                                me.targetTrack ?? (me.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                me.startFrame !== void 0 ? `${me.startFrame} 帧` : me.startSec !== void 0 ? `${me.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ e.jsxs("label", { children: [
                                /* @__PURE__ */ e.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !ge, children: "确认授权并导入时间轴" })
                            ]
                          },
                          me.requestId
                        )),
                        z.pendingActions?.map((me, fa) => me.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          me.prompt
                        ] }, fa))
                      ] }),
                      o.senderType === "system" && o.content === ms && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: K,
                          children: "导入已有团队"
                        }
                      ),
                      (o.orcaChatId ?? y?.orcaChatId) && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        Ca && /* @__PURE__ */ e.jsx("span", { children: "此操作需要在 Orca 中确认。" }),
                        y?.state === "blocked" && q?.(o.messageId) && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => W?.(o.messageId),
                            children: "重试获取回复"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => nt?.({
                          botId: o.senderId,
                          chatId: o.orcaChatId ?? y?.orcaChatId,
                          environment: y?.orcaChatEnvironment
                        }), children: Ca ? "去 Orca 确认" : "在 Orca 中查看" })
                      ] }),
                      ie && /* @__PURE__ */ e.jsxs("div", { role: "error" in ie ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in ie ? `未能派单到 Orca：${ie.error}。请在 Orca 中检查连接和目标成员。` : `已投递至 Orca · 回执：${ie.messageId}`,
                        "error" in ie && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Bt?.(o), children: "重试" }),
                        "error" in ie && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-secondary btn-compact",
                            onClick: () => nt?.(),
                            children: "在 Orca 中查看"
                          }
                        )
                      ] }),
                      o.attachments && o.attachments.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-bubble-attachments", children: o.attachments.map((me) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        me.displayName
                      ] }, me.attachmentId)) }),
                      y?.thinkingSummary && !Je && /* @__PURE__ */ e.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${o.messageId}`,
                          children: [
                            "💭 ",
                            y.thinkingSummary
                          ]
                        }
                      ),
                      y?.artifactLinks && y.artifactLinks.length > 0 && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "ovs-artifact-links-row",
                          "data-testid": `turn-artifacts-${o.messageId}`,
                          children: y.artifactLinks.map((me) => /* @__PURE__ */ e.jsxs("span", { className: "ovs-artifact-pill", children: [
                            me.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            me.labelZh
                          ] }, me.artifactId))
                        }
                      ),
                      y && !y.orcaChatId && (y.state === "working" || y.state === "thinking" || y.state === "queued") && /* @__PURE__ */ e.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${o.messageId}`,
                          onClick: () => ft?.(o.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  o.messageId
                );
              }),
              ze && ze.length > 0 && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        ze.reduce((o, y) => o + y.estimatedCostUsd, 0).toFixed(2),
                        ze.some((o) => o.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsx("ul", { className: "ovs-shot-routing-list", children: ze.map((o, y) => {
                      const z = o.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ e.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${y + 1}`,
                          "data-channel": o.chosenChannel,
                          children: [
                            /* @__PURE__ */ e.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              y + 1,
                              " 镜 ·",
                              " ",
                              o.shotSemanticClass === "title_typography" ? "标题字卡" : o.shotSemanticClass === "infographic_motion" ? "数据动效" : o.shotSemanticClass === "brand_endcard" ? "品牌落版" : o.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: z ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: z ? "本地动效 / AE · $0.00" : `${o.selectedModelIds.map((ie) => ta(ie)).join(" + ")} · $${o.estimatedCostUsd.toFixed(2)}`
                              }
                            )
                          ]
                        },
                        o.shotId
                      );
                    }) })
                  ]
                }
              ),
              h.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: h.map((o) => {
                const y = o.conflictId ? g.find(
                  (ie) => ie.conflictId === o.conflictId
                ) ?? null : null, z = (o.planId && f?.planId === o.planId, f);
                return /* @__PURE__ */ e.jsx(
                  ji,
                  {
                    locale: t,
                    card: o,
                    activePlan: z,
                    conflictSession: y,
                    autoApprovePolicy: k,
                    conflictAuditLog: N,
                    rolledBackAuditIds: D,
                    activeCompareCandidateId: l,
                    onSelectOption: (ie, Te, Je) => Mt?.(ie, Te, Je),
                    onFreeformReply: (ie, Te) => wt?.(ie, Te),
                    onToggleSplitComparePatch: $t,
                    onToggleAutoApprovePolicy: qe,
                    onRollbackConflictAudit: Xe
                  },
                  o.decisionId
                );
              }) }),
              na && Xe && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      na.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      na.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Xe(na.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Ka && Jn && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((o) => {
                    const y = Pi(o.authorBotId), z = r === o.patchId;
                    return /* @__PURE__ */ e.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${o.patchId}`,
                        style: { borderLeftColor: y.colorHex },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-card-head", children: [
                            /* @__PURE__ */ e.jsx(
                              "span",
                              {
                                className: "aio-bot-tag",
                                style: {
                                  background: `${y.colorHex}26`,
                                  color: y.colorHex,
                                  borderColor: `${y.colorHex}66`
                                },
                                children: y.displayNameZh
                              }
                            ),
                            /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "待确认" })
                          ] }),
                          /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: o.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${o.patchId}`,
                                onClick: () => Ye(o.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${z ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${o.patchId}`,
                                onClick: () => $e(o.patchId),
                                children: z ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${o.patchId}`,
                                onClick: () => ae(o.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${o.patchId}`,
                                onClick: () => ye(o.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      o.patchId
                    );
                  }),
                  i.slice(0, 3).map((o) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${o.takeId}`,
                      style: {
                        borderLeftColor: Gt["director-bot"].colorHex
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
                              children: Gt["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ e.jsx("p", { className: "aio-proposal-summary", children: o.label }),
                        /* @__PURE__ */ e.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${o.takeId}`,
                            onClick: () => Qe(o.clipId, o.takeId),
                            children: "采纳替换"
                          }
                        ) })
                      ]
                    },
                    o.id
                  ))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: v,
            className: `ovs-composer-dock${gt ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Pt,
            onDragOver: (o) => {
              o.dataTransfer.types.includes("Files") && (o.preventDefault(), Oe(!0));
            },
            onDragLeave: (o) => {
              (!(o.relatedTarget instanceof Node) || !o.currentTarget.contains(o.relatedTarget)) && Oe(!1);
            },
            onDrop: pt,
            children: [
              he && /* @__PURE__ */ e.jsxs(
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
                        ka
                      ] })
                    ] }),
                    st && /* @__PURE__ */ e.jsxs("div", { className: "aio-cap-presets", children: [
                      [
                        { run: 0.5, proj: 1, label: "省钱 ($0.50/$1)" },
                        { run: 1.5, proj: 5, label: "标准 ($1.50/$5)" },
                        { run: 3, proj: 10, label: "精修 ($3.00/$10)" }
                      ].map((o) => /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: `aio-chip-btn ${b.runCostCapUsd === o.run ? "aio-btn-active" : ""}`,
                          onClick: () => st(o.run, o.proj),
                          children: o.label
                        },
                        o.label
                      )),
                      Se && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "aio-chip-btn aio-chip-accent",
                          "data-testid": "ledger-open-model-settings-btn",
                          onClick: Se,
                          children: "模型与密钥设置"
                        }
                      )
                    ] }),
                    u.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "aio-ledger-empty", children: "当前工程尚无外部付费记录（本地处理与缓存复用均为 $0.00）。" }) : /* @__PURE__ */ e.jsx("ul", { className: "aio-ledger-list", "data-testid": "cost-ledger-entries", children: u.slice(-6).map((o) => /* @__PURE__ */ e.jsxs("li", { className: "aio-ledger-row", children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-step", children: [
                        ta(o.stepId),
                        " ·",
                        " ",
                        ta(o.providerId)
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "aio-ledger-cost", children: [
                        "$",
                        (o.actualCostUsd ?? o.estimatedCostUsd).toFixed(2)
                      ] })
                    ] }, o.entryId)) })
                  ]
                }
              ),
              !ct && /* @__PURE__ */ e.jsx(
                "input",
                {
                  ref: Ot,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (o) => {
                    Ae(Array.from(o.currentTarget.files ?? [])), o.currentTarget.value = "";
                  }
                }
              ),
              Vt && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Vt
              ] }),
              V && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", C], ["BOTS", E]].map(([o, y]) => y.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": o, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: o }),
                    y.map((z, ie) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${z.botId}`,
                        "data-testid": `mention-option-${z.botId}`,
                        "aria-selected": P[Math.max(Ue, 0)]?.botId === z.botId,
                        onMouseDown: (Te) => Te.preventDefault(),
                        onClick: () => Nt(z),
                        children: [
                          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${ie % 3}`, children: z.botId === "everyone" ? "👥" : z.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ e.jsx("span", { children: z.displayName }),
                          z.paused && /* @__PURE__ */ e.jsx("small", { children: "已暂停" })
                        ]
                      },
                      z.botId
                    ))
                  ] }, o))
                }
              ),
              xe && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: at.slashCommands.map((o) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${o.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${o.command.slice(1)}`,
                      disabled: !o.available,
                      onClick: () => {
                        je(`${o.command} `), de(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ e.jsx("strong", { children: o.command }),
                          /* @__PURE__ */ e.jsx("span", { children: o.labelZh })
                        ] }),
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-menu-item-desc", children: o.available ? o.descriptionZh : o.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    o.command
                  ))
                }
              ),
              Ze && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "skills-picker-popover",
                  role: "listbox",
                  "aria-label": "快捷技能列表",
                  children: at.installedSkills.map((o) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "ovs-harness-menu-item",
                      "data-testid": `skill-option-${o.skillId}`,
                      onClick: () => {
                        je(o.triggerPromptZh), Ce(!1);
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("strong", { children: o.labelZh }),
                        /* @__PURE__ */ e.jsx("span", { children: o.descriptionZh })
                      ]
                    },
                    o.skillId
                  ))
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-card", children: [
                Ve.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: Ve.map((o) => /* @__PURE__ */ e.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${o.attachmentId}`,
                        children: [
                          /* @__PURE__ */ e.jsxs("span", { children: [
                            o.kind === "image" ? "🖼️" : o.kind === "video" ? "🎞️" : o.kind === "audio" ? "🎵" : "📄",
                            " ",
                            o.displayName
                          ] }),
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${o.displayName}`,
                              onClick: () => be(
                                (y) => y.filter(
                                  (z) => z.attachmentId !== o.attachmentId
                                )
                              ),
                              children: "×"
                            }
                          )
                        ]
                      },
                      o.attachmentId
                    ))
                  }
                ),
                Q.length > 0 && /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Q.length,
                      "）：",
                      Q[0]
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Ee,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ut}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: Me,
                    "aria-autocomplete": "list",
                    "aria-controls": V ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": V && Ue >= 0 ? `mention-option-${P[Ue]?.botId}` : void 0,
                    onChange: (o) => {
                      I(o.target.value, o.target.selectionStart), vt(o.target);
                    },
                    onSelect: (o) => {
                      const y = o.currentTarget;
                      y.selectionStart === y.selectionEnd && !y.value.startsWith("/") ? ht(y.value, y.selectionStart) : Ke(void 0);
                    },
                    onKeyDown: yt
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
                              Fe(), ct ? $(ct) : Ot.current?.click();
                            },
                            children: "📎"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${V ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-mention-btn",
                            "aria-label": "@ 点名成员",
                            title: "@ 点名成员",
                            onClick: () => {
                              const o = Ee.current;
                              if (!o || (o.focus(), V)) return;
                              Fe();
                              const { selectionStart: y, selectionEnd: z } = o, ie = Me.slice(0, y), Te = ie + (ie && !/[\s\p{P}]$/u.test(ie) ? " @" : "@"), Je = Te + Me.slice(z);
                              Ne.current = Te.length, je(Je), ht(Je, Te.length);
                            },
                            children: "@"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${xe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-slash-btn",
                            "aria-label": "/ 快捷指令",
                            title: "/ 快捷指令",
                            onClick: () => {
                              const o = !xe;
                              Fe(), de(o);
                            },
                            children: "/"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Ze ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "harness-skills-btn",
                            "aria-label": "✦ 快捷技能",
                            title: "✦ 快捷技能",
                            onClick: () => {
                              const o = !Ze;
                              Fe(), Ce(o);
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
                            className: `ovs-composer-pill-btn ${x === "generate_without_asking" ? "ovs-composer-pill-auto" : ""}`,
                            "data-testid": "execution-permission-toggle",
                            "data-permission-mode": x,
                            "aria-pressed": x === "generate_without_asking",
                            title: x === "ask_before_generating" ? "当前：生成前先询问确认（点击切换自动模式）" : "当前：全自动连续执行（点击切换先确认模式）",
                            onClick: ya,
                            children: x === "plan_only" ? "仅计划" : x === "ask_before_generating" ? "✋ 先确认" : "⚡ 自动"
                          }
                        ),
                        _e && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "ovs-composer-pill-btn",
                            "aria-pressed": x === "plan_only",
                            onClick: () => _e(x === "plan_only" ? "ask_before_generating" : "plan_only"),
                            children: "仅计划"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ${he ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "cost-ledger-toggle",
                            "aria-expanded": he,
                            title: `点击展开费用账本（单次上限 $${b.runCostCapUsd.toFixed(2)}）`,
                            onClick: () => {
                              const o = !he;
                              Fe(), X(o);
                            },
                            children: ka
                          }
                        ),
                        Lt ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => ft?.(Lt.messageId),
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
                              onClick: () => Tt(!0),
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
function Sn(t, a, n, s, i, r, l, p, x) {
  const b = Li(t) ? t.mediaRef.uri : void 0, u = t?.mediaRef.kind === "image", f = b ? l?.[b] : void 0, [h, g] = d.useState(), k = f ?? (h?.uri === b && h?.projectFilePath === x ? h?.url : void 0), [N, D] = d.useState(), O = d.useRef(null), J = t ? ve(t.sourceRange.startTime) + Math.min(Math.max(0, ve(t.sourceRange.duration) - 1e-3), Math.max(0, a)) : 0, Y = d.useRef({ sourceTime: J, playing: n, muted: s });
  return Y.current = { sourceTime: J, playing: n, muted: s }, d.useEffect(() => {
    if (!b || f || !p) return;
    let H = !0;
    return p(b).then((S) => {
      H && g({ uri: b, url: S, projectFilePath: x });
    }).catch(() => {
    }), () => {
      H = !1;
    };
  }, [b, f, p, x]), d.useEffect(() => {
    if (!k || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(k)) return;
    const H = document.createElement("canvas");
    H.width = i, H.height = r;
    const S = H.getContext("2d", { willReadFrequently: !0 });
    if (!S) return;
    const U = (T, Q, Z) => {
      if (!Q || !Z) return;
      const q = Math.min(i / Q, r / Z);
      S.fillStyle = "#000", S.fillRect(0, 0, i, r), S.drawImage(T, (i - Q * q) / 2, (r - Z * q) / 2, Q * q, Z * q), D({ url: k, frame: S.getImageData(0, 0, i, r) });
    };
    if (u) {
      const T = new Image();
      return T.crossOrigin = "anonymous", T.onload = () => U(T, T.naturalWidth, T.naturalHeight), T.src = k, () => {
        T.onload = null, T.removeAttribute("src");
      };
    }
    const F = document.createElement("video");
    O.current = F, F.playsInline = !0, F.crossOrigin = "anonymous", F.preload = "auto";
    let re;
    const le = () => {
      !F.seeking && F.readyState >= 2 && U(F, F.videoWidth, F.videoHeight);
    }, M = () => {
      O.current === F && (le(), re = F.requestVideoFrameCallback(M));
    };
    return F.onloadedmetadata = () => Mn(F, Y.current, !0), F.onloadeddata = le, F.onseeked = le, F.requestVideoFrameCallback ? re = F.requestVideoFrameCallback(M) : F.ontimeupdate = le, F.src = k, () => {
      O.current = null, re !== void 0 && F.cancelVideoFrameCallback(re), F.pause(), F.onloadedmetadata = F.onloadeddata = F.onseeked = F.ontimeupdate = null, F.removeAttribute("src"), F.load();
    };
  }, [k, u, i, r]), d.useEffect(() => {
    O.current && Mn(O.current, Y.current);
  }, [k, t?.id, J, n, s]), N?.url === k ? N?.frame : void 0;
}
function Mn(t, { sourceTime: a, playing: n, muted: s }, i = !1) {
  if (t.muted = s, n || t.pause(), !t.readyState) return;
  const r = Math.min(a, Math.max(0, t.duration - 1e-3));
  Number.isFinite(r) && Math.abs(t.currentTime - r) > (n && !i ? 0.15 : 2e-3) && (t.currentTime = r), n && t.paused && t.play().catch(() => {
  });
}
const Za = 0.25, Ua = 4, Fa = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], jn = [0.5, 1, 1.5, 2, 3], rt = 480, ot = 270;
function In(t) {
  if (!Number.isFinite(t)) return 1;
  const a = Math.max(Za, Math.min(Ua, t));
  return Math.round(a * 100) / 100;
}
function Tn(t, a) {
  if (a === "in")
    return Fa.find((s) => s > t + 1e-4) ?? Ua;
  for (let n = Fa.length - 1; n >= 0; n -= 1) {
    const s = Fa[n];
    if (s < t - 1e-4)
      return s;
  }
  return Za;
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
function zi(t, a) {
  const n = ga(t.rate), s = ga(a);
  return n.num === s.num && n.den === s.den ? t.value : Dn(t, a, "nearest").value;
}
function Hi(t, a, n) {
  const s = Number.isFinite(n) && n > 0 ? n : 24, i = Math.max(0, zi(a, s));
  return bs(t, s).filter((r) => r.start <= i && i < r.end).map((r) => r.cue);
}
function Wi(t, a, n) {
  const s = Math.max(0, ve(n));
  let i = null;
  for (const g of t.tracks)
    if (!(g.kind !== "video" || !Wt(g))) {
      for (const k of g.clips) {
        if (!k.enabled) continue;
        const N = ve(k.timelineStart), D = N + Math.max(0.04, ve(k.sourceRange.duration));
        if (s >= N - 1e-4 && s <= D + 1e-4) {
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
  const r = ve(i.timelineStart), l = Math.max(0.04, ve(i.sourceRange.duration)), p = r + l;
  if (s < r - 1e-4 || s > p + 1e-4)
    return null;
  const x = t.tracks.find(
    (g) => g.clips.some((k) => k.id === i.id)
  ), b = x ? [...x.clips].sort(
    (g, k) => ve(g.timelineStart) - ve(k.timelineStart)
  ) : [], u = b.findIndex((g) => g.id === i.id), f = u > 0 ? b[u - 1] ?? null : null, h = u >= 0 && u < b.length - 1 ? b[u + 1] ?? null : null;
  if (i.transitionIn) {
    const g = i.transitionIn, k = Math.max(0.04, Math.min(g.durationSec, l * 0.5)), N = s - r;
    if (N >= -1e-4 && N <= k + 1e-4) {
      const D = Math.max(0.02, Math.min(0.98, N / k)), O = Qa(g.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: g,
        progress: D,
        displayNameZh: O.displayNameZh,
        displayNameEn: O.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: D,
          easing: g.easing,
          smoothness: g.params?.smoothness,
          strength: g.params?.strength,
          squaresX: g.params?.squaresX,
          squaresY: g.params?.squaresY,
          fromSeed: f?.id,
          toSeed: i.id,
          fadeFromBlack: f === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const g = i.transitionOut, k = Math.max(0.04, Math.min(g.durationSec, l * 0.5)), N = p - k;
    if (s >= N - 1e-4 && s <= p + 1e-4) {
      const D = Math.max(0.02, Math.min(0.98, (s - N) / k)), O = Qa(g.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: g,
        progress: D,
        displayNameZh: O.displayNameZh,
        displayNameEn: O.displayNameEn,
        blendOptions: {
          presetId: g.presetId,
          progress: D,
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
function _n(t) {
  const a = t?.metadata?.commercialMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const n = a, s = Ts.safeParse(n.templateId);
  if (!s.success) return null;
  const i = Fn(s.data), r = _s.safeParse({
    ...i.defaultParams,
    ...typeof n.params == "object" && n.params !== null ? n.params : {}
  });
  return {
    templateId: s.data,
    nameZh: i.nameZh,
    nameEn: i.nameEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function Vi(t, a, n, s) {
  const i = Math.max(0, ve(n));
  let r = null, l = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !Wt(b))) {
      for (const u of b.clips) {
        if (!u.enabled) continue;
        const f = ve(u.timelineStart), h = Math.max(0.04, ve(u.sourceRange.duration)), g = f + h;
        if (i >= f - 1e-4 && i <= g + 1e-4) {
          const k = _n(u);
          if (k) {
            r = u, l = k;
            break;
          }
        }
      }
      if (r && l)
        break;
    }
  if (r && l) {
    const b = ve(r.timelineStart), u = Math.max(0, i - b), f = Math.min(l.params.durationSec, u);
    return {
      ...l,
      clipId: r.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: f
    };
  }
  if (s)
    return null;
  const p = _n(a);
  if (!a || !p)
    return null;
  const x = Math.min(
    p.params.durationSec,
    Math.max(0.35, p.params.durationSec * 0.35)
  );
  return {
    ...p,
    clipId: a.id,
    mode: "audition",
    localTimeSec: x
  };
}
function En(t) {
  const a = t?.metadata?.programmaticMotion;
  if (!a || typeof a != "object" || Array.isArray(a))
    return null;
  const n = a, s = gs.safeParse(n.templateId);
  if (!s.success) return null;
  const i = An(s.data), r = xs.safeParse({
    ...i.defaultParams,
    ...typeof n.params == "object" && n.params !== null ? n.params : {}
  });
  return {
    templateId: s.data,
    titleZh: i.title,
    titleEn: i.titleEn,
    params: r.success ? r.data : i.defaultParams
  };
}
function Zi(t, a, n, s) {
  const i = Math.max(0, ve(n));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Wt(l)))
      for (const p of l.clips) {
        if (!p.enabled || !p.mathExplainer) continue;
        const x = ve(p.timelineStart), b = Math.max(0.04, ve(p.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + b + 1e-4) {
          const u = xa(p.mathExplainer.templateId);
          return {
            clipId: p.id,
            scene: p.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              p.mathExplainer.durationSec,
              Math.max(0, i - x)
            )
          };
        }
      }
  if (s || !a?.mathExplainer) return null;
  const r = xa(a.mathExplainer.templateId);
  return {
    clipId: a.id,
    scene: a.mathExplainer,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.mathExplainer.durationSec,
      Math.max(0.45, a.mathExplainer.durationSec * 0.45)
    )
  };
}
function Ui(t, a, n, s) {
  const i = Math.max(0, ve(n));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Wt(l)))
      for (const p of l.clips) {
        if (!p.enabled || !p.motion3D) continue;
        const x = ve(p.timelineStart), b = Math.max(0.04, ve(p.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + b + 1e-4) {
          const u = va(p.motion3D.presetId);
          return {
            clipId: p.id,
            scene: p.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(p.motion3D.durationSec, Math.max(0, i - x))
          };
        }
      }
  if (s || !a?.motion3D) return null;
  const r = va(a.motion3D.presetId);
  return {
    clipId: a.id,
    scene: a.motion3D,
    titleZh: r.title,
    titleEn: r.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      a.motion3D.durationSec,
      Math.max(0.4, a.motion3D.durationSec * 0.4)
    )
  };
}
function Ki(t, a, n, s) {
  const i = Math.max(0, ve(n));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Wt(l)))
      for (const p of l.clips) {
        if (!p.enabled) continue;
        const x = ve(p.timelineStart), b = Math.max(0.04, ve(p.sourceRange.duration));
        if (i >= x - 1e-4 && i <= x + b + 1e-4) {
          const u = En(p);
          if (u)
            return {
              clipId: p.id,
              ...u,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - x))
            };
        }
      }
  if (s) return null;
  const r = En(a);
  return !a || !r ? null : {
    clipId: a.id,
    ...r,
    mode: "audition",
    localTimeSec: Math.min(
      r.params.durationSec,
      Math.max(0.45, r.params.durationSec * 0.45)
    )
  };
}
function gr({
  locale: t,
  embedBotChat: a = !0,
  project: n,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: r,
  playbackUrls: l,
  resolveMediaPlaybackUrl: p,
  projectFilePath: x,
  luts: b,
  playhead: u,
  isPlaying: f,
  canUndo: h,
  canRedo: g,
  cursorsHidden: k,
  splitCompareOpen: N,
  splitPositionPct: D,
  comparePatch: O,
  isExpanded: J = !1,
  onToggleExpand: Y,
  onImportMedia: H,
  onOpenProject: S,
  onGenerateFirstShot: U,
  onTogglePlay: F,
  onUndo: re,
  onRedo: le,
  onToggleCursorsHidden: M,
  onToggleSplitCompare: T,
  onChangeSplitPosition: Q
}) {
  const Z = s?.enabled && !n.tracks.some((v) => !Wt(v) && v.clips.some((R) => R.id === s.id)) ? s : null, [q, W] = d.useState("16:9"), [B, G] = d.useState(!1), [te, ge] = d.useState("fit"), [ee, ke] = d.useState(1), [pe, Re] = d.useState({
    x: 0,
    y: 0
  }), [lt, A] = d.useState(!1), [K, fe] = d.useState({ width: 0, height: 0 }), nt = d.useRef(null), Bt = d.useRef(null), ct = d.useRef(null), Dt = d.useRef(null), Be = d.useRef(null), ft = d.useRef(null), Ct = d.useRef(null), De = d.useRef(null), Pe = d.useRef(null), Ye = d.useRef(null), [ae, ye] = d.useState(!1);
  d.useEffect(() => {
    const v = nt.current;
    if (!v) return;
    (() => {
      const ue = v.getBoundingClientRect();
      if (ue.width > 0 && ue.height > 0) {
        const Ge = Math.floor(ue.width), et = Math.floor(ue.height);
        fe(
          (mt) => mt.width === Ge && mt.height === et ? mt : { width: Ge, height: et }
        );
      }
    })();
    let se = null;
    return typeof ResizeObserver < "u" && (se = new ResizeObserver((ue) => {
      const Ge = ue[0];
      if (!Ge) return;
      const et = Math.floor(Ge.contentRect.width), mt = Math.floor(Ge.contentRect.height);
      et > 0 && mt > 0 && fe(
        (Ee) => Ee.width === et && Ee.height === mt ? Ee : { width: et, height: mt }
      );
    }), se.observe(v)), () => {
      se?.disconnect();
    };
  }, []);
  const $e = d.useMemo(() => {
    if (K.width <= 0 || K.height <= 0) return null;
    const v = Bi(q), R = Math.max(1, K.width - 4), se = Math.max(1, K.height - 4), ue = Math.max(1, Math.floor(Math.min(R, se * v))), Ge = Math.max(1, Math.floor(ue / v));
    return { width: ue, height: Ge };
  }, [K.width, K.height, q]), Qe = te === "fit" ? 1 : ee, _e = te === "custom" && ee > 1, st = d.useMemo(() => {
    if (!_e) return { maxX: 0, maxY: 0 };
    const v = $e?.width ?? rt, R = $e?.height ?? ot, se = K.width > 0 ? K.width : v, ue = K.height > 0 ? K.height : R;
    return {
      maxX: Math.max(0, Math.round((v * ee - se) / 2)),
      maxY: Math.max(0, Math.round((R * ee - ue) / 2))
    };
  }, [_e, $e, K.width, K.height, ee]), Mt = d.useCallback(
    (v, R) => ({
      x: Math.max(-st.maxX, Math.min(st.maxX, Math.round(v))),
      y: Math.max(-st.maxY, Math.min(st.maxY, Math.round(R)))
    }),
    [st.maxX, st.maxY]
  ), wt = d.useMemo(
    () => _e ? Mt(pe.x, pe.y) : { x: 0, y: 0 },
    [_e, Mt, pe.x, pe.y]
  ), $t = d.useCallback(() => {
    ge("fit"), ke(1), Re({ x: 0, y: 0 });
  }, []), qe = d.useCallback((v) => {
    const R = In(v);
    ge("custom"), ke(R), R <= 1 && Re({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const v = nt.current;
    if (!v) return;
    const R = (se) => {
      if (!(se.ctrlKey || se.metaKey)) return;
      se.preventDefault();
      const ue = se.deltaY < 0 ? 1.2 : 1 / 1.2;
      ge("custom"), ke((Ge) => {
        const et = In(Ge * ue);
        return et <= 1 && Re({ x: 0, y: 0 }), et;
      });
    };
    return v.addEventListener("wheel", R, { passive: !1 }), () => {
      v.removeEventListener("wheel", R);
    };
  }, []), d.useEffect(() => () => {
    De.current?.(), De.current = null;
  }, []);
  const Xe = d.useMemo(() => ca(b), [b]), ze = d.useMemo(
    () => Hi(
      n.tracks,
      u,
      n.settings.fps
    ),
    [n.tracks, u, n.settings.fps]
  ), Se = d.useMemo(
    () => Wi(n, Z, u),
    [n, Z, u]
  ), Me = Math.max(2, ze.reduce((v, R) => v + R.text.split(/\r?\n/).length, 0)), je = ve(u), He = (v) => v ? n.tracks.filter(Wt).flatMap((R) => R.clips).find((R) => R.id === v && R.enabled) : void 0, Ie = n.tracks.filter((v) => v.kind === "video" && Wt(v)).reverse().flatMap((v) => v.clips).find((v) => {
    const R = je - ve(v.timelineStart);
    return ps(v) && R >= 0 && R < ve(v.sourceRange.duration);
  }), ne = i && !f ? Z : Ie, ce = !!ne, dt = Se?.blendOptions, We = ne && (ne.id === dt?.fromSeed || ne.id === dt?.toSeed) ? dt : void 0, he = We ? He(ne?.id === We.fromSeed ? We.toSeed : We.fromSeed) : void 0, X = Sn(
    ne,
    ne ? je - ve(ne.timelineStart) : 0,
    f,
    !1,
    rt,
    ot,
    l,
    p,
    x
  ), Ve = Se?.transition.durationSec ?? 0, be = he ? ve(he.sourceRange.duration) : 0, Vt = (he?.id === We?.fromSeed ? be - Ve : 0) + Ve * (We?.progress ?? 0), bt = Sn(
    he?.id !== ne?.id ? he : null,
    Vt,
    !1,
    !0,
    rt,
    ot,
    l,
    p,
    x
  ), gt = d.useMemo(() => ({
    ...ne ? { [ne.id]: X ?? Ra(ne, rt, ot) } : {},
    ...he ? { [he.id]: bt ?? Ra(he, rt, ot) } : {}
  }), [ne, X, he, bt]), Oe = !!(Rn(ne?.id, gt, We) || ne?.metadata?.storyboard === !0), xe = d.useMemo(
    () => Vi(
      n,
      Z,
      u,
      f
    ),
    [n, Z, u, f]
  ), de = d.useMemo(
    () => Ui(n, Z, u, f),
    [n, Z, u, f]
  ), Ze = d.useMemo(
    () => Zi(
      n,
      Z,
      u,
      f
    ),
    [n, Z, u, f]
  ), Ce = d.useMemo(
    () => Ki(
      n,
      Z,
      u,
      f
    ),
    [n, Z, u, f]
  ), we = d.useMemo(() => {
    if (!N || !r)
      return null;
    const v = O ?? {
      patchId: "preview_split_synthetic",
      authorBotId: "visual-grade-bot",
      mode: "human_confirmed_apply",
      expectedRevision: n.revision,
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
      const R = fs(n, {
        ...v,
        mode: "human_confirmed_apply",
        expectedRevision: n.revision
      });
      return {
        graph: R.nodeGraphs.find((ue) => ue.id === r.id) ?? R.nodeGraphs[0] ?? r,
        luts: ca(R.luts),
        label: v.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: r,
        luts: Xe,
        label: v.summaryZh ?? "Bot 新方案"
      };
    }
  }, [N, r, O, n, Xe]);
  d.useEffect(() => {
    let v = !1;
    const R = on(), se = on();
    return ft.current = R, Ct.current = se, Promise.all([
      R.initialize(ct.current),
      se.initialize(Be.current)
    ]).then(() => {
      v || ye(!0);
    }), () => {
      v = !0, R.dispose(), se.dispose(), ft.current = null, Ct.current = null;
    };
  }, []), d.useEffect(() => {
    const v = n.nodeGraphs.find((se) => se.id === ne?.nodeGraphId) ?? r;
    !ae || !v || !Oe || !rn(v)?.ok || (ln({
      graph: v,
      luts: Xe,
      activeClip: ne ?? null,
      width: rt,
      height: ot,
      renderer: ft.current ?? void 0,
      transitionBlend: We,
      decodedFrames: gt
    }), N && we && Be.current && (Ct.current?.attachFallbackCanvas(Be.current), rn(we.graph)?.ok && ln({
      graph: we.graph,
      luts: we.luts,
      activeClip: ne ?? null,
      width: rt,
      height: ot,
      renderer: Ct.current ?? void 0,
      transitionBlend: We,
      decodedFrames: gt
    })));
  }, [
    ae,
    Oe,
    r,
    Xe,
    ne,
    n.nodeGraphs,
    gt,
    u,
    N,
    we,
    We
  ]), d.useEffect(() => {
    const v = Dt.current;
    if (!v) return;
    const R = v.getContext("2d");
    if (!R) return;
    if (Ze) {
      const ue = Es({
        scene: Ze.scene,
        timeSec: Ze.localTimeSec,
        width: rt,
        height: ot
      });
      ba(R, ue);
      return;
    }
    if (de) {
      const ue = Ds({
        scene: de.scene,
        timeSec: de.localTimeSec,
        width: rt,
        height: ot
      });
      ba(R, ue);
      return;
    }
    if (Ce) {
      const ue = $s({
        templateId: Ce.templateId,
        timeSec: Ce.localTimeSec,
        params: Ce.params,
        width: rt,
        height: ot
      });
      ba(R, ue);
      return;
    }
    if (!xe) {
      R.clearRect(0, 0, rt, ot);
      return;
    }
    const se = Fs({
      templateId: xe.templateId,
      timeSec: xe.localTimeSec,
      params: xe.params,
      width: rt,
      height: ot
    });
    ba(R, se);
  }, [Ze, de, Ce, xe]);
  const Ke = (v) => {
    const R = Bt.current;
    if (!R) return;
    const se = R.getBoundingClientRect();
    if (se.width <= 0) return;
    const ue = Math.round(
      Math.max(0, Math.min(100, (v - se.left) / se.width * 100))
    );
    Q(ue);
  }, Ue = (v) => {
    if (v.stopPropagation(), v.preventDefault(), Ye.current = v.pointerId, G(!0), typeof v.currentTarget.setPointerCapture == "function")
      try {
        v.currentTarget.setPointerCapture(v.pointerId);
      } catch {
      }
    Ke(v.clientX);
  }, jt = (v) => {
    B && (Ye.current !== null && typeof v.pointerId == "number" && v.pointerId !== Ye.current || (v.stopPropagation(), Ke(v.clientX)));
  }, It = (v) => {
    if (B && !(Ye.current !== null && typeof v.pointerId == "number" && v.pointerId !== Ye.current) && (v.stopPropagation(), Ye.current = null, G(!1), typeof v.currentTarget.releasePointerCapture == "function"))
      try {
        v.currentTarget.releasePointerCapture(v.pointerId);
      } catch {
      }
  }, ut = (v) => {
    if (!_e || typeof v.button == "number" && v.button !== 0 || v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]'))
      return;
    v.preventDefault(), De.current?.(), De.current = null;
    const R = v.currentTarget, se = v.pointerId;
    if (Pe.current = se, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(se);
      } catch {
      }
    const ue = v.clientX, Ge = v.clientY, et = wt.x, mt = wt.y, Ee = (St) => {
      const tt = St;
      if (Pe.current !== null && typeof tt.pointerId == "number" && tt.pointerId !== Pe.current || !Number.isFinite(tt.clientX) || !Number.isFinite(tt.clientY))
        return;
      const Rt = tt.clientX - ue, zt = tt.clientY - Ge;
      Re(Mt(et + Rt, mt + zt));
    }, Ot = () => {
      if (Pe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ee), window.removeEventListener("pointerup", At), window.removeEventListener("pointercancel", At), window.removeEventListener("blur", At)), typeof R.releasePointerCapture == "function")
        try {
          R.releasePointerCapture(se);
        } catch {
        }
    }, At = (St) => {
      St.type !== "blur" && Pe.current !== null && typeof St.pointerId == "number" && St.pointerId !== Pe.current || (De.current = null, Ot(), A(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ee), window.addEventListener("pointerup", At), window.addEventListener("pointercancel", At), window.addEventListener("blur", At)), De.current = Ot, A(!0);
  }, Ne = Math.max(0, Math.min(100, D)), m = Pn(n).length, _ = te === "custom" && jn.some((v) => Math.abs(v - ee) < 1e-4), Ft = te === "fit" ? "fit" : String(ee), Jt = {
    ...$e ? {
      width: `${$e.width}px`,
      height: `${$e.height}px`
    } : {},
    ...te === "custom" ? {
      transform: `translate3d(${wt.x}px, ${wt.y}px, 0) scale(${Qe})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: Z?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: te === "custom" && ee <= Za,
                  onClick: () => qe(Tn(Qe, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Ft,
                  onChange: (v) => {
                    const R = v.target.value;
                    R === "fit" ? $t() : qe(Number(R));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    te === "custom" && !_ && /* @__PURE__ */ e.jsxs("option", { value: String(ee), children: [
                      Math.round(ee * 100),
                      "%"
                    ] }),
                    jn.map((v) => /* @__PURE__ */ e.jsxs("option", { value: String(v), children: [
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
                  disabled: te === "custom" && ee >= Ua,
                  onClick: () => qe(Tn(Qe, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${te === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: t === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: $t,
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
                onClick: T,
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
                onClick: M,
                children: k ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${J ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": J,
                title: J ? t === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : t === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => Y?.(),
                children: J ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!m && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => H?.(),
            children: [
              "含未绑定占位分镜 (",
              m,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: nt,
              className: `aio-viewport-stage-box ${_e ? "aio-viewport-pannable" : ""} ${lt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Bt,
                  className: `aio-viewport-frame aio-aspect-${q.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": te,
                  "data-preview-zoom-scale": Qe.toFixed(2),
                  "data-preview-pan-x": String(wt.x),
                  "data-preview-pan-y": String(wt.y),
                  style: Jt,
                  onDragOver: (v) => {
                    !ce && H && v.dataTransfer.types.includes("Files") && v.preventDefault();
                  },
                  onDrop: (v) => {
                    !ce && H && v.dataTransfer.files.length && (v.preventDefault(), H(Array.from(v.dataTransfer.files)));
                  },
                  onPointerDown: ut,
                  onDoubleClick: (v) => {
                    v.target instanceof Element && v.target.closest('[data-testid="split-compare-divider"]') || $t();
                  },
                  children: [
                    !ce && /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ e.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !H,
                            onClick: () => H?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: U, children: "AI 生成首镜" }),
                        S && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary", onClick: S, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ e.jsx("p", { children: a ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    ce && !Oe && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: ne?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: ct,
                        width: rt,
                        height: ot,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": ne?.metadata?.storyboard === !0 ? ne.name : void 0,
                        "data-decoded-media": X ? "true" : void 0,
                        "data-active-transition-preset": Se?.transition.presetId ?? "",
                        hidden: !Oe,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Dt,
                        width: rt,
                        height: ot,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": xe?.templateId ?? "",
                        "data-motion-window-mode": xe?.mode ?? "",
                        hidden: !ce,
                        "aria-hidden": "true"
                      }
                    ),
                    ce && Se && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${Se.displayNameZh} ${Math.round(Se.progress * 100)}%` : `Transition · ${Se.displayNameEn} ${Math.round(Se.progress * 100)}%`
                      }
                    ),
                    ce && !Se && Ze && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ze.titleZh}` : `Math Motion · ${Ze.titleEn}`
                      }
                    ),
                    ce && !Se && !Ze && de && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${de.titleZh}` : `3D · ${de.titleEn}`
                      }
                    ),
                    ce && !Se && !Ze && !de && Ce && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${Ce.titleZh}` : `Motion Canvas · ${Ce.titleEn}`
                      }
                    ),
                    ce && !Se && !Ze && !de && !Ce && xe && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${xe.nameZh}` : `Motion · ${xe.nameEn}`
                      }
                    ),
                    ce && ze.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: Me > 2 ? {
                          WebkitLineClamp: Me,
                          fontSize: `${10.5 / Me}cqh`
                        } : void 0, children: ze.map((v, R) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: v.style && /^#[0-9a-f]{6}$/i.test(v.style.color) ? v.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${v.id}`,
                            children: [
                              R > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              v.text
                            ]
                          },
                          v.id
                        )) })
                      }
                    ),
                    ce && N && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Ne}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: Be,
                                  width: rt,
                                  height: ot,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Oe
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
                              "aria-valuenow": Ne,
                              tabIndex: 0,
                              style: { left: `${Ne}%` },
                              onMouseDown: (v) => v.stopPropagation(),
                              onDoubleClick: (v) => v.stopPropagation(),
                              onPointerDown: Ue,
                              onPointerMove: jt,
                              onPointerUp: It,
                              onPointerCancel: It,
                              onKeyDown: (v) => {
                                v.key === "ArrowLeft" ? (v.preventDefault(), Q(Math.max(0, Ne - 5))) : v.key === "ArrowRight" && (v.preventDefault(), Q(Math.min(100, Ne + 5)));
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
          ce && N && /* @__PURE__ */ e.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Ne,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (v) => Q(Number(v.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Ne,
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
                onClick: re,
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
                onClick: le,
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
                children: f ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: la(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((v) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${q === v ? "aio-ratio-active" : ""}`,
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
function xr({
  generationCard: t,
  locale: a,
  open: n,
  connectedMemberCount: s = 0,
  project: i,
  activeClip: r,
  activeGraph: l,
  luts: p,
  onToggleOpen: x,
  onUpdateColorGrade: b,
  onUpdateLut3d: u,
  onUpdateAudioMix: f,
  onSnapCutsToBeats: h,
  onApplyMotionTemplate: g,
  onSetClipTransition: k,
  onApplyCommercialMotion: N,
  onClearCommercialMotion: D,
  onApplyMotion3D: O,
  onClearMotion3D: J,
  onApplyProgrammaticMotion: Y,
  onClearProgrammaticMotion: H,
  manimProbe: S = null,
  onApplyMathExplainer: U,
  onClearMathExplainer: F,
  onUpdateSubtitleCue: re
}) {
  const [le, M] = d.useState(
    un[0]?.id ?? "ovs_tpl_kinetic_title"
  ), [T, Q] = d.useState("in"), [Z, q] = d.useState("circleopen"), [W, B] = d.useState(0.6), [G, te] = d.useState("kinetic_title"), [ge, ee] = d.useState(
    Ia[0].defaultParams.title
  ), [ke, pe] = d.useState(
    Ia[0].defaultParams.subtitle
  ), [Re, lt] = d.useState(320), [A, K] = d.useState("#38BDF8"), fe = nn[0], [nt, Bt] = d.useState(fe.id), [ct, Dt] = d.useState(
    fe.defaultScene.headline
  ), [Be, ft] = d.useState(
    fe.defaultScene.subtitle
  ), [Ct, De] = d.useState(
    fe.defaultScene.accentColor
  ), [Pe, Ye] = d.useState(
    fe.defaultScene.cameraOrbitDeg
  ), [ae, ye] = d.useState(
    fe.defaultPostprocessing
  ), $e = sn[0], [Qe, _e] = d.useState($e.id), [st, Mt] = d.useState(
    $e.defaultParams.title
  ), [wt, $t] = d.useState(
    $e.defaultParams.subtitle
  ), [qe, Xe] = d.useState($e.defaultParams.bpm), [ze, Se] = d.useState(
    $e.defaultParams.accentColor
  ), Me = en[0], [je, He] = d.useState(Me.id), [Ie, ne] = d.useState(
    Me.defaultScene.title
  ), [ce, dt] = d.useState(
    Me.defaultScene.subtitle
  ), [We, he] = d.useState(
    Me.defaultScene.equations[0] ?? "f(x) = (x + 1)^2"
  ), [X, Ve] = d.useState(
    Me.defaultScene.accentColor
  ), be = (m) => {
    He(m);
    const _ = xa(m);
    ne(_.defaultScene.title), dt(_.defaultScene.subtitle), he(
      _.defaultScene.equations[0] ?? _.defaultScene.steps[0] ?? "f(x) = (x + 1)^2"
    ), Ve(_.defaultScene.accentColor);
  }, Vt = (m) => {
    Bt(m);
    const _ = va(m);
    Dt(_.defaultScene.headline), ft(_.defaultScene.subtitle), De(_.defaultScene.accentColor), Ye(_.defaultScene.cameraOrbitDeg), ye(_.defaultPostprocessing);
  }, bt = (m) => {
    _e(m);
    const _ = An(m);
    Mt(_.defaultParams.title), $t(_.defaultParams.subtitle), Xe(_.defaultParams.bpm), Se(_.defaultParams.accentColor);
  }, gt = (m) => {
    te(m);
    const _ = Fn(m);
    ee(_.defaultParams.title), pe(_.defaultParams.subtitle), lt(_.defaultParams.kpiValue), K(_.defaultParams.accentColor);
  }, Oe = l?.nodes.find((m) => m.kind === "color_grade"), xe = l?.nodes.find((m) => m.kind === "lut_3d"), de = Oe && Oe.kind === "color_grade" ? Oe.params : vs, Ze = ca(p), Ce = i.audioMixSpec, we = Ce && Ce.targetLufs <= -15 ? -16 : -14, Ke = Ce?.ducking.enabled ?? !0, Ue = Ce?.ducking.attenuationDb ?? -8, jt = i.tracks.find((m) => m.kind === "subtitle"), It = jt?.clips[0] ?? null, ut = It?.subtitleCues[0] ?? null, Ne = (m) => {
    !l || !Oe || Oe.kind !== "color_grade" || b(l.id, Oe.id, {
      ...de,
      ...m
    });
  };
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      className: `aio-pro-drawer ${n ? "aio-pro-drawer-open" : "aio-pro-drawer-collapsed"}`,
      "data-testid": "zone-pro-inspector",
      "data-ovs-target": "zone:pro_inspector",
      children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-pro-toggle-btn",
            "data-testid": "pro-inspector-toggle",
            "aria-expanded": n,
            "aria-controls": "ovs-pro-inspector-body",
            onClick: x,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-arrow", "aria-hidden": "true", children: n ? "›" : "‹" }),
              /* @__PURE__ */ e.jsx("span", { className: "aio-pro-toggle-label", children: a === "zh-CN" ? "Pro 检查器" : "Pro Inspector" })
            ]
          }
        ),
        n && /* @__PURE__ */ e.jsxs(
          "div",
          {
            id: "ovs-pro-inspector-body",
            className: "aio-pro-body",
            "data-testid": "pro-inspector-body",
            children: [
              /* @__PURE__ */ e.jsx("div", { className: "aio-pro-banner", children: a === "zh-CN" ? s > 0 ? `已绑定 ${s} 位可协作成员，也可以在此手动调节。` : "可以在此手动调节参数，或绑定团队协作。" : s > 0 ? `${s} collaborators available. Adjust settings here at any time.` : "Adjust settings here or connect a team to collaborate." }),
              t,
              r?.metadata?.storyboard === !0 && /* @__PURE__ */ e.jsxs("details", { style: { overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: [
                /* @__PURE__ */ e.jsx("summary", { children: "分镜备注与提示词" }),
                ["notes", "prompt"].map((m) => typeof r.metadata?.[m] == "string" ? /* @__PURE__ */ e.jsx("p", { children: r.metadata[m] }, m) : null)
              ] }),
              /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-group", children: [
                /* @__PURE__ */ e.jsx("h4", { children: a === "zh-CN" ? "色彩与风格滤镜" : "Color & LUT" }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "曝光" : "Exposure",
                    " (",
                    de.exposure.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -2,
                      max: 2,
                      step: 0.05,
                      value: de.exposure,
                      "data-testid": "pro-slider-exposure",
                      onChange: (m) => Ne({ exposure: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "对比度" : "Contrast",
                    " (",
                    de.contrast.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 1.5,
                      step: 0.02,
                      value: de.contrast,
                      "data-testid": "pro-slider-contrast",
                      onChange: (m) => Ne({ contrast: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "饱和度" : "Saturation",
                    " (",
                    de.saturation.toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0,
                      max: 2,
                      step: 0.05,
                      value: de.saturation,
                      "data-testid": "pro-slider-saturation",
                      onChange: (m) => Ne({ saturation: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "色温" : "Temperature",
                    " (",
                    de.temperature.toFixed(0),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -100,
                      max: 100,
                      step: 1,
                      value: de.temperature,
                      "data-testid": "pro-slider-temperature",
                      onChange: (m) => Ne({ temperature: Number(m.target.value) })
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "暗部色轮" : "Lift",
                    " (",
                    de.lift[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: -0.5,
                      max: 0.5,
                      step: 0.02,
                      value: de.lift[0],
                      "data-testid": "pro-slider-lift",
                      onChange: (m) => {
                        const _ = Number(m.target.value);
                        Ne({ lift: [_, _, _] });
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    a === "zh-CN" ? "中间调色轮" : "Gamma",
                    " (",
                    de.gamma[0].toFixed(2),
                    ")"
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: 0.5,
                      max: 2,
                      step: 0.02,
                      value: de.gamma[0],
                      "data-testid": "pro-slider-gamma",
                      onChange: (m) => {
                        const _ = Number(m.target.value);
                        Ne({ gamma: [_, _, _] });
                      }
                    }
                  )
                ] }),
                xe && xe.kind === "lut_3d" && l && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                    /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "电影风格滤镜" : "3D LUT Preset" }),
                    /* @__PURE__ */ e.jsxs(
                      "select",
                      {
                        className: "aio-text-input",
                        "data-testid": "pro-lut-select",
                        value: xe.params.lutId ?? "__none__",
                        onChange: (m) => u(
                          l.id,
                          xe.id,
                          m.target.value === "__none__" ? null : m.target.value,
                          xe.params.intensity
                        ),
                        children: [
                          /* @__PURE__ */ e.jsx("option", { value: "__none__", children: "原片直出" }),
                          Ze.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.title }, m.id))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      a === "zh-CN" ? "滤镜强度" : "LUT Strength",
                      " (",
                      Math.round(xe.params.intensity * 100),
                      "%)"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "range",
                        min: 0,
                        max: 1,
                        step: 0.05,
                        value: xe.params.intensity,
                        "data-testid": "pro-slider-lut-intensity",
                        onChange: (m) => u(
                          l.id,
                          xe.id,
                          xe.params.lutId,
                          Number(m.target.value)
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
                      className: `btn btn-secondary btn-compact ${we === -14 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-14, Ke, Ue),
                      children: "-14 LUFS（短视频）"
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${we === -16 ? "aio-btn-active" : ""}`,
                      onClick: () => f(-16, Ke, Ue),
                      children: "-16 LUFS（播客）"
                    }
                  )
                ] }),
                /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Ke,
                      onChange: (m) => f(
                        we,
                        m.target.checked,
                        Ue
                      )
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    "人声出现时自动压低背景乐（",
                    Ue,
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
                            className: `btn btn-secondary btn-compact ${T === "in" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-in",
                            onClick: () => Q("in"),
                            children: a === "zh-CN" ? "入场转场" : "Transition In"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `btn btn-secondary btn-compact ${T === "out" ? "aio-btn-active" : ""}`,
                            "data-testid": "pro-transition-edge-out",
                            onClick: () => Q("out"),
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
                            value: Z,
                            onChange: (m) => q(
                              m.target.value
                            ),
                            children: ys.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.presetId, children: a === "zh-CN" ? `${m.displayNameZh} (${m.presetId})` : m.displayNameEn }, m.presetId))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          a === "zh-CN" ? "转场时长" : "Duration",
                          " (",
                          W.toFixed(1),
                          "s)"
                        ] }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: 0.2,
                            max: 2,
                            step: 0.1,
                            value: W,
                            "data-testid": "pro-transition-duration-slider",
                            onChange: (m) => B(Number(m.target.value))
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
                            disabled: !r,
                            onClick: () => {
                              r && k?.(r.id, T, {
                                id: `tr_${r.id}_${T}`,
                                presetId: Z,
                                durationSec: W,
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
                            disabled: !r || !(T === "in" ? r.transitionIn : r.transitionOut),
                            onClick: () => {
                              r && k?.(r.id, T, null);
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
                          children: Ia.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${G === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-motion-template-btn-${m.id}`,
                              onClick: () => gt(m.id),
                              children: a === "zh-CN" ? m.nameZh : m.nameEn
                            },
                            m.id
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
                            value: ge,
                            onChange: (m) => ee(m.target.value)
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
                            value: ke,
                            onChange: (m) => pe(m.target.value)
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
                              value: Re,
                              onChange: (m) => lt(Math.max(0, Number(m.target.value) || 0))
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
                              value: A,
                              onChange: (m) => K(m.target.value)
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
                            disabled: !r,
                            onClick: () => {
                              r && N?.(r.id, G, {
                                title: ge.trim() || "ORCA VIDEO STUDIO",
                                subtitle: ke,
                                kpiValue: Re,
                                accentColor: A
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
                            disabled: !r || !r.metadata?.commercialMotion,
                            onClick: () => {
                              r && D?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: nn.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${nt === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-3d-preset-btn-${m.id}`,
                              onClick: () => Vt(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "3D 主标题" : "3D Headline" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-3d-headline",
                                value: ct,
                                onChange: (m) => Dt(m.target.value)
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
                                  onChange: (m) => ft(m.target.value)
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
                                  value: Ct,
                                  onChange: (m) => De(m.target.value)
                                }
                              )
                            ] })
                          ] }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-slider-row", children: [
                            /* @__PURE__ */ e.jsxs("span", { children: [
                              a === "zh-CN" ? "镜头环绕角度" : "Camera Orbit",
                              " (",
                              Pe,
                              "°)"
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: -90,
                                max: 90,
                                step: 2,
                                value: Pe,
                                "data-testid": "pro-3d-orbit-slider",
                                onChange: (m) => Ye(Number(m.target.value))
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
                                  checked: ae.bloom.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    bloom: { ..._.bloom, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "辉光 (Bloom)" : "Bloom",
                                " (",
                                ae.bloom.intensity.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ae.bloom.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 3,
                                step: 0.05,
                                value: ae.bloom.intensity,
                                "data-testid": "pro-pp-bloom-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  bloom: { ..._.bloom, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-glitch-toggle",
                                  checked: ae.glitch.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    glitch: { ..._.glitch, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "故障风 (Glitch)" : "Glitch",
                                " (",
                                Math.round(ae.glitch.intensity * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.glitch.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ae.glitch.intensity,
                                "data-testid": "pro-pp-glitch-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  glitch: { ..._.glitch, intensity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-noise-toggle",
                                  checked: ae.noise.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    noise: { ..._.noise, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "胶片颗粒 (Grain)" : "Film Grain",
                                " (",
                                Math.round(ae.noise.opacity * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.noise.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.02,
                                value: ae.noise.opacity,
                                "data-testid": "pro-pp-noise-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  noise: { ..._.noise, opacity: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-dof-toggle",
                                  checked: ae.depthOfField.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    depthOfField: {
                                      ..._.depthOfField,
                                      enabled: m.target.checked
                                    }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "景深虚化 (DOF)" : "Depth of Field",
                                " (",
                                ae.depthOfField.bokehScale.toFixed(1),
                                ")"
                              ] })
                            ] }),
                            ae.depthOfField.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 8,
                                step: 0.2,
                                value: ae.depthOfField.bokehScale,
                                "data-testid": "pro-pp-dof-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  depthOfField: {
                                    ..._.depthOfField,
                                    bokehScale: Number(m.target.value)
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
                                  checked: ae.vignette.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    vignette: { ..._.vignette, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "电影暗角 (Vignette)" : "Vignette",
                                " (",
                                Math.round(ae.vignette.darkness * 100),
                                "%)"
                              ] })
                            ] }),
                            ae.vignette.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1,
                                step: 0.05,
                                value: ae.vignette.darkness,
                                "data-testid": "pro-pp-vignette-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  vignette: { ..._.vignette, darkness: Number(m.target.value) }
                                }))
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { className: "aio-checkbox-row", children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  "data-testid": "pro-pp-godrays-toggle",
                                  checked: ae.godRays.enabled,
                                  onChange: (m) => ye((_) => ({
                                    ..._,
                                    godRays: { ..._.godRays, enabled: m.target.checked }
                                  }))
                                }
                              ),
                              /* @__PURE__ */ e.jsxs("span", { children: [
                                a === "zh-CN" ? "体积光束 (GodRays)" : "GodRays",
                                " (",
                                ae.godRays.exposure.toFixed(2),
                                ")"
                              ] })
                            ] }),
                            ae.godRays.enabled && /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "range",
                                min: 0,
                                max: 1.5,
                                step: 0.05,
                                value: ae.godRays.exposure,
                                "data-testid": "pro-pp-godrays-slider",
                                onChange: (m) => ye((_) => ({
                                  ..._,
                                  godRays: { ..._.godRays, exposure: Number(m.target.value) }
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const m = va(nt);
                                  O?.(r.id, {
                                    ...m.defaultScene,
                                    presetId: nt,
                                    headline: ct.trim() || "ORCA STUDIO 3D",
                                    subtitle: Be,
                                    accentColor: Ct,
                                    cameraOrbitDeg: Pe,
                                    postprocessing: ae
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
                                disabled: !r || !r.motion3D,
                                onClick: () => {
                                  r && J?.(r.id);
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
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: sn.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${Qe === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-programmatic-btn-${m.id}`,
                              onClick: () => bt(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "模板标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-programmatic-title",
                                value: st,
                                onChange: (m) => Mt(m.target.value)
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
                                  value: qe,
                                  onChange: (m) => Xe(Math.max(40, Math.min(240, Number(m.target.value) || 120)))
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
                                  value: ze,
                                  onChange: (m) => Se(m.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  r && Y?.(r.id, Qe, {
                                    title: st.trim() || "PROGRAMMATIC MOTION",
                                    subtitle: wt,
                                    bpm: qe,
                                    accentColor: ze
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
                                disabled: !r || !r.metadata?.programmaticMotion,
                                onClick: () => {
                                  r && H?.(r.id);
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
                              className: `aio-manim-readiness-badge ${S?.healthy ? "aio-manim-readiness-healthy" : "aio-manim-readiness-builtin"}`,
                              "data-testid": "manim-connector-readiness-badge",
                              "data-manim-healthy": S?.healthy ? "true" : "false",
                              title: S?.healthy ? `Manim ${S.version ?? ""} (${S.binaryPath ?? "manim"})` : S?.reason ?? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画",
                              children: S?.healthy ? a === "zh-CN" ? "本机已就绪 · Manim 增强" : "Local Ready · Manim Enhanced" : a === "zh-CN" ? "内置引擎开箱可用 · 可选安装 Manim 升级公式/架构动画" : "Built-in Engine Ready · Optional Manim Upgrade Available"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("div", { className: "aio-pro-motion-gallery", children: en.map((m) => /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: `aio-pro-motion-chip ${je === m.id ? "aio-pro-motion-chip-active" : ""}`,
                              "data-testid": `pro-math-explainer-btn-${m.id}`,
                              onClick: () => be(m.id),
                              children: a === "zh-CN" ? m.title : m.titleEn
                            },
                            m.id
                          )) }),
                          /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                            /* @__PURE__ */ e.jsx("span", { children: a === "zh-CN" ? "主标题" : "Title" }),
                            /* @__PURE__ */ e.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": "pro-math-explainer-title",
                                value: Ie,
                                onChange: (m) => ne(m.target.value)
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
                                  value: We,
                                  onChange: (m) => he(m.target.value)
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
                                  value: X,
                                  onChange: (m) => Ve(m.target.value)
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
                                disabled: !r,
                                onClick: () => {
                                  if (!r) return;
                                  const m = xa(je), _ = We.trim(), Ft = _ ? [_, ...m.defaultScene.equations.slice(1)] : [...m.defaultScene.equations];
                                  U?.(r.id, {
                                    ...m.defaultScene,
                                    templateId: je,
                                    title: Ie.trim() || m.defaultScene.title,
                                    subtitle: ce,
                                    equations: Ft,
                                    accentColor: X,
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
                                disabled: !r || !r.mathExplainer,
                                onClick: () => {
                                  r && F?.(r.id);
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
                          value: le,
                          onChange: (m) => M(m.target.value),
                          children: un.map((m) => /* @__PURE__ */ e.jsx("option", { value: m.id, children: m.name }, m.id))
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          disabled: !r,
                          onClick: () => {
                            r && g(r.id, le);
                          },
                          children: "套用"
                        }
                      )
                    ] }),
                    jt && It && ut && /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
                      /* @__PURE__ */ e.jsx("span", { children: "主字幕首句" }),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "text",
                          className: "aio-text-input",
                          value: ut.text,
                          onChange: (m) => re(jt.id, It.id, {
                            ...ut,
                            text: m.target.value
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
const qi = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function vr({ project: t, clip: a, queueAvailable: n, ready: s, quote: i, run: r, adopt: l, audition: p, openSettings: x, focusPrompt: b }) {
  const [u, f] = d.useState(!1), [h, g] = d.useState([]), [k, N] = d.useState(""), D = d.useRef(null);
  d.useEffect(() => {
    b && D.current?.focus();
  }, [b]);
  const [O, J] = d.useState(5), [Y, H] = d.useState("480p"), [S, U] = d.useState("16:9"), [F, re] = d.useState(!1), [le, M] = d.useState({}), [T, Q] = d.useState(), [Z, q] = d.useState(!1), [W, B] = d.useState(), G = t.modelPoolConfig ?? Ns, te = d.useMemo(() => ks(G.customFalEndpoints).filter((A) => A.modality === "video" && G.enabledModelIds.includes(A.modelId)), [G]), ge = a?.id ?? "new-shot", ee = d.useMemo(() => {
    const A = h.filter((fe) => te.some((nt) => nt.modelId === fe)), K = (fe) => le[fe]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: ge,
      prompt: k.trim(),
      endpointIds: (A.length ? A : te.slice(0, 1).map((fe) => fe.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: O,
      resolution: Y,
      aspectRatio: S,
      audio: F,
      startImageUrl: le.startImageUrl?.trim() || void 0,
      endImageUrl: le.endImageUrl?.trim() || void 0,
      videoUrl: le.videoUrl?.trim() || void 0,
      referenceImageUrls: K("referenceImageUrls"),
      referenceVideoUrls: K("referenceVideoUrls"),
      referenceAudioUrls: K("referenceAudioUrls")
    };
  }, [k, te, h, u, ge, t.id, O, Y, S, F, le]);
  d.useEffect(() => {
    if (!n || !s || !i || !ee.prompt || !ee.endpointIds.length || !ee.durationSec || ee.durationSec < 2 || ee.durationSec > 45) return;
    let A = !0;
    const K = setTimeout(() => {
      i(ee).then((fe) => {
        A && Q({ request: ee, quote: fe });
      }).catch(() => {
        A && Q({ request: ee, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      A = !1, clearTimeout(K);
    };
  }, [n, s, i, ee, t.costLedger, t.budgetGuard]);
  const ke = T?.request === ee ? T.quote : void 0, pe = ke?.ok ? ke.reservedCostUsd : ke?.estimatedCostUsd, Re = t.tracks.filter((A) => A.kind === "take-candidates").flatMap((A) => A.clips.flatMap((K) => K.takes.filter((fe) => fe.mediaRef.metadata?.gatewayProviderId === "fal").map((fe) => ({ carrier: K, take: fe })))), lt = async () => {
    if (!(Z || !ke?.ok)) {
      q(!0), B(void 0);
      try {
        B(await r({ ...ee, confirmedMaxCostUsd: ke.reservedCostUsd }));
      } catch {
        B({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        q(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ e.jsx("textarea", { ref: D, value: k, maxLength: 4e3, disabled: Z, onChange: (A) => N(A.target.value) })
    ] }),
    n ? s ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: Z, children: [
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: u, onChange: (A) => f(A.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ e.jsxs(
          "select",
          {
            multiple: u,
            value: u ? [...ee.endpointIds] : ee.endpointIds[0] ?? "",
            onChange: (A) => g(Array.from(A.target.selectedOptions, (K) => K.value).slice(0, 3)),
            children: [
              !te.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              te.map((A) => /* @__PURE__ */ e.jsx("option", { value: A.modelId, children: A.displayName }, A.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: O, onChange: (A) => J(Number(A.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: Y, onChange: (A) => H(tn.parse(A.target.value)), children: tn.options.map((A) => /* @__PURE__ */ e.jsx("option", { children: A }, A)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: S, onChange: (A) => U(an.parse(A.target.value)), children: an.options.map((A) => /* @__PURE__ */ e.jsx("option", { children: A }, A)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: F, onChange: (A) => re(A.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        qi.map(([A, K]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          K,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: le[A] ?? "",
              placeholder: A.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (fe) => M({ ...le, [A]: fe.target.value })
            }
          )
        ] }, A))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        pe !== void 0 && `预占 $${pe.toFixed(2)} · `,
        ke?.ok ? "预算充足" : ke?.messageZh ?? "填写生成参数后显示预算与费用。",
        ke?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void lt(), disabled: !ke?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: x, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (Z || W) && /* @__PURE__ */ e.jsx("p", { role: "status", children: Z ? "正在生成并下载候选镜头…" : W?.messageZh }),
    W?.lanes?.filter((A) => !A.ok).map((A) => /* @__PURE__ */ e.jsxs("small", { children: [
      A.endpointId,
      "：",
      A.errorMessage ?? "生成失败"
    ] }, A.endpointId)),
    Re.map(({ carrier: A, take: K }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: K.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => p(A.id, K.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(K.id), children: "采用到主轨 V1" })
    ] }, K.id))
  ] });
}
export {
  hr as A,
  dr as B,
  rr as D,
  vr as F,
  ir as I,
  pr as M,
  ji as N,
  gr as P,
  er as S,
  un as W,
  tr as a,
  Ta as b,
  As as c,
  cr as d,
  cn as e,
  ar as f,
  ca as g,
  nr as h,
  sr as i,
  ur as j,
  Os as k,
  Bn as l,
  lr as m,
  br as n,
  mr as o,
  Yi as p,
  xr as q,
  ln as r,
  or as s,
  fr as t,
  Qi as u,
  Wi as v,
  _n as w
};
