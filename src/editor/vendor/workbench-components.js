/* Bundled offline from IcestoneTech/video-studio-core@029a9a58b48f964b441c5e8933f60bf6b256d985 (@ovs/workbench-ui) */
import { r as d, j as e } from "./react-vendor.js";
import { a1 as Sa, J as ce, a2 as Ka, E as an, u as Hs, z as Ws, i as St, K as ms, B as Pa, a3 as ta, a4 as Zs, a5 as Us, h as En, a6 as Oa, a7 as $n, a8 as Dn, a9 as Vs, aa as Ks, ab as qs, ac as Xs, ad as Rn, ae as Gs, BROADCAST_MENTION_ALIASES as Js, af as Ys, ag as Qs, ah as ei, isBuiltinDirectorSkillId as Fn, ai as ti, I as Zt, N as An, aj as ai, ak as ni, al as si, getMathExplainerTemplate as Pn, e as ii, d as ri, am as oi, an as li, H as On, k as Ln } from "./core-schema.js";
import { A as ci, s as di, C as ui, a as mi, b as hi, c as pi, M as fi } from "./workbench-modals.js";
import { c as bi, a as gi, e as hs, N as vi, r as qa, C as xi, b as Xa, W as yi, p as Ni, d as ki, g as wi, f as Ci, h as Mi, i as Aa, j as Si, k as ji, l as Ii, m as Bn, n as Ti } from "./ovs-engines.js";
const _i = bi();
function La(t) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...t, ..._i])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function zn(t) {
  if (!t) return null;
  try {
    return { ok: !0, plan: hs(t) };
  } catch (n) {
    return n instanceof vi ? {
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
function Hn() {
  return new yi();
}
function Yr(t) {
  return Ni(t);
}
function ps(t, n, a) {
  const s = t ? n?.[t] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function nn(t, n, a) {
  if (t?.mediaRef.kind !== "missing" || t.metadata?.storyboard !== !0) return;
  const s = gi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const l = o.createImageData(n, a);
  l.data.set(s.data), o.putImageData(l, 0, 0);
  const h = n * 0.075, v = n - 2 * h, f = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(h, 0, v, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${f * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Sa(t.timelineStart)} · ${ce(t.sourceRange.duration).toFixed(2)}s`, h, a * 0.14, v), o.fillStyle = "#f1ede7", o.font = `600 ${f * 0.08}px system-ui`;
  const u = [""];
  for (const { segment: p } of new Intl.Segmenter("zh", { granularity: "word" }).segment(t.name)) {
    const m = u.length - 1, b = u[m] + p;
    if (o.measureText(b).width <= v) u[m] = b;
    else if (m === 0 && u[m] && o.measureText(p).width <= v) u.push(p.trimStart());
    else {
      let N = u[m].trimEnd();
      for (; N.includes(" ") && o.measureText(N + "…").width > v; )
        N = N.slice(0, N.lastIndexOf(" ")).trimEnd();
      const y = Array.from(new Intl.Segmenter().segment(N || b.trimEnd()), (_) => _.segment);
      for (; y.length && o.measureText(y.join("") + "…").width > v; ) y.pop();
      u[m] = y.join("") + "…";
      break;
    }
  }
  return u.forEach((p, m) => o.fillText(p, h, a * (0.25 + m * 0.092), v)), o.fillStyle = "#c3bbb1", o.font = `${f * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", h, a * (0.26 + u.length * 0.092), v), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function Wn(t) {
  const n = t.width ?? 320, a = t.height ?? 180, s = t.transitionBlend, i = ps(t.activeClip?.id, t.decodedFrames, s), o = i ? void 0 : nn(t.activeClip, n, a);
  if (o) {
    const v = { graph: t.graph, sourceFrame: o, luts: La(t.luts) };
    return t.renderer?.renderFrame(v) ?? qa(v, t.capability);
  }
  if (!i)
    return {
      frame: Xa(n, a, [10, 14, 24, 255]),
      plan: hs(t.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: t.renderer?.getCapability() ?? t.capability ?? xi,
      renderTimeMs: 0
    };
  const { source: l } = i, h = La(t.luts);
  if (s) {
    const v = i.from && !s.fadeFromBlack ? i.from : Xa(n, a, [10, 14, 24, 255]), f = i.to && !s.fadeToBlack ? i.to : Xa(n, a, [10, 14, 24, 255]), u = t.graph.nodes.find((m) => m.kind === "output"), p = u ? t.graph.edges.find((m) => m.toNodeId === u.id) : void 0;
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
        sourceFrame: v,
        secondarySources: { secondary: f },
        luts: h
      }) : qa(
        {
          graph: m,
          sourceFrame: v,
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
function fs(t) {
  return an(t.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Qr(t, n) {
  const [a, s] = d.useState();
  d.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let h = !0;
    const v = an(t.tracks).all, f = /* @__PURE__ */ new Set();
    return Promise.all(v.map(async (u) => {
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
  const { video: i, all: o } = an(t.tracks), l = n && a?.project === t ? o.filter((h) => a.ids.has(h.id)) : fs(t);
  return {
    pending: !!n && a?.project !== t,
    empty: !i.length,
    missing: l,
    draftLabel: l.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const eo = [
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
function Ei(t, n, a) {
  const s = `${t.id}-rev${t.revision}`, i = t.tracks.filter(
    (p) => p.kind !== "take-candidates"
  ), o = t.tracks.length - i.length, l = i.reduce(
    (p, m) => p + m.clips.length,
    0
  ), h = t.tracks.reduce((p, m) => p + m.clips.length, 0);
  if (n === "otio") {
    const p = Zn(t, "otio", a);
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
    const p = Zn(t, "fcpxml", a);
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
  const v = un(t, a.localRender), f = a.alphaMode ?? "none", u = a.outputDir ?? ".work/renders";
  return {
    format: n,
    mode: "stage-a-preview",
    title: "Local FFmpeg / VideoToolbox Plan (Stage-A Seam Preview)",
    fileName: v.outputFileName,
    mimeType: "application/json",
    content: JSON.stringify(
      {
        seamStatus: "awaiting-provider-registration",
        expectedProvider: "@ovs/export-interop",
        outputDir: u,
        alphaMode: f,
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
      { label: "Alpha", value: f }
    ]
  };
}
function Ga(t, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : dn;
  if (!s)
    return Ei(t, n, a);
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
  const v = h !== void 0 && Object.keys(h).length > 0, f = s.planFfmpegRender(t, o, {
    outputDir: l,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...v ? { commercialMotionOverlayMap: h } : {},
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
async function to(t, n, a = {}) {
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
function Zn(t, n, a = {}) {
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
const ua = 0.25, ma = 8, Ja = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function $i(t, n) {
  const a = Pa(t), s = Pa(n);
  return a.num === s.num && a.den === s.den;
}
function sn(t, n) {
  return $i(t.rate, n) ? { value: t.value, rate: n } : ms(t, n, "nearest");
}
function ao(t) {
  if (!t.selectedClipId) return null;
  for (const n of t.tracks) {
    const a = n.clips.find((s) => s.id === t.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Wt(t, n) {
  return sn(t.sourceRange.duration, n).value;
}
function Di(t, n = 15) {
  const a = t.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of t.tracks)
    for (const l of o.clips) {
      const h = l.timelineStart.value + Wt(l, a);
      h > i && (i = h);
    }
  return Math.max(s, i);
}
function Un(t, n) {
  if (n === "in")
    return Ja.find((s) => s > t + 1e-6) ?? ma;
  for (let a = Ja.length - 1; a >= 0; a--) {
    const s = Ja[a];
    if (s < t - 1e-6)
      return s;
  }
  return ua;
}
function Ri(t) {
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
          if (l.time.value < 0 || Hs(l.time, o) > 0) continue;
          const h = Ws(i.timelineStart, l.time, n);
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
function Fi(t, n, a) {
  const s = Math.max(0, Math.floor(t)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), l = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, h = Math.max(1, Math.round(o * l)), v = [4, 5, 3, 2].find(
    (m) => h >= m && h % m === 0
  ), f = v ?? (h >= 4 ? 4 : Math.max(1, h)), u = [];
  let p = -1;
  for (let m = 0; m <= s; m += h) {
    m !== p && (u.push({
      frame: m,
      pct: Math.min(100, m / i * 100),
      label: Sa(St(m, n)),
      isMajor: !0
    }), p = m);
    for (let b = 1; b < f; b += 1) {
      const N = v ? m + h / v * b : m + Math.round(h * b / f);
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
function Ai(t, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < t.length; o++)
    a ^= t.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const l = (a >>> 0) % 1e3 / 1e3, h = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), v = 0.2 + (0.45 * l + 0.3 * h);
    s.push(Number(Math.min(0.95, Math.max(0.18, v)).toFixed(3)));
  }
  return s;
}
const Pi = 220, Vn = 750, Kn = 864e5, qn = 9e4, Xn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], ha = [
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
function Oi(t) {
  const n = Date.parse(t.createdAtIso), a = t.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function bs(t, n) {
  return t < n ? -1 : t > n ? 1 : 0;
}
function gs(t) {
  return t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot";
}
function Li(t, n) {
  if (gs(t)) return t;
  const a = `${t} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : Xn[mn(t) % Xn.length];
}
function Gn(t) {
  return gs(t) ? ta[t].colorHex : ha[mn(t) % ha.length];
}
const Bi = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, zi = {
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
}, Hi = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Wi = /* @__PURE__ */ new Set([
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
function Zi(t, n) {
  const a = t?.trim().toLowerCase();
  if (!a || Wi.has(a))
    return null;
  const s = n ? Bi.exec(n) : null, i = s ? s[1] : null, o = zi[a];
  if (o)
    return i ?? o;
  if (!Hi.has(a))
    return null;
  if (i) return i;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function rn(t, n = 12) {
  const a = t.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Ui(t, n, a) {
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
function Vi(t) {
  if (t.length <= 1) return [...t];
  const n = [...t].sort((o, l) => bs(o.botId, l.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const l = mn(o.botId) % ha.length;
    let h = o.colorHex;
    for (let v = 0; v < ha.length; v++) {
      const f = ha[(l + v) % ha.length];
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
function Ki(t) {
  return t.length <= 16 ? t : `${t.slice(0, 8)}…${t.slice(-6)}`;
}
function qi(t) {
  if (t.length <= 1) return [...t];
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return t.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Ki(a.botId)}`
  });
}
function Ca(t) {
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
      (o, l) => bs(t[o].botId, t[l].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const l = t[s[o]].relativeOffset;
      if (!l) {
        i = !0;
        break;
      }
      for (let h = o + 1; h < s.length; h++) {
        const v = t[s[h]].relativeOffset;
        if (!v || Math.abs(l.x - v.x) < 0.16 && Math.abs(l.y - v.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, l) => {
      const h = Ya[l % Ya.length], v = Math.floor(l / Ya.length), f = Math.min(0.92, Math.max(0.08, h.x + v * 0.04)), u = Math.min(0.88, Math.max(0.12, h.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(f.toFixed(2)), y: Number(u.toFixed(2)) }
      };
    });
  }
  return qi(Vi(a));
}
const Xi = {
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
function Gi(t, n, a, s, i) {
  const o = i?.x ?? 0.5, l = i?.y ?? 0.5;
  if (t.startsWith("clip:"))
    return on(360 + n * 110 + o * 80, 555 + l * 24, a, s);
  const h = Xi[t] ?? { x: 480 + n * 90, y: 260 };
  return on(h.x + (o - 0.5) * 90, h.y + (l - 0.5) * 40, a, s);
}
function Ji(t, n, a, s, i) {
  if (t && typeof t.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), l = t.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (l) {
      const h = t.getBoundingClientRect(), v = l.getBoundingClientRect();
      if (v.width > 0 && v.height > 0) {
        const f = n.relativeOffset?.x ?? 0.5, u = n.relativeOffset?.y ?? 0.5, p = v.left - h.left + v.width * f, m = v.top - h.top + v.height * u;
        return on(p, m, s, i);
      }
    }
  }
  return Gi(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function vs(t, n) {
  if (t.status === "idle")
    return !1;
  const a = Date.parse(t.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(t.ttlMs) && t.ttlMs > 0 ? t.ttlMs : 8e3;
  return n - a <= s;
}
function Yi(t, n, a) {
  const s = Ca(
    t.filter((f) => vs(f, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, l = i && i.height > 0 ? i.height : 800, h = Math.max(24, l - 88), v = [];
  for (let f = 0; f < s.length; f++) {
    const u = s[f];
    let { x: p, y: m } = Ji(n, u, f, o, l);
    for (let b = 0; b < 6 && v.some(
      (_) => Math.abs(_.point.x - p) < 156 && Math.abs(_.point.y - m) < 42
    ); b++) {
      const y = p + 164;
      y <= Math.max(40, o - 200) ? p = y : (p = Math.max(12, p - 164), m = Math.min(h, Math.max(12, m + (b % 2 === 0 ? 44 : -44))));
    }
    v.push({ bot: u, point: { x: p, y: m } });
  }
  return v;
}
function no(t, n) {
  const a = t ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Ca(a);
  if (a.length === 0) return Ca(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Ca(Array.from(i.values()));
}
function Qi(t) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of t) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function so(t, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(t.tracks.map((p) => [p.id, p])), l = /* @__PURE__ */ new Map();
  for (const p of t.tracks)
    for (const m of p.clips)
      l.set(m.id, m);
  const h = Qi(n.tracks);
  for (const p of n.tracks) {
    const m = o.get(p.id), b = h.get(p.id) ?? "V1", N = `track:${b}`;
    m || (s[p.id] = i++, p.clips.length === 0 && a.push({
      targetId: p.id,
      targetAnchor: N,
      role: p.kind === "audio" ? "audio-beat-bot" : p.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${b}`
    }));
    for (const y of p.clips) {
      const _ = l.get(y.id);
      if (p.kind === "subtitle") {
        const L = new Map(
          (_?.subtitleCues ?? []).map((C) => [C.id, C])
        );
        for (const C of y.subtitleCues) {
          const A = L.get(C.id);
          (!_ || !A || C.text !== A.text || JSON.stringify(C.range) !== JSON.stringify(A.range)) && (s[C.id] = i++, a.push({
            targetId: C.id,
            targetAnchor: `clip:${C.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!_) {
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
      const P = JSON.stringify(y.transitionIn) !== JSON.stringify(_.transitionIn) || JSON.stringify(y.transitionOut) !== JSON.stringify(_.transitionOut), K = JSON.stringify(y.motion3D) !== JSON.stringify(_.motion3D) || JSON.stringify(y.metadata?.commercialMotion) !== JSON.stringify(_.metadata?.commercialMotion), q = JSON.stringify(y.timelineStart) !== JSON.stringify(_.timelineStart) || JSON.stringify(y.sourceRange) !== JSON.stringify(_.sourceRange);
      (P || K || q) && (s[y.id] = i++, a.push({
        targetId: y.id,
        targetAnchor: `clip:${y.id}`,
        role: P || K ? "edit-export-bot" : "director-bot",
        actionBubbleZh: P ? "添加转场动效" : K ? "应用动效参数" : `调整 ${rn(y.name, 10)}`
      }));
    }
  }
  const v = /* @__PURE__ */ new Map();
  for (const p of t.nodeGraphs)
    for (const m of p.nodes)
      (m.kind === "color_grade" || m.kind === "lut_3d") && v.set(`${p.id}:${m.id}`, m.params);
  let f = !1, u = "更新调色";
  for (const p of n.nodeGraphs)
    for (const m of p.nodes) {
      if (m.kind !== "color_grade" && m.kind !== "lut_3d") continue;
      const b = v.get(`${p.id}:${m.id}`);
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
function Jn(t, n, a, s) {
  const i = s?.find((l) => l.botId === t)?.displayName, o = (a || i || "").trim();
  return o && o !== t ? o : ta[n].displayNameZh;
}
class io {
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
    const a = n.phase === "stepping" ? Pi : Vn;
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
      const v = s.get(l);
      if (v && v.state !== "working") continue;
      const f = h.turnTrace?.state;
      if (f !== "working" && f !== "thinking") continue;
      const u = h.turnTrace?.activitySteps ?? [], p = h.turnTrace?.toolCalls ?? [], m = [...u].reverse().find((D) => D.kind === "tool" && D.state === "running"), b = [...p].reverse().find((D) => D.status === "running");
      if (!m && !b) continue;
      const N = m?.toolName ?? b?.toolName, y = m?.label ?? m?.detail ?? b?.outputSummary ?? b?.argsPreview, _ = Zi(N, y);
      if (!_) continue;
      const P = Oi(h);
      if (P === void 0) continue;
      const K = Math.min(P, n);
      if (!v && n - K > qn) continue;
      const q = i.get(l), L = q ? `${q.role ?? ""} ${q.displayName}` : void 0, C = Li(l, L), A = v?.state === "working";
      o.push({
        botId: l,
        role: C,
        displayNameZh: Jn(
          l,
          C,
          h.senderName,
          this.discoveredBots
        ),
        colorHex: Gn(l),
        status: "working",
        targetAnchor: _,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ui(y, C, N),
        updatedAtIso: A ? new Date(n).toISOString() : new Date(K).toISOString(),
        ttlMs: A ? Kn : qn
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", l = a.actor?.botId, h = a.actor?.bots ?? this.discoveredBots, v = a.steps[0].role, f = /* @__PURE__ */ new Map();
    for (let p = 0; p <= a.stepIndex; p++) {
      const m = a.steps[p];
      f.set(m.role, m);
    }
    const u = [];
    for (const [p, m] of f.entries()) {
      const b = !!l && l !== "bot" && (p === v || f.size === 1), N = b ? l : p, y = Jn(
        N,
        p,
        b ? a.actor?.displayName : void 0,
        h
      );
      u.push({
        botId: N,
        role: p,
        displayNameZh: y,
        colorHex: Gn(N),
        status: "working",
        targetAnchor: m.targetAnchor,
        relativeOffset: m.role === s.role && m.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: m.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? Vn : Kn
      });
    }
    return u;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const f of s) o.set(f.botId, f);
    for (const f of i) o.set(f.botId, f);
    const l = Ca(Array.from(o.values())), h = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, v = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(h);
    this.cachedPresence = l, this.cachedEnteringTargets = h, a && v && this.onChange();
  }
}
const xs = "ovs.workbench.layout.v1", ys = 356, Qt = 304, er = 580, Ns = 312, ea = 240, tr = 540, ks = 260, Qa = 168, ar = 52, Ma = 8, ws = 42, nr = 360, sr = 260, ir = 300, Cs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function lt(t, n, a) {
  const s = Math.max(n, a), i = Math.round(t);
  return Math.max(n, Math.min(s, i));
}
function Ms(t) {
  return t === "compact" || t === "standard" || t === "wide";
}
function rr(t, n, a) {
  const s = (n ? Ma : 0) + (a ? Ma : 0), l = (n ? Qt : 0) + (a ? ea : ws) + s, h = Math.min(
    nr,
    Math.max(sr, t - l)
  );
  return t < 480 ? Math.min(h, Math.max(180, Math.floor(t * 0.45))) : h;
}
function en(t, n, a, s) {
  const i = Number.isFinite(t) && t > 0 ? t : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, l = s?.leftHubActive ?? !0, h = s?.rightDrawerOpen ?? !0, v = (l ? Ma : 0) + (h ? Ma : 0), f = rr(
    i,
    l,
    h
  ), u = Math.max(
    180,
    Math.min(er, Math.floor(i * 0.45))
  ), p = Math.max(
    180,
    Math.min(tr, Math.floor(i * 0.4))
  );
  let m, b, N, y, _, P;
  if (l && h) {
    const ne = Math.max(
      0,
      Math.floor(i - v - f)
    ), re = Math.min(Qt, u), S = Math.min(ea, p);
    m = lt(a.leftHubWidth, re, u), b = lt(
      a.rightDrawerWidth,
      S,
      p
    );
    let E = m + b - ne;
    if (E > 0) {
      const U = Math.max(0, b - S), Z = Math.min(E, U);
      b -= Z, E -= Z;
    }
    if (E > 0) {
      const U = Math.max(0, m - re), Z = Math.min(E, U);
      m -= Z, E -= Z;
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
      Math.floor(i - b - v - f)
    ), W = Math.max(
      0,
      Math.floor(i - m - v - f)
    );
    y = Math.max(m, Math.min(u, ee)), N = Math.min(Qt, y), P = Math.max(b, Math.min(p, W)), _ = Math.min(ea, P);
  } else if (l) {
    const ne = Math.max(
      0,
      Math.floor(
        i - ws - v - f
      )
    );
    y = Math.max(
      Math.min(Qt, ne),
      Math.min(u, ne)
    ), N = Math.min(Qt, y), m = lt(a.leftHubWidth, N, y), P = p, _ = Math.min(ea, P), b = lt(a.rightDrawerWidth, _, P);
  } else if (h) {
    const ne = Math.max(
      0,
      Math.floor(i - v - f)
    );
    P = Math.max(
      Math.min(ea, ne),
      Math.min(p, ne)
    ), _ = Math.min(ea, P), b = lt(a.rightDrawerWidth, _, P), y = u, N = Math.min(Qt, y), m = lt(a.leftHubWidth, N, y);
  } else
    y = u, N = Math.min(Qt, y), m = lt(a.leftHubWidth, N, y), P = p, _ = Math.min(ea, P), b = lt(a.rightDrawerWidth, _, P);
  const K = ar + Ma, q = Math.max(
    0,
    Math.floor(o - K - Qa)
  ), L = Math.min(
    ir,
    q
  ), C = Math.max(
    Qa,
    Math.floor(o - K - L)
  ), A = Math.min(Qa, C), D = lt(
    a.timelineHeight,
    A,
    C
  );
  return {
    leftHubWidth: m,
    rightDrawerWidth: b,
    timelineHeight: D,
    bounds: {
      leftMin: N,
      leftMax: y,
      rightMin: _,
      rightMax: P,
      timelineMin: A,
      timelineMax: C
    }
  };
}
function or() {
  const t = {
    leftHubWidth: ys,
    rightDrawerWidth: Ns,
    timelineHeight: ks,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return t;
  try {
    const n = window.localStorage.getItem(xs);
    if (!n) return t;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return t;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : t.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : t.rightDrawerWidth, l = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : t.timelineHeight, h = Ms(s.trackDensity) ? s.trackDensity : t.trackDensity;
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
function lr(t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        xs,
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
function Yn() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const t = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: t, height: n };
}
function ro(t, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = d.useState(
    () => or()
  ), [l, h] = d.useState(() => Yn()), [v, f] = d.useState("none"), [u, p] = d.useState(!1);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const X = t.current?.getBoundingClientRect(), me = Yn(), te = X && Number.isFinite(X.width) && X.width > 0 ? Math.round(X.width) : me.width, fe = X && Number.isFinite(X.height) && X.height > 0 ? Math.round(X.height) : me.height;
      h(
        (de) => de.width === te && de.height === fe ? de : { width: te, height: fe }
      );
    };
    Z(), window.addEventListener("resize", Z);
    let O = null;
    return typeof ResizeObserver < "u" && t.current && (O = new ResizeObserver((G) => {
      const X = G[0];
      if (!X) return;
      const { width: me, height: te } = X.contentRect;
      if (me > 0 && te > 0) {
        const fe = Math.round(me), de = Math.round(te);
        h(
          (Ie) => Ie.width === fe && Ie.height === de ? Ie : { width: fe, height: de }
        );
      }
    }), O.observe(t.current)), () => {
      window.removeEventListener("resize", Z), O?.disconnect();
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
  ), { bounds: b, leftHubWidth: N, rightDrawerWidth: y, timelineHeight: _ } = m, P = i.trackDensity, K = Cs[P], q = d.useCallback(
    (Z) => {
      o((O) => {
        const G = Z(O);
        return lr(G), G;
      });
    },
    []
  ), L = d.useCallback(
    (Z) => {
      Number.isFinite(Z) && q((O) => {
        const G = en(
          l.width,
          l.height,
          {
            leftHubWidth: O.leftHubWidth,
            rightDrawerWidth: O.rightDrawerWidth,
            timelineHeight: O.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), X = lt(
          Z,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), me = a && s && O.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : O.rightDrawerWidth;
        return O.leftHubWidth === X && O.rightDrawerWidth === me ? O : { ...O, leftHubWidth: X, rightDrawerWidth: me };
      });
    },
    [l.width, l.height, a, s, q]
  ), C = d.useCallback(() => {
    L(ys);
  }, [L]), A = d.useCallback(
    (Z) => {
      Number.isFinite(Z) && q((O) => {
        const G = en(
          l.width,
          l.height,
          {
            leftHubWidth: O.leftHubWidth,
            rightDrawerWidth: O.rightDrawerWidth,
            timelineHeight: O.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), X = lt(
          Z,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), me = a && s && O.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : O.leftHubWidth;
        return O.rightDrawerWidth === X && O.leftHubWidth === me ? O : { ...O, leftHubWidth: me, rightDrawerWidth: X };
      });
    },
    [l.width, l.height, a, s, q]
  ), D = d.useCallback(() => {
    A(Ns);
  }, [A]), ne = d.useCallback(
    (Z) => {
      if (!Number.isFinite(Z)) return;
      const O = lt(
        Z,
        b.timelineMin,
        b.timelineMax
      );
      q(
        (G) => G.timelineHeight === O ? G : { ...G, timelineHeight: O }
      );
    },
    [b.timelineMin, b.timelineMax, q]
  ), re = d.useCallback(() => {
    const Z = lt(
      ks,
      b.timelineMin,
      b.timelineMax
    );
    q((O) => ({ ...O, timelineHeight: Z }));
  }, [b.timelineMin, b.timelineMax, q]), S = d.useCallback(
    (Z) => {
      Ms(Z) && q(
        (O) => O.trackDensity === Z ? O : { ...O, trackDensity: Z }
      );
    },
    [q]
  ), E = d.useCallback(() => {
    f((Z) => Z === "preview" ? "none" : "preview");
  }, []), ee = d.useCallback(() => {
    f((Z) => Z === "timeline" ? "none" : "timeline");
  }, []), W = d.useCallback(() => {
    f("none");
  }, []), U = d.useMemo(
    () => ({
      "--aio-left-hub-width": `${N}px`,
      "--aio-right-drawer-width": `${y}px`,
      "--aio-timeline-height": `${_}px`,
      "--aio-track-row-height": `${K}px`
    }),
    [N, y, _, K]
  );
  return {
    leftHubWidth: N,
    rightDrawerWidth: y,
    timelineHeight: _,
    trackDensity: P,
    trackRowHeight: K,
    bounds: b,
    expandedZone: v,
    isResizing: u,
    layoutStyle: U,
    setLeftHubWidth: L,
    resetLeftHubWidth: C,
    setRightDrawerWidth: A,
    resetRightDrawerWidth: D,
    setTimelineHeight: ne,
    resetTimelineHeight: re,
    setTrackDensity: S,
    toggleExpandPreview: E,
    toggleExpandTimeline: ee,
    restoreExpandedZone: W,
    setIsResizing: p
  };
}
const cr = 16;
function oo({
  testId: t,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: l = !1,
  stepPx: h = cr,
  title: v,
  onResizeStart: f,
  onResize: u,
  onResizeEnd: p,
  onReset: m
}) {
  const [b, N] = d.useState(!1), y = d.useRef(null), _ = d.useRef(null), P = d.useRef({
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
  const K = d.useCallback(() => {
    const C = y.current;
    if (C) {
      if (y.current = null, _.current = null, C.cleanup(), C.captureElement && typeof C.captureElement.releasePointerCapture == "function")
        try {
          C.captureElement.releasePointerCapture(C.pointerId);
        } catch {
        }
      N(!1), P.current.onResizeEnd?.();
    }
  }, []);
  d.useEffect(() => () => {
    K();
  }, [K]);
  const q = (C) => {
    if (typeof C.button == "number" && C.button !== 0) return;
    C.preventDefault(), C.stopPropagation(), K();
    const A = C.currentTarget, D = C.pointerId;
    if (_.current = D, typeof A.setPointerCapture == "function")
      try {
        A.setPointerCapture(D);
      } catch {
      }
    const ne = n === "vertical" ? C.clientX : C.clientY, re = s, S = (ee) => {
      const W = ee;
      if (_.current !== null && typeof W.pointerId == "number" && W.pointerId !== _.current)
        return;
      const U = P.current, Z = U.orientation === "vertical" ? W.clientX : W.clientY;
      if (!Number.isFinite(Z)) return;
      const O = Z - ne, G = U.reverseDelta ? -O : O, X = Math.max(
        U.min,
        Math.min(Math.max(U.min, U.max), Math.round(re + G))
      );
      U.onResize(X);
    }, E = (ee) => {
      ee.type !== "blur" && _.current !== null && typeof ee.pointerId == "number" && ee.pointerId !== _.current || K();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", E), window.addEventListener("pointercancel", E), window.addEventListener("blur", E)), y.current = {
      startPos: ne,
      startValue: re,
      pointerId: C.pointerId,
      captureElement: A,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", E), window.removeEventListener("pointercancel", E), window.removeEventListener("blur", E));
      }
    }, N(!0), f?.();
  }, L = (C) => {
    let A = 0;
    if (n === "vertical" ? C.key === "ArrowRight" ? A = 1 : C.key === "ArrowLeft" && (A = -1) : C.key === "ArrowDown" ? A = 1 : C.key === "ArrowUp" && (A = -1), A === 0) return;
    C.preventDefault();
    const D = (l ? -A : A) * h, ne = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + D))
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
      title: v ?? a,
      "data-testid": t,
      "data-dragging": b ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${b ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: q,
      onKeyDown: L,
      onDoubleClick: (C) => {
        C.preventDefault(), C.stopPropagation(), m();
      }
    }
  );
}
function dr(t, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || t?.status === "ready" ? "dot-ok" : t?.status === "plugin_missing" || t?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function ur(t, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return t === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const l = a?.liveSyncPhase;
  return l === "bots_active" || s > 0 ? t === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : l === "watching" ? t === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? t === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? t === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? t === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? t === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function mr(t, n) {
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
function lo({
  projectName: t,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: l = !1,
  orcaConnection: h,
  orcaHostProbe: v,
  activeBotCount: f,
  pendingProposalCount: u,
  pendingNeedsMeCount: p = 0,
  githubBinding: m,
  orcaPopoverOpen: b,
  githubPopoverOpen: N,
  systemPopoverOpen: y,
  onRenameProject: _,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: K,
  onToggleSplitCompare: q,
  onTogglePluginProposals: L,
  onOpenExportModal: C,
  onToggleLocale: A,
  onToggleSystemPopover: D
}) {
  const [ne, re] = d.useState(!1), [S, E] = d.useState(t), ee = () => {
    re(!1);
    const G = S.trim();
    G && G !== t ? _(G) : E(t);
  }, W = dr(v, h), U = ur(
    n,
    v,
    h,
    f,
    u,
    p
  ), Z = mr(n, m), O = u + p;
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
              value: S,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => E(G.target.value),
              onBlur: ee,
              onKeyDown: (G) => {
                G.key === "Enter" && ee(), G.key === "Escape" && (E(t), re(!1));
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${W}`, "aria-hidden": "true" }),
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
              onClick: q,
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
              onClick: D,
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
                /* @__PURE__ */ e.jsx("span", { className: `aio-status-dot ${W}`, "aria-hidden": "true" }),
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
              onClick: K,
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
              onClick: D,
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
function co({
  presence: t,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, l] = d.useState(
    () => s ?? Date.now()
  ), [h, v] = d.useState(0), f = s ?? o, u = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  d.useEffect(() => {
    if (s !== void 0 || a || t.length === 0) return;
    l(Date.now());
    const m = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(m);
  }, [s, a, t]), d.useEffect(() => {
    if (typeof window > "u" || a) return;
    const m = () => v((N) => N + 1);
    window.addEventListener("resize", m);
    const b = typeof requestAnimationFrame == "function" ? requestAnimationFrame(m) : null;
    return () => {
      window.removeEventListener("resize", m), b !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(b);
    };
  }, [t, a]);
  const p = d.useMemo(
    () => a ? [] : Yi(t, n?.current, f),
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
const hr = 8, ka = 0.05, pr = 184;
function Qn(t) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, t.onEndTransaction?.());
  }, i = (v) => {
    n && t.onMove(v);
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
      } catch (v) {
        t.onCommitError?.(v);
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
function fr() {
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
function br(t) {
  if (!t || typeof HTMLElement > "u" || !(t instanceof HTMLElement)) return !1;
  const n = t.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || t.isContentEditable ? !0 : !!t.closest?.('[contenteditable="true"]');
}
function gr(t, n) {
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
function vr(t) {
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
function xr(t, n) {
  const a = Math.max(1, Wt(t, n)), i = Math.max(0, t.sourceRange.startTime.value) + a;
  if (t.mediaRef.availableRange) {
    const l = t.mediaRef.availableRange.startTime.value + t.mediaRef.availableRange.duration.value;
    return Math.max(i, l);
  }
  const o = t.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function yr(t, n) {
  const a = t >= 0 ? "+" : "", s = (t / Math.max(1, n)).toFixed(2);
  return `${a}${t}f / ${a}${s}s`;
}
function es(t) {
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
function uo({
  onImportMedia: t,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: l,
  botPresence: h,
  botActions: v,
  choreoEnteringTargets: f,
  canUndo: u = !1,
  canRedo: p = !1,
  lastTimelineError: m = null,
  nowMs: b,
  onSelectClip: N,
  onScrubPlayhead: y,
  onSplitAtPlayhead: _,
  onSplitClipAtFrame: P,
  onMoveClip: K,
  onTrimClip: q,
  onRippleDeleteClip: L,
  onCloseTrackGaps: C,
  onSnapCutsToBeats: A,
  onToggleTrackSolo: D,
  onToggleTrackMute: ne,
  onToggleTrackLock: re,
  onAddVideoTrack: S,
  onAddAudioTrack: E,
  onInsertMediaClip: ee,
  onUpsertSubtitleCue: W,
  onUndo: U,
  onRedo: Z,
  onBeginTimelineTransaction: O,
  onEndTimelineTransaction: G,
  trackDensity: X,
  onChangeTrackDensity: me,
  isExpanded: te = !1,
  onToggleExpand: fe
}) {
  const [de, Ie] = d.useState("select"), [pt, B] = d.useState(!0), [V, he] = d.useState(1), [$t, Ut] = d.useState("standard"), Dt = X ?? $t, aa = d.useCallback(
    (c) => {
      me ? me(c) : Ut(c);
    },
    [me]
  ), at = d.useCallback((c) => {
    if (!Number.isFinite(c)) return 1;
    const k = Math.max(ua, Math.min(ma, c)), w = Math.round(k / ka) * ka, j = Math.max(ua, Math.min(ma, w));
    return Number(j.toFixed(2));
  }, []), [ft, Rt] = d.useState(!1), [Te, Fe] = d.useState(null), [we, Xe] = d.useState(
    null
  ), [Oe, Le] = d.useState(null), [Ge, Ce] = d.useState(null), [bt, Bt] = d.useState(null), [jt, Ft] = d.useState(
    () => b ?? Date.now()
  ), Ae = d.useRef(null), gt = d.useRef(null), It = d.useRef(null), _e = d.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), ct = d.useRef(null), nt = d.useRef(null), Be = d.useRef(null);
  Be.current = Oe;
  const ze = d.useRef(null);
  ze.current = Ge;
  const oe = d.useRef(
    fr()
  ), le = d.useRef(null), Tt = d.useRef(null), ve = b ?? jt;
  d.useEffect(() => {
    if (b !== void 0 || h.length === 0) return;
    Ft(Date.now());
    const c = setInterval(() => {
      Ft(Date.now());
    }, 1e3);
    return () => clearInterval(c);
  }, [b, h]), d.useEffect(() => () => {
    le.current?.dispose(), le.current = null, ct.current && clearTimeout(ct.current), nt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(nt.current);
  }, []);
  const pe = d.useCallback((c) => {
    Bt(c), ct.current && clearTimeout(ct.current), ct.current = setTimeout(() => {
      Bt(null);
    }, 3200);
  }, []);
  d.useEffect(() => {
    if (!m) {
      Tt.current = null;
      return;
    }
    m !== Tt.current && (Tt.current = m, pe(m));
  }, [m, pe]);
  const Y = s.settings.fps, Je = Di(s, 15), ue = V < 1 ? Math.max(Je, Math.round(Je / V)) : Je, _t = d.useMemo(
    () => i.reduce((c, k) => c + k.clips.length, 0),
    [i]
  ) === 0, vt = d.useMemo(
    () => gr(i, a),
    [i, a]
  ), xt = d.useMemo(() => Ri(s), [s]), He = d.useMemo(
    () => xt.filter((c) => c.isDownbeat).map((c) => c.frame),
    [xt]
  ), st = d.useMemo(
    () => Zs(s),
    [s]
  ), Ye = d.useMemo(
    () => Fi(ue, Y, V),
    [ue, Y, V]
  ), We = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, ue) * 100)
  );
  _e.current = { zoom: V, displayTotalFrames: ue, playheadPct: We };
  const dt = d.useCallback(
    (c, k) => {
      const w = c.getBoundingClientRect(), j = Ae.current?.getBoundingClientRect() ?? null, F = c.scrollLeft, H = c.clientWidth > 0 ? c.clientWidth : w.width, z = j && j.width > 0 ? Math.max(0, j.left - w.left + F) : pr, T = j && j.width > 0 ? j.width : c.scrollWidth > z ? c.scrollWidth - z : H > z ? Math.max(
        1,
        (k > 1 ? H * k : H) - z
      ) : 0, se = c.scrollWidth > H ? c.scrollWidth - H : k > 1 && H > 0 ? Math.max(0, Math.round(H * k) - H) : 0;
      return {
        scrollRect: w,
        rulerRect: j,
        oldScrollLeft: F,
        viewportWidth: H,
        gutterWidth: z,
        trackWidth: T,
        maxScrollLeft: se
      };
    },
    []
  ), Vt = d.useCallback(
    (c) => {
      const k = gt.current;
      if (!k) return;
      const w = _e.current, j = dt(k, w.zoom);
      if (j.trackWidth <= 0) return;
      let F;
      if (typeof c == "number" && Number.isFinite(c))
        F = c;
      else {
        const se = j.scrollRect.left + j.gutterWidth - j.oldScrollLeft + w.playheadPct / 100 * j.trackWidth, ye = j.scrollRect.left + j.gutterWidth, Ve = j.scrollRect.left + j.viewportWidth;
        se >= ye && se <= Ve ? F = se : F = ye + Math.max(0, Ve - ye) / 2;
      }
      const H = F - j.scrollRect.left - j.gutterWidth, T = (j.oldScrollLeft + H) / j.trackWidth * Math.max(1, w.displayTotalFrames);
      It.current = {
        anchorFrame: T,
        anchorViewportOffset: H,
        gutterWidth: j.gutterWidth
      };
    },
    [dt]
  ), At = d.useCallback(
    (c, k) => {
      It.current || Vt(k), he((w) => {
        const j = typeof c == "function" ? c(w) : c;
        return at(j);
      });
    },
    [Vt, at]
  );
  d.useLayoutEffect(() => {
    const c = It.current;
    if (!c) return;
    It.current = null;
    const k = gt.current;
    if (!k) return;
    const w = dt(k, V);
    if (w.trackWidth <= 0) return;
    const F = c.anchorFrame / Math.max(1, ue) * w.trackWidth - c.anchorViewportOffset, H = Math.max(
      0,
      Math.min(w.maxScrollLeft, Math.round(F))
    );
    k.scrollLeft = H;
  }, [V, ue, dt]), d.useEffect(() => {
    const c = gt.current;
    if (!c) return;
    const k = (w) => {
      if (!(w.ctrlKey || w.metaKey)) return;
      w.preventDefault();
      const j = w.deltaY < 0, F = j ? 1.2 : 1 / 1.2;
      At((H) => {
        let z = at(H * F);
        return j && z <= H && H < ma ? z = at(H + ka) : !j && z >= H && H > ua && (z = at(H - ka)), z;
      }, w.clientX);
    };
    return c.addEventListener("wheel", k, { passive: !1 }), () => {
      c.removeEventListener("wheel", k);
    };
  }, [at, At]);
  const Pt = d.useCallback(
    (c) => {
      const k = c && c > 0 ? c : Ae.current?.getBoundingClientRect().width || 960, w = Math.max(1, ue / Math.max(1, Y));
      return Math.max(10, k / w);
    },
    [ue, Y]
  ), it = d.useCallback(
    (c) => {
      const k = [];
      for (const w of i)
        for (const j of w.clips) {
          if (c && j.id === c) continue;
          const F = j.timelineStart.value, H = F + Wt(j, Y);
          k.push(F, H);
        }
      return k;
    },
    [i, Y]
  ), ut = d.useCallback(
    (c, k) => Us({
      rawFrame: c,
      snappingEnabled: pt,
      snapTolerancePx: hr,
      zoomPxPerSec: Pt(k?.laneWidthPx),
      fps: Y,
      playheadFrame: k?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: it(k?.excludeClipId),
      downbeatFrames: He
    }),
    [
      pt,
      Pt,
      Y,
      o.value,
      it,
      He
    ]
  ), Pe = d.useCallback(
    (c) => c ? i.find((k) => k.clips.some((w) => w.id === c)) ?? null : null,
    [i]
  ), Ee = d.useCallback(
    (c) => {
      if (!c || !c.locked) return !1;
      const w = vt.get(c.id)?.shortLabel ?? c.name;
      return pe(
        a === "zh-CN" ? `「${w}」轨道已锁定，请先解锁后再编辑` : `Track "${w}" is locked. Unlock it before editing.`
      ), !0;
    },
    [vt, pe, a]
  ), Kt = d.useCallback(() => {
    if (!l) return;
    const c = Pe(l);
    Ee(c) || _(l);
  }, [l, Pe, Ee, _]), qt = d.useCallback(() => {
    if (!l || !L) return;
    const c = Pe(l);
    Ee(c) || (L(l), pe(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    l,
    L,
    Pe,
    Ee,
    pe,
    a
  ]), yt = d.useCallback(() => {
    const c = Pe(l), k = c && c.kind === "video" ? c : i.find((w) => w.kind === "video") ?? i[0];
    k && (Ee(k) || C(k.id));
  }, [l, Pe, i, Ee, C]);
  d.useEffect(() => {
    if (typeof window > "u") return;
    const c = (k) => {
      if (br(k.target)) return;
      const w = k.key.toLowerCase();
      if ((k.metaKey || k.ctrlKey) && w === "b") {
        k.preventDefault(), Kt();
        return;
      }
      if (!(k.metaKey || k.ctrlKey || k.altKey)) {
        if (k.shiftKey && w === "z") {
          k.preventDefault(), he(1);
          return;
        }
        if (w === "a" || w === "v") {
          k.preventDefault(), Ie("select"), Fe(null);
          return;
        }
        if (w === "b") {
          k.preventDefault(), Ie("blade");
          return;
        }
        if (w === "n") {
          k.preventDefault(), B((j) => !j);
          return;
        }
        (k.key === "Delete" || k.key === "Backspace") && l && L && (k.preventDefault(), qt());
      }
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [
    Kt,
    qt,
    l,
    L
  ]);
  const g = d.useCallback(
    (c, k) => {
      const w = Math.max(1, k.width), j = Math.min(1, Math.max(0, (c - k.left) / w)), F = Math.min(Je, Math.round(j * ue)), H = ut(F, {
        excludePlayhead: !0,
        laneWidthPx: w
      });
      Xe(H.guideFrame), y(St(H.frame, Y));
    },
    [Je, ue, ut, y, Y]
  ), R = (c) => {
    if (c.button !== 0) return;
    const k = Ae.current;
    if (!k) return;
    c.preventDefault(), le.current?.dispose(), le.current = null;
    let w = null;
    const j = () => {
      nt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(nt.current), nt.current = null), w = null;
    }, F = () => {
      nt.current = null, !(w === null || !Ae.current) && (g(w, Ae.current.getBoundingClientRect()), w = null);
    }, H = Qn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        le.current = null, G?.();
      },
      onMove: (z) => {
        w = z.clientX, typeof requestAnimationFrame == "function" ? nt.current === null && (nt.current = requestAnimationFrame(F)) : F();
      },
      onCommit: () => {
        const z = w;
        j(), z !== null && Ae.current && g(z, Ae.current.getBoundingClientRect()), Xe(null);
      },
      onAbort: () => {
        j(), Xe(null);
      },
      onCommitError: (z) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", z);
      }
    });
    le.current = H;
    try {
      const z = k.getBoundingClientRect();
      g(c.clientX, z);
    } catch (z) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", z), H.dispose();
    }
  }, Q = (c, k, w, j) => {
    if (c.button !== 0 || de === "blade" && k === "move" || (c.stopPropagation(), Ee(w))) return;
    le.current?.dispose(), le.current = null;
    const H = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), z = Math.max(1, H?.width ?? 960), T = j.timelineStart.value, se = Math.max(1, Wt(j, Y)), ye = T + se, Ve = Math.max(0, j.sourceRange.startTime.value), wt = xr(j, Y);
    let Et = 0, $e;
    if (w.kind === "video" || w.kind === "subtitle")
      for (const M of w.clips) {
        if (M.id === j.id) continue;
        const $ = M.timelineStart.value, xe = $ + Wt(M, Y);
        xe <= T && xe > Et && (Et = xe), $ >= ye && ($e === void 0 || $ < $e) && ($e = $);
      }
    N(j.id);
    const Se = {
      kind: k,
      clipId: j.id,
      sourceTrackId: w.id,
      sourceTrackKind: w.kind,
      startClientX: c.clientX,
      origStartFrame: T,
      origDurationFrames: se,
      origSourceInFrame: Ve,
      mediaDurationFrames: wt,
      minNeighborStartFrame: Et,
      maxNeighborEndFrame: $e,
      laneWidthPx: z,
      currentStartFrame: T,
      currentDurationFrames: se,
      targetTrackId: w.id,
      targetTrackKind: w.kind,
      deltaFrames: 0
    };
    Le(Se), Be.current = Se;
    const je = (M) => {
      const $ = Be.current;
      if (!$) return;
      const xe = M.clientX - $.startClientX, et = Math.round(xe / $.laneWidthPx * ue);
      if ($.kind === "move") {
        const Lt = Math.max(0, $.origStartFrame + et), tt = ut(Lt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        });
        Xe(tt.guideFrame);
        let rt = $.targetTrackId, ht = $.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Ia = document.elementsFromPoint(
            M.clientX,
            M.clientY
          );
          for (const Ta of Ia) {
            const Gt = Ta.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Gt) {
              const na = i.find((Ea) => Ea.id === Gt);
              na && (rt = na.id, ht = na.kind);
              break;
            }
          }
        }
        const zt = {
          ...$,
          currentStartFrame: tt.frame,
          targetTrackId: rt,
          targetTrackKind: ht,
          deltaFrames: tt.frame - $.origStartFrame
        };
        Be.current = zt, Le(zt);
      } else if ($.kind === "trim-in") {
        const Lt = $.origStartFrame + et, tt = ut(Lt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), rt = Dn({
          edge: "in",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: $.origStartFrame + $.origDurationFrames,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: tt.frame,
          fps: Y,
          minStartFrame: $.minNeighborStartFrame
        });
        Xe(tt.snapped ? rt.clampedFrame : null);
        const ht = {
          ...$,
          currentStartFrame: rt.nextStartFrame,
          currentDurationFrames: rt.nextEndFrame - rt.nextStartFrame,
          deltaFrames: rt.nextStartFrame - $.origStartFrame
        };
        Be.current = ht, Le(ht);
      } else {
        const Lt = $.origStartFrame + $.origDurationFrames, tt = Lt + et, rt = ut(tt, {
          excludeClipId: $.clipId,
          laneWidthPx: $.laneWidthPx
        }), ht = Dn({
          edge: "out",
          currentStartFrame: $.origStartFrame,
          currentEndFrame: Lt,
          currentSourceInFrame: $.origSourceInFrame,
          currentSourceOutFrame: $.origSourceInFrame + $.origDurationFrames,
          mediaDurationFrames: $.mediaDurationFrames,
          requestedFrame: rt.frame,
          fps: Y,
          maxEndFrame: $.maxNeighborEndFrame
        });
        Xe(rt.snapped ? ht.clampedFrame : null);
        const zt = {
          ...$,
          currentDurationFrames: ht.nextEndFrame - ht.nextStartFrame,
          deltaFrames: ht.nextEndFrame - Lt
        };
        Be.current = zt, Le(zt);
      }
    }, Ne = Qn({
      windowTarget: window,
      captureTarget: c.currentTarget,
      onBeginTransaction: O,
      onEndTransaction: () => {
        le.current = null, G?.();
      },
      onMove: je,
      onAbort: () => {
        Be.current = null, Le(null), Xe(null);
      },
      onCommit: () => {
        const M = Be.current;
        if (Be.current = null, Le(null), Xe(null), !!M)
          if (M.kind === "move") {
            const $ = i.find(
              (xe) => xe.id === M.targetTrackId
            );
            $ && $.kind !== M.sourceTrackKind ? pe(
              a === "zh-CN" ? `「${es(M.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${M.sourceTrackKind} clip onto ${$.kind} track`
            ) : $ && $.locked ? Ee($) : K && (M.currentStartFrame !== M.origStartFrame || M.targetTrackId !== M.sourceTrackId) && K(
              M.clipId,
              M.targetTrackId,
              St(M.currentStartFrame, Y)
            );
          } else M.kind === "trim-in" && q ? M.deltaFrames !== 0 && q(
            M.clipId,
            "in",
            St(M.deltaFrames, Y)
          ) : M.kind === "trim-out" && q && M.deltaFrames !== 0 && q(
            M.clipId,
            "out",
            St(M.deltaFrames, Y)
          );
      },
      onCommitError: (M) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", M), pe(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    le.current = Ne;
  }, ie = (c, k) => {
    const w = k.timelineStart.value, j = Math.max(1, Wt(k, Y)), F = w + j, z = c.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let T;
    if (z && z.width > 0) {
      const Ve = Math.min(
        1,
        Math.max(0, (c.clientX - z.left) / z.width)
      );
      T = Math.round(Ve * ue);
    } else
      T = Math.round(w + j / 2);
    const se = ut(T, {
      excludeClipId: k.id,
      laneWidthPx: z?.width
    }), ye = $n(Y);
    return j >= ye * 2 ? Math.min(F - ye, Math.max(w + ye, se.frame)) : Math.min(F - 1, Math.max(w + 1, se.frame));
  }, ge = (c, k, w) => {
    if (de === "blade") {
      if (c.stopPropagation(), Ee(k)) return;
      const j = w.timelineStart.value, F = Math.max(1, Wt(w, Y)), H = j + F, z = $n(Y), T = Te && Te.clipId === w.id ? Te.frame : ie(c, w);
      if (F < z * 2 || T - j < z || H - T < z) {
        pe(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${z} 帧` : `Cannot split: both resulting segments must be at least ${z} frames`
        ), Fe(null);
        return;
      }
      P ? P(w.id, T) : (y(St(T, Y)), _(w.id)), Fe(null);
      return;
    }
    N(w.id);
  }, ke = (c, k, w) => {
    if (!ee) return;
    const j = c.kind === "audio" ? "audio" : "video", F = k ? i.find((z) => z.id === k) : (() => {
      const z = i.filter((se) => se.kind === j);
      return z.find((se) => !se.locked) ?? z[0];
    })();
    if (!F) return;
    if (F.kind !== j) {
      pe(
        a === "zh-CN" ? `「${c.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${es(F.kind)}」轨道` : `Incompatible track kind for ${c.label}`
      );
      return;
    }
    if (Ee(F)) return;
    ee(F.id, {
      mediaAssetId: c.mediaAssetId,
      label: c.label,
      kind: c.kind,
      atFrame: w ?? o.value,
      durationFrames: Math.min(c.durationFrames, Math.round(Y * 4)),
      mode: "insert"
    });
    const H = vt.get(F.id);
    pe(
      a === "zh-CN" ? `已将素材插入到 ${H?.shortLabel ?? F.name}` : `Inserted media onto ${H?.shortLabel ?? F.name}`
    );
  }, Ze = (c, k) => {
    c.preventDefault();
    const w = c.dataTransfer?.getData("application/x-ovs-media");
    if (w)
      try {
        const j = JSON.parse(w), F = c.currentTarget.getBoundingClientRect(), H = F.width > 0 ? Math.min(1, Math.max(0, (c.clientX - F.left) / F.width)) : 0, z = Math.round(H * ue);
        ke(j, k.id, z);
      } catch {
      }
  }, Me = d.useCallback(() => {
    const c = ze.current;
    if (!c || !W) {
      ze.current = null, Ce(null);
      return;
    }
    const k = c.text.trim();
    if (!k) {
      ze.current = null, Ce(null);
      return;
    }
    const w = Math.max(0, Math.round(c.startFrame)), j = Math.max(w + 1, Math.round(c.endFrame));
    ze.current = null, Ce(null), W(c.trackId, c.clipId, {
      id: c.cueId,
      range: En(
        St(w, Y),
        St(j - w, Y)
      ),
      text: k
    });
  }, [W, Y]), mt = d.useCallback(() => {
    ze.current = null, Ce(null);
  }, []), Qe = (c) => {
    if (Ee(c) || !W) return;
    const k = c.clips[0];
    if (!k) return;
    const w = Math.max(0, o.value), j = Math.max(12, Math.round(Y * 2)), F = `cue_custom_${Date.now().toString(36).slice(-5)}`, H = {
      id: F,
      range: En(
        St(w, Y),
        St(j, Y)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    W(c.id, k.id, H), oe.current.open();
    const z = {
      trackId: c.id,
      clipId: k.id,
      cueId: F,
      text: H.text,
      startFrame: w,
      endFrame: w + j
    };
    ze.current = z, Ce(z);
  }, Nt = h.filter(
    (c) => vs(c, ve)
  ), Ue = v.slice(-3).reverse(), Ot = Ue.length > 0 ? Ue.map((c) => ({
    id: c.id,
    name: ta[c.role].displayNameZh,
    color: ta[c.role].colorHex,
    text: c.summaryZh
  })) : Nt.map((c) => ({
    id: c.botId,
    name: c.displayNameZh,
    color: c.colorHex,
    text: c.actionBubbleZh
  })), kt = (c) => Nt.find((k) => k.targetAnchor === c) ?? null, Xt = (c) => {
    const k = Ai(c.id, 36), w = k.length * 4;
    return /* @__PURE__ */ e.jsx(
      "svg",
      {
        viewBox: `0 0 ${w} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: k.map((j, F) => {
          const H = Math.max(2, j * 12);
          return /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: F * 4 + 0.5,
              y: (14 - H) / 2,
              width: 2.5,
              height: H,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            F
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
      "data-snapping-enabled": pt ? "true" : "false",
      "data-track-density": Dt,
      style: {
        "--aio-track-row-height": `${Cs[Dt]}px`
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
              /* @__PURE__ */ e.jsx("div", { className: "aio-ticker-items", children: Ot.length === 0 ? /* @__PURE__ */ e.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ot.map((c) => /* @__PURE__ */ e.jsxs("span", { className: "aio-ticker-chip", children: [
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
              bt && /* @__PURE__ */ e.jsx(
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
                    Ie("select"), Fe(null);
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
                  onClick: () => Ie("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${pt ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": pt,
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
                disabled: _t || !l,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Kt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: _t || !l || !L,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: qt,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: _t,
                onClick: yt,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: _t,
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
                disabled: !p || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ft ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ft,
                onClick: () => Rt((c) => !c),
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
                children: Sa(o)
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
                onChange: (c) => y(St(Number(c.target.value), Y))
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
                    className: `aio-density-btn ${Dt === c.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${c.id}`,
                    "aria-pressed": Dt === c.id,
                    title: `${a === "zh-CN" ? c.zh : c.en} (${c.px}px)`,
                    onClick: () => aa(c.id),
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
                  disabled: V <= ua,
                  onClick: () => At((c) => Un(c, "out")),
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
                  min: ua,
                  max: ma,
                  step: ka,
                  value: V,
                  onChange: (c) => At(Number(c.target.value))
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
                  disabled: V >= ma,
                  onClick: () => At((c) => Un(c, "in")),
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
                  onClick: () => he(1),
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
                onClick: () => fe?.(),
                children: te ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        ft && /* @__PURE__ */ e.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-media-bin-list", children: st.map((c) => {
            const k = Oa(c.label), w = (c.durationFrames / Math.max(1, Y)).toFixed(1);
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
                  /* @__PURE__ */ e.jsx("span", { className: "aio-media-bin-name", children: k }),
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
                      onClick: () => ke(c),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              c.mediaAssetId
            );
          }) })
        ] }),
        _t && /* @__PURE__ */ e.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ e.jsx("div", { className: "aio-tracks-scroll", ref: gt, children: /* @__PURE__ */ e.jsxs(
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
                      disabled: !S,
                      onClick: () => S?.(),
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
                    ref: Ae,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Je,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: R,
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
                      we !== null && /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, we / Math.max(1, ue) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${We}%` },
                          title: Sa(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((c) => {
                const k = vt.get(c.id), w = k?.anchor ?? `track:${c.id}`, j = k?.shortLabel ?? c.name, F = kt(w), H = Oe !== null && Oe.kind === "move" && Oe.targetTrackId === c.id && Oe.sourceTrackId !== c.id, z = f?.[c.id];
                return /* @__PURE__ */ e.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${c.locked ? "aio-track-locked" : ""} ${H ? "aio-track-drop-target" : ""} ${z !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${c.id}`,
                    "data-track-id": c.id,
                    "data-track-kind": c.kind,
                    "data-track-locked": c.locked ? "true" : "false",
                    "data-ovs-target": w,
                    "data-ovs-choreo-entering": z !== void 0 ? "true" : void 0,
                    style: F || z !== void 0 ? {
                      ...F ? {
                        boxShadow: `inset 0 0 0 1.5px ${F.colorHex}`,
                        background: `${F.colorHex}12`
                      } : {},
                      ...z !== void 0 ? { "--stagger-index": z } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "aio-track-name", children: j }),
                          F && /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${w}`,
                              style: { background: F.colorHex },
                              children: F.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "aio-track-btns", children: [
                          c.kind === "subtitle" && W && /* @__PURE__ */ e.jsx(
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
                              onClick: () => D?.(c.id),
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
                          onDrop: (T) => Ze(T, c),
                          onMouseLeave: () => {
                            Te?.trackId === c.id && Fe(null);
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
                            xt.filter((T) => T.isDownbeat).map((T) => {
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
                            we !== null && /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, we / Math.max(1, ue) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Te && Te.trackId === c.id && /* @__PURE__ */ e.jsx(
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
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${We}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            c.kind === "subtitle" ? c.clips.flatMap(
                              (T) => T.subtitleCues.map((se) => {
                                const ye = se.range.startTime.value, Ve = Math.max(1, se.range.duration.value), wt = ye / Math.max(1, ue) * 100, Et = Math.max(
                                  8,
                                  Ve / Math.max(1, ue) * 100
                                ), $e = Ge !== null && Ge.cueId === se.id, Se = f?.[se.id], je = `clip:${se.id}`, Ne = kt(je);
                                return /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${$e ? "aio-subtitle-editing" : ""} ${Se !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${se.id}`,
                                    "data-ovs-target": je,
                                    "data-ovs-choreo-entering": Se !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${wt}%`,
                                      width: `${Et}%`,
                                      opacity: c.muted ? 0.45 : 1,
                                      ...Ne ? {
                                        borderColor: Ne.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Ne.colorHex}`
                                      } : {},
                                      ...Se !== void 0 ? { "--stagger-index": Se } : {}
                                    },
                                    onClick: () => N(T.id),
                                    onDoubleClick: (M) => {
                                      if (M.stopPropagation(), Ee(c)) return;
                                      oe.current.open();
                                      const $ = {
                                        trackId: c.id,
                                        clipId: T.id,
                                        cueId: se.id,
                                        text: se.text,
                                        startFrame: ye,
                                        endFrame: ye + Ve
                                      };
                                      ze.current = $, Ce($);
                                    },
                                    children: $e ? /* @__PURE__ */ e.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (M) => M.stopPropagation(),
                                        onPointerDown: (M) => M.stopPropagation(),
                                        onBlur: (M) => {
                                          const $ = M.relatedTarget, xe = !!($ && M.currentTarget.contains($));
                                          oe.current.handleBlur(
                                            xe,
                                            Me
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
                                                const $ = M.target.value;
                                                Ce((xe) => {
                                                  const et = xe ? { ...xe, text: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Me,
                                                  mt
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
                                                const $ = Number(M.target.value);
                                                Ce((xe) => {
                                                  const et = xe ? { ...xe, startFrame: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Me,
                                                  mt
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
                                                const $ = Number(M.target.value);
                                                Ce((xe) => {
                                                  const et = xe ? { ...xe, endFrame: $ } : null;
                                                  return ze.current = et, et;
                                                });
                                              },
                                              onKeyDown: (M) => {
                                                (M.key === "Enter" || M.key === "Escape") && (M.preventDefault(), oe.current.handleKeyDown(
                                                  M.key,
                                                  Me,
                                                  mt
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
                                                  Me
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
                              const se = Oe?.clipId === T.id, ye = se ? Oe.currentStartFrame : T.timelineStart.value, Ve = se ? Oe.currentDurationFrames : Math.max(1, Wt(T, Y)), wt = ye / Math.max(1, ue) * 100, Et = Math.max(
                                4,
                                Ve / Math.max(1, ue) * 100
                              ), $e = T.id === l, Se = `clip:${T.id}`, je = kt(Se), Ne = f?.[T.id];
                              return /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": $e,
                                  "data-testid": `timeline-clip-${T.id}`,
                                  "data-clip-start-frame": ye,
                                  "data-clip-duration-frames": Ve,
                                  "data-ovs-target": Se,
                                  "data-ovs-choreo-entering": Ne !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${vr(c.kind)} ${$e ? "clip-selected" : ""} ${se ? "clip-dragging" : ""} ${Ne !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${wt}%`,
                                    width: `${Et}%`,
                                    opacity: c.muted ? 0.45 : 1,
                                    ...je ? {
                                      borderColor: je.colorHex,
                                      boxShadow: `0 0 0 1.5px ${je.colorHex}`
                                    } : {},
                                    ...Ne !== void 0 ? { "--stagger-index": Ne } : {}
                                  },
                                  onPointerDown: (M) => Q(M, "move", c, T),
                                  onMouseMove: (M) => {
                                    if (de !== "blade" || c.locked) return;
                                    const $ = ie(M, T);
                                    Fe({
                                      trackId: c.id,
                                      clipId: T.id,
                                      frame: $
                                    });
                                  },
                                  onClick: (M) => ge(M, c, T),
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
                                        onPointerDown: (M) => Q(M, "trim-in", c, T)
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
                                      je && /* @__PURE__ */ e.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${T.id}`,
                                          style: { background: je.colorHex },
                                          children: je.displayNameZh
                                        }
                                      )
                                    ] }),
                                    c.kind === "audio" && Xt(T),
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
                                        children: yr(Oe.deltaFrames, Y)
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${T.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (M) => Q(M, "trim-out", c, T)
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
const Nr = {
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
function kr(t, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.cacheHit || t.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : t.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : t.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : t.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${t.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function wr({
  locale: t,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: h,
  onSelectOption: v,
  onFreeformReply: f,
  onToggleSplitComparePatch: u,
  onToggleAutoApprovePolicy: p,
  onRollbackConflictAudit: m
}) {
  const [b, N] = d.useState(""), [y, _] = d.useState({}), P = Nr[n.triggerKind], K = i ?? Vs, q = [...n.options].sort((S, E) => S.recommended && !E.recommended ? -1 : !S.recommended && E.recommended ? 1 : 0), L = a ? Math.round(
    a.steps.reduce((S, E) => {
      const ee = y[E.stepId], W = ee?.enabledByUser ?? E.enabledByUser, U = !!ee?.downgradeToLocal;
      return !W || U || E.routeTier !== "external_paid_hero" ? S : S + E.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, C = (S) => {
    S.preventDefault();
    const E = b.trim();
    E && (f(n, E), N(""));
  }, A = s?.candidates[0] ?? null, D = Oa(n.pausedNodeId), ne = new Set(l), re = (o ?? []).filter(
    (S) => !ne.has(S.auditId)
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
          /* @__PURE__ */ e.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: t === "zh-CN" ? `暂停节点：${D}` : `Paused: ${D}` })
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
              /* @__PURE__ */ e.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((S) => {
                const E = y[S.stepId], ee = E?.enabledByUser ?? S.enabledByUser, W = !!E?.downgradeToLocal, U = kr(S, W);
                return /* @__PURE__ */ e.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${ee ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${S.stepId}`,
                    "data-route-tier": W ? "local_zero_cost" : S.routeTier,
                    children: [
                      /* @__PURE__ */ e.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: ee,
                            onChange: (Z) => _((O) => ({
                              ...O,
                              [S.stepId]: {
                                ...O[S.stepId],
                                enabledByUser: Z.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("span", { className: "needs-me-step-label", children: S.labelZh })
                      ] }),
                      /* @__PURE__ */ e.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ e.jsx("span", { className: `needs-route-pill ${U.cls}`, children: U.label }),
                        S.routeTier === "external_paid_hero" && !W && /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${S.stepId}`,
                            onClick: () => _((Z) => ({
                              ...Z,
                              [S.stepId]: {
                                ...Z[S.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  S.stepId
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
                /* @__PURE__ */ e.jsx("ul", { children: s.failingQcItemsZh.map((S) => /* @__PURE__ */ e.jsx("li", { children: S }, S)) })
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
                ].map((S) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ e.jsx("span", { children: S.label }),
                    /* @__PURE__ */ e.jsx("span", { children: S.val })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ e.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${S.val}%` }
                    }
                  ) })
                ] }, S.key)) })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((S, E) => /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${S.origin}`,
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      E + 1,
                      " ",
                      S.origin === "hybrid_merged" ? "融合最优" : S.authorBotIds.map((ee) => Oa(ee)).join(" + "),
                      " · ",
                      S.summaryZh
                    ] }),
                    /* @__PURE__ */ e.jsxs("span", { className: "needs-me-cand-score", children: [
                      S.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                S.candidateId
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
                        checked: K.mode === "authorized_bot_auto",
                        onChange: (S) => p(S.target.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      K.mode === "authorized_bot_auto" ? `开启 · >=${K.minOutcomeScore}分且领先+${K.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              re.length > 0 && m && /* @__PURE__ */ e.jsx("div", { className: "needs-me-audit-mini", children: re.slice(-2).map((S, E) => /* @__PURE__ */ e.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  "仲裁记录 #",
                  E + 1,
                  " · ",
                  S.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${S.auditId}`,
                    onClick: () => m(S.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, S.auditId)) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "needs-me-question", "data-testid": "needs-me-question", children: n.questionZh }),
        /* @__PURE__ */ e.jsx("div", { className: "needs-me-options", children: q.map((S) => /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `btn btn-compact ${S.recommended ? "btn-primary" : "btn-secondary"}`,
            "data-testid": `needs-me-option-${S.optionId}`,
            "data-action-type": S.actionType,
            onClick: () => v(n, S, y),
            children: S.labelZh
          },
          S.optionId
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
              onChange: (S) => N(S.target.value)
            }
          ),
          /* @__PURE__ */ e.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Cr(t) {
  const n = t.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== t || t.includes("\\")))
    try {
      return new URL(t).href;
    } catch {
      return;
    }
}
function pa(t, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(t)) return [t];
  const a = new Uint8Array(t.length), s = new Int32Array(t.length), i = [];
  for (let u = 0; u < t.length; u++)
    t[u] === "\\" && /[\\`*_[\]()]/.test(t[u + 1] ?? "") ? a[++u] = 1 : t[u] === "(" ? i.push(u) : t[u] === ")" && i.length && (s[i.pop()] = u);
  const o = new Int32Array(t.length + 1), l = new Int32Array(t.length + 1), h = new Int32Array(t.length + 1);
  for (let u = t.length - 1; u >= 0; u--)
    o[u] = t[u] === "`" ? u : o[u + 1], l[u] = !a[u] && t[u] === "*" ? u : l[u + 1], h[u] = !a[u] && t[u] === "]" ? u : h[u + 1];
  const v = [];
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
      const N = Cr(t.slice(b + 2, m)), y = pa(t.slice(u + 1, b), n + 1);
      p = N ? /* @__PURE__ */ e.jsx("a", { href: N, target: "_blank", rel: "noopener noreferrer", children: y }, u) : /* @__PURE__ */ e.jsx(d.Fragment, { children: y }, u);
    } else if (t[u] === "*") {
      const b = t[u + 1] === "*", N = u + (b ? 2 : 1), y = l[N] ?? 0;
      if (y <= N || b && t[y + 1] !== "*") continue;
      const _ = pa(t.slice(N, y), n + 1);
      m = y + (b ? 1 : 0), p = b ? /* @__PURE__ */ e.jsx("strong", { children: _ }, u) : /* @__PURE__ */ e.jsx("em", { children: _ }, u);
    } else continue;
    v.push(t.slice(f, u), p), f = m + 1, u = m;
  }
  return v.push(t.slice(f)), v;
}
const Ss = /^\s*```/, js = /^\s*(#{1,6})\s+(.+)$/, ln = /^\s*([-*]|(\d+)\.)\s+(.+)$/, wa = /^\s*>\s?/, ts = (t) => Ss.test(t) || js.test(t) || ln.test(t) || wa.test(t);
function cn(t) {
  const n = t.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function Mr(t, n) {
  if (!t.includes("|") || !n?.includes("-")) return;
  const a = cn(t), s = cn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const as = (t) => pa(t.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function ns(t) {
  return t.map((n, a) => /* @__PURE__ */ e.jsxs(d.Fragment, { children: [
    a > 0 && /* @__PURE__ */ e.jsx("br", {}),
    pa(n)
  ] }, a));
}
function Sr({ text: t }) {
  const n = t.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const l = o.match(js), h = o.match(ln), v = Mr(o, n[s]);
    if (Ss.test(o)) {
      const f = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) f.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ e.jsx("pre", { children: /* @__PURE__ */ e.jsx("code", { children: f.join(`
`) }) }, i));
    } else if (l) {
      const f = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ e.jsx(f, { children: pa(l[2]) }, i));
    } else if (h) {
      const f = h[2] !== void 0, u = [h[3]];
      for (; ; ) {
        const m = n[s]?.match(ln);
        if (!m || f !== (m[2] !== void 0)) break;
        u.push(m[3]), s++;
      }
      const p = f ? "ol" : "ul";
      a.push(/* @__PURE__ */ e.jsx(p, { start: f ? Number(h[2]) : void 0, children: u.map((m, b) => /* @__PURE__ */ e.jsx("li", { children: pa(m) }, b)) }, i));
    } else if (wa.test(o)) {
      const f = [o.replace(wa, "")];
      for (; s < n.length && wa.test(n[s]); ) f.push(n[s++].replace(wa, ""));
      a.push(/* @__PURE__ */ e.jsx("blockquote", { children: ns(f) }, i));
    } else if (v) {
      s++;
      const f = [];
      for (; s < n.length && n[s].trim() && !ts(n[s]); )
        f.push(cn(n[s++]));
      a.push(/* @__PURE__ */ e.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsx("tr", { children: v.cells.map((u, p) => /* @__PURE__ */ e.jsx("th", { scope: "col", style: { textAlign: v.align[p] }, children: as(u) }, p)) }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: f.map((u, p) => /* @__PURE__ */ e.jsx("tr", { children: v.cells.map((m, b) => /* @__PURE__ */ e.jsx("td", { style: { textAlign: v.align[b] }, children: as(u[b] ?? "") }, b)) }, p)) })
      ] }) }, i));
    } else {
      const f = [o];
      for (; s < n.length && n[s].trim() && !ts(n[s]); ) f.push(n[s++]);
      a.push(/* @__PURE__ */ e.jsx("p", { children: ns(f) }, i));
    }
  }
  return /* @__PURE__ */ e.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function jr({
  data: t,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = t, [l, h] = d.useState(!1), [v, f] = d.useState(!1), [u, p] = d.useState(
    t.contactSheetPreviewDataUrl
  ), [m, b] = d.useState(!1), [N, y] = d.useState(null), _ = u ?? t.contactSheetPreviewDataUrl, P = async () => {
    const C = !l;
    if (h(C), y(null), C && !_ && a && (t.videoPath || t.contactSheetPngPath)) {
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
  }, K = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", q = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", L = t.contactSheetPngPath ? t.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
            /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-gate-label", children: q })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ e.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ e.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Ks.map((C) => {
          const A = qs[C], D = o.dimensions[C];
          return /* @__PURE__ */ e.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${D.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "ovs-aesthetic-dim-name", children: A.labelZh }),
                /* @__PURE__ */ e.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  D.earnedPoints,
                  "/",
                  D.maxPoints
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
              "aria-expanded": v,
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
              _ ? /* @__PURE__ */ e.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: _,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !m && /* @__PURE__ */ e.jsx("div", { className: "ovs-contact-sheet-status", children: L ? `已生成本地 1920x1080 接触表（${L}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ e.jsx(
          ci,
          {
            open: v,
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
function Ir({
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
function Tr(t) {
  return t.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function _r(t, n) {
  if (!(t === void 0 || n === void 0 || !Number.isFinite(t) || !Number.isFinite(n) || t < 0 || n < t))
    return Math.floor((n - t) / 1e3);
}
function Er({ messageId: t, steps: n, live: a }) {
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
function $r(t, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of t)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, l]) => l > 1 ? `${o} ×${l}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${t.length} 步${i ? `（${i}）` : ""}`;
}
const Dr = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], ss = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Rr = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Fr(t) {
  return ta[t === "director-bot" || t === "visual-grade-bot" || t === "audio-beat-bot" || t === "edit-export-bot" ? t : "director-bot"];
}
function Ar(t) {
  return Number.isInteger(t) ? t.toFixed(0) : t.toFixed(2);
}
function mo({
  locale: t,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: l = null,
  guardrailMessage: h,
  permissionMode: v = "ask_before_generating",
  budgetGuard: f = Qs,
  costLedger: u = [],
  activeExecutionPlan: p = null,
  pendingNeedsMeCards: m = [],
  conflictSessions: b = [],
  autoApprovePolicy: N,
  conflictAuditLog: y = [],
  rolledBackAuditIds: _ = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: K = null,
  roomMode: q = "local_builtin_studio",
  orcaGroupTitle: L,
  orcaConnected: C = !1,
  discoveredBots: A,
  defaultResponderBotId: D = "director-bot",
  roomMessages: ne = [],
  harnessManifest: re,
  continueInOrcaNote: S = null,
  orcaDispatchFeedback: E,
  projectName: ee = "未命名工程",
  environments: W = [],
  activeEnvironmentId: U = "local",
  onSelectEnvironment: Z,
  installedEngines: O = [],
  loadingEngines: G = !1,
  engineModels: X = [],
  loadingModels: me = !1,
  selectedAgentId: te = null,
  selectedModelId: fe = null,
  selectedEffort: de = null,
  onSelectEngine: Ie,
  onSelectModel: pt,
  onSelectEffort: B,
  memberSessions: V = [],
  activeSessionId: he = null,
  loadingSessions: $t = !1,
  onOpenSessionsPopover: Ut,
  onSelectSession: Dt,
  onCreateNewSession: aa,
  onRenameSession: at,
  mentionOnlyMode: ft = !1,
  onToggleMentionOnlyMode: Rt,
  onSteerNowMessage: Te,
  onResolveRuntimeApproval: Fe,
  onRecoverFailedMessage: we,
  onOpenRoleSoulEditor: Xe,
  queuedFollowUps: Oe = [],
  nativeFollowUp: Le = !1,
  canRetryOrcaReply: Ge,
  onRetryOrcaReply: Ce,
  canUndoChatActions: bt,
  onUndoChatActions: Bt,
  onAdoptChatActions: jt,
  onConfirmChatMedia: Ft,
  teamLiveStatus: Ae = [],
  initialTeamMenuOpen: gt = !1,
  initialMoreMenuOpen: It = !1,
  initialMembersPopoverOpen: _e = !1,
  onSetDefaultResponderBotId: ct,
  onOpenManageBotsDrawer: nt,
  onOpenImportOrcaGroupWizard: Be,
  onOpenCreateTeamTemplateWizard: ze,
  onRetryOrcaDispatch: oe,
  onPickAttachments: le,
  onDropAttachments: Tt,
  onSendRoomMessage: ve,
  onInterruptTurn: pe,
  onQueueFollowUp: Y,
  onRunFourBotDemo: Je,
  onSendInstruction: ue,
  onAcceptPatch: ja,
  onRetryPatch: _t,
  onRejectPatch: vt,
  onToggleComparePatch: xt,
  onPromoteTakeProposal: He,
  onChangePermissionMode: st,
  onUpdateBudgetCap: Ye,
  onSelectNeedsMeOption: We,
  onFreeformNeedsMeReply: dt,
  onToggleSplitCompareCandidate: Vt,
  onToggleAutoApprovePolicy: At,
  onRollbackConflictAudit: Pt,
  shotRoutingPreview: it = null,
  onOpenModelSettings: ut,
  defaultAestheticScopeTag: Pe,
  onLoadContactSheetPreview: Ee,
  onSubmitTasteCorrection: Kt,
  onDirectExportFromAesthetic: qt
}) {
  const [yt, g] = d.useState(""), [R, Q] = d.useState(gt), [ie, ge] = d.useState(It), [ke, Ze] = d.useState(
    _e
  ), [Me, mt] = d.useState(P), [Qe, Nt] = d.useState(!1), [Ue, Ot] = d.useState(!1), [kt, Xt] = d.useState(!1), [c, k] = d.useState(!1), [w, j] = d.useState({}), [F, H] = d.useState([]), [z, T] = d.useState(null), [se, ye] = d.useState(!1), [Ve, wt] = d.useState(!1), [Et, $e] = d.useState(!1), [Se, je] = d.useState(null), [Ne, M] = d.useState(), [$, xe] = d.useState(-1), [et, Lt] = d.useState([]), tt = d.useRef(), [rt, ht] = d.useState({}), zt = d.useRef(null), Ia = d.useRef(null), Ta = d.useRef(null), _a = d.useRef(null), Gt = d.useRef(!0), na = d.useRef(0), Ea = ne.some((r) => r.turnTrace?.state === "working"), [Is, fn] = d.useState(Date.now), Ct = d.useRef(null), bn = d.useRef(null), gn = Xs(u);
  d.useEffect(() => {
    const r = _a.current;
    r && Gt.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [ne]), d.useEffect(() => {
    const r = _a.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Gt.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), d.useEffect(() => {
    if (!Ea) return;
    fn(Date.now());
    const r = setInterval(() => fn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Ea]);
  const Ba = A?.filter((r) => r.origin === "orca_real_bot") ?? [], sa = q === "orca_linked_group" ? Ba.filter(Rn) : [], ia = sa.length > 0 ? sa : Gs(D), vn = Ne?.query ?? "", xn = sa.filter(({ displayName: r }) => r.toLowerCase().includes(vn)), yn = /* @__PURE__ */ new Set([...et, ...[...ne].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), Nn = [
    ...Js.some((r) => r.includes(vn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(yn).flatMap((r) => xn.filter(({ botId: x }) => x === r))
  ], kn = xn.filter(({ botId: r }) => !yn.has(r)), ra = [...Nn, ...kn], fa = !!(Ne && ra.length);
  d.useEffect(() => {
    if (tt.current === void 0 || !Ct.current) return;
    const r = tt.current;
    tt.current = void 0, Ct.current.focus(), Ct.current.setSelectionRange(r, r);
  }, [yt]);
  const ba = sa.filter((r) => !r.paused).length, oa = sa.length > 0 ? "orca_linked_group" : "local_builtin_studio", wn = oa === "local_builtin_studio" && Ba.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Ba.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: Be, children: "导入已有团队" })
  ] }), ga = ia.find((r) => r.botId === D) ?? ia[0] ?? null, va = re ?? Ys({
    roomMode: oa,
    orcaConnected: C,
    linkedBotCount: ba
  }), la = [...ne].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Jt = () => {
    Q(!1), ge(!1), Ze(!1);
  }, De = () => {
    M(void 0), wt(!1), $e(!1), mt(!1), Nt(!1), Ot(!1), Xt(!1), k(!1);
  }, Cn = R || ie || ke || fa || Ve || Et || Me || Qe || Ue || kt || c;
  d.useEffect(() => {
    if (!Cn) return;
    const r = (I) => {
      I.key === "Escape" && (Jt(), De());
    }, x = (I) => {
      const ae = I.target;
      if (ae instanceof Node) {
        if (!zt.current?.contains(ae)) {
          Jt(), De();
          return;
        }
        Ia.current?.contains(ae) || Jt(), Ta.current?.contains(ae) || De();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [Cn]);
  const Ts = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, za = (r, x) => {
    const I = r.slice(0, x), ae = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(I), be = ae?.[1]?.toLowerCase();
    if (be === void 0 || be.includes(" ") && !sa.some(({ displayName: Fa }) => Fa.toLowerCase().startsWith(be))) {
      M(void 0);
      return;
    }
    const Re = x - (ae?.[1]?.length ?? 0) - 1, Mt = r[Re - 1];
    if (Mt && /[._%+@-]/.test(Mt)) {
      M(void 0);
      return;
    }
    Ne?.start === Re && Ne.end === x && Ne.query === be || (M({ start: Re, end: x, query: be }), xe(-1), $e(!1), mt(!1));
  }, _s = (r, x) => {
    g(r), r.startsWith("/") ? (wt(!0), M(void 0), $e(!1), mt(!1)) : (wt(!1), za(r, x));
  }, Ha = async (r) => {
    T(null);
    try {
      const x = await r();
      H((I) => [...new Map(
        [...I, ...x].map((ae) => [ae.filePath, ae])
      ).values()].slice(0, 16));
    } catch (x) {
      T(x instanceof Error ? x.message : String(x));
    }
  }, Mn = (r) => Ha(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ti(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), Es = (r) => {
    r.preventDefault(), ye(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Tt ? Ha(() => Tt(x)) : Mn(x));
  }, $a = (r = "idle") => {
    const x = yt.trim();
    if (!(!x && F.length === 0)) {
      if (r === "steer_now" && Te) {
        Te({
          content: x,
          ...F.length > 0 ? { attachments: F } : {},
          ...Se ? { selectedSkillId: Se } : {}
        }), g(""), H([]), je(null), De(), Ct.current && (Ct.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !Le && Y) {
        Y(x), g(""), je(null), Ct.current && (Ct.current.style.height = "auto");
        return;
      }
      ve ? ve({
        content: x,
        ...F.length > 0 ? { attachments: F } : {},
        ...Se ? { selectedSkillId: Se } : {}
      }) : ue(x), g(""), H([]), je(null), De(), Ct.current && (Ct.current.style.height = "auto");
    }
  }, $s = (r) => {
    r.preventDefault(), $a(la ? "queue" : "idle");
  }, Ds = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (fa) {
        if (r.key === "Escape") {
          r.preventDefault(), M(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ra.length, I = $ < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : ($ + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          xe(I), document.getElementById(`mention-option-${ra[I]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ra[Math.max($, 0)];
          x && Sn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), $a(la ? "queue" : "idle"));
    }
  }, Sn = (r) => {
    if (!Ne) return;
    const x = `@${r.displayName} `, I = yt.slice(Ne.end).replace(/^ +/, "");
    tt.current = Ne.start + x.length, g(yt.slice(0, Ne.start) + x + I), r.botId !== "everyone" && Lt((ae) => [r.botId, ...ae.filter((be) => be !== r.botId)]), M(void 0);
  }, Rs = (r) => {
    ht((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Ht = ga ? ga.displayName : "分镜导演", Wa = O.find((r) => r.agentId === te) ?? O.find((r) => r.isDefault) ?? O[0] ?? null, Yt = X.find((r) => r.modelId === fe) ?? X.find((r) => r.isDefault) ?? X[0] ?? null, Fs = W.find((r) => r.id === U) ?? W[0] ?? { label: "本机" }, Da = V.find((r) => r.sessionId === he) ?? null, Ra = C && O.length > 0, jn = Ra ? [
    Wa?.displayName ?? Wa?.agentId,
    Yt?.label ?? Yt?.modelId,
    Yt && Yt.effortsKnown !== !1 && Yt.efforts.length > 0 ? de ?? Yt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", In = new Map(Ae.map((r) => [r.botId, r])), As = Ae.filter(({ state: r }) => r === "working").length, xa = va.mcpServers[0], Za = K?.trim() || (t === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ya = oa === "orca_linked_group" ? `${ba} 位真实 Bot 已连接 · ${As} 位工作中 · 默认负责人：${Ht}` : `本地协作模式 · 默认负责人：${Ht}（连接 Orca 后可切换真实团队）`, Ps = new Set(_), Na = [...y].reverse().find((r) => !Ps.has(r.auditId)), Os = s.length > 0 || i.length > 0, Tn = ne.length > 0 || m.length > 0 || !!(it && it.length > 0) || !!(Na && Pt), Ls = `$${gn.toFixed(2)}/$${Ar(
    f.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ e.jsxs(
    "aside",
    {
      ref: zt,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": oa,
      children: [
        /* @__PURE__ */ e.jsxs(
          "header",
          {
            ref: Ia,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ e.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${ba > 0 && C ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": ba > 0 && C ? "green" : "muted",
                    title: L ? `${L} · ${ya}` : ya,
                    "aria-label": L ? `${L} · ${ya}` : ya
                  }
                ),
                /* @__PURE__ */ e.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": L ? !0 : void 0, title: L ?? Za, children: L ? `Orca Group · ${L}` : Za }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": ke,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Ht}）`,
                    onClick: () => {
                      const r = !ke;
                      Jt(), Ze(r);
                    },
                    children: [
                      oa === "local_builtin_studio" ? "内置预览 · " : "",
                      ia.length,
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
                    className: `ovs-header-icon-btn ${R ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": R,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !R;
                      Jt(), Q(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${ie ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": ie,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !ie;
                      Jt(), ge(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              ke && /* @__PURE__ */ e.jsxs(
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
                        Ht,
                        "）"
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { className: "ovs-header-popover-sub", children: oa === "orca_linked_group" ? `${ba} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    ia.map((r) => {
                      const x = r.botId === ga?.botId, I = C && r.origin === "orca_real_bot" && Rn(r) && !r.paused, ae = In.get(r.botId), be = ae?.state === "waiting" ? "dot-warn" : ae?.state === "offline" ? "dot-muted" : I ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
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
                                  className: `aio-status-dot ${be}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ e.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : ae ? ss[ae.state] : I ? "在线" : "待命"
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
                                  ct?.(r.botId), Ze(!1);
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
              R && /* @__PURE__ */ e.jsxs(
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
                          Q(!1), Be?.();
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
                          Q(!1), ze?.();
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
                          Q(!1), nt?.();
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
                          Q(!1), Xe(ga?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    xa && /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xa.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { children: xa.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              ie && /* @__PURE__ */ e.jsxs(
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
                          ge(!1), Je("brand-15s-flagship");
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
                          ge(!1), Je("tech-unboxing-15s");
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
                          ge(!1), Je("mood-color-demo");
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
                          ge(!1), De(), mt((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          Ls,
                          "）"
                        ]
                      }
                    ),
                    ut && /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          ge(!1), ut();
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
        Ae.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ia.map(({ botId: r, displayName: x }) => {
          const I = In.get(r);
          return I && /* @__PURE__ */ e.jsxs("div", { "data-state": I.state, "data-active-chat-id": I.activeChatId, title: I.lastActivityAtIso, children: [
            /* @__PURE__ */ e.jsxs("strong", { children: [
              x,
              " · ",
              ss[I.state]
            ] }),
            I.activeSummary && /* @__PURE__ */ e.jsx("small", { children: I.activeSummary })
          ] }, r);
        }) }),
        wn,
        /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: "ovs-chat-stream",
            "data-testid": "collab-room-messages",
            ref: _a,
            onScroll: ({ currentTarget: r }) => {
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? Gt.current = !0 : r.scrollTop < na.current && (Gt.current = !1), na.current = r.scrollTop;
            },
            onClick: Jt,
            children: [
              L && /* @__PURE__ */ e.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: t === "zh-CN" ? `已接入 Orca 协作群「${L}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${L}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              S && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: S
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
              !Tn && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ e.jsx("strong", { className: "ovs-chat-empty-title", children: t === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ e.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                wn,
                /* @__PURE__ */ e.jsx("div", { className: "ovs-chat-empty-chips", children: Dr.map((r) => /* @__PURE__ */ e.jsx(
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
                const x = r.turnTrace, I = x?.actionExecution, ae = E?.[r.messageId], be = !!rt[r.messageId], Re = x?.state === "working", Mt = x?.activitySteps?.length ? x.activitySteps : x ? Tr(x) : [], Fa = [...Mt].reverse().find((J) => J.kind === "tool" && J.state === "running"), _n = [...Mt].reverse().find((J) => J.kind === "assistant_note"), Ua = Re && x.agentStatusDetail === "waiting_approval", Va = _r(x?.startedAtMs, Re ? Math.max(Is, x.startedAtMs ?? 0) : x?.completedAtMs), Bs = Ua ? "等待确认中" : Fa ? `正在执行：${Fa.label}` : "思考中", zs = !Re || r.content !== _n?.label && r.content !== _n?.detail && !(x.orcaChatId && Mt.length && r.content.startsWith("已发送给「"));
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
                            children: Rr[x.state]
                          }
                        )
                      ] }),
                      Re && /* @__PURE__ */ e.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ e.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Bs,
                        Mt.length > 0 && ` · ${Mt.length} 步`,
                        Va !== void 0 && ` · ${Va}s`
                      ] }),
                      Mt.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !Re && /* @__PURE__ */ e.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": be,
                            onClick: () => Rs(r.messageId),
                            children: [
                              /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: be ? "▾" : "▸" }),
                              /* @__PURE__ */ e.jsx("span", { children: $r(Mt, Va) })
                            ]
                          }
                        ),
                        (Re || be) && /* @__PURE__ */ e.jsx(Er, { messageId: r.messageId, steps: Mt, live: Re })
                      ] }),
                      zs && (r.senderType === "bot" && (x?.state === "done" || !x) ? di(r.content).map((J, ot) => {
                        if (J.kind === "treatment") {
                          const ca = (da) => {
                            ve ? ve({ content: da }) : ue(da);
                          };
                          return /* @__PURE__ */ e.jsx(
                            Ir,
                            {
                              data: J.data,
                              onStartShoot: (da) => ca(`按视觉方案「${da.title}」立即按此开拍执行`),
                              onSwitchLook: (da) => ca(`保留「${da.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${ot}`
                          );
                        }
                        return J.kind === "aesthetic-report" ? /* @__PURE__ */ e.jsx(
                          jr,
                          {
                            data: J.data,
                            defaultScopeTag: Pe,
                            onLoadContactSheetPreview: Ee,
                            onSubmitTasteCorrection: Kt,
                            onDirectExport: qt
                          },
                          `${r.messageId}_r_${ot}`
                        ) : /* @__PURE__ */ e.jsx(Sr, { text: J.text }, `${r.messageId}_m_${ot}`);
                      }) : /* @__PURE__ */ e.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      I && /* @__PURE__ */ e.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ e.jsx("span", { children: I.summaryZh }),
                        I.status === "applied" && bt?.(I.batchKey) && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => Bt?.(r.messageId), children: "撤销" }),
                        I.pendingActions?.some((J) => J.type !== "propose_ai_generation") && /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => jt?.(r.messageId), children: "采纳到时间轴" }),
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
                            onSubmit: (ot) => {
                              ot.preventDefault(), Ft?.(r.messageId, J.requestId, new FormData(ot.currentTarget).has("directory"));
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
                        I.pendingActions?.map((J, ot) => J.type === "propose_ai_generation" && /* @__PURE__ */ e.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          J.prompt
                        ] }, ot))
                      ] }),
                      r.senderType === "system" && r.content === ei && /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: Be,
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
                                value: w[r.messageId] ?? "",
                                onChange: (J) => {
                                  const ot = J.target.value;
                                  j((ca) => ({ ...ca, [r.messageId]: ot }));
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
                                  const J = r.orcaChatId ?? x?.orcaChatId ?? "", ot = (w[r.messageId] ?? "").trim() || "同意继续";
                                  Fe && J ? Fe({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? U,
                                    sessionId: J,
                                    replyText: ot
                                  }) : ve && ve({ content: ot }), j((ca) => ({ ...ca, [r.messageId]: "" }));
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
                            onClick: () => Ce?.(r.messageId),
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
                                we ? we(r, { kind: "retry", labelZh: "一键重试投递" }) : oe?.(r);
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
                                we ? we(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : oe?.(r);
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
                                we ? we(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (De(), Xt(!0));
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
                          onClick: () => pe?.(r.messageId),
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
                                children: I ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((ae) => Oa(ae)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                  wr,
                  {
                    locale: t,
                    card: r,
                    activePlan: I,
                    conflictSession: x,
                    autoApprovePolicy: N,
                    conflictAuditLog: y,
                    rolledBackAuditIds: _,
                    activeCompareCandidateId: l,
                    onSelectOption: (ae, be, Re) => We?.(ae, be, Re),
                    onFreeformReply: (ae, be) => dt?.(ae, be),
                    onToggleSplitComparePatch: Vt,
                    onToggleAutoApprovePolicy: At,
                    onRollbackConflictAudit: Pt
                  },
                  r.decisionId
                );
              }) }),
              Na && Pt && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      Na.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      Na.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => Pt(Na.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              Tn && Os && /* @__PURE__ */ e.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ e.jsx("h3", { children: t === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ e.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = Fr(r.authorBotId), I = o === r.patchId;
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
                                onClick: () => ja(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => xt(r.patchId),
                                children: I ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => _t(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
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
                  i.slice(0, 3).map((r) => /* @__PURE__ */ e.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${r.takeId}`,
                      style: {
                        borderLeftColor: ta["director-bot"].colorHex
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
                              children: ta["director-bot"].displayNameZh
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
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            ref: Ta,
            className: `ovs-composer-dock${se ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: $s,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), ye(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && ye(!1);
            },
            onDrop: Es,
            children: [
              /* @__PURE__ */ e.jsx(
                ui,
                {
                  open: Me,
                  locale: t,
                  permissionMode: v,
                  budgetGuard: f,
                  projectSpentUsd: gn,
                  costLedger: u,
                  onChangePermissionMode: st,
                  onUpdateBudgetCap: Ye,
                  onOpenModelSettings: ut
                }
              ),
              /* @__PURE__ */ e.jsx(
                mi,
                {
                  open: Qe,
                  locale: t,
                  onPickAttachment: () => {
                    De(), le ? Ha(le) : bn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = Ct.current;
                    if (De(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: I } = r, ae = yt.slice(0, x), be = ae + (ae && !/[\s\p{P}]$/u.test(ae) ? " @" : "@"), Re = be + yt.slice(I);
                    tt.current = be.length, g(Re), za(Re, be.length);
                  },
                  onTriggerSlash: () => {
                    De(), wt(!0);
                  },
                  onTriggerSkills: () => {
                    De(), $e(!0);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                hi,
                {
                  open: Ue,
                  locale: t,
                  members: ia,
                  defaultResponderBotId: ga?.botId ?? null,
                  mentionOnly: ft,
                  onSelectResponder: (r) => {
                    Rt?.(!1), ct?.(r), Ot(!1);
                  },
                  onSelectMentionOnly: () => {
                    Rt?.(!0), Ot(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                pi,
                {
                  open: kt,
                  locale: t,
                  orcaConnected: C,
                  loadingEngines: G,
                  loadingModels: me,
                  engines: O,
                  models: X,
                  selectedAgentId: Wa?.agentId ?? null,
                  selectedModelId: Yt?.modelId ?? null,
                  selectedEffort: de,
                  hasActiveSession: !!(he || ne.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => Ie?.(r),
                  onSelectModel: (r, x) => {
                    pt?.(r, x), Xt(!1);
                  },
                  onSelectEffort: (r) => {
                    B?.(r), Xt(!1);
                  }
                }
              ),
              /* @__PURE__ */ e.jsx(
                fi,
                {
                  open: c,
                  locale: t,
                  memberName: Ht,
                  environments: W,
                  activeEnvironmentId: U,
                  sessions: V,
                  activeSessionId: he,
                  loading: $t,
                  onClose: () => k(!1),
                  onSelectEnvironment: Z,
                  onSelectSession: (r) => {
                    Dt?.(r), k(!1);
                  },
                  onCreateNewSession: () => {
                    aa?.(), k(!1);
                  },
                  onRenameSession: (r, x) => at?.(r, x)
                }
              ),
              !le && /* @__PURE__ */ e.jsx(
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
              z && /* @__PURE__ */ e.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                z
              ] }),
              fa && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", Nn], ["BOTS", kn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ e.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map((I, ae) => /* @__PURE__ */ e.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${I.botId}`,
                        "data-testid": `mention-option-${I.botId}`,
                        "aria-selected": ra[Math.max($, 0)]?.botId === I.botId,
                        onMouseDown: (be) => be.preventDefault(),
                        onClick: () => Sn(I),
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
              Ve && /* @__PURE__ */ e.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: va.slashCommands.map((r) => /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${r.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${r.command.slice(1)}`,
                      disabled: !r.available,
                      onClick: () => {
                        g(`${r.command} `), wt(!1);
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
              Et && (() => {
                const r = va.installedSkills.filter(
                  (I) => I.category !== "director" && !Fn(I.skillId)
                ), x = va.installedSkills.filter(
                  (I) => I.category === "director" || Fn(I.skillId)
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
                                  g(I.triggerPromptZh), je(null), $e(!1);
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
                                  g(I.triggerPromptZh), je(I.skillId), $e(!1);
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
                Se && (() => {
                  const r = va.installedSkills.find(
                    (x) => x.skillId === Se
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
                              r?.labelZh ?? Se
                            ] }),
                            /* @__PURE__ */ e.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => je(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                F.length > 0 && /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: F.map((r) => /* @__PURE__ */ e.jsxs(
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
                              onClick: () => H(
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
                Oe.length > 0 && /* @__PURE__ */ e.jsxs(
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
                /* @__PURE__ */ e.jsx(
                  "textarea",
                  {
                    ref: Ct,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Ht}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: t === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: yt,
                    "aria-autocomplete": "list",
                    "aria-controls": fa ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": fa && $ >= 0 ? `mention-option-${ra[$]?.botId}` : void 0,
                    onChange: (r) => {
                      _s(r.target.value, r.target.selectionStart), Ts(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? za(x.value, x.selectionStart) : M(void 0);
                    },
                    onKeyDown: Ds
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
                            className: `ovs-composer-icon-btn ${Qe ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": Qe,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !Qe;
                              De(), Nt(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${Ue ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": t === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": Ue,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !Ue;
                              De(), Ot(r);
                            },
                            children: t === "zh-CN" ? `回复：${ft ? "仅 @" : Ht} ▾` : `Replies: ${ft ? "Mentions" : Ht} ▾`
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-icon-btn ${Me ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": v,
                            "aria-label": "执行护栏与预算",
                            "aria-expanded": Me,
                            title: "执行护栏与预算",
                            onClick: () => {
                              const r = !Me;
                              De(), mt(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${kt ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Ra,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": kt,
                            title: jn,
                            onClick: () => {
                              if (!Ra) return;
                              const r = !kt;
                              De(), Xt(r);
                            },
                            children: [
                              jn,
                              Ra ? " ▾" : ""
                            ]
                          }
                        ),
                        la ? /* @__PURE__ */ e.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!la.turnTrace?.workerLinks?.length || !la.turnTrace?.orcaChatId) && /* @__PURE__ */ e.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => pe?.(la.messageId),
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
                              onClick: () => $a("queue"),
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
                              onClick: () => $a("steer_now"),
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
                        "aria-expanded": c,
                        onClick: () => {
                          const r = !c;
                          De(), r && Ut?.(), k(r);
                        },
                        children: [
                          "🖥 ",
                          Fs.label,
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
                        "aria-expanded": c,
                        onClick: () => {
                          const r = !c;
                          De(), r && Ut?.(), k(r);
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
                        title: Da ? Da.title : ya,
                        children: [
                          /* @__PURE__ */ e.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${xa?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ e.jsx("span", { className: "ovs-footer-status-text", children: Da ? Da.title : xa?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Pr(t) {
  return !!(t && t.mediaRef.kind !== "audio" && t.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(t.mediaRef.uri));
}
function is(t, n, a, s, i, o, l, h, v) {
  const f = Pr(t) ? t.mediaRef.uri : void 0, u = t?.mediaRef.kind === "image", p = f ? l?.[f] : void 0, [m, b] = d.useState(), N = p ?? (m?.uri === f && m?.projectFilePath === v ? m?.url : void 0), [y, _] = d.useState(), P = d.useRef(null), K = t ? ce(t.sourceRange.startTime) + Math.min(Math.max(0, ce(t.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, q = d.useRef({ sourceTime: K, playing: a, muted: s });
  return q.current = { sourceTime: K, playing: a, muted: s }, d.useEffect(() => {
    if (!f || p || !h) return;
    let L = !0;
    return h(f).then((C) => {
      L && b({ uri: f, url: C, projectFilePath: v });
    }).catch(() => {
    }), () => {
      L = !1;
    };
  }, [f, p, h, v]), d.useEffect(() => {
    if (!N || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(N)) return;
    const L = document.createElement("canvas");
    L.width = i, L.height = o;
    const C = L.getContext("2d", { willReadFrequently: !0 });
    if (!C) return;
    const A = (E, ee, W) => {
      if (!ee || !W) return;
      const U = Math.min(i / ee, o / W);
      C.fillStyle = "#000", C.fillRect(0, 0, i, o), C.drawImage(E, (i - ee * U) / 2, (o - W * U) / 2, ee * U, W * U), _({ url: N, frame: C.getImageData(0, 0, i, o) });
    };
    if (u) {
      const E = new Image();
      return E.crossOrigin = "anonymous", E.onload = () => A(E, E.naturalWidth, E.naturalHeight), E.src = N, () => {
        E.onload = null, E.removeAttribute("src");
      };
    }
    const D = document.createElement("video");
    P.current = D, D.playsInline = !0, D.crossOrigin = "anonymous", D.preload = "auto";
    let ne;
    const re = () => {
      !D.seeking && D.readyState >= 2 && A(D, D.videoWidth, D.videoHeight);
    }, S = () => {
      P.current === D && (re(), ne = D.requestVideoFrameCallback(S));
    };
    return D.onloadedmetadata = () => rs(D, q.current, !0), D.onloadeddata = re, D.onseeked = re, D.requestVideoFrameCallback ? ne = D.requestVideoFrameCallback(S) : D.ontimeupdate = re, D.src = N, () => {
      P.current = null, ne !== void 0 && D.cancelVideoFrameCallback(ne), D.pause(), D.onloadedmetadata = D.onloadeddata = D.onseeked = D.ontimeupdate = null, D.removeAttribute("src"), D.load();
    };
  }, [N, u, i, o]), d.useEffect(() => {
    P.current && rs(P.current, q.current);
  }, [N, t?.id, K, a, s]), y?.url === N ? y?.frame : void 0;
}
function rs(t, { sourceTime: n, playing: a, muted: s }, i = !1) {
  if (t.muted = s, a || t.pause(), !t.readyState) return;
  const o = Math.min(n, Math.max(0, t.duration - 1e-3));
  Number.isFinite(o) && Math.abs(t.currentTime - o) > (a && !i ? 0.15 : 2e-3) && (t.currentTime = o), a && t.paused && t.play().catch(() => {
  });
}
const hn = 0.25, pn = 4, tn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], os = [0.5, 1, 1.5, 2, 3], Ke = 480, qe = 270;
function ls(t) {
  if (!Number.isFinite(t)) return 1;
  const n = Math.max(hn, Math.min(pn, t));
  return Math.round(n * 100) / 100;
}
function cs(t, n) {
  if (n === "in")
    return tn.find((s) => s > t + 1e-4) ?? pn;
  for (let a = tn.length - 1; a >= 0; a -= 1) {
    const s = tn[a];
    if (s < t - 1e-4)
      return s;
  }
  return hn;
}
function Or(t) {
  switch (t) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function Lr(t, n) {
  const a = Pa(t.rate), s = Pa(n);
  return a.num === s.num && a.den === s.den ? t.value : ms(t, n, "nearest").value;
}
function Br(t, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, Lr(n, s));
  return si(t, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function zr(t, n, a) {
  const s = Math.max(0, ce(a));
  let i = null;
  for (const b of t.tracks)
    if (!(b.kind !== "video" || !Zt(b))) {
      for (const N of b.clips) {
        if (!N.enabled) continue;
        const y = ce(N.timelineStart), _ = y + Math.max(0.04, ce(N.sourceRange.duration));
        if (s >= y - 1e-4 && s <= _ + 1e-4) {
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
  const v = t.tracks.find(
    (b) => b.clips.some((N) => N.id === i.id)
  ), f = v ? [...v.clips].sort(
    (b, N) => ce(b.timelineStart) - ce(N.timelineStart)
  ) : [], u = f.findIndex((b) => b.id === i.id), p = u > 0 ? f[u - 1] ?? null : null, m = u >= 0 && u < f.length - 1 ? f[u + 1] ?? null : null;
  if (i.transitionIn) {
    const b = i.transitionIn, N = Math.max(0.04, Math.min(b.durationSec, l * 0.5)), y = s - o;
    if (y >= -1e-4 && y <= N + 1e-4) {
      const _ = Math.max(0.02, Math.min(0.98, y / N)), P = An(b.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: b,
        progress: _,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: _,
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
      const _ = Math.max(0.02, Math.min(0.98, (s - y) / N)), P = An(b.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: b,
        progress: _,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: b.presetId,
          progress: _,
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
function ds(t) {
  const n = t?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = ki.safeParse(a.templateId);
  if (!s.success) return null;
  const i = wi(s.data), o = Ci.safeParse({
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
function Hr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  let o = null, l = null;
  for (const f of t.tracks)
    if (!(f.kind !== "video" || !Zt(f))) {
      for (const u of f.clips) {
        if (!u.enabled) continue;
        const p = ce(u.timelineStart), m = Math.max(0.04, ce(u.sourceRange.duration)), b = p + m;
        if (i >= p - 1e-4 && i <= b + 1e-4) {
          const N = ds(u);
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
  const h = ds(n);
  if (!n || !h)
    return null;
  const v = Math.min(
    h.params.durationSec,
    Math.max(0.35, h.params.durationSec * 0.35)
  );
  return {
    ...h,
    clipId: n.id,
    mode: "audition",
    localTimeSec: v
  };
}
function us(t) {
  const n = t?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = ii.safeParse(a.templateId);
  if (!s.success) return null;
  const i = Ti(s.data), o = ri.safeParse({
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
function Wr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.mathExplainer) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = Pn(h.mathExplainer.templateId);
          return {
            clipId: h.id,
            scene: h.mathExplainer,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              h.mathExplainer.durationSec,
              Math.max(0, i - v)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = Pn(n.mathExplainer.templateId);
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
function Zr(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled || !h.motion3D) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = Bn(h.motion3D.presetId);
          return {
            clipId: h.id,
            scene: h.motion3D,
            titleZh: u.title,
            titleEn: u.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(h.motion3D.durationSec, Math.max(0, i - v))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = Bn(n.motion3D.presetId);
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
function Ur(t, n, a, s) {
  const i = Math.max(0, ce(a));
  for (const l of t.tracks)
    if (!(l.kind !== "video" || !Zt(l)))
      for (const h of l.clips) {
        if (!h.enabled) continue;
        const v = ce(h.timelineStart), f = Math.max(0.04, ce(h.sourceRange.duration));
        if (i >= v - 1e-4 && i <= v + f + 1e-4) {
          const u = us(h);
          if (u)
            return {
              clipId: h.id,
              ...u,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(u.params.durationSec, Math.max(0, i - v))
            };
        }
      }
  if (s) return null;
  const o = us(n);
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
function ho({
  locale: t,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: l,
  resolveMediaPlaybackUrl: h,
  projectFilePath: v,
  luts: f,
  playhead: u,
  isPlaying: p,
  canUndo: m,
  canRedo: b,
  cursorsHidden: N,
  splitCompareOpen: y,
  splitPositionPct: _,
  comparePatch: P,
  isExpanded: K = !1,
  onToggleExpand: q,
  onImportMedia: L,
  onOpenProject: C,
  onGenerateFirstShot: A,
  onTogglePlay: D,
  onUndo: ne,
  onRedo: re,
  onToggleCursorsHidden: S,
  onToggleSplitCompare: E,
  onChangeSplitPosition: ee
}) {
  const W = s?.enabled && !a.tracks.some((g) => !Zt(g) && g.clips.some((R) => R.id === s.id)) ? s : null, [U, Z] = d.useState("16:9"), [O, G] = d.useState(!1), [X, me] = d.useState("fit"), [te, fe] = d.useState(1), [de, Ie] = d.useState({
    x: 0,
    y: 0
  }), [pt, B] = d.useState(!1), [V, he] = d.useState({ width: 0, height: 0 }), $t = d.useRef(null), Ut = d.useRef(null), Dt = d.useRef(null), aa = d.useRef(null), at = d.useRef(null), ft = d.useRef(null), Rt = d.useRef(null), Te = d.useRef(null), Fe = d.useRef(null), we = d.useRef(null), [Xe, Oe] = d.useState(!1);
  d.useEffect(() => {
    const g = $t.current;
    if (!g) return;
    (() => {
      const ie = g.getBoundingClientRect();
      if (ie.width > 0 && ie.height > 0) {
        const ge = Math.floor(ie.width), ke = Math.floor(ie.height);
        he(
          (Ze) => Ze.width === ge && Ze.height === ke ? Ze : { width: ge, height: ke }
        );
      }
    })();
    let Q = null;
    return typeof ResizeObserver < "u" && (Q = new ResizeObserver((ie) => {
      const ge = ie[0];
      if (!ge) return;
      const ke = Math.floor(ge.contentRect.width), Ze = Math.floor(ge.contentRect.height);
      ke > 0 && Ze > 0 && he(
        (Me) => Me.width === ke && Me.height === Ze ? Me : { width: ke, height: Ze }
      );
    }), Q.observe(g)), () => {
      Q?.disconnect();
    };
  }, []);
  const Le = d.useMemo(() => {
    if (V.width <= 0 || V.height <= 0) return null;
    const g = Or(U), R = Math.max(1, V.width - 4), Q = Math.max(1, V.height - 4), ie = Math.max(1, Math.floor(Math.min(R, Q * g))), ge = Math.max(1, Math.floor(ie / g));
    return { width: ie, height: ge };
  }, [V.width, V.height, U]), Ge = X === "fit" ? 1 : te, Ce = X === "custom" && te > 1, bt = d.useMemo(() => {
    if (!Ce) return { maxX: 0, maxY: 0 };
    const g = Le?.width ?? Ke, R = Le?.height ?? qe, Q = V.width > 0 ? V.width : g, ie = V.height > 0 ? V.height : R;
    return {
      maxX: Math.max(0, Math.round((g * te - Q) / 2)),
      maxY: Math.max(0, Math.round((R * te - ie) / 2))
    };
  }, [Ce, Le, V.width, V.height, te]), Bt = d.useCallback(
    (g, R) => ({
      x: Math.max(-bt.maxX, Math.min(bt.maxX, Math.round(g))),
      y: Math.max(-bt.maxY, Math.min(bt.maxY, Math.round(R)))
    }),
    [bt.maxX, bt.maxY]
  ), jt = d.useMemo(
    () => Ce ? Bt(de.x, de.y) : { x: 0, y: 0 },
    [Ce, Bt, de.x, de.y]
  ), Ft = d.useCallback(() => {
    me("fit"), fe(1), Ie({ x: 0, y: 0 });
  }, []), Ae = d.useCallback((g) => {
    const R = ls(g);
    me("custom"), fe(R), R <= 1 && Ie({ x: 0, y: 0 });
  }, []);
  d.useEffect(() => {
    const g = $t.current;
    if (!g) return;
    const R = (Q) => {
      if (!(Q.ctrlKey || Q.metaKey)) return;
      Q.preventDefault();
      const ie = Q.deltaY < 0 ? 1.2 : 1 / 1.2;
      me("custom"), fe((ge) => {
        const ke = ls(ge * ie);
        return ke <= 1 && Ie({ x: 0, y: 0 }), ke;
      });
    };
    return g.addEventListener("wheel", R, { passive: !1 }), () => {
      g.removeEventListener("wheel", R);
    };
  }, []), d.useEffect(() => () => {
    Te.current?.(), Te.current = null;
  }, []);
  const gt = d.useMemo(() => La(f), [f]), It = d.useMemo(
    () => Br(
      a.tracks,
      u,
      a.settings.fps
    ),
    [a.tracks, u, a.settings.fps]
  ), _e = d.useMemo(
    () => zr(a, W, u),
    [a, W, u]
  ), ct = Math.max(2, It.reduce((g, R) => g + R.text.split(/\r?\n/).length, 0)), nt = ce(u), Be = (g) => g ? a.tracks.filter(Zt).flatMap((R) => R.clips).find((R) => R.id === g && R.enabled) : void 0, ze = a.tracks.filter((g) => g.kind === "video" && Zt(g)).reverse().flatMap((g) => g.clips).find((g) => {
    const R = nt - ce(g.timelineStart);
    return ai(g) && R >= 0 && R < ce(g.sourceRange.duration);
  }), oe = i && !p ? W : ze, le = !!oe, Tt = _e?.blendOptions, ve = oe && (oe.id === Tt?.fromSeed || oe.id === Tt?.toSeed) ? Tt : void 0, pe = ve ? Be(oe?.id === ve.fromSeed ? ve.toSeed : ve.fromSeed) : void 0, Y = is(
    oe,
    oe ? nt - ce(oe.timelineStart) : 0,
    p,
    !1,
    Ke,
    qe,
    l,
    h,
    v
  ), Je = _e?.transition.durationSec ?? 0, ue = pe ? ce(pe.sourceRange.duration) : 0, ja = (pe?.id === ve?.fromSeed ? ue - Je : 0) + Je * (ve?.progress ?? 0), _t = is(
    pe?.id !== oe?.id ? pe : null,
    ja,
    !1,
    !0,
    Ke,
    qe,
    l,
    h,
    v
  ), vt = d.useMemo(() => ({
    ...oe ? { [oe.id]: Y ?? nn(oe, Ke, qe) } : {},
    ...pe ? { [pe.id]: _t ?? nn(pe, Ke, qe) } : {}
  }), [oe, Y, pe, _t]), xt = !!(ps(oe?.id, vt, ve) || oe?.metadata?.storyboard === !0), He = d.useMemo(
    () => Hr(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), st = d.useMemo(
    () => Zr(a, W, u, p),
    [a, W, u, p]
  ), Ye = d.useMemo(
    () => Wr(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), We = d.useMemo(
    () => Ur(
      a,
      W,
      u,
      p
    ),
    [a, W, u, p]
  ), dt = d.useMemo(() => {
    if (!y || !o)
      return null;
    const g = P ?? {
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
      const R = ni(a, {
        ...g,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: R.nodeGraphs.find((ie) => ie.id === o.id) ?? R.nodeGraphs[0] ?? o,
        luts: La(R.luts),
        label: g.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: gt,
        label: g.summaryZh ?? "Bot 新方案"
      };
    }
  }, [y, o, P, a, gt]);
  d.useEffect(() => {
    let g = !1;
    const R = Hn(), Q = Hn();
    return ft.current = R, Rt.current = Q, Promise.all([
      R.initialize(Dt.current),
      Q.initialize(at.current)
    ]).then(() => {
      g || Oe(!0);
    }), () => {
      g = !0, R.dispose(), Q.dispose(), ft.current = null, Rt.current = null;
    };
  }, []), d.useEffect(() => {
    const g = a.nodeGraphs.find((Q) => Q.id === oe?.nodeGraphId) ?? o;
    !Xe || !g || !xt || !zn(g)?.ok || (Wn({
      graph: g,
      luts: gt,
      activeClip: oe ?? null,
      width: Ke,
      height: qe,
      renderer: ft.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: vt
    }), y && dt && at.current && (Rt.current?.attachFallbackCanvas(at.current), zn(dt.graph)?.ok && Wn({
      graph: dt.graph,
      luts: dt.luts,
      activeClip: oe ?? null,
      width: Ke,
      height: qe,
      renderer: Rt.current ?? void 0,
      transitionBlend: ve,
      decodedFrames: vt
    })));
  }, [
    Xe,
    xt,
    o,
    gt,
    oe,
    a.nodeGraphs,
    vt,
    u,
    y,
    dt,
    ve
  ]), d.useEffect(() => {
    const g = aa.current;
    if (!g) return;
    const R = g.getContext("2d");
    if (!R) return;
    if (Ye) {
      const ie = Mi({
        scene: Ye.scene,
        timeSec: Ye.localTimeSec,
        width: Ke,
        height: qe
      });
      Aa(R, ie);
      return;
    }
    if (st) {
      const ie = Si({
        scene: st.scene,
        timeSec: st.localTimeSec,
        width: Ke,
        height: qe
      });
      Aa(R, ie);
      return;
    }
    if (We) {
      const ie = ji({
        templateId: We.templateId,
        timeSec: We.localTimeSec,
        params: We.params,
        width: Ke,
        height: qe
      });
      Aa(R, ie);
      return;
    }
    if (!He) {
      R.clearRect(0, 0, Ke, qe);
      return;
    }
    const Q = Ii({
      templateId: He.templateId,
      timeSec: He.localTimeSec,
      params: He.params,
      width: Ke,
      height: qe
    });
    Aa(R, Q);
  }, [Ye, st, We, He]);
  const Vt = (g) => {
    const R = Ut.current;
    if (!R) return;
    const Q = R.getBoundingClientRect();
    if (Q.width <= 0) return;
    const ie = Math.round(
      Math.max(0, Math.min(100, (g - Q.left) / Q.width * 100))
    );
    ee(ie);
  }, At = (g) => {
    if (g.stopPropagation(), g.preventDefault(), we.current = g.pointerId, G(!0), typeof g.currentTarget.setPointerCapture == "function")
      try {
        g.currentTarget.setPointerCapture(g.pointerId);
      } catch {
      }
    Vt(g.clientX);
  }, Pt = (g) => {
    O && (we.current !== null && typeof g.pointerId == "number" && g.pointerId !== we.current || (g.stopPropagation(), Vt(g.clientX)));
  }, it = (g) => {
    if (O && !(we.current !== null && typeof g.pointerId == "number" && g.pointerId !== we.current) && (g.stopPropagation(), we.current = null, G(!1), typeof g.currentTarget.releasePointerCapture == "function"))
      try {
        g.currentTarget.releasePointerCapture(g.pointerId);
      } catch {
      }
  }, ut = (g) => {
    if (!Ce || typeof g.button == "number" && g.button !== 0 || g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]'))
      return;
    g.preventDefault(), Te.current?.(), Te.current = null;
    const R = g.currentTarget, Q = g.pointerId;
    if (Fe.current = Q, typeof R.setPointerCapture == "function")
      try {
        R.setPointerCapture(Q);
      } catch {
      }
    const ie = g.clientX, ge = g.clientY, ke = jt.x, Ze = jt.y, Me = (Nt) => {
      const Ue = Nt;
      if (Fe.current !== null && typeof Ue.pointerId == "number" && Ue.pointerId !== Fe.current || !Number.isFinite(Ue.clientX) || !Number.isFinite(Ue.clientY))
        return;
      const Ot = Ue.clientX - ie, kt = Ue.clientY - ge;
      Ie(Bt(ke + Ot, Ze + kt));
    }, mt = () => {
      if (Fe.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Me), window.removeEventListener("pointerup", Qe), window.removeEventListener("pointercancel", Qe), window.removeEventListener("blur", Qe)), typeof R.releasePointerCapture == "function")
        try {
          R.releasePointerCapture(Q);
        } catch {
        }
    }, Qe = (Nt) => {
      Nt.type !== "blur" && Fe.current !== null && typeof Nt.pointerId == "number" && Nt.pointerId !== Fe.current || (Te.current = null, mt(), B(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Me), window.addEventListener("pointerup", Qe), window.addEventListener("pointercancel", Qe), window.addEventListener("blur", Qe)), Te.current = mt, B(!0);
  }, Pe = Math.max(0, Math.min(100, _)), Ee = fs(a).length, Kt = X === "custom" && os.some((g) => Math.abs(g - te) < 1e-4), qt = X === "fit" ? "fit" : String(te), yt = {
    ...Le ? {
      width: `${Le.width}px`,
      height: `${Le.height}px`
    } : {},
    ...X === "custom" ? {
      transform: `translate3d(${jt.x}px, ${jt.y}px, 0) scale(${Ge})`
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
          /* @__PURE__ */ e.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ e.jsx("span", { className: "aio-preview-clip-name", children: W?.name ?? (t === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: X === "custom" && te <= hn,
                  onClick: () => Ae(cs(Ge, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": t === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: qt,
                  onChange: (g) => {
                    const R = g.target.value;
                    R === "fit" ? Ft() : Ae(Number(R));
                  },
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "fit", children: t === "zh-CN" ? "适应" : "Fit" }),
                    X === "custom" && !Kt && /* @__PURE__ */ e.jsxs("option", { value: String(te), children: [
                      Math.round(te * 100),
                      "%"
                    ] }),
                    os.map((g) => /* @__PURE__ */ e.jsxs("option", { value: String(g), children: [
                      Math.round(g * 100),
                      "%"
                    ] }, g))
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
                  disabled: X === "custom" && te >= pn,
                  onClick: () => Ae(cs(Ge, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${X === "fit" ? "aio-btn-active" : ""}`,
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
                onClick: S,
                children: N ? t === "zh-CN" ? "显示指针" : "Show Cursors" : t === "zh-CN" ? "隐藏指针" : "Hide Cursors"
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
                onClick: () => q?.(),
                children: K ? t === "zh-CN" ? "还原布局" : "Restore Layout" : t === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!Ee && /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => L?.(),
            children: [
              "含未绑定占位分镜 (",
              Ee,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ e.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ e.jsx(
            "div",
            {
              ref: $t,
              className: `aio-viewport-stage-box ${Ce ? "aio-viewport-pannable" : ""} ${pt ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ e.jsxs(
                "div",
                {
                  ref: Ut,
                  className: `aio-viewport-frame aio-aspect-${U.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": X,
                  "data-preview-zoom-scale": Ge.toFixed(2),
                  "data-preview-pan-x": String(jt.x),
                  "data-preview-pan-y": String(jt.y),
                  style: yt,
                  onDragOver: (g) => {
                    !le && L && g.dataTransfer.types.includes("Files") && g.preventDefault();
                  },
                  onDrop: (g) => {
                    !le && L && g.dataTransfer.files.length && (g.preventDefault(), L(Array.from(g.dataTransfer.files)));
                  },
                  onPointerDown: ut,
                  onDoubleClick: (g) => {
                    g.target instanceof Element && g.target.closest('[data-testid="split-compare-divider"]') || Ft();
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
                    le && !xt && /* @__PURE__ */ e.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: oe?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: Dt,
                        width: Ke,
                        height: qe,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": oe?.metadata?.storyboard === !0 ? oe.name : void 0,
                        "data-decoded-media": Y ? "true" : void 0,
                        "data-active-transition-preset": _e?.transition.presetId ?? "",
                        hidden: !xt,
                        "aria-label": t === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ e.jsx(
                      "canvas",
                      {
                        ref: aa,
                        width: Ke,
                        height: qe,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": He?.templateId ?? "",
                        "data-motion-window-mode": He?.mode ?? "",
                        hidden: !le,
                        "aria-hidden": "true"
                      }
                    ),
                    le && _e && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: t === "zh-CN" ? `转场 · ${_e.displayNameZh} ${Math.round(_e.progress * 100)}%` : `Transition · ${_e.displayNameEn} ${Math.round(_e.progress * 100)}%`
                      }
                    ),
                    le && !_e && Ye && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: t === "zh-CN" ? `公式动效 · ${Ye.titleZh}` : `Math Motion · ${Ye.titleEn}`
                      }
                    ),
                    le && !_e && !Ye && st && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: t === "zh-CN" ? `3D · ${st.titleZh}` : `3D · ${st.titleEn}`
                      }
                    ),
                    le && !_e && !Ye && !st && We && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: t === "zh-CN" ? `编程动效 · ${We.titleZh}` : `Motion Canvas · ${We.titleEn}`
                      }
                    ),
                    le && !_e && !Ye && !st && !We && He && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: t === "zh-CN" ? `动效 · ${He.nameZh}` : `Motion · ${He.nameEn}`
                      }
                    ),
                    le && It.length > 0 && /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ e.jsx("div", { className: "aio-preview-subtitle-text", style: ct > 2 ? {
                          WebkitLineClamp: ct,
                          fontSize: `${10.5 / ct}cqh`
                        } : void 0, children: It.map((g, R) => /* @__PURE__ */ e.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: g.style && /^#[0-9a-f]{6}$/i.test(g.style.color) ? g.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${g.id}`,
                            children: [
                              R > 0 && /* @__PURE__ */ e.jsx("br", {}),
                              g.text
                            ]
                          },
                          g.id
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
                              style: { clipPath: `inset(0 0 0 ${Pe}%)` },
                              children: /* @__PURE__ */ e.jsx(
                                "canvas",
                                {
                                  ref: at,
                                  width: Ke,
                                  height: qe,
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
                              "aria-valuenow": Pe,
                              tabIndex: 0,
                              style: { left: `${Pe}%` },
                              onMouseDown: (g) => g.stopPropagation(),
                              onDoubleClick: (g) => g.stopPropagation(),
                              onPointerDown: At,
                              onPointerMove: Pt,
                              onPointerUp: it,
                              onPointerCancel: it,
                              onKeyDown: (g) => {
                                g.key === "ArrowLeft" ? (g.preventDefault(), ee(Math.max(0, Pe - 5))) : g.key === "ArrowRight" && (g.preventDefault(), ee(Math.min(100, Pe + 5)));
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
                value: Pe,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (g) => ee(Number(g.target.value))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Pe,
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
                onClick: D,
                children: p ? t === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : t === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Sa(u) })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((g) => /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${U === g ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${g}`,
              onClick: () => Z(g),
              children: g
            },
            g
          )) })
        ] })
      ]
    }
  );
}
const Vr = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function po({ project: t, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: l, audition: h, openSettings: v, focusPrompt: f }) {
  const [u, p] = d.useState(!1), [m, b] = d.useState([]), [N, y] = d.useState(""), _ = d.useRef(null);
  d.useEffect(() => {
    f && _.current?.focus();
  }, [f]);
  const [P, K] = d.useState(5), [q, L] = d.useState("480p"), [C, A] = d.useState("16:9"), [D, ne] = d.useState(!1), [re, S] = d.useState({}), [E, ee] = d.useState(), [W, U] = d.useState(!1), [Z, O] = d.useState(), G = t.modelPoolConfig ?? oi, X = d.useMemo(() => li(G.customFalEndpoints).filter((B) => B.modality === "video" && G.enabledModelIds.includes(B.modelId)), [G]), me = n?.id ?? "new-shot", te = d.useMemo(() => {
    const B = m.filter((he) => X.some(($t) => $t.modelId === he)), V = (he) => re[he]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: t.id,
      clipId: me,
      prompt: N.trim(),
      endpointIds: (B.length ? B : X.slice(0, 1).map((he) => he.modelId)).slice(0, u ? 3 : 1),
      dispatchMode: u ? "multi_model" : "single",
      durationSec: P,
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
  }, [N, X, m, u, me, t.id, P, q, C, D, re]);
  d.useEffect(() => {
    if (!a || !s || !i || !te.prompt || !te.endpointIds.length || !te.durationSec || te.durationSec < 2 || te.durationSec > 45) return;
    let B = !0;
    const V = setTimeout(() => {
      i(te).then((he) => {
        B && ee({ request: te, quote: he });
      }).catch(() => {
        B && ee({ request: te, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      B = !1, clearTimeout(V);
    };
  }, [a, s, i, te, t.costLedger, t.budgetGuard]);
  const fe = E?.request === te ? E.quote : void 0, de = fe?.ok ? fe.reservedCostUsd : fe?.estimatedCostUsd, Ie = t.tracks.filter((B) => B.kind === "take-candidates").flatMap((B) => B.clips.flatMap((V) => V.takes.filter((he) => he.mediaRef.metadata?.gatewayProviderId === "fal").map((he) => ({ carrier: V, take: he })))), pt = async () => {
    if (!(W || !fe?.ok)) {
      U(!0), O(void 0);
      try {
        O(await o({ ...te, confirmedMaxCostUsd: fe.reservedCostUsd }));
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
      /* @__PURE__ */ e.jsx("textarea", { ref: _, value: N, maxLength: 4e3, disabled: W, onChange: (B) => y(B.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ e.jsxs("fieldset", { disabled: W, children: [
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
              !X.length && /* @__PURE__ */ e.jsx("option", { value: "", children: "未启用视频模型" }),
              X.map((B) => /* @__PURE__ */ e.jsx("option", { value: B.modelId, children: B.displayName }, B.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "搜索与启用模型" }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ e.jsx("input", { type: "number", min: 2, max: 45, value: P, onChange: (B) => K(Number(B.target.value)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ e.jsx("select", { value: q, onChange: (B) => L(On.parse(B.target.value)), children: On.options.map((B) => /* @__PURE__ */ e.jsx("option", { children: B }, B)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ e.jsx("select", { value: C, onChange: (B) => A(Ln.parse(B.target.value)), children: Ln.options.map((B) => /* @__PURE__ */ e.jsx("option", { children: B }, B)) })
      ] }),
      /* @__PURE__ */ e.jsxs("label", { children: [
        /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: D, onChange: (B) => ne(B.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ e.jsxs("details", { children: [
        /* @__PURE__ */ e.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Vr.map(([B, V]) => /* @__PURE__ */ e.jsxs("label", { className: "aio-inline-label", children: [
          V,
          /* @__PURE__ */ e.jsx(
            "input",
            {
              value: re[B] ?? "",
              placeholder: B.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (he) => S({ ...re, [B]: he.target.value })
            }
          )
        ] }, B))
      ] }),
      /* @__PURE__ */ e.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        fe?.ok ? "预算充足" : fe?.messageZh ?? "填写生成参数后显示预算与费用。",
        fe?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void pt(), disabled: !fe?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: v, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ e.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (W || Z) && /* @__PURE__ */ e.jsx("p", { role: "status", children: W ? "正在生成并下载候选镜头…" : Z?.messageZh }),
    Z?.lanes?.filter((B) => !B.ok).map((B) => /* @__PURE__ */ e.jsxs("small", { children: [
      B.endpointId,
      "：",
      B.errorMessage ?? "生成失败"
    ] }, B.endpointId)),
    Ie.map(({ carrier: B, take: V }) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: V.label }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => h(B.id, V.id), children: "预览" }),
      " ",
      /* @__PURE__ */ e.jsx("button", { type: "button", onClick: () => l(V.id), children: "采用到主轨 V1" })
    ] }, V.id))
  ] });
}
export {
  lo as A,
  io as B,
  po as F,
  co as M,
  wr as N,
  ho as P,
  eo as S,
  Ir as V,
  to as a,
  Ga as b,
  _i as c,
  so as d,
  Zn as e,
  ao as f,
  La as g,
  ro as h,
  Di as i,
  vs as j,
  mo as k,
  oo as l,
  no as m,
  uo as n,
  jr as o,
  Yr as p,
  zr as q,
  Wn as r,
  ds as s,
  Qr as u
};
