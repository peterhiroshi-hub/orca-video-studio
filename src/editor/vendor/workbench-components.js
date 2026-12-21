/* Bundled offline from IcestoneTech/video-studio-core@7cd0ca76a766ca00620e43d3e755e8b4564d388c (@ovs/workbench-ui) */
import { r as l, j as t } from "./react-vendor.js";
import { Y as Ba, B as ie, Z as cn, y as xn, o as Ci, u as Mi, createRationalTime as Mt, D as Ps, w as Ka, _ as aa, $ as Si, a0 as Ii, createTimeRange as as, a1 as Xa, a2 as ns, a3 as ss, a4 as ji, a5 as Ti, a6 as $i, a7 as Ei, a8 as is, a9 as _i, BROADCAST_MENTION_ALIASES as Di, aa as Ri, ab as Fi, ac as Ai, isBuiltinDirectorSkillId as rs, ad as Pi, z as St, E as os, ae as Bi, af as Oi, ag as Li, getMathExplainerTemplate as cs, e as zi, d as Hi, ah as Wi, ai as Zi, H as ls, i as ds } from "./core-schema.js";
import { A as Ui, s as Vi, C as qi, a as Ki, b as Xi, c as Gi, M as Ji } from "./workbench-modals.js";
import { c as Yi, a as Qi, e as Bs, N as er, r as ln, C as tr, b as dn, W as ar, p as nr, d as sr, g as ir, f as rr, h as or, i as qa, j as cr, k as lr, l as dr, m as us, n as ur } from "./ovs-engines.js";
const mr = Yi();
function Ga(e) {
  const n = /* @__PURE__ */ new Set(), a = [];
  for (const s of [...e, ...mr])
    n.has(s.id) || (n.add(s.id), a.push(s));
  return a;
}
function ms(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: Bs(e) };
  } catch (n) {
    return n instanceof er ? {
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
function hs() {
  return new ar();
}
function Wo(e) {
  return nr(e);
}
function Os(e, n, a) {
  const s = e ? n?.[e] : void 0;
  if (!s) return;
  const i = a?.fromSeed ? n?.[a.fromSeed] : s, o = a?.toSeed ? n?.[a.toSeed] : s;
  if (!(!a?.fadeFromBlack && !i || !a?.fadeToBlack && !o))
    return { source: s, from: i, to: o };
}
function yn(e, n, a) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const s = Qi(n, a);
  if (typeof document > "u") return s;
  const i = document.createElement("canvas");
  i.width = n, i.height = a;
  const o = i.getContext("2d");
  if (!o) return s;
  const c = o.createImageData(n, a);
  c.data.set(s.data), o.putImageData(c, 0, 0);
  const d = n * 0.075, g = n - 2 * d, b = Math.min(n, a);
  o.save(), o.beginPath(), o.rect(d, 0, g, a * 0.55), o.clip(), o.fillStyle = "#ceac87", o.font = `600 ${b * 0.036}px monospace`, o.fillText(`STORYBOARD · ${Ba(e.timelineStart)} · ${ie(e.sourceRange.duration).toFixed(2)}s`, d, a * 0.14, g), o.fillStyle = "#f1ede7", o.font = `600 ${b * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, v = m[f] + h;
    if (o.measureText(v).width <= g) m[f] = v;
    else if (f === 0 && m[f] && o.measureText(h).width <= g) m.push(h.trimStart());
    else {
      let M = m[f].trimEnd();
      for (; M.includes(" ") && o.measureText(M + "…").width > g; )
        M = M.slice(0, M.lastIndexOf(" ")).trimEnd();
      const w = Array.from(new Intl.Segmenter().segment(M || v.trimEnd()), (k) => k.segment);
      for (; w.length && o.measureText(w.join("") + "…").width > g; ) w.pop();
      m[f] = w.join("") + "…";
      break;
    }
  }
  return m.forEach((h, f) => o.fillText(h, d, a * (0.25 + f * 0.092), g)), o.fillStyle = "#c3bbb1", o.font = `${b * 0.04}px system-ui`, o.fillText("待绑定实拍或渲染视频素材", d, a * (0.26 + m.length * 0.092), g), o.restore(), { width: n, height: a, data: o.getImageData(0, 0, n, a).data };
}
function ps(e) {
  const n = e.width ?? 320, a = e.height ?? 180, s = e.transitionBlend, i = Os(e.activeClip?.id, e.decodedFrames, s), o = i ? void 0 : yn(e.activeClip, n, a);
  if (o) {
    const g = { graph: e.graph, sourceFrame: o, luts: Ga(e.luts) };
    return e.renderer?.renderFrame(g) ?? ln(g, e.capability);
  }
  if (!i)
    return {
      frame: dn(n, a, [10, 14, 24, 255]),
      plan: Bs(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? tr,
      renderTimeMs: 0
    };
  const { source: c } = i, d = Ga(e.luts);
  if (s) {
    const g = i.from && !s.fadeFromBlack ? i.from : dn(n, a, [10, 14, 24, 255]), b = i.to && !s.fadeToBlack ? i.to : dn(n, a, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), h = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
    if (m && h) {
      const f = {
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
          ...e.graph.edges.filter((v) => v.id !== h.id),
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
            toNodeId: m.id,
            toPort: h.toPort
          }
        ]
      };
      return e.renderer ? e.renderer.renderFrame({
        graph: f,
        sourceFrame: g,
        secondarySources: { secondary: b },
        luts: d
      }) : ln(
        {
          graph: f,
          sourceFrame: g,
          secondarySources: { secondary: b },
          luts: d
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: c,
    luts: d
  }) : ln(
    {
      graph: e.graph,
      sourceFrame: c,
      luts: d
    },
    e.capability
  );
}
function Ls(e) {
  return xn(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function Zo(e, n) {
  const [a, s] = l.useState();
  l.useEffect(() => {
    if (!n) {
      s(void 0);
      return;
    }
    let d = !0;
    const g = xn(e.tracks).all, b = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") b.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        b.add(m.id);
      }
    })).then(() => {
      d && s({ project: e, ids: b });
    }), () => {
      d = !1;
    };
  }, [e, n]);
  const { video: i, all: o } = xn(e.tracks), c = n && a?.project === e ? o.filter((d) => a.ids.has(d.id)) : Ls(e);
  return {
    pending: !!n && a?.project !== e,
    empty: !i.length,
    missing: c,
    draftLabel: c.length < o.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const Uo = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let In = null;
function jn(e, n = {}) {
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
function hr(e, n, a) {
  const s = `${e.id}-rev${e.revision}`, i = e.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), o = e.tracks.length - i.length, c = i.reduce(
    (h, f) => h + f.clips.length,
    0
  ), d = e.tracks.reduce((h, f) => h + f.clips.length, 0);
  if (n === "otio") {
    const h = fs(e, "otio", a);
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
            projectId: e.id,
            revision: e.revision,
            tracks: e.tracks.length,
            clips: d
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
        { label: "Clips", value: String(d) },
        { label: "Schema", value: `OTIO ${h.otio?.schemaVersion ?? "0.16"}` }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = fs(e, "fcpxml", a);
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
  const g = jn(e, a.localRender), b = a.alphaMode ?? "none", m = a.outputDir ?? ".work/renders";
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
function un(e, n, a = {}) {
  const s = a.provider !== void 0 ? a.provider : In;
  if (!s)
    return hr(e, n, a);
  const i = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const h = s.serializeProjectToOtio(e, {
      schemaVersion: a.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: a.otio?.includeTakeCandidates ?? !0,
      includeMarkers: a.otio?.includeMarkers ?? !0,
      prettyPrint: a.otio?.prettyPrint ?? !0
    }), f = s.validateOtioDocument(h.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${i}.otio`,
      mimeType: "application/json",
      content: h.json,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
      warnings: h.warnings,
      metrics: [
        { label: "Tracks", value: String(f.summary.trackCount) },
        { label: "Clips", value: String(f.summary.clipCount) },
        { label: "Gaps", value: String(f.summary.gapCount) },
        { label: "Markers", value: String(f.summary.markerCount) }
      ]
    };
  }
  if (n === "fcpxml") {
    const h = s.exportProjectToFcpxml(e, {
      version: a.fcpxml?.version ?? "1.10",
      targetApp: a.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: a.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: a.fcpxml?.includeSubtitles ?? !0
    }), f = s.validateFcpxmlDocument(
      h.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${i}.fcpxml`,
      mimeType: "application/xml",
      content: h.xml,
      validationValid: f.valid,
      validationIssues: f.issues.map((v) => `${v.path}: ${v.message}`),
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
    e,
    a.localRender
  ), c = a.outputDir ?? ".work/renders";
  let d = a.overlayAssets;
  if (!d && a.captureOverlayAssets) {
    const h = a.captureOverlayAssets(e, o, { outputDir: c });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (d = h);
  }
  const g = d !== void 0 && Object.keys(d).length > 0, b = s.planFfmpegRender(e, o, {
    outputDir: c,
    alphaMode: a.alphaMode,
    ...a.mediaPathMap ? { mediaPathMap: a.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: d } : {},
    ...a.overlayFpsMap && Object.keys(a.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: a.overlayFpsMap } : {}
  }), m = [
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
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: o.outputFileName,
    mimeType: "text/plain",
    content: m.join(`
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
async function Vo(e, n, a = {}) {
  if (n === "local-render" && a.captureOverlayAssets) {
    if (a.signal?.aborted)
      return un(e, n, {
        ...a,
        captureOverlayAssets: void 0
      });
    const s = a.provider !== void 0 ? a.provider : In, i = s ? s.createDefaultLocalRenderSpec(e, a.localRender) : jn(e, a.localRender), o = a.outputDir ?? ".work/renders", d = {
      ...await a.captureOverlayAssets(e, i, {
        outputDir: o,
        ...a.signal ? { signal: a.signal } : {}
      }) ?? {},
      ...a.overlayAssets ?? {}
    };
    return un(e, n, {
      ...a,
      overlayAssets: d
    });
  }
  return un(e, n, a);
}
function fs(e, n, a = {}) {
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
  const o = a.provider !== void 0 ? a.provider : In, c = o ? o.createDefaultLocalRenderSpec(e, a.localRender) : jn(e, a.localRender);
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
function pr(e, n) {
  const a = Ka(e), s = Ka(n);
  return a.num === s.num && a.den === s.den;
}
function Nn(e, n) {
  return pr(e.rate, n) ? { value: e.value, rate: n } : Ps(e, n, "nearest");
}
function qo(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const a = n.clips.find((s) => s.id === e.selectedClipId);
    if (a) return a;
  }
  return null;
}
function Vt(e, n) {
  return Nn(e.sourceRange.duration, n).value;
}
function fr(e, n = 15) {
  const a = e.settings.fps, s = Math.max(1, Math.round(a));
  let i = s * n;
  for (const o of e.tracks)
    for (const c of o.clips) {
      const d = c.timelineStart.value + Vt(c, a);
      d > i && (i = d);
    }
  return Math.max(s, i);
}
function bs(e, n) {
  if (n === "in")
    return mn.find((s) => s > e + 1e-6) ?? ga;
  for (let a = mn.length - 1; a >= 0; a--) {
    const s = mn[a];
    if (s < e - 1e-6)
      return s;
  }
  return ba;
}
function br(e) {
  const n = e.settings.fps, a = [];
  for (const s of e.tracks)
    if (s.kind === "audio") {
      for (const i of s.markers)
        if (i.kind === "beat" && i.beat) {
          const o = Nn(i.time, n);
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
        const o = Nn(i.sourceRange.duration, n);
        for (const c of i.beatMarkers) {
          if (c.time.value < 0 || Ci(c.time, o) > 0) continue;
          const d = Mi(i.timelineStart, c.time, n);
          d.value >= 0 && a.push({
            id: c.id,
            frame: d.value,
            time: d,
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
function gr(e, n, a) {
  const s = Math.max(0, Math.floor(e)), i = Math.max(1, s), o = Math.max(1, Math.round(n)), c = a >= 4 ? 0.5 : a >= 2 ? 1 : a >= 1 ? 2 : a >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(o * c)), g = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), b = g ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let h = -1;
  for (let f = 0; f <= s; f += d) {
    f !== h && (m.push({
      frame: f,
      pct: Math.min(100, f / i * 100),
      label: Ba(Mt(f, n)),
      isMajor: !0
    }), h = f);
    for (let v = 1; v < b; v += 1) {
      const M = g ? f + d / g * v : f + Math.round(d * v / b);
      M <= h || M >= f + d || M > s || (m.push({
        frame: M,
        pct: Math.min(100, M / i * 100),
        label: "",
        isMajor: !1
      }), h = M);
    }
  }
  return m;
}
function vr(e, n = 48) {
  let a = 2166136261;
  for (let o = 0; o < e.length; o++)
    a ^= e.charCodeAt(o), a = Math.imul(a, 16777619);
  const s = [], i = Math.max(8, n);
  for (let o = 0; o < i; o++) {
    a = Math.imul(a ^ o + 1, 1664525) + 1013904223;
    const c = (a >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(o / i * Math.PI * 6), g = 0.2 + (0.45 * c + 0.3 * d);
    s.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return s;
}
const xr = 220, gs = 750, vs = 864e5, xs = 9e4, ys = [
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
function Tn(e) {
  let n = 2166136261;
  for (let a = 0; a < e.length; a++)
    n ^= e.charCodeAt(a), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function yr(e) {
  const n = Date.parse(e.createdAtIso), a = e.turnTrace?.startedAtMs, s = Number.isFinite(n), i = typeof a == "number" && Number.isFinite(a) && a > 0;
  if (s && i)
    return Math.max(n, a);
  if (s) return n;
  if (i) return a;
}
function zs(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function Hs(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function Nr(e, n) {
  if (Hs(e)) return e;
  const a = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(a) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(a) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(a) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(a) ? "director-bot" : ys[Tn(e) % ys.length];
}
function Ns(e) {
  return Hs(e) ? aa[e].colorHex : va[Tn(e) % va.length];
}
const kr = /\b(clip:[A-Za-z0-9._:-]+|track:[VAST][1-9]\d*|zone:(?:preview|split_compare|pro_inspector))\b/i, wr = {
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
}, Cr = /* @__PURE__ */ new Set([
  "ovs_propose_timeline_edit",
  "ovs_apply_bot_patch",
  "studio.apply_bot_patch"
]), Mr = /* @__PURE__ */ new Set([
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
function Sr(e, n) {
  const a = e?.trim().toLowerCase();
  if (!a || Mr.has(a))
    return null;
  const s = n ? kr.exec(n) : null, i = s ? s[1] : null, o = wr[a];
  if (o)
    return i ?? o;
  if (!Cr.has(a))
    return null;
  if (i) return i;
  const c = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(c) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(c) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(c) ? "zone:pro_inspector" : /split|对比/.test(c) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(c) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(c) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(c) ? "track:V1" : null;
}
function kn(e, n = 12) {
  const a = e.replace(/\s+/g, " ").trim();
  return a.length <= n ? a : `${a.slice(0, n - 1)}…`;
}
function Ir(e, n, a) {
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
    return kn(o, 16);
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
function jr(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((o, c) => zs(o.botId, c.botId)), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map(), i = [];
  for (const o of n)
    a.has(o.colorHex) ? i.push(o) : (a.add(o.colorHex), s.set(o.botId, o.colorHex));
  for (const o of i) {
    const c = Tn(o.botId) % va.length;
    let d = o.colorHex;
    for (let g = 0; g < va.length; g++) {
      const b = va[(c + g) % va.length];
      if (!a.has(b)) {
        d = b;
        break;
      }
    }
    a.add(d), s.set(o.botId, d);
  }
  return e.map((o) => {
    const c = s.get(o.botId) ?? o.colorHex;
    return c === o.colorHex ? o : { ...o, colorHex: c };
  });
}
function Tr(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function $r(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const a of e)
    n.set(a.displayNameZh, (n.get(a.displayNameZh) ?? 0) + 1);
  return e.map((a) => (n.get(a.displayNameZh) ?? 0) <= 1 ? a : {
    ...a,
    displayNameZh: `${a.displayNameZh} · ${Tr(a.botId)}`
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
      (o, c) => zs(e[o].botId, e[c].botId)
    );
    let i = !1;
    for (let o = 0; o < s.length; o++) {
      const c = e[s[o]].relativeOffset;
      if (!c) {
        i = !0;
        break;
      }
      for (let d = o + 1; d < s.length; d++) {
        const g = e[s[d]].relativeOffset;
        if (!g || Math.abs(c.x - g.x) < 0.16 && Math.abs(c.y - g.y) < 0.24) {
          i = !0;
          break;
        }
      }
      if (i) break;
    }
    i && s.forEach((o, c) => {
      const d = hn[c % hn.length], g = Math.floor(c / hn.length), b = Math.min(0.92, Math.max(0.08, d.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      a[o] = {
        ...a[o],
        relativeOffset: { x: Number(b.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return $r(jr(a));
}
const Er = {
  "zone:preview": { x: 560, y: 240 },
  "zone:split_compare": { x: 640, y: 210 },
  "zone:pro_inspector": { x: 1080, y: 280 },
  "track:V1": { x: 460, y: 560 },
  "track:T1": { x: 520, y: 615 },
  "track:A1": { x: 590, y: 670 },
  "track:S1": { x: 650, y: 725 }
};
function wn(e, n, a, s) {
  const i = Math.max(24, a - 320), o = Math.max(24, s - 88);
  return {
    x: Math.round(Math.max(12, Math.min(i, e))),
    y: Math.round(Math.max(12, Math.min(o, n)))
  };
}
function _r(e, n, a, s, i) {
  const o = i?.x ?? 0.5, c = i?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return wn(360 + n * 110 + o * 80, 555 + c * 24, a, s);
  const d = Er[e] ?? { x: 480 + n * 90, y: 260 };
  return wn(d.x + (o - 0.5) * 90, d.y + (c - 0.5) * 40, a, s);
}
function Dr(e, n, a, s, i) {
  if (e && typeof e.querySelector == "function") {
    const o = n.targetAnchor.replace(/"/g, '\\"'), c = e.querySelector(
      `[data-ovs-target="${o}"]`
    );
    if (c) {
      const d = e.getBoundingClientRect(), g = c.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const b = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, h = g.left - d.left + g.width * b, f = g.top - d.top + g.height * m;
        return wn(h, f, s, i);
      }
    }
  }
  return _r(
    n.targetAnchor,
    a,
    s,
    i,
    n.relativeOffset
  );
}
function Ws(e, n) {
  if (e.status === "idle")
    return !1;
  const a = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(a))
    return !0;
  const s = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - a <= s;
}
function Rr(e, n, a) {
  const s = Fa(
    e.filter((b) => Ws(b, a))
  );
  if (s.length === 0) return [];
  const i = n?.getBoundingClientRect(), o = i && i.width > 0 ? i.width : 1280, c = i && i.height > 0 ? i.height : 800, d = Math.max(24, c - 88), g = [];
  for (let b = 0; b < s.length; b++) {
    const m = s[b];
    let { x: h, y: f } = Dr(n, m, b, o, c);
    for (let v = 0; v < 6 && g.some(
      (k) => Math.abs(k.point.x - h) < 156 && Math.abs(k.point.y - f) < 42
    ); v++) {
      const w = h + 164;
      w <= Math.max(40, o - 200) ? h = w : (h = Math.max(12, h - 164), f = Math.min(d, Math.max(12, f + (v % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: h, y: f } });
  }
  return g;
}
function Ko(e, n) {
  const a = e ?? [], s = n ?? [];
  if (a.length === 0 && s.length === 0) return [];
  if (s.length === 0) return Fa(a);
  if (a.length === 0) return Fa(s);
  const i = /* @__PURE__ */ new Map();
  for (const o of a) i.set(o.botId, o);
  for (const o of s) i.set(o.botId, o);
  return Fa(Array.from(i.values()));
}
function Fr(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, a = /* @__PURE__ */ new Map();
  for (const s of e) {
    n[s.kind] += 1;
    const i = s.kind === "video" ? "V" : s.kind === "take-candidates" ? "T" : s.kind === "audio" ? "A" : "S";
    a.set(s.id, `${i}${n[s.kind]}`);
  }
  return a;
}
function Xo(e, n) {
  const a = [], s = {};
  let i = 0;
  const o = new Map(e.tracks.map((h) => [h.id, h])), c = /* @__PURE__ */ new Map();
  for (const h of e.tracks)
    for (const f of h.clips)
      c.set(f.id, f);
  const d = Fr(n.tracks);
  for (const h of n.tracks) {
    const f = o.get(h.id), v = d.get(h.id) ?? "V1", M = `track:${v}`;
    f || (s[h.id] = i++, h.clips.length === 0 && a.push({
      targetId: h.id,
      targetAnchor: M,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${v}`
    }));
    for (const w of h.clips) {
      const k = c.get(w.id);
      if (h.kind === "subtitle") {
        const B = new Map(
          (k?.subtitleCues ?? []).map((y) => [y.id, y])
        );
        for (const y of w.subtitleCues) {
          const E = B.get(y.id);
          (!k || !E || y.text !== E.text || JSON.stringify(y.range) !== JSON.stringify(E.range)) && (s[y.id] = i++, a.push({
            targetId: y.id,
            targetAnchor: `clip:${y.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!k) {
        s[w.id] = i++;
        const B = kn(w.name, 10);
        h.kind === "audio" ? a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${B}`
        }) : h.kind === "take-candidates" ? a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${B}`
        }) : a.push({
          targetId: w.id,
          targetAnchor: `clip:${w.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${B}`
        });
        continue;
      }
      const P = JSON.stringify(w.transitionIn) !== JSON.stringify(k.transitionIn) || JSON.stringify(w.transitionOut) !== JSON.stringify(k.transitionOut), W = JSON.stringify(w.motion3D) !== JSON.stringify(k.motion3D) || JSON.stringify(w.metadata?.commercialMotion) !== JSON.stringify(k.metadata?.commercialMotion), L = JSON.stringify(w.timelineStart) !== JSON.stringify(k.timelineStart) || JSON.stringify(w.sourceRange) !== JSON.stringify(k.sourceRange);
      (P || W || L) && (s[w.id] = i++, a.push({
        targetId: w.id,
        targetAnchor: `clip:${w.id}`,
        role: P || W ? "edit-export-bot" : "director-bot",
        actionBubbleZh: P ? "添加转场动效" : W ? "应用动效参数" : `调整 ${kn(w.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const h of e.nodeGraphs)
    for (const f of h.nodes)
      (f.kind === "color_grade" || f.kind === "lut_3d") && g.set(`${h.id}:${f.id}`, f.params);
  let b = !1, m = "更新调色";
  for (const h of n.nodeGraphs)
    for (const f of h.nodes) {
      if (f.kind !== "color_grade" && f.kind !== "lut_3d") continue;
      const v = g.get(`${h.id}:${f.id}`);
      if (JSON.stringify(v) !== JSON.stringify(f.params) && (b = !0, f.kind === "color_grade")) {
        const M = Number(f.params.temperature ?? 0), w = Number(v?.temperature ?? 0);
        M > w ? m = "应用暖色调" : M < w ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return b && (s["zone:pro_inspector"] = i++, a.push({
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
function ks(e, n, a, s) {
  const i = s?.find((c) => c.botId === e)?.displayName, o = (a || i || "").trim();
  return o && o !== e ? o : aa[n].displayNameZh;
}
class Go {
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
    const a = n.phase === "stepping" ? xr : gs;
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
    for (const [c, d] of a.entries()) {
      const g = s.get(c);
      if (g && g.state !== "working") continue;
      const b = d.turnTrace?.state;
      if (b !== "working" && b !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], h = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((D) => D.kind === "tool" && D.state === "running"), v = [...h].reverse().find((D) => D.status === "running");
      if (!f && !v) continue;
      const M = f?.toolName ?? v?.toolName, w = f?.label ?? f?.detail ?? v?.outputSummary ?? v?.argsPreview, k = Sr(M, w);
      if (!k) continue;
      const P = yr(d);
      if (P === void 0) continue;
      const W = Math.min(P, n);
      if (!g && n - W > xs) continue;
      const L = i.get(c), B = L ? `${L.role ?? ""} ${L.displayName}` : void 0, y = Nr(c, B), E = g?.state === "working";
      o.push({
        botId: c,
        role: y,
        displayNameZh: ks(
          c,
          y,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: Ns(c),
        status: "working",
        targetAnchor: k,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: Ir(w, y, M),
        updatedAtIso: E ? new Date(n).toISOString() : new Date(W).toISOString(),
        ttlMs: E ? vs : xs
      });
    }
    return o;
  }
  buildChoreographyCursors(n) {
    const a = this.activeChoreo;
    if (!a || a.steps.length === 0) return [];
    const s = a.steps[a.stepIndex], i = new Date(n).toISOString(), o = a.phase === "dwelling", c = a.actor?.botId, d = a.actor?.bots ?? this.discoveredBots, g = a.steps[0].role, b = /* @__PURE__ */ new Map();
    for (let h = 0; h <= a.stepIndex; h++) {
      const f = a.steps[h];
      b.set(f.role, f);
    }
    const m = [];
    for (const [h, f] of b.entries()) {
      const v = !!c && c !== "bot" && (h === g || b.size === 1), M = v ? c : h, w = ks(
        M,
        h,
        v ? a.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: M,
        role: h,
        displayNameZh: w,
        colorHex: Ns(M),
        status: "working",
        targetAnchor: f.targetAnchor,
        relativeOffset: f.role === s.role && f.targetAnchor === s.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: i,
        ttlMs: o ? gs : vs
      });
    }
    return m;
  }
  recompute(n, a) {
    const s = this.buildWorkingCursors(n), i = this.buildChoreographyCursors(n), o = /* @__PURE__ */ new Map();
    for (const b of s) o.set(b.botId, b);
    for (const b of i) o.set(b.botId, b);
    const c = Fa(Array.from(o.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(c) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = c, this.cachedEnteringTargets = d, a && g && this.onChange();
  }
}
const Zs = "ovs.workbench.layout.v1", Us = 356, ea = 304, Ar = 580, Vs = 312, ta = 240, Pr = 540, qs = 260, pn = 168, Br = 52, Aa = 8, Ks = 42, Or = 360, Lr = 260, zr = 300, Xs = {
  compact: 38,
  standard: 52,
  wide: 74
};
function dt(e, n, a) {
  const s = Math.max(n, a), i = Math.round(e);
  return Math.max(n, Math.min(s, i));
}
function Gs(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function Hr(e, n, a) {
  const s = (n ? Aa : 0) + (a ? Aa : 0), c = (n ? ea : 0) + (a ? ta : Ks) + s, d = Math.min(
    Or,
    Math.max(Lr, e - c)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function fn(e, n, a, s) {
  const i = Number.isFinite(e) && e > 0 ? e : 1440, o = Number.isFinite(n) && n > 0 ? n : 900, c = s?.leftHubActive ?? !0, d = s?.rightDrawerOpen ?? !0, g = (c ? Aa : 0) + (d ? Aa : 0), b = Hr(
    i,
    c,
    d
  ), m = Math.max(
    180,
    Math.min(Ar, Math.floor(i * 0.45))
  ), h = Math.max(
    180,
    Math.min(Pr, Math.floor(i * 0.4))
  );
  let f, v, M, w, k, P;
  if (c && d) {
    const F = Math.max(
      0,
      Math.floor(i - g - b)
    ), q = Math.min(ea, m), j = Math.min(ta, h);
    f = dt(a.leftHubWidth, q, m), v = dt(
      a.rightDrawerWidth,
      j,
      h
    );
    let X = f + v - F;
    if (X > 0) {
      const z = Math.max(0, v - j), Z = Math.min(X, z);
      v -= Z, X -= Z;
    }
    if (X > 0) {
      const z = Math.max(0, f - q), Z = Math.min(X, z);
      f -= Z, X -= Z;
    }
    if (X > 0) {
      const z = Math.min(X, Math.max(0, v - 160));
      v -= z, X -= z;
    }
    if (X > 0) {
      const z = Math.min(X, Math.max(0, f - 180));
      f -= z, X -= z;
    }
    if (X > 0) {
      const z = Math.min(X, v);
      v -= z, X -= z, f = Math.max(0, f - X);
    }
    const R = Math.max(
      0,
      Math.floor(i - v - g - b)
    ), V = Math.max(
      0,
      Math.floor(i - f - g - b)
    );
    w = Math.max(f, Math.min(m, R)), M = Math.min(ea, w), P = Math.max(v, Math.min(h, V)), k = Math.min(ta, P);
  } else if (c) {
    const F = Math.max(
      0,
      Math.floor(
        i - Ks - g - b
      )
    );
    w = Math.max(
      Math.min(ea, F),
      Math.min(m, F)
    ), M = Math.min(ea, w), f = dt(a.leftHubWidth, M, w), P = h, k = Math.min(ta, P), v = dt(a.rightDrawerWidth, k, P);
  } else if (d) {
    const F = Math.max(
      0,
      Math.floor(i - g - b)
    );
    P = Math.max(
      Math.min(ta, F),
      Math.min(h, F)
    ), k = Math.min(ta, P), v = dt(a.rightDrawerWidth, k, P), w = m, M = Math.min(ea, w), f = dt(a.leftHubWidth, M, w);
  } else
    w = m, M = Math.min(ea, w), f = dt(a.leftHubWidth, M, w), P = h, k = Math.min(ta, P), v = dt(a.rightDrawerWidth, k, P);
  const W = Br + Aa, L = Math.max(
    0,
    Math.floor(o - W - pn)
  ), B = Math.min(
    zr,
    L
  ), y = Math.max(
    pn,
    Math.floor(o - W - B)
  ), E = Math.min(pn, y), D = dt(
    a.timelineHeight,
    E,
    y
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: v,
    timelineHeight: D,
    bounds: {
      leftMin: M,
      leftMax: w,
      rightMin: k,
      rightMax: P,
      timelineMin: E,
      timelineMax: y
    }
  };
}
function Wr() {
  const e = {
    leftHubWidth: Us,
    rightDrawerWidth: Vs,
    timelineHeight: qs,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(Zs);
    if (!n) return e;
    const a = JSON.parse(n);
    if (!a || typeof a != "object") return e;
    const s = a, i = typeof s.leftHubWidth == "number" && Number.isFinite(s.leftHubWidth) && s.leftHubWidth > 0 ? Math.round(s.leftHubWidth) : e.leftHubWidth, o = typeof s.rightDrawerWidth == "number" && Number.isFinite(s.rightDrawerWidth) && s.rightDrawerWidth > 0 ? Math.round(s.rightDrawerWidth) : e.rightDrawerWidth, c = typeof s.timelineHeight == "number" && Number.isFinite(s.timelineHeight) && s.timelineHeight > 0 ? Math.round(s.timelineHeight) : e.timelineHeight, d = Gs(s.trackDensity) ? s.trackDensity : e.trackDensity;
    return {
      leftHubWidth: i,
      rightDrawerWidth: o,
      timelineHeight: c,
      trackDensity: d
    };
  } catch {
    return e;
  }
}
function Zr(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        Zs,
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
function ws() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function Jo(e, n) {
  const a = n?.leftHubActive ?? !0, s = n?.rightDrawerOpen ?? !0, [i, o] = l.useState(
    () => Wr()
  ), [c, d] = l.useState(() => ws()), [g, b] = l.useState("none"), [m, h] = l.useState(!1);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      const C = e.current?.getBoundingClientRect(), Q = ws(), Y = C && Number.isFinite(C.width) && C.width > 0 ? Math.round(C.width) : Q.width, de = C && Number.isFinite(C.height) && C.height > 0 ? Math.round(C.height) : Q.height;
      d(
        (re) => re.width === Y && re.height === de ? re : { width: Y, height: de }
      );
    };
    Z(), window.addEventListener("resize", Z);
    let H = null;
    return typeof ResizeObserver < "u" && e.current && (H = new ResizeObserver((G) => {
      const C = G[0];
      if (!C) return;
      const { width: Q, height: Y } = C.contentRect;
      if (Q > 0 && Y > 0) {
        const de = Math.round(Q), re = Math.round(Y);
        d(
          (he) => he.width === de && he.height === re ? he : { width: de, height: re }
        );
      }
    }), H.observe(e.current)), () => {
      window.removeEventListener("resize", Z), H?.disconnect();
    };
  }, [e]);
  const f = l.useMemo(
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
  ), { bounds: v, leftHubWidth: M, rightDrawerWidth: w, timelineHeight: k } = f, P = i.trackDensity, W = Xs[P], L = l.useCallback(
    (Z) => {
      o((H) => {
        const G = Z(H);
        return Zr(G), G;
      });
    },
    []
  ), B = l.useCallback(
    (Z) => {
      Number.isFinite(Z) && L((H) => {
        const G = fn(
          c.width,
          c.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), C = dt(
          Z,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), Q = a && s && H.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : H.rightDrawerWidth;
        return H.leftHubWidth === C && H.rightDrawerWidth === Q ? H : { ...H, leftHubWidth: C, rightDrawerWidth: Q };
      });
    },
    [c.width, c.height, a, s, L]
  ), y = l.useCallback(() => {
    B(Us);
  }, [B]), E = l.useCallback(
    (Z) => {
      Number.isFinite(Z) && L((H) => {
        const G = fn(
          c.width,
          c.height,
          {
            leftHubWidth: H.leftHubWidth,
            rightDrawerWidth: H.rightDrawerWidth,
            timelineHeight: H.timelineHeight
          },
          { leftHubActive: a, rightDrawerOpen: s }
        ), C = dt(
          Z,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), Q = a && s && H.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : H.leftHubWidth;
        return H.rightDrawerWidth === C && H.leftHubWidth === Q ? H : { ...H, leftHubWidth: Q, rightDrawerWidth: C };
      });
    },
    [c.width, c.height, a, s, L]
  ), D = l.useCallback(() => {
    E(Vs);
  }, [E]), F = l.useCallback(
    (Z) => {
      if (!Number.isFinite(Z)) return;
      const H = dt(
        Z,
        v.timelineMin,
        v.timelineMax
      );
      L(
        (G) => G.timelineHeight === H ? G : { ...G, timelineHeight: H }
      );
    },
    [v.timelineMin, v.timelineMax, L]
  ), q = l.useCallback(() => {
    const Z = dt(
      qs,
      v.timelineMin,
      v.timelineMax
    );
    L((H) => ({ ...H, timelineHeight: Z }));
  }, [v.timelineMin, v.timelineMax, L]), j = l.useCallback(
    (Z) => {
      Gs(Z) && L(
        (H) => H.trackDensity === Z ? H : { ...H, trackDensity: Z }
      );
    },
    [L]
  ), X = l.useCallback(() => {
    b((Z) => Z === "preview" ? "none" : "preview");
  }, []), R = l.useCallback(() => {
    b((Z) => Z === "timeline" ? "none" : "timeline");
  }, []), V = l.useCallback(() => {
    b("none");
  }, []), z = l.useMemo(
    () => ({
      "--aio-left-hub-width": `${M}px`,
      "--aio-right-drawer-width": `${w}px`,
      "--aio-timeline-height": `${k}px`,
      "--aio-track-row-height": `${W}px`
    }),
    [M, w, k, W]
  );
  return {
    leftHubWidth: M,
    rightDrawerWidth: w,
    timelineHeight: k,
    trackDensity: P,
    trackRowHeight: W,
    bounds: v,
    expandedZone: g,
    isResizing: m,
    layoutStyle: z,
    setLeftHubWidth: B,
    resetLeftHubWidth: y,
    setRightDrawerWidth: E,
    resetRightDrawerWidth: D,
    setTimelineHeight: F,
    resetTimelineHeight: q,
    setTrackDensity: j,
    toggleExpandPreview: X,
    toggleExpandTimeline: R,
    restoreExpandedZone: V,
    setIsResizing: h
  };
}
const Ur = 16;
function Yo({
  testId: e,
  orientation: n,
  ariaLabel: a,
  value: s,
  min: i,
  max: o,
  reverseDelta: c = !1,
  stepPx: d = Ur,
  title: g,
  onResizeStart: b,
  onResize: m,
  onResizeEnd: h,
  onReset: f
}) {
  const [v, M] = l.useState(!1), w = l.useRef(null), k = l.useRef(null), P = l.useRef({
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  });
  P.current = {
    min: i,
    max: o,
    reverseDelta: c,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  };
  const W = l.useCallback(() => {
    const y = w.current;
    if (y) {
      if (w.current = null, k.current = null, y.cleanup(), y.captureElement && typeof y.captureElement.releasePointerCapture == "function")
        try {
          y.captureElement.releasePointerCapture(y.pointerId);
        } catch {
        }
      M(!1), P.current.onResizeEnd?.();
    }
  }, []);
  l.useEffect(() => () => {
    W();
  }, [W]);
  const L = (y) => {
    if (typeof y.button == "number" && y.button !== 0) return;
    y.preventDefault(), y.stopPropagation(), W();
    const E = y.currentTarget, D = y.pointerId;
    if (k.current = D, typeof E.setPointerCapture == "function")
      try {
        E.setPointerCapture(D);
      } catch {
      }
    const F = n === "vertical" ? y.clientX : y.clientY, q = s, j = (R) => {
      const V = R;
      if (k.current !== null && typeof V.pointerId == "number" && V.pointerId !== k.current)
        return;
      const z = P.current, Z = z.orientation === "vertical" ? V.clientX : V.clientY;
      if (!Number.isFinite(Z)) return;
      const H = Z - F, G = z.reverseDelta ? -H : H, C = Math.max(
        z.min,
        Math.min(Math.max(z.min, z.max), Math.round(q + G))
      );
      z.onResize(C);
    }, X = (R) => {
      R.type !== "blur" && k.current !== null && typeof R.pointerId == "number" && R.pointerId !== k.current || W();
    };
    typeof window < "u" && (window.addEventListener("pointermove", j), window.addEventListener("pointerup", X), window.addEventListener("pointercancel", X), window.addEventListener("blur", X)), w.current = {
      startPos: F,
      startValue: q,
      pointerId: y.pointerId,
      captureElement: E,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", j), window.removeEventListener("pointerup", X), window.removeEventListener("pointercancel", X), window.removeEventListener("blur", X));
      }
    }, M(!0), b?.();
  }, B = (y) => {
    let E = 0;
    if (n === "vertical" ? y.key === "ArrowRight" ? E = 1 : y.key === "ArrowLeft" && (E = -1) : y.key === "ArrowDown" ? E = 1 : y.key === "ArrowUp" && (E = -1), E === 0) return;
    y.preventDefault();
    const D = (c ? -E : E) * d, F = Math.max(
      i,
      Math.min(Math.max(i, o), Math.round(s + D))
    );
    m(F);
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
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: L,
      onKeyDown: B,
      onDoubleClick: (y) => {
        y.preventDefault(), y.stopPropagation(), f();
      }
    }
  );
}
function Vr(e, n) {
  const a = n?.liveSyncPhase;
  return a === "sync_error" ? "dot-error" : a === "proposals_pending" || a === "bots_active" ? "dot-active" : a === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function qr(e, n, a, s, i, o) {
  if (o > 0)
    return `Orca Bots · Needs Me ${o}`;
  if (i > 0)
    return e === "zh-CN" ? `Orca Bots · ${i} 条待采纳` : `Orca Bots · ${i} pending`;
  const c = a?.liveSyncPhase;
  return c === "bots_active" || s > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(s, a?.connectedBotNames.length ?? 0)} live` : c === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : c === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function Kr(e, n) {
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
function Qo({
  projectName: e,
  locale: n,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: s = null,
  defaultResponderName: i = null,
  splitCompareOpen: o = !1,
  pluginProposalsOpen: c = !1,
  orcaConnection: d,
  orcaHostProbe: g,
  activeBotCount: b,
  pendingProposalCount: m,
  pendingNeedsMeCount: h = 0,
  githubBinding: f,
  orcaPopoverOpen: v,
  githubPopoverOpen: M,
  systemPopoverOpen: w,
  onRenameProject: k,
  onToggleOrcaPopover: P,
  onToggleGitHubPopover: W,
  onToggleSplitCompare: L,
  onTogglePluginProposals: B,
  onOpenExportModal: y,
  onToggleLocale: E,
  onToggleSystemPopover: D
}) {
  const [F, q] = l.useState(!1), [j, X] = l.useState(e), R = () => {
    q(!1);
    const G = j.trim();
    G && G !== e ? k(G) : X(e);
  }, V = Vr(g, d), z = qr(
    n,
    g,
    d,
    b,
    m,
    h
  ), Z = Kr(n, f), H = m + h;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          F ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: j,
              "aria-label": n === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (G) => X(G.target.value),
              onBlur: R,
              onKeyDown: (G) => {
                G.key === "Enter" && R(), G.key === "Escape" && (X(e), q(!1));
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
                X(e), q(!0);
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${V}`, "aria-hidden": "true" }),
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
              onClick: B,
              children: /* @__PURE__ */ t.jsx("span", { children: n === "zh-CN" ? `待采纳提案 / Needs Me (${H})` : `Proposals / Needs Me (${H})` })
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
              onClick: L,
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
              onClick: y,
              children: n === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${w ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": w,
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
              className: `aio-pill-btn ${v ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": v,
              "aria-haspopup": "dialog",
              onClick: P,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${V}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: z })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${M ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": M,
              "aria-haspopup": "dialog",
              onClick: W,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${Z.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: Z.label })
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
              onClick: y,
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
              onClick: E,
              children: n === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${w ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": n === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": w,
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
function ec({
  presence: e,
  containerRef: n,
  hidden: a = !1,
  nowMs: s,
  reducedMotion: i
}) {
  const [o, c] = l.useState(
    () => s ?? Date.now()
  ), [d, g] = l.useState(0), b = s ?? o, m = i ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  l.useEffect(() => {
    if (s !== void 0 || a || e.length === 0) return;
    c(Date.now());
    const f = setInterval(() => {
      c(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [s, a, e]), l.useEffect(() => {
    if (typeof window > "u" || a) return;
    const f = () => g((M) => M + 1);
    window.addEventListener("resize", f);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [e, a]);
  const h = l.useMemo(
    () => a ? [] : Rr(e, n?.current, b),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, b, n, d, a]
  );
  return a || h.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
      children: h.map(({ bot: f, point: v }) => /* @__PURE__ */ t.jsxs(
        "div",
        {
          className: `bot-cursor-node bot-cursor-status-${f.status}`,
          "data-testid": `bot-cursor-${f.botId}`,
          "data-bot-role": f.role,
          "data-target-anchor": f.targetAnchor,
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            transform: `translate3d(${v.x}px, ${v.y}px, 0)`,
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
                    fill: f.colorHex,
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
                  background: f.colorHex,
                  color: "#ffffff"
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-name", children: f.displayNameZh }),
                  /* @__PURE__ */ t.jsx("span", { className: "bot-cursor-bubble", children: f.actionBubbleZh })
                ]
              }
            )
          ]
        },
        f.botId
      ))
    }
  );
}
const Xr = 8, Da = 0.05, Gr = 184;
function Cs(e) {
  let n = !0, a = !1;
  const s = () => {
    a || (a = !0, e.onEndTransaction?.());
  }, i = (g) => {
    n && e.onMove(g);
  }, o = () => {
    e.windowTarget.removeEventListener("pointermove", i), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", c), e.windowTarget.removeEventListener("blur", c), e.windowTarget.removeEventListener("lostpointercapture", c), e.captureTarget?.removeEventListener("lostpointercapture", c);
  }, c = () => {
    if (n) {
      n = !1, o();
      try {
        e.onAbort();
      } finally {
        s();
      }
    }
  }, d = () => {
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
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", i), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", c), e.windowTarget.addEventListener("blur", c), e.windowTarget.addEventListener("lostpointercapture", c), e.captureTarget?.addEventListener("lostpointercapture", c), {
    isActive: () => n,
    dispose: () => {
      c();
    }
  };
}
function Jr() {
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
function Yr(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Qr(e, n) {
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
        shortLabel: n === "zh-CN" ? o === 1 ? i.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${c} 辅助音频` : `${c} Audio`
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
function eo(e) {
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
function to(e, n) {
  const a = Math.max(1, Vt(e, n)), i = Math.max(0, e.sourceRange.startTime.value) + a;
  if (e.mediaRef.availableRange) {
    const c = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(i, c);
  }
  const o = e.metadata?.mediaDurationFrames;
  return typeof o == "number" && Number.isFinite(o) && o > 0 ? Math.max(i, Math.round(o)) : i;
}
function ao(e, n) {
  const a = e >= 0 ? "+" : "", s = (e / Math.max(1, n)).toFixed(2);
  return `${a}${e}f / ${a}${s}s`;
}
function Ms(e) {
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
function tc({
  onImportMedia: e,
  importingMedia: n,
  locale: a,
  project: s,
  tracks: i,
  playhead: o,
  selectedClipId: c,
  botPresence: d,
  botActions: g,
  choreoEnteringTargets: b,
  canUndo: m = !1,
  canRedo: h = !1,
  lastTimelineError: f = null,
  nowMs: v,
  onSelectClip: M,
  onScrubPlayhead: w,
  onSplitAtPlayhead: k,
  onSplitClipAtFrame: P,
  onMoveClip: W,
  onTrimClip: L,
  onRippleDeleteClip: B,
  onCloseTrackGaps: y,
  onSnapCutsToBeats: E,
  onToggleTrackSolo: D,
  onToggleTrackMute: F,
  onToggleTrackLock: q,
  onAddVideoTrack: j,
  onAddAudioTrack: X,
  onInsertMediaClip: R,
  onUpsertSubtitleCue: V,
  onUndo: z,
  onRedo: Z,
  onBeginTimelineTransaction: H,
  onEndTimelineTransaction: G,
  trackDensity: C,
  onChangeTrackDensity: Q,
  isExpanded: Y = !1,
  onToggleExpand: de
}) {
  const [re, he] = l.useState("select"), [Ke, K] = l.useState(!0), [ae, ge] = l.useState(1), [Dt, qt] = l.useState("standard"), Rt = C ?? Dt, na = l.useCallback(
    (u) => {
      Q ? Q(u) : qt(u);
    },
    [Q]
  ), pt = l.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const S = Math.max(ba, Math.min(ga, u)), I = Math.round(S / Da) * Da, _ = Math.max(ba, Math.min(ga, I));
    return Number(_.toFixed(2));
  }, []), [ut, Bt] = l.useState(!1), [We, Oe] = l.useState(null), [Ee, _e] = l.useState(
    null
  ), [Le, It] = l.useState(null), [Te, tt] = l.useState(null), [Ft, sa] = l.useState(null), [ya, Kt] = l.useState(
    () => v ?? Date.now()
  ), De = l.useRef(null), at = l.useRef(null), nt = l.useRef(null), ft = l.useRef({ zoom: 1, displayTotalFrames: 1, playheadPct: 0 }), bt = l.useRef(null), Re = l.useRef(null), Ze = l.useRef(null);
  Ze.current = Le;
  const $e = l.useRef(null);
  $e.current = Te;
  const Xe = l.useRef(
    Jr()
  ), Ae = l.useRef(null), Ie = l.useRef(null), Ot = v ?? ya;
  l.useEffect(() => {
    if (v !== void 0 || d.length === 0) return;
    Kt(Date.now());
    const u = setInterval(() => {
      Kt(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [v, d]), l.useEffect(() => () => {
    Ae.current?.dispose(), Ae.current = null, bt.current && clearTimeout(bt.current), Re.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Re.current);
  }, []);
  const Ne = l.useCallback((u) => {
    sa(u), bt.current && clearTimeout(bt.current), bt.current = setTimeout(() => {
      sa(null);
    }, 3200);
  }, []);
  l.useEffect(() => {
    if (!f) {
      Ie.current = null;
      return;
    }
    f !== Ie.current && (Ie.current = f, Ne(f));
  }, [f, Ne]);
  const se = s.settings.fps, Ge = fr(s, 15), me = ae < 1 ? Math.max(Ge, Math.round(Ge / ae)) : Ge, gt = l.useMemo(
    () => i.reduce((u, S) => u + S.clips.length, 0),
    [i]
  ) === 0, Lt = l.useMemo(
    () => Qr(i, a),
    [i, a]
  ), mt = l.useMemo(() => br(s), [s]), le = l.useMemo(
    () => mt.filter((u) => u.isDownbeat).map((u) => u.frame),
    [mt]
  ), it = l.useMemo(
    () => Si(s),
    [s]
  ), Na = l.useMemo(
    () => gr(me, se, ae),
    [me, se, ae]
  ), Xt = Math.min(
    100,
    Math.max(0, o.value / Math.max(1, me) * 100)
  );
  ft.current = { zoom: ae, displayTotalFrames: me, playheadPct: Xt };
  const jt = l.useCallback(
    (u, S) => {
      const I = u.getBoundingClientRect(), _ = De.current?.getBoundingClientRect() ?? null, U = u.scrollLeft, J = u.clientWidth > 0 ? u.clientWidth : I.width, p = _ && _.width > 0 ? Math.max(0, _.left - I.left + U) : Gr, N = _ && _.width > 0 ? _.width : u.scrollWidth > p ? u.scrollWidth - p : J > p ? Math.max(
        1,
        (S > 1 ? J * S : J) - p
      ) : 0, A = u.scrollWidth > J ? u.scrollWidth - J : S > 1 && J > 0 ? Math.max(0, Math.round(J * S) - J) : 0;
      return {
        scrollRect: I,
        rulerRect: _,
        oldScrollLeft: U,
        viewportWidth: J,
        gutterWidth: p,
        trackWidth: N,
        maxScrollLeft: A
      };
    },
    []
  ), ia = l.useCallback(
    (u) => {
      const S = at.current;
      if (!S) return;
      const I = ft.current, _ = jt(S, I.zoom);
      if (_.trackWidth <= 0) return;
      let U;
      if (typeof u == "number" && Number.isFinite(u))
        U = u;
      else {
        const A = _.scrollRect.left + _.gutterWidth - _.oldScrollLeft + I.playheadPct / 100 * _.trackWidth, ee = _.scrollRect.left + _.gutterWidth, oe = _.scrollRect.left + _.viewportWidth;
        A >= ee && A <= oe ? U = A : U = ee + Math.max(0, oe - ee) / 2;
      }
      const J = U - _.scrollRect.left - _.gutterWidth, N = (_.oldScrollLeft + J) / _.trackWidth * Math.max(1, I.displayTotalFrames);
      nt.current = {
        anchorFrame: N,
        anchorViewportOffset: J,
        gutterWidth: _.gutterWidth
      };
    },
    [jt]
  ), we = l.useCallback(
    (u, S) => {
      nt.current || ia(S), ge((I) => {
        const _ = typeof u == "function" ? u(I) : u;
        return pt(_);
      });
    },
    [ia, pt]
  );
  l.useLayoutEffect(() => {
    const u = nt.current;
    if (!u) return;
    nt.current = null;
    const S = at.current;
    if (!S) return;
    const I = jt(S, ae);
    if (I.trackWidth <= 0) return;
    const U = u.anchorFrame / Math.max(1, me) * I.trackWidth - u.anchorViewportOffset, J = Math.max(
      0,
      Math.min(I.maxScrollLeft, Math.round(U))
    );
    S.scrollLeft = J;
  }, [ae, me, jt]), l.useEffect(() => {
    const u = at.current;
    if (!u) return;
    const S = (I) => {
      if (!(I.ctrlKey || I.metaKey)) return;
      I.preventDefault();
      const _ = I.deltaY < 0, U = _ ? 1.2 : 1 / 1.2;
      we((J) => {
        let p = pt(J * U);
        return _ && p <= J && J < ga ? p = pt(J + Da) : !_ && p >= J && J > ba && (p = pt(J - Da)), p;
      }, I.clientX);
    };
    return u.addEventListener("wheel", S, { passive: !1 }), () => {
      u.removeEventListener("wheel", S);
    };
  }, [pt, we]);
  const ra = l.useCallback(
    (u) => {
      const S = u && u > 0 ? u : De.current?.getBoundingClientRect().width || 960, I = Math.max(1, me / Math.max(1, se));
      return Math.max(10, S / I);
    },
    [me, se]
  ), vt = l.useCallback(
    (u) => {
      const S = [];
      for (const I of i)
        for (const _ of I.clips) {
          if (u && _.id === u) continue;
          const U = _.timelineStart.value, J = U + Vt(_, se);
          S.push(U, J);
        }
      return S;
    },
    [i, se]
  ), fe = l.useCallback(
    (u, S) => Ii({
      rawFrame: u,
      snappingEnabled: Ke,
      snapTolerancePx: Xr,
      zoomPxPerSec: ra(S?.laneWidthPx),
      fps: se,
      playheadFrame: S?.excludePlayhead ? -1 : o.value,
      clipEdgeFrames: vt(S?.excludeClipId),
      downbeatFrames: le
    }),
    [
      Ke,
      ra,
      se,
      o.value,
      vt,
      le
    ]
  ), je = l.useCallback(
    (u) => u ? i.find((S) => S.clips.some((I) => I.id === u)) ?? null : null,
    [i]
  ), ue = l.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const I = Lt.get(u.id)?.shortLabel ?? u.name;
      return Ne(
        a === "zh-CN" ? `「${I}」轨道已锁定，请先解锁后再编辑` : `Track "${I}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Lt, Ne, a]
  ), Je = l.useCallback(() => {
    if (!c) return;
    const u = je(c);
    ue(u) || k(c);
  }, [c, je, ue, k]), Gt = l.useCallback(() => {
    if (!c || !B) return;
    const u = je(c);
    ue(u) || (B(c), Ne(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    c,
    B,
    je,
    ue,
    Ne,
    a
  ]), oa = l.useCallback(() => {
    const u = je(c), S = u && u.kind === "video" ? u : i.find((I) => I.kind === "video") ?? i[0];
    S && (ue(S) || y(S.id));
  }, [c, je, i, ue, y]);
  l.useEffect(() => {
    if (typeof window > "u") return;
    const u = (S) => {
      if (Yr(S.target)) return;
      const I = S.key.toLowerCase();
      if ((S.metaKey || S.ctrlKey) && I === "b") {
        S.preventDefault(), Je();
        return;
      }
      if (!(S.metaKey || S.ctrlKey || S.altKey)) {
        if (S.shiftKey && I === "z") {
          S.preventDefault(), ge(1);
          return;
        }
        if (I === "a" || I === "v") {
          S.preventDefault(), he("select"), Oe(null);
          return;
        }
        if (I === "b") {
          S.preventDefault(), he("blade");
          return;
        }
        if (I === "n") {
          S.preventDefault(), K((_) => !_);
          return;
        }
        (S.key === "Delete" || S.key === "Backspace") && c && B && (S.preventDefault(), Gt());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Je,
    Gt,
    c,
    B
  ]);
  const zt = l.useCallback(
    (u, S) => {
      const I = Math.max(1, S.width), _ = Math.min(1, Math.max(0, (u - S.left) / I)), U = Math.min(Ge, Math.round(_ * me)), J = fe(U, {
        excludePlayhead: !0,
        laneWidthPx: I
      });
      _e(J.guideFrame), w(Mt(J.frame, se));
    },
    [Ge, me, fe, w, se]
  ), ka = (u) => {
    if (u.button !== 0) return;
    const S = De.current;
    if (!S) return;
    u.preventDefault(), Ae.current?.dispose(), Ae.current = null;
    let I = null;
    const _ = () => {
      Re.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(Re.current), Re.current = null), I = null;
    }, U = () => {
      Re.current = null, !(I === null || !De.current) && (zt(I, De.current.getBoundingClientRect()), I = null);
    }, J = Cs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        Ae.current = null, G?.();
      },
      onMove: (p) => {
        I = p.clientX, typeof requestAnimationFrame == "function" ? Re.current === null && (Re.current = requestAnimationFrame(U)) : U();
      },
      onCommit: () => {
        const p = I;
        _(), p !== null && De.current && zt(p, De.current.getBoundingClientRect()), _e(null);
      },
      onAbort: () => {
        _(), _e(null);
      },
      onCommitError: (p) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", p);
      }
    });
    Ae.current = J;
    try {
      const p = S.getBoundingClientRect();
      zt(u.clientX, p);
    } catch (p) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", p), J.dispose();
    }
  }, At = (u, S, I, _) => {
    if (u.button !== 0 || re === "blade" && S === "move" || (u.stopPropagation(), ue(I))) return;
    Ae.current?.dispose(), Ae.current = null;
    const J = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), p = Math.max(1, J?.width ?? 960), N = _.timelineStart.value, A = Math.max(1, Vt(_, se)), ee = N + A, oe = Math.max(0, _.sourceRange.startTime.value), be = to(_, se);
    let ve = 0, xe;
    if (I.kind === "video" || I.kind === "subtitle")
      for (const T of I.clips) {
        if (T.id === _.id) continue;
        const O = T.timelineStart.value, ke = O + Vt(T, se);
        ke <= N && ke > ve && (ve = ke), O >= ee && (xe === void 0 || O < xe) && (xe = O);
      }
    M(_.id);
    const He = {
      kind: S,
      clipId: _.id,
      sourceTrackId: I.id,
      sourceTrackKind: I.kind,
      startClientX: u.clientX,
      origStartFrame: N,
      origDurationFrames: A,
      origSourceInFrame: oe,
      mediaDurationFrames: be,
      minNeighborStartFrame: ve,
      maxNeighborEndFrame: xe,
      laneWidthPx: p,
      currentStartFrame: N,
      currentDurationFrames: A,
      targetTrackId: I.id,
      targetTrackKind: I.kind,
      deltaFrames: 0
    };
    It(He), Ze.current = He;
    const Se = (T) => {
      const O = Ze.current;
      if (!O) return;
      const ke = T.clientX - O.startClientX, Qe = Math.round(ke / O.laneWidthPx * me);
      if (O.kind === "move") {
        const Nt = Math.max(0, O.origStartFrame + Qe), kt = fe(Nt, {
          excludeClipId: O.clipId,
          laneWidthPx: O.laneWidthPx
        });
        _e(kt.guideFrame);
        let Pe = O.targetTrackId, ct = O.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Pt = document.elementsFromPoint(
            T.clientX,
            T.clientY
          );
          for (const Wt of Pt) {
            const wt = Wt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (wt) {
              const _t = i.find((Oa) => Oa.id === wt);
              _t && (Pe = _t.id, ct = _t.kind);
              break;
            }
          }
        }
        const ht = {
          ...O,
          currentStartFrame: kt.frame,
          targetTrackId: Pe,
          targetTrackKind: ct,
          deltaFrames: kt.frame - O.origStartFrame
        };
        Ze.current = ht, It(ht);
      } else if (O.kind === "trim-in") {
        const Nt = O.origStartFrame + Qe, kt = fe(Nt, {
          excludeClipId: O.clipId,
          laneWidthPx: O.laneWidthPx
        }), Pe = ss({
          edge: "in",
          currentStartFrame: O.origStartFrame,
          currentEndFrame: O.origStartFrame + O.origDurationFrames,
          currentSourceInFrame: O.origSourceInFrame,
          currentSourceOutFrame: O.origSourceInFrame + O.origDurationFrames,
          mediaDurationFrames: O.mediaDurationFrames,
          requestedFrame: kt.frame,
          fps: se,
          minStartFrame: O.minNeighborStartFrame
        });
        _e(kt.snapped ? Pe.clampedFrame : null);
        const ct = {
          ...O,
          currentStartFrame: Pe.nextStartFrame,
          currentDurationFrames: Pe.nextEndFrame - Pe.nextStartFrame,
          deltaFrames: Pe.nextStartFrame - O.origStartFrame
        };
        Ze.current = ct, It(ct);
      } else {
        const Nt = O.origStartFrame + O.origDurationFrames, kt = Nt + Qe, Pe = fe(kt, {
          excludeClipId: O.clipId,
          laneWidthPx: O.laneWidthPx
        }), ct = ss({
          edge: "out",
          currentStartFrame: O.origStartFrame,
          currentEndFrame: Nt,
          currentSourceInFrame: O.origSourceInFrame,
          currentSourceOutFrame: O.origSourceInFrame + O.origDurationFrames,
          mediaDurationFrames: O.mediaDurationFrames,
          requestedFrame: Pe.frame,
          fps: se,
          maxEndFrame: O.maxNeighborEndFrame
        });
        _e(Pe.snapped ? ct.clampedFrame : null);
        const ht = {
          ...O,
          currentDurationFrames: ct.nextEndFrame - ct.nextStartFrame,
          deltaFrames: ct.nextEndFrame - Nt
        };
        Ze.current = ht, It(ht);
      }
    }, ye = Cs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: H,
      onEndTransaction: () => {
        Ae.current = null, G?.();
      },
      onMove: Se,
      onAbort: () => {
        Ze.current = null, It(null), _e(null);
      },
      onCommit: () => {
        const T = Ze.current;
        if (Ze.current = null, It(null), _e(null), !!T)
          if (T.kind === "move") {
            const O = i.find(
              (ke) => ke.id === T.targetTrackId
            );
            O && O.kind !== T.sourceTrackKind ? Ne(
              a === "zh-CN" ? `「${Ms(T.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${T.sourceTrackKind} clip onto ${O.kind} track`
            ) : O && O.locked ? ue(O) : W && (T.currentStartFrame !== T.origStartFrame || T.targetTrackId !== T.sourceTrackId) && W(
              T.clipId,
              T.targetTrackId,
              Mt(T.currentStartFrame, se)
            );
          } else T.kind === "trim-in" && L ? T.deltaFrames !== 0 && L(
            T.clipId,
            "in",
            Mt(T.deltaFrames, se)
          ) : T.kind === "trim-out" && L && T.deltaFrames !== 0 && L(
            T.clipId,
            "out",
            Mt(T.deltaFrames, se)
          );
      },
      onCommitError: (T) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", T), Ne(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    Ae.current = ye;
  }, Jt = (u, S) => {
    const I = S.timelineStart.value, _ = Math.max(1, Vt(S, se)), U = I + _, p = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let N;
    if (p && p.width > 0) {
      const oe = Math.min(
        1,
        Math.max(0, (u.clientX - p.left) / p.width)
      );
      N = Math.round(oe * me);
    } else
      N = Math.round(I + _ / 2);
    const A = fe(N, {
      excludeClipId: S.id,
      laneWidthPx: p?.width
    }), ee = ns(se);
    return _ >= ee * 2 ? Math.min(U - ee, Math.max(I + ee, A.frame)) : Math.min(U - 1, Math.max(I + 1, A.frame));
  }, Ht = (u, S, I) => {
    if (re === "blade") {
      if (u.stopPropagation(), ue(S)) return;
      const _ = I.timelineStart.value, U = Math.max(1, Vt(I, se)), J = _ + U, p = ns(se), N = We && We.clipId === I.id ? We.frame : Jt(u, I);
      if (U < p * 2 || N - _ < p || J - N < p) {
        Ne(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${p} 帧` : `Cannot split: both resulting segments must be at least ${p} frames`
        ), Oe(null);
        return;
      }
      P ? P(I.id, N) : (w(Mt(N, se)), k(I.id)), Oe(null);
      return;
    }
    M(I.id);
  }, Tt = (u, S, I) => {
    if (!R) return;
    const _ = u.kind === "audio" ? "audio" : "video", U = S ? i.find((p) => p.id === S) : (() => {
      const p = i.filter((A) => A.kind === _);
      return p.find((A) => !A.locked) ?? p[0];
    })();
    if (!U) return;
    if (U.kind !== _) {
      Ne(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ms(U.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (ue(U)) return;
    R(U.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: I ?? o.value,
      durationFrames: Math.min(u.durationFrames, Math.round(se * 4)),
      mode: "insert"
    });
    const J = Lt.get(U.id);
    Ne(
      a === "zh-CN" ? `已将素材插入到 ${J?.shortLabel ?? U.name}` : `Inserted media onto ${J?.shortLabel ?? U.name}`
    );
  }, Ue = (u, S) => {
    u.preventDefault();
    const I = u.dataTransfer?.getData("application/x-ovs-media");
    if (I)
      try {
        const _ = JSON.parse(I), U = u.currentTarget.getBoundingClientRect(), J = U.width > 0 ? Math.min(1, Math.max(0, (u.clientX - U.left) / U.width)) : 0, p = Math.round(J * me);
        Tt(_, S.id, p);
      } catch {
      }
  }, Fe = l.useCallback(() => {
    const u = $e.current;
    if (!u || !V) {
      $e.current = null, tt(null);
      return;
    }
    const S = u.text.trim();
    if (!S) {
      $e.current = null, tt(null);
      return;
    }
    const I = Math.max(0, Math.round(u.startFrame)), _ = Math.max(I + 1, Math.round(u.endFrame));
    $e.current = null, tt(null), V(u.trackId, u.clipId, {
      id: u.cueId,
      range: as(
        Mt(I, se),
        Mt(_ - I, se)
      ),
      text: S
    });
  }, [V, se]), ze = l.useCallback(() => {
    $e.current = null, tt(null);
  }, []), rt = (u) => {
    if (ue(u) || !V) return;
    const S = u.clips[0];
    if (!S) return;
    const I = Math.max(0, o.value), _ = Math.max(12, Math.round(se * 2)), U = `cue_custom_${Date.now().toString(36).slice(-5)}`, J = {
      id: U,
      range: as(
        Mt(I, se),
        Mt(_, se)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    V(u.id, S.id, J), Xe.current.open();
    const p = {
      trackId: u.id,
      clipId: S.id,
      cueId: U,
      text: J.text,
      startFrame: I,
      endFrame: I + _
    };
    $e.current = p, tt(p);
  }, $t = d.filter(
    (u) => Ws(u, Ot)
  ), ot = g.slice(-3).reverse(), Ye = ot.length > 0 ? ot.map((u) => ({
    id: u.id,
    name: aa[u.role].displayNameZh,
    color: aa[u.role].colorHex,
    text: u.summaryZh
  })) : $t.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), xt = (u) => $t.find((S) => S.targetAnchor === u) ?? null, yt = (u) => {
    const S = vr(u.id, 36), I = S.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${I} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: S.map((_, U) => {
          const J = Math.max(2, _ * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: U * 4 + 0.5,
              y: (14 - J) / 2,
              width: 2.5,
              height: J,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            U
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${re === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": re,
      "data-snapping-enabled": Ke ? "true" : "false",
      "data-track-density": Rt,
      style: {
        "--aio-track-row-height": `${Xs[Rt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: Ye.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : Ye.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: "aio-role-swatch",
                    style: { background: u.color },
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ t.jsx("strong", { children: u.name }),
                /* @__PURE__ */ t.jsx("span", { children: u.text })
              ] }, u.id)) }),
              Ft && /* @__PURE__ */ t.jsx(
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
                  className: `aio-tool-btn ${re === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": re === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    he("select"), Oe(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${re === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": re === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => he("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${Ke ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": Ke,
                title: "磁吸对齐开关 (N)",
                onClick: () => K((u) => !u),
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
                disabled: gt || !c,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Je,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: gt || !c || !B,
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
                disabled: gt,
                onClick: oa,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: gt,
                onClick: E,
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
                disabled: !m || !z,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => z?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !h || !Z,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => Z?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ut ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": ut,
                onClick: () => Bt((u) => !u),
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
                children: Ba(o)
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
                max: Ge,
                step: 1,
                value: o.value,
                onChange: (u) => w(Mt(Number(u.target.value), se))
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
                ].map((u) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `aio-density-btn ${Rt === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Rt === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => na(u.id),
                    children: a === "zh-CN" ? u.zh : u.en
                  },
                  u.id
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
                  disabled: ae <= ba,
                  onClick: () => we((u) => bs(u, "out")),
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
                  value: ae,
                  onChange: (u) => we(Number(u.target.value))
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
                  disabled: ae >= ga,
                  onClick: () => we((u) => bs(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ae * 100),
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
                onClick: () => de?.(),
                children: Y ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        ut && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: it.map((u) => {
            const S = Xa(u.label), I = (u.durationFrames / Math.max(1, se)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (_) => {
                  _.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: S }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    I,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => Tt(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        gt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: at, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ae > 1 ? `${Math.round(ae * 100)}%` : "100%" },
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
                      disabled: !X,
                      onClick: () => X?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: De,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": Ge,
                    "aria-valuenow": o.value,
                    tabIndex: 0,
                    onPointerDown: ka,
                    children: [
                      Na.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      Ee !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, Ee / Math.max(1, me) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-playhead-handle",
                          "data-testid": "timeline-playhead-handle",
                          style: { left: `${Xt}%` },
                          title: Ba(o)
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((u) => {
                const S = Lt.get(u.id), I = S?.anchor ?? `track:${u.id}`, _ = S?.shortLabel ?? u.name, U = xt(I), J = Le !== null && Le.kind === "move" && Le.targetTrackId === u.id && Le.sourceTrackId !== u.id, p = b?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${J ? "aio-track-drop-target" : ""} ${p !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": I,
                    "data-ovs-choreo-entering": p !== void 0 ? "true" : void 0,
                    style: U || p !== void 0 ? {
                      ...U ? {
                        boxShadow: `inset 0 0 0 1.5px ${U.colorHex}`,
                        background: `${U.colorHex}12`
                      } : {},
                      ...p !== void 0 ? { "--stagger-index": p } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: _ }),
                          U && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${I}`,
                              style: { background: U.colorHex },
                              children: U.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && V && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => rt(u),
                              children: "+字幕"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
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
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.muted ? "mute-active" : ""}`,
                              "data-testid": `track-mute-${u.id}`,
                              "aria-pressed": u.muted,
                              "aria-label": "静音",
                              title: "静音 (M)",
                              onClick: () => F(u.id),
                              children: "M"
                            }
                          ),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: `mute-btn ${u.locked ? "aio-lock-active" : ""}`,
                              "data-testid": `track-lock-${u.id}`,
                              "aria-pressed": u.locked,
                              "aria-label": "锁定",
                              title: "锁定轨道 (L)",
                              onClick: () => q(u.id),
                              children: "L"
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "aio-track-lane",
                          "data-testid": `track-lane-${u.id}`,
                          onDragOver: (N) => N.preventDefault(),
                          onDrop: (N) => Ue(N, u),
                          onMouseLeave: () => {
                            We?.trackId === u.id && Oe(null);
                          },
                          children: [
                            u.locked && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-track-lock-overlay",
                                "data-testid": `track-lock-overlay-${u.id}`,
                                "aria-hidden": "true"
                              }
                            ),
                            mt.filter((N) => N.isDownbeat).map((N) => {
                              const A = Math.min(
                                100,
                                N.frame / Math.max(1, me) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${A}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${N.id}`
                              );
                            }),
                            Ee !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, Ee / Math.max(1, me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            We && We.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, We.frame / Math.max(1, me) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "playhead-line",
                                style: { left: `${Xt}%` },
                                "aria-hidden": "true"
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (N) => N.subtitleCues.map((A) => {
                                const ee = A.range.startTime.value, oe = Math.max(1, A.range.duration.value), be = ee / Math.max(1, me) * 100, ve = Math.max(
                                  8,
                                  oe / Math.max(1, me) * 100
                                ), xe = Te !== null && Te.cueId === A.id, He = b?.[A.id], Se = `clip:${A.id}`, ye = xt(Se);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${xe ? "aio-subtitle-editing" : ""} ${He !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${A.id}`,
                                    "data-ovs-target": Se,
                                    "data-ovs-choreo-entering": He !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${be}%`,
                                      width: `${ve}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...ye ? {
                                        borderColor: ye.colorHex,
                                        boxShadow: `0 0 0 1.5px ${ye.colorHex}`
                                      } : {},
                                      ...He !== void 0 ? { "--stagger-index": He } : {}
                                    },
                                    onClick: () => M(N.id),
                                    onDoubleClick: (T) => {
                                      if (T.stopPropagation(), ue(u)) return;
                                      Xe.current.open();
                                      const O = {
                                        trackId: u.id,
                                        clipId: N.id,
                                        cueId: A.id,
                                        text: A.text,
                                        startFrame: ee,
                                        endFrame: ee + oe
                                      };
                                      $e.current = O, tt(O);
                                    },
                                    children: xe ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (T) => T.stopPropagation(),
                                        onPointerDown: (T) => T.stopPropagation(),
                                        onBlur: (T) => {
                                          const O = T.relatedTarget, ke = !!(O && T.currentTarget.contains(O));
                                          Xe.current.handleBlur(
                                            ke,
                                            Fe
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
                                              value: Te.text,
                                              onChange: (T) => {
                                                const O = T.target.value;
                                                tt((ke) => {
                                                  const Qe = ke ? { ...ke, text: O } : null;
                                                  return $e.current = Qe, Qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), Xe.current.handleKeyDown(
                                                  T.key,
                                                  Fe,
                                                  ze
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
                                              value: Te.startFrame,
                                              onChange: (T) => {
                                                const O = Number(T.target.value);
                                                tt((ke) => {
                                                  const Qe = ke ? { ...ke, startFrame: O } : null;
                                                  return $e.current = Qe, Qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), Xe.current.handleKeyDown(
                                                  T.key,
                                                  Fe,
                                                  ze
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
                                              value: Te.endFrame,
                                              onChange: (T) => {
                                                const O = Number(T.target.value);
                                                tt((ke) => {
                                                  const Qe = ke ? { ...ke, endFrame: O } : null;
                                                  return $e.current = Qe, Qe;
                                                });
                                              },
                                              onKeyDown: (T) => {
                                                (T.key === "Enter" || T.key === "Escape") && (T.preventDefault(), Xe.current.handleKeyDown(
                                                  T.key,
                                                  Fe,
                                                  ze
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
                                                Xe.current.handleExplicitSave(
                                                  Fe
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
                                        children: A.text
                                      }
                                    )
                                  },
                                  A.id
                                );
                              })
                            ) : u.clips.map((N) => {
                              const A = Le?.clipId === N.id, ee = A ? Le.currentStartFrame : N.timelineStart.value, oe = A ? Le.currentDurationFrames : Math.max(1, Vt(N, se)), be = ee / Math.max(1, me) * 100, ve = Math.max(
                                4,
                                oe / Math.max(1, me) * 100
                              ), xe = N.id === c, He = `clip:${N.id}`, Se = xt(He), ye = b?.[N.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": xe,
                                  "data-testid": `timeline-clip-${N.id}`,
                                  "data-clip-start-frame": ee,
                                  "data-clip-duration-frames": oe,
                                  "data-ovs-target": He,
                                  "data-ovs-choreo-entering": ye !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${eo(u.kind)} ${xe ? "clip-selected" : ""} ${A ? "clip-dragging" : ""} ${ye !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${be}%`,
                                    width: `${ve}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Se ? {
                                      borderColor: Se.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Se.colorHex}`
                                    } : {},
                                    ...ye !== void 0 ? { "--stagger-index": ye } : {}
                                  },
                                  onPointerDown: (T) => At(T, "move", u, N),
                                  onMouseMove: (T) => {
                                    if (re !== "blade" || u.locked) return;
                                    const O = Jt(T, N);
                                    Oe({
                                      trackId: u.id,
                                      clipId: N.id,
                                      frame: O
                                    });
                                  },
                                  onClick: (T) => Ht(T, u, N),
                                  onKeyDown: (T) => {
                                    (T.key === "Enter" || T.key === " ") && (T.preventDefault(), M(N.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${N.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (T) => At(T, "trim-in", u, N)
                                      }
                                    ),
                                    N.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${N.id}`,
                                        title: `入场转场 · ${N.transitionIn.presetId} (${N.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          N.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: N.name }),
                                      N.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${N.id}`,
                                          title: `公式与架构动效 · ${N.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      N.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${N.id}`,
                                          title: `3D 动效 · ${N.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!N.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${N.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Se && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${N.id}`,
                                          style: { background: Se.colorHex },
                                          children: Se.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && yt(N),
                                    N.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${N.id}`,
                                        title: `出场转场 · ${N.transitionOut.presetId} (${N.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          N.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    A && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: ao(Le.deltaFrames, se)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${N.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (T) => At(T, "trim-out", u, N)
                                      }
                                    )
                                  ]
                                },
                                N.id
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
const no = [0.5, 1, 1.5];
function so({
  locale: e,
  request: n,
  ceilingUsd: a,
  onChangeCeilingUsd: s
}) {
  const i = e === "zh-CN", o = n.recommendedCeilingUsd || 0.5, c = Number.isFinite(a) && a > 0 ? a : o, [d, g] = l.useState(() => c.toFixed(2)), [b, m] = l.useState(!1);
  return l.useEffect(() => {
    b || g(c.toFixed(2));
  }, [c, b]), /* @__PURE__ */ t.jsxs(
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
                value: d,
                onFocus: () => m(!0),
                onChange: (h) => {
                  const f = h.target.value;
                  g(f);
                  const v = Number.parseFloat(f);
                  Number.isFinite(v) && v > 0 && s(v);
                },
                onBlur: () => {
                  m(!1);
                  const h = Number.parseFloat(d);
                  if (Number.isFinite(h) && h > 0) {
                    const f = Math.min(1e3, Math.max(0.01, h));
                    s(f), g(f.toFixed(2));
                  } else
                    g(c.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: no.map((h) => {
            const f = Math.abs(c - h) < 1e-3, v = Math.abs(h - o) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${f ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  m(!1), g(h.toFixed(2)), s(h);
                },
                children: [
                  "$",
                  h.toFixed(2),
                  v ? i ? "（推荐）" : " (Rec)" : ""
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
const io = {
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
function ro(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function oo({
  locale: e,
  card: n,
  activePlan: a,
  conflictSession: s,
  autoApprovePolicy: i,
  conflictAuditLog: o,
  rolledBackAuditIds: c = [],
  activeCompareCandidateId: d,
  errorMessage: g,
  actionPending: b = !1,
  onSelectOption: m,
  onFreeformReply: h,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: M
}) {
  const [w, k] = l.useState(""), [P, W] = l.useState({}), [L, B] = l.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), y = l.useRef(!0), E = l.useRef(!1), [D, F] = l.useState(!1);
  l.useEffect(() => (y.current = !0, () => {
    y.current = !1;
  }), []);
  const q = io[n.triggerKind], j = i ?? ji, X = [...n.options].sort((C, Q) => C.recommended && !Q.recommended ? -1 : !C.recommended && Q.recommended ? 1 : 0), R = a ? Math.round(
    a.steps.reduce((C, Q) => {
      const Y = P[Q.stepId], de = Y?.enabledByUser ?? Q.enabledByUser, re = !!Y?.downgradeToLocal;
      return !de || re || Q.routeTier !== "external_paid_hero" ? C : C + Q.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, V = (C) => {
    C.preventDefault();
    const Q = w.trim();
    Q && (h(n, Q), k(""));
  }, z = s?.candidates[0] ?? null, Z = Xa(n.pausedNodeId), H = new Set(c), G = (o ?? []).filter(
    (C) => !H.has(C.auditId)
  );
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `needs-me-card ${q.toneClass}`,
      "data-testid": `needs-me-card-${n.triggerKind}`,
      "data-decision-id": n.decisionId,
      "data-paused-node": n.pausedNodeId,
      "data-orca-needs-you-sync": n.orcaNativeNeedsYouSync ? "true" : "false",
      "aria-label": q.badgeZh,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "needs-me-head", children: [
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-badge", children: e === "zh-CN" ? q.badgeZh : q.badgeEn }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${Z}` : `Paused: ${Z}` })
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
                    (R ?? a.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  a.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: a.steps.map((C) => {
                const Q = P[C.stepId], Y = Q?.enabledByUser ?? C.enabledByUser, de = !!Q?.downgradeToLocal, re = ro(C, de);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${Y ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${C.stepId}`,
                    "data-route-tier": de ? "local_zero_cost" : C.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: Y,
                            onChange: (he) => W((Ke) => ({
                              ...Ke,
                              [C.stepId]: {
                                ...Ke[C.stepId],
                                enabledByUser: he.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: C.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${re.cls}`, children: re.label }),
                        C.routeTier === "external_paid_hero" && !de && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${C.stepId}`,
                            onClick: () => W((he) => ({
                              ...he,
                              [C.stepId]: {
                                ...he[C.stepId],
                                downgradeToLocal: !0
                              }
                            })),
                            children: "降级本地"
                          }
                        )
                      ] })
                    ]
                  },
                  C.stepId
                );
              }) })
            ]
          }
        ),
        n.providerBudgetRequest && /* @__PURE__ */ t.jsx(
          so,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: L,
            onChangeCeilingUsd: B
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
                /* @__PURE__ */ t.jsx("ul", { children: s.failingQcItemsZh.map((C) => /* @__PURE__ */ t.jsx("li", { children: C }, C)) })
              ] }),
              z && s.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score-head", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "needs-me-rank-pill", children: "#1 推荐最优方案" }),
                  /* @__PURE__ */ t.jsxs("strong", { className: "needs-me-score-num", "data-testid": "conflict-top-score", children: [
                    z.score.weightedTotal,
                    " 分"
                  ] }),
                  f && /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn btn-secondary btn-compact ${d === z.candidateId ? "aio-btn-active" : ""}`,
                      "data-testid": "conflict-split-compare-btn",
                      onClick: () => f(
                        z.candidateId,
                        z.patchPayload
                      ),
                      children: d === z.candidateId ? "退出分屏对比" : "分屏对比"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsx("div", { className: "needs-me-axes-grid", "data-testid": "conflict-4axis-bars", children: [
                  {
                    key: "av",
                    label: "音画卡点 (30%)",
                    val: z.score.avSyncAndBeatScore
                  },
                  {
                    key: "asset",
                    label: "视觉一致 (25%)",
                    val: z.score.assetConsistencyScore
                  },
                  {
                    key: "audio",
                    label: "广播音频 (25%)",
                    val: z.score.broadcastAudioScore
                  },
                  {
                    key: "narrative",
                    label: "叙事完整 (20%)",
                    val: z.score.narrativeIntegrityScore
                  }
                ].map((C) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-row", children: [
                  /* @__PURE__ */ t.jsxs("div", { className: "needs-me-axis-meta", children: [
                    /* @__PURE__ */ t.jsx("span", { children: C.label }),
                    /* @__PURE__ */ t.jsx("span", { children: C.val })
                  ] }),
                  /* @__PURE__ */ t.jsx("div", { className: "needs-me-axis-track", children: /* @__PURE__ */ t.jsx(
                    "div",
                    {
                      className: "needs-me-axis-fill",
                      style: { width: `${C.val}%` }
                    }
                  ) })
                ] }, C.key)) })
              ] }),
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: s.candidates.map((C, Q) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${C.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      Q + 1,
                      " ",
                      C.origin === "hybrid_merged" ? "融合最优" : C.authorBotIds.map((Y) => Xa(Y)).join(" + "),
                      " · ",
                      C.summaryZh
                    ] }),
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-score", children: [
                      C.score.weightedTotal,
                      "分"
                    ] })
                  ]
                },
                C.candidateId
              )) }),
              v && /* @__PURE__ */ t.jsx(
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
                        checked: j.mode === "authorized_bot_auto",
                        onChange: (C) => v(C.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      j.mode === "authorized_bot_auto" ? `开启 · >=${j.minOutcomeScore}分且领先+${j.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              G.length > 0 && M && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: G.slice(-2).map((C, Q) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  Q + 1,
                  " · ",
                  C.scoreDeltaSummary
                ] }),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "needs-mini-link",
                    "data-testid": `rollback-audit-${C.auditId}`,
                    onClick: () => M(C.auditId),
                    children: "一键撤销"
                  }
                )
              ] }, C.auditId)) })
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
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: X.map((C) => {
          const Q = n.providerBudgetRequest, de = !!Q && C.actionType === "approve_plan" ? Q?.pricingUnknown ? `允许并预留 $${L.toFixed(2)} 上限${C.recommended ? "（推荐）" : ""}` : Math.abs(L - (Q?.recommendedCeilingUsd ?? 0)) < 1e-3 ? C.labelZh : `确认生成（上限 $${L.toFixed(2)}）${C.recommended ? "（推荐）" : ""}` : C.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${C.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${C.optionId}`,
              "data-action-type": C.actionType,
              disabled: !!(b || D),
              "aria-busy": !!(b || D),
              onClick: () => {
                if (b || E.current) return;
                const re = n.providerBudgetRequest && C.actionType === "approve_plan" ? {
                  ...C,
                  payload: {
                    ...C.payload,
                    maxBudgetCeilingUsd: L
                  }
                } : C;
                E.current = !0;
                const he = m(
                  n,
                  re,
                  P
                );
                he && typeof he.then == "function" ? (F(!0), he.finally(() => {
                  E.current = !1, y.current && F(!1);
                }).catch(() => {
                })) : E.current = !1;
              },
              children: de
            },
            C.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: V, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: w,
              onChange: (C) => k(C.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function co(e) {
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
  const o = new Int32Array(e.length + 1), c = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    o[m] = e[m] === "`" ? m : o[m + 1], c[m] = !a[m] && e[m] === "*" ? m : c[m + 1], d[m] = !a[m] && e[m] === "]" ? m : d[m + 1];
  const g = [];
  let b = 0;
  for (let m = 0; m < e.length; m++) {
    let h, f;
    if (a[m + 1])
      f = m + 1, h = e[f];
    else if (e[m] === "`" && o[m + 1] > m + 1)
      f = o[m + 1], h = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, f) }, m);
    else if (e[m] === "[") {
      const v = d[m + 1];
      if (v <= m + 1 || e[v + 1] !== "(" || (f = s[v + 1], f <= v + 2)) continue;
      const M = co(e.slice(v + 2, f)), w = xa(e.slice(m + 1, v), n + 1);
      h = M ? /* @__PURE__ */ t.jsx("a", { href: M, target: "_blank", rel: "noopener noreferrer", children: w }, m) : /* @__PURE__ */ t.jsx(l.Fragment, { children: w }, m);
    } else if (e[m] === "*") {
      const v = e[m + 1] === "*", M = m + (v ? 2 : 1), w = c[M] ?? 0;
      if (w <= M || v && e[w + 1] !== "*") continue;
      const k = xa(e.slice(M, w), n + 1);
      f = w + (v ? 1 : 0), h = v ? /* @__PURE__ */ t.jsx("strong", { children: k }, m) : /* @__PURE__ */ t.jsx("em", { children: k }, m);
    } else continue;
    g.push(e.slice(b, m), h), b = f + 1, m = f;
  }
  return g.push(e.slice(b)), g;
}
const Js = /^\s*```/, Ys = /^\s*(#{1,6})\s+(.+)$/, Cn = /^\s*([-*]|(\d+)\.)\s+(.+)$/, Ra = /^\s*>\s?/, Ss = (e) => Js.test(e) || Ys.test(e) || Cn.test(e) || Ra.test(e);
function Mn(e) {
  const n = e.trim(), a = [];
  let s = 0;
  for (let i = 0; i < n.length; i++)
    n[i] === "\\" ? i++ : n[i] === "|" && (i > 0 && a.push(n.slice(s, i).trim()), s = i + 1);
  return s < n.length && a.push(n.slice(s).trim()), a;
}
function lo(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const a = Mn(e), s = Mn(n);
  if (!a.length || a.length !== s.length || !s.every((o) => /^:?-+:?$/.test(o))) return;
  const i = s.map((o) => o.endsWith(":") ? o.startsWith(":") ? "center" : "right" : o.startsWith(":") ? "left" : void 0);
  return { cells: a, align: i };
}
const Is = (e) => xa(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function js(e) {
  return e.map((n, a) => /* @__PURE__ */ t.jsxs(l.Fragment, { children: [
    a > 0 && /* @__PURE__ */ t.jsx("br", {}),
    xa(n)
  ] }, a));
}
function uo({ text: e }) {
  const n = e.split(/\r\n?|\n/), a = [];
  let s = 0;
  for (; s < n.length; ) {
    const i = s, o = n[s++];
    if (!o.trim()) continue;
    const c = o.match(Ys), d = o.match(Cn), g = lo(o, n[s]);
    if (Js.test(o)) {
      const b = [];
      for (; s < n.length && !/^\s*```\s*$/.test(n[s]); ) b.push(n[s++]);
      s < n.length && s++, a.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: b.join(`
`) }) }, i));
    } else if (c) {
      const b = c[1].length === 1 ? "h1" : c[1].length === 2 ? "h2" : "h3";
      a.push(/* @__PURE__ */ t.jsx(b, { children: xa(c[2]) }, i));
    } else if (d) {
      const b = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = n[s]?.match(Cn);
        if (!f || b !== (f[2] !== void 0)) break;
        m.push(f[3]), s++;
      }
      const h = b ? "ol" : "ul";
      a.push(/* @__PURE__ */ t.jsx(h, { start: b ? Number(d[2]) : void 0, children: m.map((f, v) => /* @__PURE__ */ t.jsx("li", { children: xa(f) }, v)) }, i));
    } else if (Ra.test(o)) {
      const b = [o.replace(Ra, "")];
      for (; s < n.length && Ra.test(n[s]); ) b.push(n[s++].replace(Ra, ""));
      a.push(/* @__PURE__ */ t.jsx("blockquote", { children: js(b) }, i));
    } else if (g) {
      s++;
      const b = [];
      for (; s < n.length && n[s].trim() && !Ss(n[s]); )
        b.push(Mn(n[s++]));
      a.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, h) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[h] }, children: Is(m) }, h)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: b.map((m, h) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((f, v) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[v] }, children: Is(m[v] ?? "") }, v)) }, h)) })
      ] }) }, i));
    } else {
      const b = [o];
      for (; s < n.length && n[s].trim() && !Ss(n[s]); ) b.push(n[s++]);
      a.push(/* @__PURE__ */ t.jsx("p", { children: js(b) }, i));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: a });
}
function mo({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: a,
  onSubmitTasteCorrection: s,
  onDirectExport: i
}) {
  const { report: o } = e, [c, d] = l.useState(!1), [g, b] = l.useState(!1), [m, h] = l.useState(
    e.contactSheetPreviewDataUrl
  ), [f, v] = l.useState(!1), [M, w] = l.useState(null), k = m ?? e.contactSheetPreviewDataUrl, P = async () => {
    const y = !c;
    if (d(y), w(null), y && !k && a && (e.videoPath || e.contactSheetPngPath)) {
      v(!0);
      try {
        const E = await a({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        E && E.startsWith("data:image/png;base64,") && h(E);
      } catch (E) {
        w(
          E instanceof Error ? E.message : "接触表预览加载失败。"
        );
      } finally {
        v(!1);
      }
    }
  }, W = o.gradeTier === "S" ? "ovs-tier-s" : o.gradeTier === "A" ? "ovs-tier-a" : o.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", L = o.purityHardGatePassed ? o.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${o.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", B = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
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
                className: `ovs-aesthetic-tier-pill ${W}`,
                "data-testid": "aesthetic-grade-tier",
                children: o.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              o.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: L })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            o.round
          ] })
        ] }),
        o.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: o.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Ti.map((y) => {
          const E = $i[y], D = o.dimensions[y];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${D.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: E.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  D.earnedPoints,
                  "/",
                  D.maxPoints
                ] })
              ]
            },
            y
          );
        }) }),
        o.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: o.purityViolationReasonsZh.map((y, E) => /* @__PURE__ */ t.jsx("li", { children: y }, E)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": c,
              onClick: () => void P(),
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
              onClick: () => b((y) => !y),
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
              f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              M && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: M }),
              k ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: k,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: B ? `已生成本地 1920x1080 接触表（${B}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        s && /* @__PURE__ */ t.jsx(
          Ui,
          {
            open: g,
            report: o,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => b(!1),
            onSubmitTasteCorrection: s
          }
        )
      ]
    }
  );
}
function ho({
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
            const d = typeof o == "string" ? o : o.timecode ? `${o.timecode} · ${o.label}` : o.label;
            return /* @__PURE__ */ t.jsx("li", { children: d }, c);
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
function po(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function fo(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
function bo({ messageId: e, steps: n, live: a }) {
  const s = l.useRef(null);
  return l.useEffect(() => {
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
function go(e, n) {
  const a = /* @__PURE__ */ new Map();
  for (const o of e)
    o.kind === "tool" && a.set(o.label, (a.get(o.label) ?? 0) + 1);
  const i = [Array.from(a, ([o, c]) => c > 1 ? `${o} ×${c}` : o).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${i ? `（${i}）` : ""}`;
}
const vo = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], Ts = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, xo = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function yo(e) {
  return aa[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function No(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
function ac({
  locale: e,
  demoBusy: n,
  demoStatusMessage: a,
  pendingPatches: s,
  takeProposals: i,
  activeComparePatchId: o,
  activeCompareCandidateId: c = null,
  guardrailMessage: d,
  permissionMode: g = "ask_before_generating",
  budgetGuard: b = Fi,
  costLedger: m = [],
  activeExecutionPlan: h = null,
  pendingNeedsMeCards: f = [],
  conflictSessions: v = [],
  autoApprovePolicy: M,
  conflictAuditLog: w = [],
  rolledBackAuditIds: k = [],
  initialCostLedgerOpen: P = !1,
  roomTitle: W = null,
  roomMode: L = "local_builtin_studio",
  orcaGroupTitle: B,
  orcaConnected: y = !1,
  discoveredBots: E,
  defaultResponderBotId: D = "director-bot",
  roomMessages: F = [],
  harnessManifest: q,
  continueInOrcaNote: j = null,
  orcaDispatchFeedback: X,
  projectName: R = "未命名工程",
  environments: V = [],
  activeEnvironmentId: z = "local",
  onSelectEnvironment: Z,
  installedEngines: H = [],
  loadingEngines: G = !1,
  engineModels: C = [],
  loadingModels: Q = !1,
  selectedAgentId: Y = null,
  selectedModelId: de = null,
  selectedEffort: re = null,
  onSelectEngine: he,
  onSelectModel: Ke,
  onSelectEffort: K,
  memberSessions: ae = [],
  activeSessionId: ge = null,
  loadingSessions: Dt = !1,
  onOpenSessionsPopover: qt,
  onSelectSession: Rt,
  onCreateNewSession: na,
  onRenameSession: pt,
  mentionOnlyMode: ut = !1,
  onToggleMentionOnlyMode: Bt,
  onSteerNowMessage: We,
  onResolveRuntimeApproval: Oe,
  onRecoverFailedMessage: Ee,
  onOpenRoleSoulEditor: _e,
  queuedFollowUps: Le = [],
  nativeFollowUp: It = !1,
  canRetryOrcaReply: Te,
  onRetryOrcaReply: tt,
  canUndoChatActions: Ft,
  onUndoChatActions: sa,
  onAdoptChatActions: ya,
  onConfirmChatMedia: Kt,
  onConfirmAllChatMedia: De,
  teamLiveStatus: at = [],
  initialTeamMenuOpen: nt = !1,
  initialMoreMenuOpen: ft = !1,
  initialMembersPopoverOpen: bt = !1,
  onSetDefaultResponderBotId: Re,
  onOpenManageBotsDrawer: Ze,
  onOpenImportOrcaGroupWizard: $e,
  onOpenCreateTeamTemplateWizard: Xe,
  onRetryOrcaDispatch: Ae,
  onPickAttachments: Ie,
  onDropAttachments: Ot,
  onSendRoomMessage: Ne,
  onInterruptTurn: se,
  onQueueFollowUp: Ge,
  onRunFourBotDemo: me,
  onSendInstruction: st,
  onAcceptPatch: gt,
  onRetryPatch: Lt,
  onRejectPatch: mt,
  onToggleComparePatch: le,
  onPromoteTakeProposal: it,
  onChangePermissionMode: Na,
  onUpdateBudgetCap: Xt,
  onSelectNeedsMeOption: jt,
  onFreeformNeedsMeReply: ia,
  onToggleSplitCompareCandidate: we,
  onToggleAutoApprovePolicy: ra,
  onRollbackConflictAudit: vt,
  shotRoutingPreview: fe = null,
  onOpenModelSettings: je,
  virtualGroupRelayStatus: ue = null,
  onStopTeamCollaboration: Je,
  defaultAestheticScopeTag: Gt,
  onLoadContactSheetPreview: oa,
  onSubmitTasteCorrection: zt,
  onDirectExportFromAesthetic: ka,
  hostAdapter: At,
  onProviderNeedsMeCard: Jt,
  onApproveUniversalProviderBudget: Ht,
  onRejectUniversalProviderBudget: Tt,
  onUpsertNeedsMeCard: Ue,
  onDismissNeedsMeCard: Fe,
  disableProviderNeedsMeSubscription: ze = !1,
  pendingNeedsMeDecisionIds: rt,
  onResumeApprovedProviderTurn: $t
}) {
  const [ot, Ye] = l.useState(""), [xt, yt] = l.useState(nt), [u, S] = l.useState(ft), [I, _] = l.useState(
    bt
  ), [U, J] = l.useState(P), [p, N] = l.useState(!1), [A, ee] = l.useState(!1), [oe, be] = l.useState(!1), [ve, xe] = l.useState(!1), [He, Se] = l.useState({}), [ye, T] = l.useState([]), [O, ke] = l.useState(null), [Qe, Nt] = l.useState(!1), [kt, Pe] = l.useState(!1), [ct, ht] = l.useState(!1), [Pt, Wt] = l.useState(null), [Et, wt] = l.useState(), [_t, Oa] = l.useState(-1), [ni, si] = l.useState([]), wa = l.useRef(), [ii, ri] = l.useState({}), [Rn, Ja] = l.useState([]), [oi, La] = l.useState(null), [Fn, ci] = l.useState({}), lt = l.useRef(/* @__PURE__ */ new Set()), [li, ca] = l.useState(() => /* @__PURE__ */ new Set()), Ya = l.useRef(Ue);
  Ya.current = Ue;
  const Qa = ze ? void 0 : At?.onProviderNeedsMeCard ?? Jt;
  l.useEffect(() => {
    if (!Qa) return;
    const r = Qa((x) => {
      if (Ya.current) {
        Ya.current(x);
        return;
      }
      Ja(($) => {
        const te = $.findIndex((ce) => ce.decisionId === x.decisionId);
        return te >= 0 ? $.map((ce, pe) => pe === te ? x : ce) : [...$, x];
      });
    });
    return () => {
      r?.();
    };
  }, [Qa]);
  const la = l.useMemo(() => {
    const r = /* @__PURE__ */ new Map();
    for (const x of f)
      r.set(x.decisionId, x);
    for (const x of Rn)
      r.has(x.decisionId) || r.set(x.decisionId, x);
    return Array.from(r.values());
  }, [f, Rn]), di = async (r, x, $) => {
    if (lt.current.has(r.decisionId))
      return;
    if (La(null), jt) {
      lt.current.add(r.decisionId), ca(new Set(lt.current));
      try {
        await jt(r, x, $);
      } finally {
        lt.current.delete(r.decisionId), ca(new Set(lt.current));
      }
      return;
    }
    if (!r.providerBudgetRequest) return;
    const te = r.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const ce = At?.rejectUniversalProviderBudget ?? Tt;
      lt.current.add(r.decisionId), ca(new Set(lt.current));
      try {
        ce && await Promise.resolve(ce({ decisionId: r.decisionId })).catch(
          () => {
          }
        );
      } finally {
        lt.current.delete(r.decisionId), ca(new Set(lt.current)), Ja(
          (pe) => pe.filter((Ve) => Ve.decisionId !== r.decisionId)
        ), Fe?.(r.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const ce = At?.approveUniversalProviderBudget ?? Ht;
      if (!ce) {
        La(
          e === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const pe = x.payload?.maxBudgetCeilingUsd, Ve = typeof pe == "number" && Number.isFinite(pe) && pe > 0 ? pe : te.recommendedCeilingUsd;
      lt.current.add(r.decisionId), ca(new Set(lt.current));
      try {
        const et = await ce({
          projectId: te.projectId,
          providerId: te.providerId,
          modelId: te.modelId,
          inputSha256: te.inputSha256,
          maxBudgetCeilingUsd: Ve,
          decisionId: r.decisionId
        });
        if (!et.ok) {
          La(et.messageZh);
          return;
        }
        Ja((Va) => Va.filter((_a) => _a.decisionId !== r.decisionId)), Fe?.(r.decisionId), $t?.({
          card: r,
          approvalToken: et.approvalToken,
          maxBudgetCeilingUsd: et.maxBudgetCeilingUsd
        }), Ne?.({
          content: `已批准 ${te.modelId} 单次预算上限 $${et.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${et.approvalToken} 继续执行。`
        });
      } catch (et) {
        La(
          et instanceof Error ? et.message : e === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        lt.current.delete(r.decisionId), ca(new Set(lt.current));
      }
    }
  }, An = l.useRef(null), Pn = l.useRef(null), Bn = l.useRef(null), en = l.useRef(null), za = l.useRef(!0), On = l.useRef(0), Ln = F.some((r) => r.turnTrace?.state === "working"), [ui, zn] = l.useState(Date.now), Ct = l.useRef(null), Hn = l.useRef(null), Wn = Ei(m);
  l.useEffect(() => {
    const r = en.current;
    r && za.current && r.scrollTo({ top: r.scrollHeight, behavior: "smooth" });
  }, [F]), l.useEffect(() => {
    const r = en.current;
    if (!r || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      za.current && (r.scrollTop = r.scrollHeight);
    });
    return x.observe(r), () => x.disconnect();
  }, []), l.useEffect(() => {
    if (!Ln) return;
    zn(Date.now());
    const r = setInterval(() => zn(Date.now()), 1e3);
    return () => clearInterval(r);
  }, [Ln]);
  const tn = E?.filter((r) => r.origin === "orca_real_bot") ?? [], da = L === "orca_linked_group" ? tn.filter(is) : [], ua = da.length > 0 ? da : _i(D), Zn = Et?.query ?? "", Un = da.filter(({ displayName: r }) => r.toLowerCase().includes(Zn)), Vn = /* @__PURE__ */ new Set([...ni, ...[...F].reverse().flatMap((r) => r.senderType === "bot" ? [r.senderId] : r.mentions)]), qn = [
    ...Di.some((r) => r.includes(Zn)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(Vn).flatMap((r) => Un.filter(({ botId: x }) => x === r))
  ], Kn = Un.filter(({ botId: r }) => !Vn.has(r)), ma = [...qn, ...Kn], Ca = !!(Et && ma.length);
  l.useEffect(() => {
    if (wa.current === void 0 || !Ct.current) return;
    const r = wa.current;
    wa.current = void 0, Ct.current.focus(), Ct.current.setSelectionRange(r, r);
  }, [ot]);
  const Ma = da.filter((r) => !r.paused).length, ha = da.length > 0 ? "orca_linked_group" : "local_builtin_studio", Xn = ha === "local_builtin_studio" && tn.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    tn.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: $e, children: "导入已有团队" })
  ] }), Sa = ua.find((r) => r.botId === D) ?? ua[0] ?? null, Ia = q ?? Ri({
    roomMode: ha,
    orcaConnected: y,
    linkedBotCount: Ma
  }), pa = [...F].reverse().find(
    (r) => r.turnTrace && (r.turnTrace.state === "working" || r.turnTrace.state === "thinking" || r.turnTrace.state === "queued")
  ), Yt = () => {
    yt(!1), S(!1), _(!1);
  }, Be = () => {
    wt(void 0), Pe(!1), ht(!1), J(!1), N(!1), ee(!1), be(!1), xe(!1);
  }, Gn = xt || u || I || Ca || kt || ct || U || p || A || oe || ve;
  l.useEffect(() => {
    if (!Gn) return;
    const r = ($) => {
      $.key === "Escape" && (Yt(), Be());
    }, x = ($) => {
      const te = $.target;
      if (te instanceof Node) {
        if (!An.current?.contains(te)) {
          Yt(), Be();
          return;
        }
        Pn.current?.contains(te) || Yt(), Bn.current?.contains(te) || Be();
      }
    };
    return document.addEventListener("keydown", r), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", r), document.removeEventListener("mousedown", x);
    };
  }, [Gn]);
  const mi = (r) => {
    r && (r.style.height = "auto", r.style.height = `${Math.min(120, Math.max(40, r.scrollHeight))}px`);
  }, an = (r, x) => {
    const $ = r.slice(0, x), te = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec($), ce = te?.[1]?.toLowerCase();
    if (ce === void 0 || ce.includes(" ") && !da.some(({ displayName: et }) => et.toLowerCase().startsWith(ce))) {
      wt(void 0);
      return;
    }
    const pe = x - (te?.[1]?.length ?? 0) - 1, Ve = r[pe - 1];
    if (Ve && /[._%+@-]/.test(Ve)) {
      wt(void 0);
      return;
    }
    Et?.start === pe && Et.end === x && Et.query === ce || (wt({ start: pe, end: x, query: ce }), Oa(-1), ht(!1), J(!1));
  }, hi = (r, x) => {
    Ye(r), r.startsWith("/") ? (Pe(!0), wt(void 0), ht(!1), J(!1)) : (Pe(!1), an(r, x));
  }, nn = async (r) => {
    ke(null);
    try {
      const x = await r();
      T(($) => [...new Map(
        [...$, ...x].map((te) => [te.filePath, te])
      ).values()].slice(0, 16));
    } catch (x) {
      ke(x instanceof Error ? x.message : String(x));
    }
  }, Jn = (r) => nn(
    async () => r.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: Pi(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), pi = (r) => {
    r.preventDefault(), Nt(!1);
    const x = Array.from(r.dataTransfer.files);
    x.length && (Ot ? nn(() => Ot(x)) : Jn(x));
  }, Ha = (r = "idle") => {
    const x = ot.trim();
    if (!(!x && ye.length === 0)) {
      if (r === "steer_now" && We) {
        We({
          content: x,
          ...ye.length > 0 ? { attachments: ye } : {},
          ...Pt ? { selectedSkillId: Pt } : {}
        }), Ye(""), T([]), Wt(null), Be(), Ct.current && (Ct.current.style.height = "auto");
        return;
      }
      if (r === "queue" && !It && Ge) {
        Ge(x), Ye(""), Wt(null), Ct.current && (Ct.current.style.height = "auto");
        return;
      }
      Ne ? Ne({
        content: x,
        ...ye.length > 0 ? { attachments: ye } : {},
        ...Pt ? { selectedSkillId: Pt } : {}
      }) : st(x), Ye(""), T([]), Wt(null), Be(), Ct.current && (Ct.current.style.height = "auto");
    }
  }, fi = (r) => {
    r.preventDefault(), Ha(pa ? "queue" : "idle");
  }, bi = (r) => {
    if (!r.nativeEvent.isComposing) {
      if (Ca) {
        if (r.key === "Escape") {
          r.preventDefault(), wt(void 0);
          return;
        }
        if (r.key === "ArrowDown" || r.key === "ArrowUp") {
          r.preventDefault();
          const x = ma.length, $ = _t < 0 ? r.key === "ArrowDown" ? 0 : x - 1 : (_t + (r.key === "ArrowDown" ? 1 : -1) + x) % x;
          Oa($), document.getElementById(`mention-option-${ma[$]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (r.key === "Enter" && !r.shiftKey || r.key === "Tab") {
          r.preventDefault();
          const x = ma[Math.max(_t, 0)];
          x && Yn(x);
          return;
        }
      }
      r.key === "Enter" && !r.shiftKey && !r.nativeEvent.isComposing && (r.preventDefault(), Ha(pa ? "queue" : "idle"));
    }
  }, Yn = (r) => {
    if (!Et) return;
    const x = `@${r.displayName} `, $ = ot.slice(Et.end).replace(/^ +/, "");
    wa.current = Et.start + x.length, Ye(ot.slice(0, Et.start) + x + $), r.botId !== "everyone" && si((te) => [r.botId, ...te.filter((ce) => ce !== r.botId)]), wt(void 0);
  }, gi = (r) => {
    ri((x) => ({
      ...x,
      [r]: !x[r]
    }));
  }, Zt = Sa ? Sa.displayName : "分镜导演", sn = H.find((r) => r.agentId === Y) ?? H.find((r) => r.isDefault) ?? H[0] ?? null, Qt = C.find((r) => r.modelId === de) ?? C.find((r) => r.isDefault) ?? C[0] ?? null, vi = V.find((r) => r.id === z) ?? V[0] ?? { label: "本机" }, Wa = ae.find((r) => r.sessionId === ge) ?? null, Za = y && H.length > 0, Qn = Za ? [
    sn?.displayName ?? sn?.agentId,
    Qt?.label ?? Qt?.modelId,
    Qt && Qt.effortsKnown !== !1 && Qt.efforts.length > 0 ? re ?? Qt.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", es = new Map(at.map((r) => [r.botId, r])), xi = at.filter(({ state: r }) => r === "working").length, ja = Ia.mcpServers[0], rn = W?.trim() || (e === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), Ta = ha === "orca_linked_group" ? `${Ma} 位真实 Bot 已连接 · ${xi} 位工作中 · 默认负责人：${Zt}` : `本地协作模式 · 默认负责人：${Zt}（连接 Orca 后可切换真实团队）`, yi = new Set(k), $a = [...w].reverse().find((r) => !yi.has(r.auditId)), Ni = s.length > 0 || i.length > 0, ts = F.length > 0 || la.length > 0 || !!(fe && fe.length > 0) || !!($a && vt), Ua = b.projectCostCapUsd <= 0 || b.runCostCapUsd <= 0, Ea = Ua ? e === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${Wn.toFixed(2)}/$${No(
    b.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: An,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": ha,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Pn,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Ma > 0 && y ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Ma > 0 && y ? "green" : "muted",
                    title: B ? `${B} · ${Ta}` : Ta,
                    "aria-label": B ? `${B} · ${Ta}` : Ta
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": B ? !0 : void 0, title: B ?? rn, children: B ? `Orca Group · ${B}` : rn }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": I,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${Zt}）`,
                    onClick: () => {
                      const r = !I;
                      Yt(), _(r);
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
                    className: `ovs-header-icon-btn ${xt ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": xt,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !xt;
                      Yt(), yt(r);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${u ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": u,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const r = !u;
                      Yt(), S(r);
                    },
                    children: "···"
                  }
                )
              ] }),
              I && /* @__PURE__ */ t.jsxs(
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
                      const x = r.botId === Sa?.botId, $ = y && r.origin === "orca_real_bot" && is(r) && !r.paused, te = es.get(r.botId), ce = te?.state === "waiting" ? "dot-warn" : te?.state === "offline" ? "dot-muted" : $ ? "dot-ok" : r.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${r.botId}`,
                          "data-origin": r.origin,
                          "data-link-state": r.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": $ ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${ce}`,
                                  "data-testid": `member-dot-${r.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: r.displayName }),
                              r.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                r.isRemoteHost ? `远端${r.hostLabel ? ` · ${r.hostLabel}` : ""}` : "本机",
                                " · ",
                                r.paused ? "暂停" : te ? Ts[te.state] : $ ? "在线" : "待命"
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
                                  Re?.(r.botId), _(!1);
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
              xt && /* @__PURE__ */ t.jsxs(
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
                          yt(!1), $e?.();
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
                          yt(!1), Xe?.();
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
                          yt(!1), Ze?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    _e && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          yt(!1), _e(Sa?.botId, "soul");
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
              u && /* @__PURE__ */ t.jsxs(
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
                          S(!1), me("brand-15s-flagship");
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
                          S(!1), me("tech-unboxing-15s");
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
                          S(!1), me("mood-color-demo");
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
                          S(!1), Be(), J((r) => !r);
                        },
                        children: [
                          "费用账本（",
                          Ea,
                          "）"
                        ]
                      }
                    ),
                    je && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          S(!1), je();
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
        at.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: ua.map(({ botId: r, displayName: x }) => {
          const $ = es.get(r);
          return $ && /* @__PURE__ */ t.jsxs("div", { "data-state": $.state, "data-active-chat-id": $.activeChatId, title: $.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              Ts[$.state]
            ] }),
            $.activeSummary && /* @__PURE__ */ t.jsx("small", { children: $.activeSummary })
          ] }, r);
        }) }),
        Xn,
        ue && !ue.cancelled && (ue.activeRelays.length > 0 || ue.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                e === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, ue.hopCount)}/${ue.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, ue.hopCount)}/${ue.maxHops})`,
                ue.queuedTargets.length > 0 && (e === "zh-CN" ? ` · 排队 ${ue.queuedTargets.length} 项` : ` · ${ue.queuedTargets.length} queued`)
              ] }),
              Je && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Je,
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
              r.scrollHeight - r.scrollTop - r.clientHeight <= 64 ? za.current = !0 : r.scrollTop < On.current && (za.current = !1), On.current = r.scrollTop;
            },
            onClick: Yt,
            children: [
              B && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: e === "zh-CN" ? `已接入 Orca 协作群「${B}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${B}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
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
              d && !la.some(
                (r) => !!r.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: d
                }
              ),
              !ts && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: e === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                Xn,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: vo.map((r) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      Ne ? Ne({ content: r }) : st(r);
                    },
                    children: r
                  },
                  r
                )) })
              ] }),
              F.map((r) => {
                const x = r.turnTrace, $ = x?.actionExecution, te = X?.[r.messageId], ce = !!ii[r.messageId], pe = x?.state === "working", Ve = x?.activitySteps?.length ? x.activitySteps : x ? po(x) : [], et = [...Ve].reverse().find((ne) => ne.kind === "tool" && ne.state === "running"), Va = [...Ve].reverse().find((ne) => ne.kind === "assistant_note"), _a = pe && x.agentStatusDetail === "waiting_approval", on = fo(x?.startedAtMs, pe ? Math.max(ui, x.startedAtMs ?? 0) : x?.completedAtMs), ki = _a ? "等待确认中" : et ? `正在执行：${et.label}` : "思考中", wi = !pe || r.content !== Va?.label && r.content !== Va?.detail && !(x.orcaChatId && Ve.length && r.content.startsWith("已发送给「"));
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
                            children: xo[x.state]
                          }
                        )
                      ] }),
                      pe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${r.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        ki,
                        Ve.length > 0 && ` · ${Ve.length} 步`,
                        on !== void 0 && ` · ${on}s`
                      ] }),
                      Ve.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !pe && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${r.messageId}`,
                            "aria-expanded": ce,
                            onClick: () => gi(r.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: ce ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: go(Ve, on) })
                            ]
                          }
                        ),
                        (pe || ce) && /* @__PURE__ */ t.jsx(bo, { messageId: r.messageId, steps: Ve, live: pe })
                      ] }),
                      wi && (r.senderType === "bot" && (x?.state === "done" || !x) ? Vi(r.content).map((ne, qe) => {
                        if (ne.kind === "treatment") {
                          const Ut = (fa) => {
                            Ne ? Ne({ content: fa }) : st(fa);
                          };
                          return /* @__PURE__ */ t.jsx(
                            ho,
                            {
                              data: ne.data,
                              onStartShoot: (fa) => Ut(`按视觉方案「${fa.title}」立即按此开拍执行`),
                              onSwitchLook: (fa) => Ut(`保留「${fa.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${r.messageId}_t_${qe}`
                          );
                        }
                        return ne.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          mo,
                          {
                            data: ne.data,
                            defaultScopeTag: Gt,
                            onLoadContactSheetPreview: oa,
                            onSubmitTasteCorrection: zt,
                            onDirectExport: ka
                          },
                          `${r.messageId}_r_${qe}`
                        ) : /* @__PURE__ */ t.jsx(uo, { text: ne.text }, `${r.messageId}_m_${qe}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: r.content })),
                      $ && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: $.summaryZh }),
                        $.status === "applied" && Ft?.($.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => sa?.(r.messageId), children: "撤销" }),
                        $.pendingActions?.some((ne) => ne.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => ya?.(r.messageId), children: "采纳到时间轴" }),
                        $.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          $.skippedCount,
                          " 项：",
                          $.warnings?.at(-1)
                        ] }),
                        $.pendingMediaAuthorizations && $.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!Fn[r.messageId],
                                onChange: (ne) => {
                                  const qe = ne.currentTarget.checked;
                                  ci((Ut) => ({ ...Ut, [r.messageId]: qe }));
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
                              disabled: !De,
                              onClick: () => De?.(r.messageId, !!Fn[r.messageId]),
                              children: `全部上轨（共 ${$.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        $.pendingMediaAuthorizations?.map((ne) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (qe) => {
                              qe.preventDefault(), Kt?.(r.messageId, ne.requestId, new FormData(qe.currentTarget).has("directory"));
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
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !Kt, children: "确认授权并导入时间轴" })
                            ]
                          },
                          ne.requestId
                        )),
                        $.pendingActions?.map((ne, qe) => ne.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          ne.prompt
                        ] }, qe))
                      ] }),
                      r.senderType === "system" && r.content === Ai && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: $e,
                          children: "导入已有团队"
                        }
                      ),
                      (r.orcaChatId ?? x?.orcaChatId) && (_a || x?.state === "blocked" && Te?.(r.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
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
                                value: He[r.messageId] ?? "",
                                onChange: (ne) => {
                                  const qe = ne.target.value;
                                  Se((Ut) => ({ ...Ut, [r.messageId]: qe }));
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
                                  const ne = r.orcaChatId ?? x?.orcaChatId ?? "", qe = (He[r.messageId] ?? "").trim() || "同意继续";
                                  Oe && ne ? Oe({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? z,
                                    sessionId: ne,
                                    replyText: qe
                                  }) : Ne && Ne({ content: qe }), Se((Ut) => ({ ...Ut, [r.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Te?.(r.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => tt?.(r.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      te && /* @__PURE__ */ t.jsxs("div", { role: "error" in te ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in te ? `未能投递至执行引擎：${te.error}` : `已投递 · 回执：${te.messageId}`,
                        "error" in te && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                Ee ? Ee(r, { kind: "retry", labelZh: "一键重试投递" }) : Ae?.(r);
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
                                Ee ? Ee(r, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : Ae?.(r);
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
                                Ee ? Ee(r, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Be(), be(!0));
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
                      x?.thinkingSummary && !pe && /* @__PURE__ */ t.jsxs(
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
                          children: x.artifactLinks.map((ne) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            ne.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            ne.labelZh
                          ] }, ne.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${r.messageId}`,
                          onClick: () => se?.(r.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  r.messageId
                );
              }),
              fe && fe.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        fe.reduce((r, x) => r + x.estimatedCostUsd, 0).toFixed(2),
                        fe.some((r) => r.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: fe.map((r, x) => {
                      const $ = r.chosenChannel === "local_motion_graphic_ae";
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
                                className: $ ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: $ ? "本地动效 / AE · $0.00" : `${r.selectedModelIds.map((te) => Xa(te)).join(" + ")} · $${r.estimatedCostUsd.toFixed(2)}`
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
                const x = r.conflictId ? v.find(
                  (te) => te.conflictId === r.conflictId
                ) ?? null : null, $ = (r.planId && h?.planId === r.planId, h);
                return /* @__PURE__ */ t.jsx(
                  oo,
                  {
                    locale: e,
                    card: r,
                    activePlan: $,
                    conflictSession: x,
                    autoApprovePolicy: M,
                    conflictAuditLog: w,
                    rolledBackAuditIds: k,
                    activeCompareCandidateId: c,
                    errorMessage: r.providerBudgetRequest ? oi ?? d : null,
                    actionPending: !!(rt?.has(r.decisionId) || li.has(r.decisionId)),
                    onSelectOption: (te, ce, pe) => di(te, ce, pe),
                    onFreeformReply: (te, ce) => ia?.(te, ce),
                    onToggleSplitComparePatch: we,
                    onToggleAutoApprovePolicy: ra,
                    onRollbackConflictAudit: vt
                  },
                  r.decisionId
                );
              }) }),
              $a && vt && /* @__PURE__ */ t.jsxs(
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
                        onClick: () => vt($a.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ts && Ni && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: e === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: s.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  s.map((r) => {
                    const x = yo(r.authorBotId), $ = o === r.patchId;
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
                                onClick: () => gt(r.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${$ ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${r.patchId}`,
                                onClick: () => le(r.patchId),
                                children: $ ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${r.patchId}`,
                                onClick: () => Lt(r.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${r.patchId}`,
                                onClick: () => mt(r.patchId),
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
                            onClick: () => it(r.clipId, r.takeId),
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
            ref: Bn,
            className: `ovs-composer-dock${Qe ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: fi,
            onDragOver: (r) => {
              r.dataTransfer.types.includes("Files") && (r.preventDefault(), Nt(!0));
            },
            onDragLeave: (r) => {
              (!(r.relatedTarget instanceof Node) || !r.currentTarget.contains(r.relatedTarget)) && Nt(!1);
            },
            onDrop: pi,
            children: [
              /* @__PURE__ */ t.jsx(
                qi,
                {
                  open: U,
                  locale: e,
                  permissionMode: g,
                  budgetGuard: b,
                  projectSpentUsd: Wn,
                  costLedger: m,
                  onChangePermissionMode: Na,
                  onUpdateBudgetCap: Xt,
                  onOpenModelSettings: je
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ki,
                {
                  open: p,
                  locale: e,
                  onPickAttachment: () => {
                    Be(), Ie ? nn(Ie) : Hn.current?.click();
                  },
                  onTriggerMention: () => {
                    const r = Ct.current;
                    if (Be(), !r) return;
                    r.focus();
                    const { selectionStart: x, selectionEnd: $ } = r, te = ot.slice(0, x), ce = te + (te && !/[\s\p{P}]$/u.test(te) ? " @" : "@"), pe = ce + ot.slice($);
                    wa.current = ce.length, Ye(pe), an(pe, ce.length);
                  },
                  onTriggerSlash: () => {
                    Be(), Pe(!0);
                  },
                  onTriggerSkills: () => {
                    Be(), ht(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Xi,
                {
                  open: A,
                  locale: e,
                  members: ua,
                  defaultResponderBotId: Sa?.botId ?? null,
                  mentionOnly: ut,
                  onSelectResponder: (r) => {
                    Bt?.(!1), Re?.(r), ee(!1);
                  },
                  onSelectMentionOnly: () => {
                    Bt?.(!0), ee(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Gi,
                {
                  open: oe,
                  locale: e,
                  orcaConnected: y,
                  loadingEngines: G,
                  loadingModels: Q,
                  engines: H,
                  models: C,
                  selectedAgentId: sn?.agentId ?? null,
                  selectedModelId: Qt?.modelId ?? null,
                  selectedEffort: re,
                  hasActiveSession: !!(ge || F.some((r) => r.orcaChatId || r.turnTrace?.orcaChatId)),
                  onSelectEngine: (r) => he?.(r),
                  onSelectModel: (r, x) => {
                    Ke?.(r, x), be(!1);
                  },
                  onSelectEffort: (r) => {
                    K?.(r), be(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                Ji,
                {
                  open: ve,
                  locale: e,
                  memberName: Zt,
                  environments: V,
                  activeEnvironmentId: z,
                  sessions: ae,
                  activeSessionId: ge,
                  loading: Dt,
                  onClose: () => xe(!1),
                  onSelectEnvironment: Z,
                  onSelectSession: (r) => {
                    Rt?.(r), xe(!1);
                  },
                  onCreateNewSession: () => {
                    na?.(), xe(!1);
                  },
                  onRenameSession: (r, x) => pt?.(r, x)
                }
              ),
              !Ie && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: Hn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (r) => {
                    Jn(Array.from(r.currentTarget.files ?? [])), r.currentTarget.value = "";
                  }
                }
              ),
              O && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                O
              ] }),
              Ca && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", qn], ["BOTS", Kn]].map(([r, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": r, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: r }),
                    x.map(($, te) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${$.botId}`,
                        "data-testid": `mention-option-${$.botId}`,
                        "aria-selected": ma[Math.max(_t, 0)]?.botId === $.botId,
                        onMouseDown: (ce) => ce.preventDefault(),
                        onClick: () => Yn($),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${te % 3}`, children: $.botId === "everyone" ? "👥" : $.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: $.displayName }),
                          $.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      $.botId
                    ))
                  ] }, r))
                }
              ),
              kt && /* @__PURE__ */ t.jsx(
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
                        Ye(`${r.command} `), Pe(!1);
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
              ct && (() => {
                const r = Ia.installedSkills.filter(
                  ($) => $.category !== "director" && !rs($.skillId)
                ), x = Ia.installedSkills.filter(
                  ($) => $.category === "director" || rs($.skillId)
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
                            r.map(($) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${$.skillId}`,
                                onClick: () => {
                                  Ye($.triggerPromptZh), Wt(null), ht(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: $.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: $.descriptionZh })
                                ]
                              },
                              $.skillId
                            ))
                          ]
                        }
                      ),
                      x.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "导演专项技能",
                          "data-testid": "skills-group-director",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "导演专项技能" }),
                            x.map(($) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${$.skillId}`,
                                onClick: () => {
                                  Ye($.triggerPromptZh), Wt($.skillId), ht(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: $.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: $.descriptionZh })
                                ]
                              },
                              $.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                Pt && (() => {
                  const r = Ia.installedSkills.find(
                    (x) => x.skillId === Pt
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
                              r?.labelZh ?? Pt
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
                ye.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: ye.map((r) => /* @__PURE__ */ t.jsxs(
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
                              onClick: () => T(
                                (x) => x.filter(
                                  ($) => $.attachmentId !== r.attachmentId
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
                Le.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Le.length,
                      "）：",
                      Le[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: Ct,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${Zt}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: e === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: ot,
                    "aria-autocomplete": "list",
                    "aria-controls": Ca ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Ca && _t >= 0 ? `mention-option-${ma[_t]?.botId}` : void 0,
                    onChange: (r) => {
                      hi(r.target.value, r.target.selectionStart), mi(r.target);
                    },
                    onSelect: (r) => {
                      const x = r.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? an(x.value, x.selectionStart) : wt(void 0);
                    },
                    onKeyDown: bi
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
                            className: `ovs-composer-icon-btn ${p ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": p,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const r = !p;
                              Be(), N(r);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${A ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": e === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": A,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const r = !A;
                              Be(), ee(r);
                            },
                            children: e === "zh-CN" ? `回复：${ut ? "仅 @" : Zt} ▾` : `Replies: ${ut ? "Mentions" : Zt} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${Ua ? "ovs-composer-budget-local" : ""} ${U ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": g,
                            "data-local-only": Ua ? "true" : "false",
                            "aria-label": e === "zh-CN" ? `执行护栏与预算：${Ea}` : `Guardrail & budget: ${Ea}`,
                            "aria-expanded": U,
                            title: Ua ? e === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${b.runCostCapUsd.toFixed(2)} · 工程 ${Ea}）`,
                            onClick: () => {
                              const r = !U;
                              Be(), J(r);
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
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${oe ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !Za,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": oe,
                            title: Qn,
                            onClick: () => {
                              if (!Za) return;
                              const r = !oe;
                              Be(), be(r);
                            },
                            children: [
                              Qn,
                              Za ? " ▾" : ""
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
                              onClick: () => se?.(pa.messageId),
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
                              onClick: () => Ha("queue"),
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
                              onClick: () => Ha("steer_now"),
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
                        "aria-expanded": ve,
                        onClick: () => {
                          const r = !ve;
                          Be(), r && qt?.(), xe(r);
                        },
                        children: [
                          "🖥 ",
                          vi.label,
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
                        "aria-expanded": ve,
                        onClick: () => {
                          const r = !ve;
                          Be(), r && qt?.(), xe(r);
                        },
                        children: [
                          "👥 ",
                          B || R || rn,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: Wa ? Wa.title : Ta,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${ja?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: Wa ? Wa.title : ja?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
function Qs(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
function ei(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const a = e.mediaRef.uri;
  return n?.[a] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(a) ? a : void 0;
}
function $s(e) {
  const n = e?.name ?? "", a = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || a.includes("notallowed") || a.includes("user gesture") || a.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
const Sn = "data-ovs-preview-media-host";
function ko() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${Sn}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(Sn, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function $n(e, n, a, s) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), a && e.setAttribute("data-ovs-clip-id", a), s && e.setAttribute("data-ovs-preview-role", s), n === "audio" && (e.controls = !0, e.tabIndex = -1), e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const i = ko();
  i && e.parentElement !== i && i.appendChild(e);
}
function En(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(Sn) === "true" && n.childElementCount === 0 && n.remove());
}
function ti(e, n, a = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        a && n?.({ status: "playing" });
      },
      (s) => {
        a && n?.($s(s));
      }
    );
  } catch (s) {
    a && n?.($s(s));
  }
}
function Es(e, n, a, s, i, o, c, d, g, b = !1, m) {
  const h = Qs(e) ? e.mediaRef.uri : void 0, f = e?.mediaRef.kind === "image", v = h ? c?.[h] : void 0, [M, w] = l.useState(), k = v ?? (M?.uri === h && M?.projectFilePath === g ? M?.url : void 0), [P, W] = l.useState(), L = l.useRef(null), B = e ? ie(e.sourceRange.startTime) + Math.min(Math.max(0, ie(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0, y = m?.volume ?? 1, E = m?.onAudioStatus, D = m?.retrySignal ?? 0, F = l.useRef({ sourceTime: B, playing: a, muted: s, volume: y, onAudioStatus: E });
  return F.current = { sourceTime: B, playing: a, muted: s, volume: y, onAudioStatus: E }, l.useEffect(() => {
    if (!h || v || !d) return;
    let q = !0;
    return d(h).then((j) => {
      q && w({ uri: h, url: j, projectFilePath: g });
    }).catch(() => {
    }), () => {
      q = !1;
    };
  }, [h, v, d, g]), l.useEffect(() => {
    if (!k || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(k)) {
      F.current.onAudioStatus?.({ status: "idle" });
      return;
    }
    const q = document.createElement("canvas");
    q.width = i, q.height = o;
    const j = q.getContext("2d", { willReadFrequently: !0 });
    if (!j) return;
    const X = (G, C, Q) => {
      if (!C || !Q) return;
      const Y = Math.min(i / C, o / Q);
      b ? j.clearRect(0, 0, i, o) : (j.fillStyle = "#000", j.fillRect(0, 0, i, o)), j.drawImage(G, (i - C * Y) / 2, (o - Q * Y) / 2, C * Y, Q * Y), W({ url: k, frame: j.getImageData(0, 0, i, o) });
    };
    if (f) {
      F.current.onAudioStatus?.({ status: "idle" });
      const G = new Image();
      return G.crossOrigin = "anonymous", G.onload = () => X(G, G.naturalWidth, G.naturalHeight), G.src = k, () => {
        G.onload = null, G.removeAttribute("src");
      };
    }
    const R = document.createElement("video");
    L.current = R, R.playsInline = !0, R.crossOrigin = "anonymous", R.preload = "auto", $n(R, "video", e?.id, b ? "overlay" : "primary");
    let V;
    const z = () => {
      !R.seeking && R.readyState >= 2 && X(R, R.videoWidth, R.videoHeight);
    }, Z = () => {
      L.current === R && (z(), V = R.requestVideoFrameCallback(Z));
    }, H = () => {
      F.current.playing && R.paused && Pa(R, F.current);
    };
    return R.onloadedmetadata = () => Pa(R, F.current, !0), R.onloadeddata = () => {
      z(), H();
    }, R.oncanplay = H, R.onseeked = z, R.onerror = () => {
      F.current.muted || F.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, R.requestVideoFrameCallback ? V = R.requestVideoFrameCallback(Z) : R.ontimeupdate = z, R.src = k, () => {
      L.current = null, V !== void 0 && R.cancelVideoFrameCallback(V), R.pause(), R.onloadedmetadata = R.onloadeddata = R.oncanplay = R.onseeked = R.ontimeupdate = R.onerror = null, R.removeAttribute("src"), R.load(), En(R), F.current.onAudioStatus?.({ status: "idle" });
    };
  }, [k, f, i, o, b]), l.useEffect(() => {
    L.current && Pa(L.current, F.current);
  }, [k, e?.id, B, a, s, y, D]), P?.url === k ? P?.frame : void 0;
}
function wo(e, n, a, s, i, o, c) {
  const [d, g] = l.useState({}), [b, m] = l.useState({}), h = l.useRef(/* @__PURE__ */ new Map()), f = l.useRef({ playing: n, width: a, height: s });
  f.current = { playing: n, width: a, height: s };
  const v = e.map((k) => {
    const P = Qs(k.clip) ? k.clip.mediaRef.uri : ei(k.clip, i), W = `${c ?? ""}::${P ?? ""}`, L = P ? i?.[P] ?? d[W] : void 0, B = ie(k.clip.sourceRange.startTime) + Math.min(
      Math.max(0, ie(k.clip.sourceRange.duration) - 1e-3),
      Math.max(0, k.sourceOffset)
    );
    return { clip: k.clip, uri: P, cacheKey: W, url: L, sourceTime: B };
  }), M = v.filter((k) => k.uri && !k.url).map((k) => k.cacheKey).join("|");
  l.useEffect(() => {
    if (!o || !M) return;
    let k = !0;
    for (const P of v) {
      if (!P.uri || P.url) continue;
      const { uri: W, cacheKey: L } = P;
      o(W).then((B) => {
        !k || !B || g((y) => y[L] === B ? y : { ...y, [L]: B });
      }).catch(() => {
      });
    }
    return () => {
      k = !1;
    };
  }, [o, M]);
  const w = v.map((k) => `${k.clip.id}:${k.url ?? ""}:${k.clip.mediaRef.kind}`).join("|");
  return l.useEffect(() => {
    const k = h.current, P = /* @__PURE__ */ new Set();
    for (const W of v) {
      if (!W.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(W.url)) continue;
      P.add(W.clip.id);
      const L = k.get(W.clip.id);
      if (L && L.url === W.url) {
        L.sync(W.sourceTime, f.current.playing);
        continue;
      }
      L && (L.cleanup(), k.delete(W.clip.id));
      const { url: B, clip: y } = W, E = y.mediaRef.kind === "image", D = document.createElement("canvas");
      D.width = a, D.height = s;
      const F = D.getContext("2d", { willReadFrequently: !0 });
      if (!F) continue;
      const q = (j, X, R) => {
        if (!X || !R) return;
        const V = Math.min(a / X, s / R);
        F.clearRect(0, 0, a, s), F.drawImage(j, (a - X * V) / 2, (s - R * V) / 2, X * V, R * V);
        const z = F.getImageData(0, 0, a, s);
        m((Z) => ({ ...Z, [y.id]: z }));
      };
      if (E) {
        const j = new Image();
        j.crossOrigin = "anonymous", j.onload = () => q(j, j.naturalWidth, j.naturalHeight), j.src = B, k.set(y.id, {
          url: B,
          sync: () => {
          },
          cleanup: () => {
            j.onload = null, j.removeAttribute("src");
          }
        });
      } else {
        const j = document.createElement("video");
        j.playsInline = !0, j.crossOrigin = "anonymous", j.preload = "auto", j.muted = !0, $n(j, "video", y.id, "overlay");
        let X = { sourceTime: W.sourceTime, playing: f.current.playing, muted: !0 }, R;
        const V = () => {
          !j.seeking && j.readyState >= 2 && q(j, j.videoWidth, j.videoHeight);
        }, z = () => {
          k.has(y.id) && (V(), R = j.requestVideoFrameCallback(z));
        };
        j.onloadedmetadata = () => Pa(j, X, !0), j.onloadeddata = V, j.onseeked = V, j.requestVideoFrameCallback ? R = j.requestVideoFrameCallback(z) : j.ontimeupdate = V, j.src = B, k.set(y.id, {
          url: B,
          sync: (Z, H) => {
            X = { sourceTime: Z, playing: H, muted: !0 }, Pa(j, X);
          },
          cleanup: () => {
            R !== void 0 && j.cancelVideoFrameCallback(R), j.pause(), j.onloadedmetadata = j.onloadeddata = j.onseeked = j.ontimeupdate = null, j.removeAttribute("src"), j.load(), En(j);
          }
        });
      }
    }
    for (const [W, L] of k.entries())
      P.has(W) || (L.cleanup(), k.delete(W), m((B) => {
        if (!(W in B)) return B;
        const y = { ...B };
        return delete y[W], y;
      }));
  }, [w, a, s]), l.useEffect(() => {
    for (const k of v)
      h.current.get(k.clip.id)?.sync(k.sourceTime, n);
  }, [n, e, w]), l.useEffect(() => () => {
    for (const k of h.current.values())
      k.cleanup();
    h.current.clear();
  }, []), b;
}
function bn(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onerror = null, e.pause(), e.removeAttribute("src"), e.load(), En(e);
}
function Co(e, n, a, s, i) {
  const [o, c] = l.useState({}), [d, g] = l.useState({}), b = l.useRef(/* @__PURE__ */ new Map()), m = l.useRef({ clips: [], playing: n }), h = e.map((y) => {
    const E = ei(y.clip, a), D = `${i ?? ""}::${E ?? ""}`, F = E ? a?.[E] ?? o[D] : void 0;
    return {
      clipId: y.clip.id,
      uri: E,
      cacheKey: D,
      url: F,
      sourceTimeSec: y.sourceTimeSec,
      elementVolume: y.elementVolume
    };
  });
  m.current = { clips: h, playing: n };
  const f = l.useCallback((y, E) => {
    g((D) => {
      const F = D[y];
      return F?.status === E.status && F?.message === E.message ? D : { ...D, [y]: E };
    });
  }, []), v = h.filter((y) => y.uri && !y.url).map((y) => y.cacheKey).join("|");
  l.useEffect(() => {
    if (!s || !v) return;
    let y = !0;
    for (const E of h) {
      if (!E.uri || E.url) continue;
      const { uri: D, cacheKey: F } = E;
      s(D).then((q) => {
        !y || !q || c((j) => j[F] === q ? j : { ...j, [F]: q });
      }).catch(() => {
      });
    }
    return () => {
      y = !1;
    };
  }, [s, v]);
  const M = h.map((y) => `${y.clipId}:${y.url ?? ""}`).join("|"), w = h.map((y) => `${y.clipId}:${y.sourceTimeSec.toFixed(3)}:${y.elementVolume.toFixed(4)}`).join("|");
  l.useEffect(() => {
    const y = b.current, E = /* @__PURE__ */ new Set();
    for (const D of m.current.clips) {
      if (!D.url || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(D.url)) continue;
      E.add(D.clipId);
      let F = y.get(D.clipId);
      if (F && F.url !== D.url && (bn(F.element), y.delete(D.clipId), F = void 0), !F) {
        const q = document.createElement("audio");
        q.preload = "auto", q.crossOrigin = "anonymous", $n(q, "audio", D.clipId);
        const j = D.clipId, X = (V) => {
          const z = m.current.clips.find((Z) => Z.clipId === j);
          z && gn(
            q,
            z.sourceTimeSec,
            z.elementVolume,
            m.current.playing,
            V,
            (Z) => f(j, Z)
          );
        }, R = () => {
          m.current.playing && q.paused && X(!1);
        };
        q.onloadedmetadata = () => X(!0), q.onloadeddata = R, q.oncanplay = R, q.onerror = () => f(j, { status: "error", message: "音频加载失败，请检查素材文件" }), q.src = D.url, F = { url: D.url, element: q }, y.set(D.clipId, F);
      }
    }
    for (const [D, F] of y.entries())
      E.has(D) || (bn(F.element), y.delete(D));
    g((D) => {
      let F = !1;
      const q = {};
      for (const j of E)
        D[j] && (q[j] = D[j]);
      for (const j of Object.keys(D))
        E.has(j) || (F = !0);
      return F ? q : D;
    });
  }, [M, f]), l.useEffect(() => {
    for (const y of m.current.clips) {
      const E = b.current.get(y.clipId);
      E && gn(
        E.element,
        y.sourceTimeSec,
        y.elementVolume,
        n,
        !1,
        (D) => f(y.clipId, D)
      );
    }
  }, [M, n, w, f]), l.useEffect(() => () => {
    for (const y of b.current.values())
      bn(y.element);
    b.current.clear();
  }, []);
  const k = l.useCallback(() => {
    for (const [y, E] of b.current.entries()) {
      const D = m.current.clips.find((F) => F.clipId === y);
      D && gn(
        E.element,
        D.sourceTimeSec,
        D.elementVolume,
        m.current.playing,
        !1,
        (F) => f(y, F)
      );
    }
  }, [f]), P = Object.values(d), W = P.find((y) => y.status === "error");
  if (W) return { ...W, retryAudioPlayback: k };
  const L = P.find((y) => y.status === "blocked");
  return L ? { ...L, retryAudioPlayback: k } : {
    status: n && P.some((y) => y.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: k
  };
}
function gn(e, n, a, s, i = !1, o) {
  const c = Math.max(0, Math.min(1, Number.isFinite(a) ? a : 1));
  if (e.muted = c <= 0, e.volume = c, s || (e.pause(), o?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
    Number.isFinite(g) && (!s || i || !e.seeking) && Math.abs(e.currentTime - g) > (s && !i ? 0.35 : 2e-3) && (e.currentTime = g);
  }
  s && e.paused ? ti(e, o, c > 0) : s && !e.paused && o?.({ status: "playing" });
}
function Pa(e, { sourceTime: n, playing: a, muted: s, volume: i = 1, onAudioStatus: o }, c = !1) {
  if (e.muted = s, e.volume = s ? 0 : Math.max(0, Math.min(1, Number.isFinite(i) ? i : 1)), a || (e.pause(), s || o?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
  Number.isFinite(g) && (!a || c || !e.seeking) && Math.abs(e.currentTime - g) > (a && !c ? 0.35 : 2e-3) && (e.currentTime = g), a && e.paused ? ti(e, o, !s) : a && !e.paused && !s && o?.({ status: "playing" });
}
const _n = 0.25, Dn = 4, vn = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], _s = [0.5, 1, 1.5, 2, 3], Ce = 480, Me = 270;
function Ds(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(_n, Math.min(Dn, e));
  return Math.round(n * 100) / 100;
}
function Rs(e, n) {
  if (n === "in")
    return vn.find((s) => s > e + 1e-4) ?? Dn;
  for (let a = vn.length - 1; a >= 0; a -= 1) {
    const s = vn[a];
    if (s < e - 1e-4)
      return s;
  }
  return _n;
}
function Mo(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function So(e, n) {
  const a = Ka(e.rate), s = Ka(n);
  return a.num === s.num && a.den === s.den ? e.value : Ps(e, n, "nearest").value;
}
function Io(e, n, a) {
  const s = Number.isFinite(a) && a > 0 ? a : 24, i = Math.max(0, So(n, s));
  return Li(e, s).filter((o) => o.start <= i && i < o.end).map((o) => o.cue);
}
function jo(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function To(e, n) {
  const a = Math.max(0, ie(n)), s = e.tracks.filter(
    (d) => d.kind === "video" && St(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !i || d.solo), c = [];
  for (const d of o) {
    const g = d.clips.find((b) => {
      if (!b.enabled || jo(b)) return !1;
      const m = a - ie(b.timelineStart);
      return m >= 0 && m < ie(b.sourceRange.duration);
    });
    g && c.push({
      track: d,
      clip: g,
      sourceOffset: a - ie(g.timelineStart)
    });
  }
  return c;
}
function $o(e, n, a) {
  const s = a.filter((o) => !!(o && o.width === e && o.height === n));
  if (s.length === 0) return;
  const i = new Uint8ClampedArray(e * n * 4);
  for (const o of s) {
    const c = o.data;
    for (let d = 0; d < i.length; d += 4) {
      const g = c[d + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        i[d] = c[d], i[d + 1] = c[d + 1], i[d + 2] = c[d + 2], i[d + 3] = 255;
        continue;
      }
      const b = g / 255, m = (i[d + 3] ?? 0) / 255, h = b + m * (1 - b);
      h <= 0 || (i[d] = Math.round((c[d] * b + i[d] * m * (1 - b)) / h), i[d + 1] = Math.round((c[d + 1] * b + i[d + 1] * m * (1 - b)) / h), i[d + 2] = Math.round((c[d + 2] * b + i[d + 2] * m * (1 - b)) / h), i[d + 3] = Math.round(h * 255));
    }
  }
  return { width: e, height: n, data: i };
}
function ai(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function Eo(e, n) {
  const a = Math.max(0, ie(n)), s = e.filter(
    (d) => d.kind === "audio" && St(d)
  ), i = s.some((d) => d.solo), o = s.filter((d) => !d.muted && (!i || d.solo)), c = [];
  for (const d of o) {
    const g = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, b = ai(g), m = Math.max(0, Math.min(1, b));
    for (const h of d.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const f = ie(h.timelineStart), v = ie(h.sourceRange.duration), M = a - f;
      if (M < 0 || M >= v) continue;
      const w = ie(h.sourceRange.startTime) + Math.min(Math.max(0, v - 1e-3), Math.max(0, M));
      c.push({
        track: d,
        clip: h,
        sourceTimeSec: w,
        gain: b,
        elementVolume: m
      });
    }
  }
  return c;
}
function _o(e, n, a) {
  const s = Math.max(0, ie(a));
  let i = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !St(v))) {
      for (const M of v.clips) {
        if (!M.enabled) continue;
        const w = ie(M.timelineStart), k = w + Math.max(0.04, ie(M.sourceRange.duration));
        if (s >= w - 1e-4 && s <= k + 1e-4) {
          if (M.transitionIn || M.transitionOut) {
            i = M;
            break;
          }
          i || (i = M);
        }
      }
      if (i && (i.transitionIn || i.transitionOut))
        break;
    }
  if (i || (i = n), !i || !i.transitionIn && !i.transitionOut)
    return null;
  const o = ie(i.timelineStart), c = Math.max(0.04, ie(i.sourceRange.duration)), d = o + c;
  if (s < o - 1e-4 || s > d + 1e-4)
    return null;
  const g = e.tracks.find(
    (v) => v.clips.some((M) => M.id === i.id)
  ), b = g ? [...g.clips].sort(
    (v, M) => ie(v.timelineStart) - ie(M.timelineStart)
  ) : [], m = b.findIndex((v) => v.id === i.id), h = m > 0 ? b[m - 1] ?? null : null, f = m >= 0 && m < b.length - 1 ? b[m + 1] ?? null : null;
  if (i.transitionIn) {
    const v = i.transitionIn, M = Math.max(0.04, Math.min(v.durationSec, c * 0.5)), w = s - o;
    if (w >= -1e-4 && w <= M + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, w / M)), P = os(v.presetId);
      return {
        edge: "in",
        clipId: i.id,
        transition: v,
        progress: k,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: k,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: h?.id,
          toSeed: i.id,
          fadeFromBlack: h === null
        }
      };
    }
  }
  if (i.transitionOut) {
    const v = i.transitionOut, M = Math.max(0.04, Math.min(v.durationSec, c * 0.5)), w = d - M;
    if (s >= w - 1e-4 && s <= d + 1e-4) {
      const k = Math.max(0.02, Math.min(0.98, (s - w) / M)), P = os(v.presetId);
      return {
        edge: "out",
        clipId: i.id,
        transition: v,
        progress: k,
        displayNameZh: P.displayNameZh,
        displayNameEn: P.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: k,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: i.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function Fs(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = sr.safeParse(a.templateId);
  if (!s.success) return null;
  const i = ir(s.data), o = rr.safeParse({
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
function Do(e, n, a, s) {
  const i = Math.max(0, ie(a));
  let o = null, c = null;
  for (const b of e.tracks)
    if (!(b.kind !== "video" || !St(b))) {
      for (const m of b.clips) {
        if (!m.enabled) continue;
        const h = ie(m.timelineStart), f = Math.max(0.04, ie(m.sourceRange.duration)), v = h + f;
        if (i >= h - 1e-4 && i <= v + 1e-4) {
          const M = Fs(m);
          if (M) {
            o = m, c = M;
            break;
          }
        }
      }
      if (o && c)
        break;
    }
  if (o && c) {
    const b = ie(o.timelineStart), m = Math.max(0, i - b), h = Math.min(c.params.durationSec, m);
    return {
      ...c,
      clipId: o.id,
      mode: s ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (s)
    return null;
  const d = Fs(n);
  if (!n || !d)
    return null;
  const g = Math.min(
    d.params.durationSec,
    Math.max(0.35, d.params.durationSec * 0.35)
  );
  return {
    ...d,
    clipId: n.id,
    mode: "audition",
    localTimeSec: g
  };
}
function As(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const a = n, s = zi.safeParse(a.templateId);
  if (!s.success) return null;
  const i = ur(s.data), o = Hi.safeParse({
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
function Ro(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !St(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const g = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const m = cs(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, i - g)
            )
          };
        }
      }
  if (s || !n?.mathExplainer) return null;
  const o = cs(n.mathExplainer.templateId);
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
function Fo(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !St(c)))
      for (const d of c.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const g = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const m = us(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: s ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, i - g))
          };
        }
      }
  if (s || !n?.motion3D) return null;
  const o = us(n.motion3D.presetId);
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
function Ao(e, n, a, s) {
  const i = Math.max(0, ie(a));
  for (const c of e.tracks)
    if (!(c.kind !== "video" || !St(c)))
      for (const d of c.clips) {
        if (!d.enabled) continue;
        const g = ie(d.timelineStart), b = Math.max(0.04, ie(d.sourceRange.duration));
        if (i >= g - 1e-4 && i <= g + b + 1e-4) {
          const m = As(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: s ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, i - g))
            };
        }
      }
  if (s) return null;
  const o = As(n);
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
function nc({
  locale: e,
  embedBotChat: n = !0,
  project: a,
  activeClip: s,
  auditioning: i = !1,
  activeGraph: o,
  playbackUrls: c,
  resolveMediaPlaybackUrl: d,
  projectFilePath: g,
  luts: b,
  playhead: m,
  isPlaying: h,
  canUndo: f,
  canRedo: v,
  cursorsHidden: M,
  splitCompareOpen: w,
  splitPositionPct: k,
  comparePatch: P,
  isExpanded: W = !1,
  onToggleExpand: L,
  onImportMedia: B,
  onOpenProject: y,
  onGenerateFirstShot: E,
  onTogglePlay: D,
  onUndo: F,
  onRedo: q,
  onToggleCursorsHidden: j,
  onToggleSplitCompare: X,
  onChangeSplitPosition: R
}) {
  const V = s?.enabled && !a.tracks.some((p) => !St(p) && p.clips.some((N) => N.id === s.id)) ? s : null, [z, Z] = l.useState("16:9"), [H, G] = l.useState(!1), [C, Q] = l.useState("fit"), [Y, de] = l.useState(1), [re, he] = l.useState({
    x: 0,
    y: 0
  }), [Ke, K] = l.useState(!1), [ae, ge] = l.useState({ width: 0, height: 0 }), Dt = l.useRef(null), qt = l.useRef(null), Rt = l.useRef(null), na = l.useRef(null), pt = l.useRef(null), ut = l.useRef(null), Bt = l.useRef(null), We = l.useRef(null), Oe = l.useRef(null), Ee = l.useRef(null), _e = l.useRef(null), [Le, It] = l.useState(!1), [Te, tt] = l.useState(!1), [Ft, sa] = l.useState({ status: "idle" }), [ya, Kt] = l.useState(0);
  l.useEffect(() => {
    const p = Dt.current;
    if (!p) return;
    (() => {
      const ee = p.getBoundingClientRect();
      if (ee.width > 0 && ee.height > 0) {
        const oe = Math.floor(ee.width), be = Math.floor(ee.height);
        ge(
          (ve) => ve.width === oe && ve.height === be ? ve : { width: oe, height: be }
        );
      }
    })();
    let A = null;
    return typeof ResizeObserver < "u" && (A = new ResizeObserver((ee) => {
      const oe = ee[0];
      if (!oe) return;
      const be = Math.floor(oe.contentRect.width), ve = Math.floor(oe.contentRect.height);
      be > 0 && ve > 0 && ge(
        (xe) => xe.width === be && xe.height === ve ? xe : { width: be, height: ve }
      );
    }), A.observe(p)), () => {
      A?.disconnect();
    };
  }, []);
  const De = l.useMemo(() => {
    if (ae.width <= 0 || ae.height <= 0) return null;
    const p = Mo(z), N = Math.max(1, ae.width - 4), A = Math.max(1, ae.height - 4), ee = Math.max(1, Math.floor(Math.min(N, A * p))), oe = Math.max(1, Math.floor(ee / p));
    return { width: ee, height: oe };
  }, [ae.width, ae.height, z]), at = C === "fit" ? 1 : Y, nt = C === "custom" && Y > 1, ft = l.useMemo(() => {
    if (!nt) return { maxX: 0, maxY: 0 };
    const p = De?.width ?? Ce, N = De?.height ?? Me, A = ae.width > 0 ? ae.width : p, ee = ae.height > 0 ? ae.height : N;
    return {
      maxX: Math.max(0, Math.round((p * Y - A) / 2)),
      maxY: Math.max(0, Math.round((N * Y - ee) / 2))
    };
  }, [nt, De, ae.width, ae.height, Y]), bt = l.useCallback(
    (p, N) => ({
      x: Math.max(-ft.maxX, Math.min(ft.maxX, Math.round(p))),
      y: Math.max(-ft.maxY, Math.min(ft.maxY, Math.round(N)))
    }),
    [ft.maxX, ft.maxY]
  ), Re = l.useMemo(
    () => nt ? bt(re.x, re.y) : { x: 0, y: 0 },
    [nt, bt, re.x, re.y]
  ), Ze = l.useCallback(() => {
    Q("fit"), de(1), he({ x: 0, y: 0 });
  }, []), $e = l.useCallback((p) => {
    const N = Ds(p);
    Q("custom"), de(N), N <= 1 && he({ x: 0, y: 0 });
  }, []);
  l.useEffect(() => {
    const p = Dt.current;
    if (!p) return;
    const N = (A) => {
      if (!(A.ctrlKey || A.metaKey)) return;
      A.preventDefault();
      const ee = A.deltaY < 0 ? 1.2 : 1 / 1.2;
      Q("custom"), de((oe) => {
        const be = Ds(oe * ee);
        return be <= 1 && he({ x: 0, y: 0 }), be;
      });
    };
    return p.addEventListener("wheel", N, { passive: !1 }), () => {
      p.removeEventListener("wheel", N);
    };
  }, []), l.useEffect(() => () => {
    Oe.current?.(), Oe.current = null;
  }, []);
  const Xe = l.useMemo(() => Ga(b), [b]), Ae = l.useMemo(
    () => Io(
      a.tracks,
      m,
      a.settings.fps
    ),
    [a.tracks, m, a.settings.fps]
  ), Ie = l.useMemo(
    () => _o(a, V, m),
    [a, V, m]
  ), Ot = Math.max(2, Ae.reduce((p, N) => p + N.text.split(/\r?\n/).length, 0)), Ne = ie(m), se = (p) => p ? a.tracks.filter(St).flatMap((N) => N.clips).find((N) => N.id === p && N.enabled) : void 0, Ge = l.useMemo(
    () => To(a, m),
    [a, m]
  ), me = Ge[0]?.clip, st = l.useMemo(
    () => i && !h ? [] : Ge.slice(1),
    [i, h, Ge]
  ), gt = l.useMemo(
    () => i && !h ? [] : Eo(a.tracks, m),
    [i, h, a.tracks, m]
  ), Lt = l.useMemo(
    () => Te ? gt.map((p) => ({ ...p, elementVolume: 0 })) : gt,
    [gt, Te]
  ), mt = Co(
    Lt,
    h,
    c,
    d,
    g
  ), le = i && !h ? V : me, it = l.useMemo(
    () => le ? a.tracks.find((p) => p.clips.some((N) => N.id === le.id)) : void 0,
    [a.tracks, le]
  ), Na = l.useMemo(
    () => a.tracks.some((p) => p.kind === "audio" && St(p) && p.solo),
    [a.tracks]
  ), Xt = it ? typeof it.volumeDb == "number" ? it.volumeDb : typeof it.metadata?.volumeDb == "number" ? it.metadata.volumeDb : void 0 : void 0, jt = Math.max(0, Math.min(1, ai(Xt))), ia = Te || !it || it.muted || !St(it) || Na && !it.solo || jt <= 0, we = !!le, ra = !!(le && !Bi(le) && st.length === 0), vt = Ie?.blendOptions, fe = le && (le.id === vt?.fromSeed || le.id === vt?.toSeed) ? vt : void 0, je = fe ? se(le?.id === fe.fromSeed ? fe.toSeed : fe.fromSeed) : void 0, ue = Es(
    le,
    le ? Ne - ie(le.timelineStart) : 0,
    h,
    ia,
    Ce,
    Me,
    c,
    d,
    g,
    ra,
    {
      volume: jt,
      onAudioStatus: sa,
      retrySignal: ya
    }
  ), Je = mt.status === "error" ? mt : Ft.status === "error" ? Ft : mt.status === "blocked" ? mt : Ft.status === "blocked" ? Ft : { status: "idle" }, Gt = l.useCallback(() => {
    mt.retryAudioPlayback(), Kt((p) => p + 1);
  }, [mt.retryAudioPlayback]), oa = wo(
    st,
    h,
    Ce,
    Me,
    c,
    d,
    g
  ), zt = Ie?.transition.durationSec ?? 0, ka = je ? ie(je.sourceRange.duration) : 0, At = (je?.id === fe?.fromSeed ? ka - zt : 0) + zt * (fe?.progress ?? 0), Jt = Es(
    je?.id !== le?.id ? je : null,
    At,
    !1,
    !0,
    Ce,
    Me,
    c,
    d,
    g
  ), Ht = l.useMemo(() => ({
    ...le ? { [le.id]: ue ?? yn(le, Ce, Me) } : {},
    ...je ? { [je.id]: Jt ?? yn(je, Ce, Me) } : {}
  }), [le, ue, je, Jt]), Tt = !!(Os(le?.id, Ht, fe) || le?.metadata?.storyboard === !0), Ue = l.useMemo(
    () => Do(
      a,
      V,
      m,
      h
    ),
    [a, V, m, h]
  ), Fe = l.useMemo(
    () => Fo(a, V, m, h),
    [a, V, m, h]
  ), ze = l.useMemo(
    () => Ro(
      a,
      V,
      m,
      h
    ),
    [a, V, m, h]
  ), rt = l.useMemo(
    () => Ao(
      a,
      V,
      m,
      h
    ),
    [a, V, m, h]
  ), $t = l.useMemo(() => {
    if (!w || !o)
      return null;
    const p = P ?? {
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
      const N = Oi(a, {
        ...p,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: N.nodeGraphs.find((ee) => ee.id === o.id) ?? N.nodeGraphs[0] ?? o,
        luts: Ga(N.luts),
        label: p.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: o,
        luts: Xe,
        label: p.summaryZh ?? "Bot 新方案"
      };
    }
  }, [w, o, P, a, Xe]);
  l.useEffect(() => {
    let p = !1;
    const N = hs(), A = hs();
    return Bt.current = N, We.current = A, Promise.all([
      N.initialize(Rt.current),
      A.initialize(ut.current)
    ]).then(() => {
      p || It(!0);
    }), () => {
      p = !0, N.dispose(), A.dispose(), Bt.current = null, We.current = null;
    };
  }, []), l.useEffect(() => {
    const p = a.nodeGraphs.find((A) => A.id === le?.nodeGraphId) ?? o;
    !Le || !p || !Tt || !ms(p)?.ok || (ps({
      graph: p,
      luts: Xe,
      activeClip: le ?? null,
      width: Ce,
      height: Me,
      renderer: Bt.current ?? void 0,
      transitionBlend: fe,
      decodedFrames: Ht
    }), w && $t && ut.current && (We.current?.attachFallbackCanvas(ut.current), ms($t.graph)?.ok && ps({
      graph: $t.graph,
      luts: $t.luts,
      activeClip: le ?? null,
      width: Ce,
      height: Me,
      renderer: We.current ?? void 0,
      transitionBlend: fe,
      decodedFrames: Ht
    })));
  }, [
    Le,
    Tt,
    o,
    Xe,
    le,
    a.nodeGraphs,
    Ht,
    m,
    w,
    $t,
    fe
  ]), l.useEffect(() => {
    const p = na.current;
    if (!p) return;
    const N = p.getContext("2d");
    if (!N) return;
    if (st.length === 0) {
      N.clearRect(0, 0, Ce, Me);
      return;
    }
    const A = st.map((be) => oa[be.clip.id]), ee = $o(Ce, Me, A);
    if (N.clearRect(0, 0, Ce, Me), !ee) return;
    const oe = typeof N.createImageData == "function" ? N.createImageData(Ce, Me) : new ImageData(Ce, Me);
    oe.data.set(ee.data), N.putImageData(oe, 0, 0);
  }, [st, oa]), l.useEffect(() => {
    const p = pt.current;
    if (!p) return;
    const N = p.getContext("2d");
    if (!N) return;
    if (ze) {
      const ee = or({
        scene: ze.scene,
        timeSec: ze.localTimeSec,
        width: Ce,
        height: Me
      });
      qa(N, ee);
      return;
    }
    if (Fe) {
      const ee = cr({
        scene: Fe.scene,
        timeSec: Fe.localTimeSec,
        width: Ce,
        height: Me
      });
      qa(N, ee);
      return;
    }
    if (rt) {
      const ee = lr({
        templateId: rt.templateId,
        timeSec: rt.localTimeSec,
        params: rt.params,
        width: Ce,
        height: Me
      });
      qa(N, ee);
      return;
    }
    if (!Ue) {
      N.clearRect(0, 0, Ce, Me);
      return;
    }
    const A = dr({
      templateId: Ue.templateId,
      timeSec: Ue.localTimeSec,
      params: Ue.params,
      width: Ce,
      height: Me
    });
    qa(N, A);
  }, [ze, Fe, rt, Ue]);
  const ot = (p) => {
    const N = qt.current;
    if (!N) return;
    const A = N.getBoundingClientRect();
    if (A.width <= 0) return;
    const ee = Math.round(
      Math.max(0, Math.min(100, (p - A.left) / A.width * 100))
    );
    R(ee);
  }, Ye = (p) => {
    if (p.stopPropagation(), p.preventDefault(), _e.current = p.pointerId, G(!0), typeof p.currentTarget.setPointerCapture == "function")
      try {
        p.currentTarget.setPointerCapture(p.pointerId);
      } catch {
      }
    ot(p.clientX);
  }, xt = (p) => {
    H && (_e.current !== null && typeof p.pointerId == "number" && p.pointerId !== _e.current || (p.stopPropagation(), ot(p.clientX)));
  }, yt = (p) => {
    if (H && !(_e.current !== null && typeof p.pointerId == "number" && p.pointerId !== _e.current) && (p.stopPropagation(), _e.current = null, G(!1), typeof p.currentTarget.releasePointerCapture == "function"))
      try {
        p.currentTarget.releasePointerCapture(p.pointerId);
      } catch {
      }
  }, u = (p) => {
    if (!nt || typeof p.button == "number" && p.button !== 0 || p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]'))
      return;
    p.preventDefault(), Oe.current?.(), Oe.current = null;
    const N = p.currentTarget, A = p.pointerId;
    if (Ee.current = A, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(A);
      } catch {
      }
    const ee = p.clientX, oe = p.clientY, be = Re.x, ve = Re.y, xe = (ye) => {
      const T = ye;
      if (Ee.current !== null && typeof T.pointerId == "number" && T.pointerId !== Ee.current || !Number.isFinite(T.clientX) || !Number.isFinite(T.clientY))
        return;
      const O = T.clientX - ee, ke = T.clientY - oe;
      he(bt(be + O, ve + ke));
    }, He = () => {
      if (Ee.current = null, typeof window < "u" && (window.removeEventListener("pointermove", xe), window.removeEventListener("pointerup", Se), window.removeEventListener("pointercancel", Se), window.removeEventListener("blur", Se)), typeof N.releasePointerCapture == "function")
        try {
          N.releasePointerCapture(A);
        } catch {
        }
    }, Se = (ye) => {
      ye.type !== "blur" && Ee.current !== null && typeof ye.pointerId == "number" && ye.pointerId !== Ee.current || (Oe.current = null, He(), K(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", xe), window.addEventListener("pointerup", Se), window.addEventListener("pointercancel", Se), window.addEventListener("blur", Se)), Oe.current = He, K(!0);
  }, S = Math.max(0, Math.min(100, k)), I = Ls(a).length, _ = C === "custom" && _s.some((p) => Math.abs(p - Y) < 1e-4), U = C === "fit" ? "fit" : String(Y), J = {
    ...De ? {
      width: `${De.width}px`,
      height: `${De.height}px`
    } : {},
    ...C === "custom" ? {
      transform: `translate3d(${Re.x}px, ${Re.y}px, 0) scale(${at})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: V?.name ?? (e === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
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
                  disabled: C === "custom" && Y <= _n,
                  onClick: () => $e(Rs(at, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": e === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: U,
                  onChange: (p) => {
                    const N = p.target.value;
                    N === "fit" ? Ze() : $e(Number(N));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: e === "zh-CN" ? "适应" : "Fit" }),
                    C === "custom" && !_ && /* @__PURE__ */ t.jsxs("option", { value: String(Y), children: [
                      Math.round(Y * 100),
                      "%"
                    ] }),
                    _s.map((p) => /* @__PURE__ */ t.jsxs("option", { value: String(p), children: [
                      Math.round(p * 100),
                      "%"
                    ] }, p))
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
                  disabled: C === "custom" && Y >= Dn,
                  onClick: () => $e(Rs(at, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${C === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: e === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: Ze,
                  children: e === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${w ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": w,
                onClick: X,
                children: e === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !M,
                onClick: j,
                children: M ? e === "zh-CN" ? "显示指针" : "Show Cursors" : e === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${W ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": W,
                title: W ? e === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : e === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => L?.(),
                children: W ? e === "zh-CN" ? "还原布局" : "Restore Layout" : e === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!I && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => B?.(),
            children: [
              "含未绑定占位分镜 (",
              I,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: Dt,
              className: `aio-viewport-stage-box ${nt ? "aio-viewport-pannable" : ""} ${Ke ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: qt,
                  className: `aio-viewport-frame aio-aspect-${z.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": C,
                  "data-preview-zoom-scale": at.toFixed(2),
                  "data-preview-pan-x": String(Re.x),
                  "data-preview-pan-y": String(Re.y),
                  style: J,
                  onDragOver: (p) => {
                    !we && B && p.dataTransfer.types.includes("Files") && p.preventDefault();
                  },
                  onDrop: (p) => {
                    !we && B && p.dataTransfer.files.length && (p.preventDefault(), B(Array.from(p.dataTransfer.files)));
                  },
                  onPointerDown: u,
                  onDoubleClick: (p) => {
                    p.target instanceof Element && p.target.closest('[data-testid="split-compare-divider"]') || Ze();
                  },
                  children: [
                    !we && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !B,
                            onClick: () => B?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: E, children: "AI 生成首镜" }),
                        y && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: y, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: n ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    we && !Tt && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: le?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Rt,
                        width: Ce,
                        height: Me,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": le?.metadata?.storyboard === !0 ? le.name : void 0,
                        "data-decoded-media": ue ? "true" : void 0,
                        "data-active-transition-preset": Ie?.transition.presetId ?? "",
                        hidden: !Tt,
                        "aria-label": e === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: na,
                        width: Ce,
                        height: Me,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": st.length,
                        "data-overlay-clip-ids": st.map((p) => p.clip.id).join(","),
                        hidden: !we || st.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: pt,
                        width: Ce,
                        height: Me,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Ue?.templateId ?? "",
                        "data-motion-window-mode": Ue?.mode ?? "",
                        hidden: !we,
                        "aria-hidden": "true"
                      }
                    ),
                    we && Ie && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: e === "zh-CN" ? `转场 · ${Ie.displayNameZh} ${Math.round(Ie.progress * 100)}%` : `Transition · ${Ie.displayNameEn} ${Math.round(Ie.progress * 100)}%`
                      }
                    ),
                    we && !Ie && ze && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: e === "zh-CN" ? `公式动效 · ${ze.titleZh}` : `Math Motion · ${ze.titleEn}`
                      }
                    ),
                    we && !Ie && !ze && Fe && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: e === "zh-CN" ? `3D · ${Fe.titleZh}` : `3D · ${Fe.titleEn}`
                      }
                    ),
                    we && !Ie && !ze && !Fe && rt && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: e === "zh-CN" ? `编程动效 · ${rt.titleZh}` : `Motion Canvas · ${rt.titleEn}`
                      }
                    ),
                    we && !Ie && !ze && !Fe && !rt && Ue && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: e === "zh-CN" ? `动效 · ${Ue.nameZh}` : `Motion · ${Ue.nameEn}`
                      }
                    ),
                    we && Ae.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: Ot > 2 ? {
                          WebkitLineClamp: Ot,
                          fontSize: `${10.5 / Ot}cqh`
                        } : void 0, children: Ae.map((p, N) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: p.style && /^#[0-9a-f]{6}$/i.test(p.style.color) ? p.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${p.id}`,
                            children: [
                              N > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              p.text
                            ]
                          },
                          p.id
                        )) })
                      }
                    ),
                    we && w && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${S}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: ut,
                                  width: Ce,
                                  height: Me,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Tt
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
                              "aria-valuenow": S,
                              tabIndex: 0,
                              style: { left: `${S}%` },
                              onMouseDown: (p) => p.stopPropagation(),
                              onDoubleClick: (p) => p.stopPropagation(),
                              onPointerDown: Ye,
                              onPointerMove: xt,
                              onPointerUp: yt,
                              onPointerCancel: yt,
                              onKeyDown: (p) => {
                                p.key === "ArrowLeft" ? (p.preventDefault(), R(Math.max(0, S - 5))) : p.key === "ArrowRight" && (p.preventDefault(), R(Math.min(100, S + 5)));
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
          we && w && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: S,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (p) => R(Number(p.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              S,
              "%）"
            ] })
          ] })
        ] }),
        !Te && (Je.status === "blocked" || Je.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: Je.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Je.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: Je.message ?? (Je.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: Gt,
                  children: Je.status === "blocked" ? "启用音频" : "重试音频"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-bar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-transport-left", children: [
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-undo-btn",
                disabled: !f,
                title: "撤销 (Cmd+Z)",
                onClick: F,
                children: e === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !v,
                title: "重做 (Cmd+Shift+Z)",
                onClick: q,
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
                children: h ? e === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : e === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Te ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Te,
                "aria-label": Te ? e === "zh-CN" ? "取消静音" : "Unmute" : e === "zh-CN" ? "静音预览" : "Mute",
                title: Te ? e === "zh-CN" ? "取消静音" : "Unmute preview" : e === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => tt((p) => !p),
                children: Te ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: Ba(m) })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((p) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${z === p ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${p}`,
              onClick: () => Z(p),
              children: p
            },
            p
          )) })
        ] })
      ]
    }
  );
}
const Po = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function sc({ project: e, clip: n, queueAvailable: a, ready: s, quote: i, run: o, adopt: c, audition: d, openSettings: g, focusPrompt: b }) {
  const [m, h] = l.useState(!1), [f, v] = l.useState([]), [M, w] = l.useState(""), k = l.useRef(null);
  l.useEffect(() => {
    b && k.current?.focus();
  }, [b]);
  const [P, W] = l.useState(5), [L, B] = l.useState("480p"), [y, E] = l.useState("16:9"), [D, F] = l.useState(!1), [q, j] = l.useState({}), [X, R] = l.useState(), [V, z] = l.useState(!1), [Z, H] = l.useState(), G = e.modelPoolConfig ?? Wi, C = l.useMemo(() => Zi(G.customFalEndpoints).filter((K) => K.modality === "video" && G.enabledModelIds.includes(K.modelId)), [G]), Q = n?.id ?? "new-shot", Y = l.useMemo(() => {
    const K = f.filter((ge) => C.some((Dt) => Dt.modelId === ge)), ae = (ge) => q[ge]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: Q,
      prompt: M.trim(),
      endpointIds: (K.length ? K : C.slice(0, 1).map((ge) => ge.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: P,
      resolution: L,
      aspectRatio: y,
      audio: D,
      startImageUrl: q.startImageUrl?.trim() || void 0,
      endImageUrl: q.endImageUrl?.trim() || void 0,
      videoUrl: q.videoUrl?.trim() || void 0,
      referenceImageUrls: ae("referenceImageUrls"),
      referenceVideoUrls: ae("referenceVideoUrls"),
      referenceAudioUrls: ae("referenceAudioUrls")
    };
  }, [M, C, f, m, Q, e.id, P, L, y, D, q]);
  l.useEffect(() => {
    if (!a || !s || !i || !Y.prompt || !Y.endpointIds.length || !Y.durationSec || Y.durationSec < 2 || Y.durationSec > 45) return;
    let K = !0;
    const ae = setTimeout(() => {
      i(Y).then((ge) => {
        K && R({ request: Y, quote: ge });
      }).catch(() => {
        K && R({ request: Y, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      K = !1, clearTimeout(ae);
    };
  }, [a, s, i, Y, e.costLedger, e.budgetGuard]);
  const de = X?.request === Y ? X.quote : void 0, re = de?.ok ? de.reservedCostUsd : de?.estimatedCostUsd, he = e.tracks.filter((K) => K.kind === "take-candidates").flatMap((K) => K.clips.flatMap((ae) => ae.takes.filter((ge) => ge.mediaRef.metadata?.gatewayProviderId === "fal").map((ge) => ({ carrier: ae, take: ge })))), Ke = async () => {
    if (!(V || !de?.ok)) {
      z(!0), H(void 0);
      try {
        H(await o({ ...Y, confirmedMaxCostUsd: de.reservedCostUsd }));
      } catch {
        H({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        z(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: k, value: M, maxLength: 4e3, disabled: V, onChange: (K) => w(K.target.value) })
    ] }),
    a ? s ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: V, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (K) => h(K.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...Y.endpointIds] : Y.endpointIds[0] ?? "",
            onChange: (K) => v(Array.from(K.target.selectedOptions, (ae) => ae.value).slice(0, 3)),
            children: [
              !C.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              C.map((K) => /* @__PURE__ */ t.jsx("option", { value: K.modelId, children: K.displayName }, K.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: P, onChange: (K) => W(Number(K.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: L, onChange: (K) => B(ls.parse(K.target.value)), children: ls.options.map((K) => /* @__PURE__ */ t.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: y, onChange: (K) => E(ds.parse(K.target.value)), children: ds.options.map((K) => /* @__PURE__ */ t.jsx("option", { children: K }, K)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: D, onChange: (K) => F(K.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        Po.map(([K, ae]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          ae,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: q[K] ?? "",
              placeholder: K.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (ge) => j({ ...q, [K]: ge.target.value })
            }
          )
        ] }, K))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        re !== void 0 && `预占 $${re.toFixed(2)} · `,
        de?.ok ? "预算充足" : de?.messageZh ?? "填写生成参数后显示预算与费用。",
        de?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ke(), disabled: !de?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (V || Z) && /* @__PURE__ */ t.jsx("p", { role: "status", children: V ? "正在生成并下载候选镜头…" : Z?.messageZh }),
    Z?.lanes?.filter((K) => !K.ok).map((K) => /* @__PURE__ */ t.jsxs("small", { children: [
      K.endpointId,
      "：",
      K.errorMessage ?? "生成失败"
    ] }, K.endpointId)),
    he.map(({ carrier: K, take: ae }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: ae.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(K.id, ae.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => c(ae.id), children: "采用到主轨 V1" })
    ] }, ae.id))
  ] });
}
export {
  Qo as A,
  Go as B,
  sc as F,
  ec as M,
  oo as N,
  nc as P,
  Uo as S,
  ho as V,
  Vo as a,
  un as b,
  mr as c,
  Xo as d,
  fs as e,
  qo as f,
  Ga as g,
  Jo as h,
  Ws as i,
  ac as j,
  Yo as k,
  tc as l,
  Ko as m,
  fr as n,
  mo as o,
  Wo as p,
  _o as q,
  ps as r,
  Fs as s,
  Zo as u
};
