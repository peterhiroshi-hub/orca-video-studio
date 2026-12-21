/* Bundled offline from IcestoneTech/video-studio-core@79f08d7a7e17ee25029dc6faf7027016b6605760 (@ovs/workbench-ui) */
import { r as c, j as t } from "./react-vendor.js";
import { Y as la, B as he, y as Oa, Z as Ea, o as Zr, u as Ur, createRationalTime as Wt, D as lr, w as Na, _ as Mn, $ as Vr, a0 as qr, createTimeRange as fs, a1 as Ca, a2 as bs, a3 as gs, a4 as Kr, a5 as Xr, a6 as Gr, a7 as Yr, a8 as vs, a9 as Jr, BROADCAST_MENTION_ALIASES as Qr, aa as ei, ab as ti, ac as ni, isBuiltinDirectorSkillId as xs, ad as ai, z as Pt, ae as si, af as ri, ag as ii, E as ys, getMathExplainerTemplate as Ns, e as oi, d as ci, ah as li, ai as di, H as Cs, i as ks } from "./core-schema.js";
import { A as ui, s as mi, C as hi, a as pi, b as fi, c as bi, M as gi } from "./workbench-modals.js";
import { c as vi, a as xi, e as dr, N as yi, r as Ra, C as Ni, b as $a, W as Ci, p as ki, d as wi, f as ya, g as Si, h as Mi, i as Ii, j as ws, k as ji, l as Ti, m as Ei, n as Ri } from "./ovs-engines.js";
const $i = vi();
function ka(e) {
  const n = /* @__PURE__ */ new Set(), s = [];
  for (const a of [...e, ...$i])
    n.has(a.id) || (n.add(a.id), s.push(a));
  return s;
}
function Ss(e) {
  if (!e) return null;
  try {
    return { ok: !0, plan: dr(e) };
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
function Ms() {
  return new Ci();
}
function fc(e) {
  return ki(e);
}
function ur(e, n, s) {
  const a = e ? n?.[e] : void 0;
  if (!a) return;
  const r = s?.fromSeed ? n?.[s.fromSeed] : a, i = s?.toSeed ? n?.[s.toSeed] : a;
  if (!(!s?.fadeFromBlack && !r || !s?.fadeToBlack && !i))
    return { source: a, from: r, to: i };
}
function za(e, n, s) {
  if (e?.mediaRef.kind !== "missing" || e.metadata?.storyboard !== !0) return;
  const a = xi(n, s);
  if (typeof document > "u") return a;
  const r = document.createElement("canvas");
  r.width = n, r.height = s;
  const i = r.getContext("2d");
  if (!i) return a;
  const l = i.createImageData(n, s);
  l.data.set(a.data), i.putImageData(l, 0, 0);
  const d = n * 0.075, g = n - 2 * d, p = Math.min(n, s);
  i.save(), i.beginPath(), i.rect(d, 0, g, s * 0.55), i.clip(), i.fillStyle = "#ceac87", i.font = `600 ${p * 0.036}px monospace`, i.fillText(`STORYBOARD · ${la(e.timelineStart)} · ${he(e.sourceRange.duration).toFixed(2)}s`, d, s * 0.14, g), i.fillStyle = "#f1ede7", i.font = `600 ${p * 0.08}px system-ui`;
  const m = [""];
  for (const { segment: h } of new Intl.Segmenter("zh", { granularity: "word" }).segment(e.name)) {
    const f = m.length - 1, v = m[f] + h;
    if (i.measureText(v).width <= g) m[f] = v;
    else if (f === 0 && m[f] && i.measureText(h).width <= g) m.push(h.trimStart());
    else {
      let y = m[f].trimEnd();
      for (; y.includes(" ") && i.measureText(y + "…").width > g; )
        y = y.slice(0, y.lastIndexOf(" ")).trimEnd();
      const k = Array.from(new Intl.Segmenter().segment(y || v.trimEnd()), (L) => L.segment);
      for (; k.length && i.measureText(k.join("") + "…").width > g; ) k.pop();
      m[f] = k.join("") + "…";
      break;
    }
  }
  return m.forEach((h, f) => i.fillText(h, d, s * (0.25 + f * 0.092), g)), i.fillStyle = "#c3bbb1", i.font = `${p * 0.04}px system-ui`, i.fillText("待绑定实拍或渲染视频素材", d, s * (0.26 + m.length * 0.092), g), i.restore(), { width: n, height: s, data: i.getImageData(0, 0, n, s).data };
}
function Is(e) {
  const n = e.width ?? 320, s = e.height ?? 180, a = e.transitionBlend, r = ur(e.activeClip?.id, e.decodedFrames, a), i = r ? void 0 : za(e.activeClip, n, s);
  if (i) {
    const g = { graph: e.graph, sourceFrame: i, luts: ka(e.luts) };
    return e.renderer?.renderFrame(g) ?? Ra(g, e.capability);
  }
  if (!r)
    return {
      frame: $a(n, s, [10, 14, 24, 255]),
      plan: dr(e.graph),
      executedPassIds: [],
      skippedPassIds: [],
      capability: e.renderer?.getCapability() ?? e.capability ?? Ni,
      renderTimeMs: 0
    };
  const { source: l } = r, d = ka(e.luts);
  if (a) {
    const g = r.from && !a.fadeFromBlack ? r.from : $a(n, s, [10, 14, 24, 255]), p = r.to && !a.fadeToBlack ? r.to : $a(n, s, [10, 14, 24, 255]), m = e.graph.nodes.find((f) => f.kind === "output"), h = m ? e.graph.edges.find((f) => f.toNodeId === m.id) : void 0;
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
            label: `Transition (${a.presetId})`,
            position: { x: m.position.x - 120, y: m.position.y },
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
        secondarySources: { secondary: p },
        luts: d
      }) : Ra(
        {
          graph: f,
          sourceFrame: g,
          secondarySources: { secondary: p },
          luts: d
        },
        e.capability
      );
    }
  }
  return e.renderer ? e.renderer.renderFrame({
    graph: e.graph,
    sourceFrame: l,
    luts: d
  }) : Ra(
    {
      graph: e.graph,
      sourceFrame: l,
      luts: d
    },
    e.capability
  );
}
function mr(e) {
  return Oa(e.tracks).all.filter((n) => n.mediaRef.kind === "missing" || !/^(?:\/|file:|\.ovs\/renders\/)/i.test(n.mediaRef.uri));
}
function bc(e, n) {
  const [s, a] = c.useState();
  c.useEffect(() => {
    if (!n) {
      a(void 0);
      return;
    }
    let d = !0;
    const g = Oa(e.tracks).all, p = /* @__PURE__ */ new Set();
    return Promise.all(g.map(async (m) => {
      if (m.mediaRef.kind === "missing") p.add(m.id);
      else try {
        await n(m.mediaRef.uri);
      } catch {
        p.add(m.id);
      }
    })).then(() => {
      d && a({ project: e, ids: p });
    }), () => {
      d = !1;
    };
  }, [e, n]);
  const { video: r, all: i } = Oa(e.tracks), l = n && s?.project === e ? i.filter((d) => s.ids.has(d.id)) : mr(e);
  return {
    pending: !!n && s?.project !== e,
    empty: !r.length,
    missing: l,
    draftLabel: l.length < i.length ? "允许将未绑定分镜导出为离线深色占位卡（已绑定实拍素材保持原样，未绑定片段静音）" : "导出纯分镜草稿（离线深色分镜帧，不含实拍画面，静音）"
  };
}
const gc = [
  { format: "otio", label: "OTIO 0.16 JSON", detail: "Lossless multi-track timeline + takes" },
  { format: "fcpxml", label: "FCPXML 1.10", detail: "DaVinci Resolve conform interchange" },
  {
    format: "local-render",
    label: "FFmpeg VideoToolbox",
    detail: "Apple Silicon h264_videotoolbox local render"
  }
];
let Ka = null;
function Xa(e, n = {}) {
  const s = n.videoCodec ?? "h264_videotoolbox", a = n.container ?? (s === "prores_ks" ? "mov" : "mp4");
  return {
    container: a,
    videoCodec: s,
    audioCodec: n.audioCodec ?? (s === "prores_ks" ? "pcm_s16le" : "aac"),
    width: n.width ?? e.settings.width,
    height: n.height ?? e.settings.height,
    fps: n.fps ?? e.settings.fps,
    bitrateKbps: n.bitrateKbps ?? 18e3,
    pixelFormat: n.pixelFormat ?? (s === "prores_ks" ? "yuv422p10le" : "yuv420p"),
    outputFileName: n.outputFileName ?? `${e.id}-rev${e.revision}.${a}`
  };
}
function _i(e, n, s) {
  const a = `${e.id}-rev${e.revision}`, r = e.tracks.filter(
    (h) => h.kind !== "take-candidates"
  ), i = e.tracks.length - r.length, l = r.reduce(
    (h, f) => h + f.clips.length,
    0
  ), d = e.tracks.reduce((h, f) => h + f.clips.length, 0);
  if (n === "otio") {
    const h = js(e, "otio", s);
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
    const h = js(e, "fcpxml", s);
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
            committedTracks: r.length,
            committedClips: l,
            excludedTakeCandidateTracks: i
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
        { label: "Committed Tracks", value: String(r.length) },
        { label: "Committed Clips", value: String(l) },
        {
          label: "Excluded Take Tracks",
          value: String(i)
        }
      ]
    };
  }
  const g = Xa(e, s.localRender), p = s.alphaMode ?? "none", m = s.outputDir ?? ".work/renders";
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
        alphaMode: p,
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
      { label: "Alpha", value: p }
    ]
  };
}
function _a(e, n, s = {}) {
  const a = s.provider !== void 0 ? s.provider : Ka;
  if (!a)
    return _i(e, n, s);
  const r = `${e.id}-rev${e.revision}`;
  if (n === "otio") {
    const h = a.serializeProjectToOtio(e, {
      schemaVersion: s.otio?.schemaVersion ?? "0.16",
      includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
      includeMarkers: s.otio?.includeMarkers ?? !0,
      prettyPrint: s.otio?.prettyPrint ?? !0
    }), f = a.validateOtioDocument(h.json);
    return {
      format: n,
      mode: "interop-provider",
      title: "OpenTimelineIO 0.16 JSON",
      fileName: `${r}.otio`,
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
    const h = a.exportProjectToFcpxml(e, {
      version: s.fcpxml?.version ?? "1.10",
      targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
      mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
      includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
    }), f = a.validateFcpxmlDocument(
      h.xml,
      e
    );
    return {
      format: n,
      mode: "interop-provider",
      title: "DaVinci Resolve FCPXML v1.10",
      fileName: `${r}.fcpxml`,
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
  const i = a.createDefaultLocalRenderSpec(
    e,
    s.localRender
  ), l = s.outputDir ?? ".work/renders";
  let d = s.overlayAssets;
  if (!d && s.captureOverlayAssets) {
    const h = s.captureOverlayAssets(e, i, { outputDir: l });
    h && typeof h == "object" && !("then" in h && typeof h.then == "function") && (d = h);
  }
  const g = d !== void 0 && Object.keys(d).length > 0, p = a.planFfmpegRender(e, i, {
    outputDir: l,
    alphaMode: s.alphaMode,
    ...s.mediaPathMap ? { mediaPathMap: s.mediaPathMap } : {},
    ...g ? { commercialMotionOverlayMap: d } : {},
    ...s.overlayFpsMap && Object.keys(s.overlayFpsMap).length > 0 ? { commercialMotionOverlayFpsMap: s.overlayFpsMap } : {}
  }), m = [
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
    format: n,
    mode: "interop-provider",
    title: "Local FFmpeg / VideoToolbox Render Plan",
    fileName: i.outputFileName,
    mimeType: "text/plain",
    content: m.join(`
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
async function vc(e, n, s = {}) {
  if (n === "local-render" && s.captureOverlayAssets) {
    if (s.signal?.aborted)
      return _a(e, n, {
        ...s,
        captureOverlayAssets: void 0
      });
    const a = s.provider !== void 0 ? s.provider : Ka, r = a ? a.createDefaultLocalRenderSpec(e, s.localRender) : Xa(e, s.localRender), i = s.outputDir ?? ".work/renders", d = {
      ...await s.captureOverlayAssets(e, r, {
        outputDir: i,
        ...s.signal ? { signal: s.signal } : {}
      }) ?? {},
      ...s.overlayAssets ?? {}
    };
    return _a(e, n, {
      ...s,
      overlayAssets: d
    });
  }
  return _a(e, n, s);
}
function js(e, n, s = {}) {
  const a = s.id ?? `exp_${n}_${e.exportManifests.length + 1}`, r = s.createdAt ?? (/* @__PURE__ */ new Date()).toISOString();
  if (n === "otio")
    return Ea.parse({
      id: a,
      projectId: e.id,
      projectRevision: e.revision,
      format: "otio",
      otio: {
        schemaVersion: s.otio?.schemaVersion ?? "0.16",
        includeTakeCandidates: s.otio?.includeTakeCandidates ?? !0,
        includeMarkers: s.otio?.includeMarkers ?? !0,
        prettyPrint: s.otio?.prettyPrint ?? !0
      },
      createdAt: r
    });
  if (n === "fcpxml")
    return Ea.parse({
      id: a,
      projectId: e.id,
      projectRevision: e.revision,
      format: "fcpxml",
      fcpxml: {
        version: s.fcpxml?.version ?? "1.10",
        targetApp: s.fcpxml?.targetApp ?? "davinci-resolve",
        mediaPathMode: s.fcpxml?.mediaPathMode ?? "relative",
        includeSubtitles: s.fcpxml?.includeSubtitles ?? !0
      },
      createdAt: r
    });
  const i = s.provider !== void 0 ? s.provider : Ka, l = i ? i.createDefaultLocalRenderSpec(e, s.localRender) : Xa(e, s.localRender);
  return Ea.parse({
    id: a,
    projectId: e.id,
    projectRevision: e.revision,
    format: "local-render",
    localRender: l,
    createdAt: r
  });
}
const Bn = 0.25, On = 8, Da = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
function Di(e, n) {
  const s = Na(e), a = Na(n);
  return s.num === a.num && s.den === a.den;
}
function Ha(e, n) {
  return Di(e.rate, n) ? { value: e.value, rate: n } : lr(e, n, "nearest");
}
function xc(e) {
  if (!e.selectedClipId) return null;
  for (const n of e.tracks) {
    const s = n.clips.find((a) => a.id === e.selectedClipId);
    if (s) return s;
  }
  return null;
}
function mn(e, n) {
  return Ha(e.sourceRange.duration, n).value;
}
function Fi(e, n = 15) {
  const s = e.settings.fps, a = Math.max(1, Math.round(s));
  let r = a * n;
  for (const i of e.tracks)
    for (const l of i.clips) {
      const d = l.timelineStart.value + mn(l, s);
      d > r && (r = d);
    }
  return Math.max(a, r);
}
function Ts(e, n) {
  if (n === "in")
    return Da.find((a) => a > e + 1e-6) ?? On;
  for (let s = Da.length - 1; s >= 0; s--) {
    const a = Da[s];
    if (a < e - 1e-6)
      return a;
  }
  return Bn;
}
function Ai(e) {
  const n = e.settings.fps, s = [];
  for (const a of e.tracks)
    if (a.kind === "audio") {
      for (const r of a.markers)
        if (r.kind === "beat" && r.beat) {
          const i = Ha(r.time, n);
          i.value >= 0 && s.push({
            id: r.beat.id,
            frame: i.value,
            time: i,
            isDownbeat: r.beat.isDownbeat,
            strength: r.beat.strength,
            barIndex: r.beat.barIndex,
            beatIndex: r.beat.beatIndex,
            trackId: a.id,
            clipId: null
          });
        }
      for (const r of a.clips) {
        if (!r.enabled) continue;
        const i = Ha(r.sourceRange.duration, n);
        for (const l of r.beatMarkers) {
          if (l.time.value < 0 || Zr(l.time, i) > 0) continue;
          const d = Ur(r.timelineStart, l.time, n);
          d.value >= 0 && s.push({
            id: l.id,
            frame: d.value,
            time: d,
            isDownbeat: l.isDownbeat,
            strength: l.strength,
            barIndex: l.barIndex,
            beatIndex: l.beatIndex,
            trackId: a.id,
            clipId: r.id
          });
        }
      }
    }
  return s.sort((a, r) => a.frame !== r.frame ? a.frame - r.frame : a.isDownbeat !== r.isDownbeat ? a.isDownbeat ? -1 : 1 : a.strength !== r.strength ? r.strength - a.strength : a.id.localeCompare(r.id)), s;
}
function Pi(e, n, s) {
  const a = Math.max(0, Math.floor(e)), r = Math.max(1, a), i = Math.max(1, Math.round(n)), l = s >= 4 ? 0.5 : s >= 2 ? 1 : s >= 1 ? 2 : s >= 0.5 ? 3 : 5, d = Math.max(1, Math.round(i * l)), g = [4, 5, 3, 2].find(
    (f) => d >= f && d % f === 0
  ), p = g ?? (d >= 4 ? 4 : Math.max(1, d)), m = [];
  let h = -1;
  for (let f = 0; f <= a; f += d) {
    f !== h && (m.push({
      frame: f,
      pct: Math.min(100, f / r * 100),
      label: la(Wt(f, n)),
      isMajor: !0
    }), h = f);
    for (let v = 1; v < p; v += 1) {
      const y = g ? f + d / g * v : f + Math.round(d * v / p);
      y <= h || y >= f + d || y > a || (m.push({
        frame: y,
        pct: Math.min(100, y / r * 100),
        label: "",
        isMajor: !1
      }), h = y);
    }
  }
  return m;
}
function Li(e, n = 48) {
  let s = 2166136261;
  for (let i = 0; i < e.length; i++)
    s ^= e.charCodeAt(i), s = Math.imul(s, 16777619);
  const a = [], r = Math.max(8, n);
  for (let i = 0; i < r; i++) {
    s = Math.imul(s ^ i + 1, 1664525) + 1013904223;
    const l = (s >>> 0) % 1e3 / 1e3, d = 0.5 + 0.5 * Math.sin(i / r * Math.PI * 6), g = 0.2 + (0.45 * l + 0.3 * d);
    a.push(Number(Math.min(0.95, Math.max(0.18, g)).toFixed(3)));
  }
  return a;
}
const Bi = 220, Es = 750, Rs = 864e5, $s = 9e4, _s = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
], zn = [
  "#4F46E5",
  "#E11D48",
  "#059669",
  "#D97706",
  "#0284C7",
  "#9333EA",
  "#0D9488",
  "#DC2626"
], Fa = [
  { x: 0.16, y: 0.22 },
  { x: 0.44, y: 0.76 },
  { x: 0.72, y: 0.22 },
  { x: 0.88, y: 0.76 },
  { x: 0.28, y: 0.5 },
  { x: 0.6, y: 0.5 }
];
function Ga(e) {
  let n = 2166136261;
  for (let s = 0; s < e.length; s++)
    n ^= e.charCodeAt(s), n = Math.imul(n, 16777619);
  return n >>> 0;
}
function Oi(e) {
  const n = Date.parse(e.createdAtIso), s = e.turnTrace?.startedAtMs, a = Number.isFinite(n), r = typeof s == "number" && Number.isFinite(s) && s > 0;
  if (a && r)
    return Math.max(n, s);
  if (a) return n;
  if (r) return s;
}
function hr(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function pr(e) {
  return e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot";
}
function zi(e, n) {
  if (pr(e)) return e;
  const s = `${e} ${n ?? ""}`.toLowerCase();
  return /grade|color|lut|palette|调色|色彩|视觉|滤镜|曝光|冷暖|色轮/.test(s) ? "visual-grade-bot" : /audio|beat|music|sound|voice|lufs|duck|音频|节拍|音乐|配音|卡点|响度/.test(s) ? "audio-beat-bot" : /sub|caption|export|title|motion|字幕|导出|标版|花字|转场|片头|片尾/.test(s) ? "edit-export-bot" : /director|shot|story|leader|cut|clip|storyboard|分镜|导演|剪辑|镜头|主控/.test(s) ? "director-bot" : _s[Ga(e) % _s.length];
}
function Ds(e) {
  return pr(e) ? Mn[e].colorHex : zn[Ga(e) % zn.length];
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
function Vi(e, n) {
  const s = e?.trim().toLowerCase();
  if (!s || Ui.has(s))
    return null;
  const a = n ? Hi.exec(n) : null, r = a ? a[1] : null, i = Wi[s];
  if (i)
    return r ?? i;
  if (!Zi.has(s))
    return null;
  if (r) return r;
  const l = (n ?? "").toLowerCase();
  return /sub|caption|字幕|\bs1\b/.test(l) ? "track:S1" : /audio|beat|music|voice|lufs|duck|音频|节拍|音乐|配音|卡点|\ba1\b/.test(l) ? "track:A1" : /grade|color|lut|inspector|调色|色彩|检查器|参数|曝光|冷暖/.test(l) ? "zone:pro_inspector" : /split|对比/.test(l) ? "zone:split_compare" : /preview|render|预览|审片|画布/.test(l) ? "zone:preview" : /take|motion|candidate|动效|候选|转场|\bt1\b/.test(l) ? "track:T1" : /shot|clip|storyboard|分镜|落轨|片段|\bv1\b/.test(l) ? "track:V1" : null;
}
function Wa(e, n = 12) {
  const s = e.replace(/\s+/g, " ").trim();
  return s.length <= n ? s : `${s.slice(0, n - 1)}…`;
}
function qi(e, n, s) {
  const a = {
    ovs_apply_bot_patch: "提交调整提案",
    ovs_timeline_inspect: "检查时间轴",
    ovs_propose_timeline_edit: "提交时间轴提案",
    upsert_subtitle: "写入字幕",
    update_color_grade: "调色审片",
    add_shot_clip: "落轨片段",
    snap_to_beats: "对齐音频节拍"
  }, r = (e ?? "").replace(/\s+/g, " ").trim();
  if (r && /[\u4e00-\u9fff]/.test(r)) {
    const i = r.split(/[。；;\n]/)[0]?.trim() || r;
    return Wa(i, 16);
  }
  if (s && a[s]) return a[s];
  if (r && a[r]) return a[r];
  if (r && r.length <= 18 && !/^[0-9a-f-]{16,}$/i.test(r))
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
function Ki(e) {
  if (e.length <= 1) return [...e];
  const n = [...e].sort((i, l) => hr(i.botId, l.botId)), s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), r = [];
  for (const i of n)
    s.has(i.colorHex) ? r.push(i) : (s.add(i.colorHex), a.set(i.botId, i.colorHex));
  for (const i of r) {
    const l = Ga(i.botId) % zn.length;
    let d = i.colorHex;
    for (let g = 0; g < zn.length; g++) {
      const p = zn[(l + g) % zn.length];
      if (!s.has(p)) {
        d = p;
        break;
      }
    }
    s.add(d), a.set(i.botId, d);
  }
  return e.map((i) => {
    const l = a.get(i.botId) ?? i.colorHex;
    return l === i.colorHex ? i : { ...i, colorHex: l };
  });
}
function Xi(e) {
  return e.length <= 16 ? e : `${e.slice(0, 8)}…${e.slice(-6)}`;
}
function Gi(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(s.displayNameZh, (n.get(s.displayNameZh) ?? 0) + 1);
  return e.map((s) => (n.get(s.displayNameZh) ?? 0) <= 1 ? s : {
    ...s,
    displayNameZh: `${s.displayNameZh} · ${Xi(s.botId)}`
  });
}
function ia(e) {
  if (e.length <= 1) return [...e];
  const n = /* @__PURE__ */ new Map();
  e.forEach((a, r) => {
    const i = n.get(a.targetAnchor) ?? [];
    i.push(r), n.set(a.targetAnchor, i);
  });
  const s = e.map((a) => a);
  for (const a of n.values()) {
    if (a.length < 2) continue;
    a.sort(
      (i, l) => hr(e[i].botId, e[l].botId)
    );
    let r = !1;
    for (let i = 0; i < a.length; i++) {
      const l = e[a[i]].relativeOffset;
      if (!l) {
        r = !0;
        break;
      }
      for (let d = i + 1; d < a.length; d++) {
        const g = e[a[d]].relativeOffset;
        if (!g || Math.abs(l.x - g.x) < 0.16 && Math.abs(l.y - g.y) < 0.24) {
          r = !0;
          break;
        }
      }
      if (r) break;
    }
    r && a.forEach((i, l) => {
      const d = Fa[l % Fa.length], g = Math.floor(l / Fa.length), p = Math.min(0.92, Math.max(0.08, d.x + g * 0.04)), m = Math.min(0.88, Math.max(0.12, d.y));
      s[i] = {
        ...s[i],
        relativeOffset: { x: Number(p.toFixed(2)), y: Number(m.toFixed(2)) }
      };
    });
  }
  return Gi(Ki(s));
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
function Za(e, n, s, a) {
  const r = Math.max(24, s - 320), i = Math.max(24, a - 88);
  return {
    x: Math.round(Math.max(12, Math.min(r, e))),
    y: Math.round(Math.max(12, Math.min(i, n)))
  };
}
function Ji(e, n, s, a, r) {
  const i = r?.x ?? 0.5, l = r?.y ?? 0.5;
  if (e.startsWith("clip:"))
    return Za(360 + n * 110 + i * 80, 555 + l * 24, s, a);
  const d = Yi[e] ?? { x: 480 + n * 90, y: 260 };
  return Za(d.x + (i - 0.5) * 90, d.y + (l - 0.5) * 40, s, a);
}
function Qi(e, n, s, a, r) {
  if (e && typeof e.querySelector == "function") {
    const i = n.targetAnchor.replace(/"/g, '\\"'), l = e.querySelector(
      `[data-ovs-target="${i}"]`
    );
    if (l) {
      const d = e.getBoundingClientRect(), g = l.getBoundingClientRect();
      if (g.width > 0 && g.height > 0) {
        const p = n.relativeOffset?.x ?? 0.5, m = n.relativeOffset?.y ?? 0.5, h = g.left - d.left + g.width * p, f = g.top - d.top + g.height * m;
        return Za(h, f, a, r);
      }
    }
  }
  return Ji(
    n.targetAnchor,
    s,
    a,
    r,
    n.relativeOffset
  );
}
function fr(e, n) {
  if (e.status === "idle")
    return !1;
  const s = Date.parse(e.updatedAtIso);
  if (!Number.isFinite(s))
    return !0;
  const a = Number.isFinite(e.ttlMs) && e.ttlMs > 0 ? e.ttlMs : 8e3;
  return n - s <= a;
}
function eo(e, n, s) {
  const a = ia(
    e.filter((p) => fr(p, s))
  );
  if (a.length === 0) return [];
  const r = n?.getBoundingClientRect(), i = r && r.width > 0 ? r.width : 1280, l = r && r.height > 0 ? r.height : 800, d = Math.max(24, l - 88), g = [];
  for (let p = 0; p < a.length; p++) {
    const m = a[p];
    let { x: h, y: f } = Qi(n, m, p, i, l);
    for (let v = 0; v < 6 && g.some(
      (L) => Math.abs(L.point.x - h) < 156 && Math.abs(L.point.y - f) < 42
    ); v++) {
      const k = h + 164;
      k <= Math.max(40, i - 200) ? h = k : (h = Math.max(12, h - 164), f = Math.min(d, Math.max(12, f + (v % 2 === 0 ? 44 : -44))));
    }
    g.push({ bot: m, point: { x: h, y: f } });
  }
  return g;
}
function yc(e, n) {
  const s = e ?? [], a = n ?? [];
  if (s.length === 0 && a.length === 0) return [];
  if (a.length === 0) return ia(s);
  if (s.length === 0) return ia(a);
  const r = /* @__PURE__ */ new Map();
  for (const i of s) r.set(i.botId, i);
  for (const i of a) r.set(i.botId, i);
  return ia(Array.from(r.values()));
}
function to(e) {
  const n = { video: 0, "take-candidates": 0, audio: 0, subtitle: 0 }, s = /* @__PURE__ */ new Map();
  for (const a of e) {
    n[a.kind] += 1;
    const r = a.kind === "video" ? "V" : a.kind === "take-candidates" ? "T" : a.kind === "audio" ? "A" : "S";
    s.set(a.id, `${r}${n[a.kind]}`);
  }
  return s;
}
function Nc(e, n) {
  const s = [], a = {};
  let r = 0;
  const i = new Map(e.tracks.map((h) => [h.id, h])), l = /* @__PURE__ */ new Map();
  for (const h of e.tracks)
    for (const f of h.clips)
      l.set(f.id, f);
  const d = to(n.tracks);
  for (const h of n.tracks) {
    const f = i.get(h.id), v = d.get(h.id) ?? "V1", y = `track:${v}`;
    f || (a[h.id] = r++, h.clips.length === 0 && s.push({
      targetId: h.id,
      targetAnchor: y,
      role: h.kind === "audio" ? "audio-beat-bot" : h.kind === "subtitle" ? "edit-export-bot" : "director-bot",
      actionBubbleZh: `新建轨道 ${v}`
    }));
    for (const k of h.clips) {
      const L = l.get(k.id);
      if (h.kind === "subtitle") {
        const _ = new Map(
          (L?.subtitleCues ?? []).map((I) => [I.id, I])
        );
        for (const I of k.subtitleCues) {
          const N = _.get(I.id);
          (!L || !N || I.text !== N.text || JSON.stringify(I.range) !== JSON.stringify(N.range)) && (a[I.id] = r++, s.push({
            targetId: I.id,
            targetAnchor: `clip:${I.id}`,
            role: "edit-export-bot",
            actionBubbleZh: "写入字幕"
          }));
        }
        continue;
      }
      if (!L) {
        a[k.id] = r++;
        const _ = Wa(k.name, 10);
        h.kind === "audio" ? s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "audio-beat-bot",
          actionBubbleZh: `落轨音频 ${_}`
        }) : h.kind === "take-candidates" ? s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "director-bot",
          actionBubbleZh: `添加候选 ${_}`
        }) : s.push({
          targetId: k.id,
          targetAnchor: `clip:${k.id}`,
          role: "director-bot",
          actionBubbleZh: `落轨 ${_}`
        });
        continue;
      }
      const H = JSON.stringify(k.transitionIn) !== JSON.stringify(L.transitionIn) || JSON.stringify(k.transitionOut) !== JSON.stringify(L.transitionOut), C = JSON.stringify(k.motion3D) !== JSON.stringify(L.motion3D) || JSON.stringify(k.metadata?.commercialMotion) !== JSON.stringify(L.metadata?.commercialMotion), Z = JSON.stringify(k.timelineStart) !== JSON.stringify(L.timelineStart) || JSON.stringify(k.sourceRange) !== JSON.stringify(L.sourceRange);
      (H || C || Z) && (a[k.id] = r++, s.push({
        targetId: k.id,
        targetAnchor: `clip:${k.id}`,
        role: H || C ? "edit-export-bot" : "director-bot",
        actionBubbleZh: H ? "添加转场动效" : C ? "应用动效参数" : `调整 ${Wa(k.name, 10)}`
      }));
    }
  }
  const g = /* @__PURE__ */ new Map();
  for (const h of e.nodeGraphs)
    for (const f of h.nodes)
      (f.kind === "color_grade" || f.kind === "lut_3d") && g.set(`${h.id}:${f.id}`, f.params);
  let p = !1, m = "更新调色";
  for (const h of n.nodeGraphs)
    for (const f of h.nodes) {
      if (f.kind !== "color_grade" && f.kind !== "lut_3d") continue;
      const v = g.get(`${h.id}:${f.id}`);
      if (JSON.stringify(v) !== JSON.stringify(f.params) && (p = !0, f.kind === "color_grade")) {
        const y = Number(f.params.temperature ?? 0), k = Number(v?.temperature ?? 0);
        y > k ? m = "应用暖色调" : y < k ? m = "应用冷色调" : m = "调整调色参数";
      }
    }
  return p && (a["zone:pro_inspector"] = r++, s.push({
    targetId: "zone:pro_inspector",
    targetAnchor: "zone:pro_inspector",
    role: "visual-grade-bot",
    actionBubbleZh: m
  })), n.audioMixSpec && JSON.stringify(e.audioMixSpec) !== JSON.stringify(n.audioMixSpec) && s.push({
    targetId: "track:A1",
    targetAnchor: "track:A1",
    role: "audio-beat-bot",
    actionBubbleZh: "优化音频混音"
  }), s.length === 0 ? null : { steps: s, enteringTargets: a };
}
function Fs(e, n, s, a) {
  const r = a?.find((l) => l.botId === e)?.displayName, i = (s || r || "").trim();
  return i && i !== e ? i : Mn[n].displayNameZh;
}
class Cc {
  constructor(n, s) {
    this.onChange = n, this.reducedMotionOverride = s;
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
  syncLiveState(n, s = !0) {
    this.disposed || (this.teamLiveStatus = n.teamLiveStatus, this.roomMessages = n.roomMessages, n.discoveredBots && (this.discoveredBots = n.discoveredBots), this.recompute(Date.now(), s));
  }
  startChoreography(n, s, a = !0) {
    if (this.disposed || n.steps.length === 0) return;
    if (this.clearChoreoTimer(), this.isReducedMotion()) {
      this.activeChoreo = null, this.recompute(Date.now(), a);
      return;
    }
    const r = Date.now();
    this.activeChoreo = {
      steps: n.steps,
      enteringTargets: n.enteringTargets,
      actor: s,
      stepIndex: 0,
      phase: n.steps.length === 1 ? "dwelling" : "stepping",
      startedAtMs: r
    }, this.scheduleNextChoreoTick(), this.recompute(r, a);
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
    const s = Date.now();
    this.activeChoreo && this.scheduleNextChoreoTick(), this.recompute(s, !0);
  }
  reset(n = !1) {
    if (this.disposed) return;
    this.clearChoreoTimer(), this.activeChoreo = null, this.teamLiveStatus = [], this.roomMessages = [];
    const s = this.cachedPresence.length > 0 || Object.keys(this.cachedEnteringTargets).length > 0;
    this.cachedPresence = [], this.cachedEnteringTargets = {}, n && s && this.onChange();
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
    const s = n.phase === "stepping" ? Bi : Es;
    this.choreoTimer = setTimeout(() => {
      if (this.choreoTimer = null, this.disposed || this.paused || !this.activeChoreo) return;
      const a = this.activeChoreo, r = Date.now();
      if (a.phase === "stepping") {
        if (a.stepIndex + 1 < a.steps.length) {
          a.stepIndex += 1, this.scheduleNextChoreoTick(), this.recompute(r, !0);
          return;
        }
        a.phase = "dwelling", this.scheduleNextChoreoTick(), this.recompute(r, !0);
        return;
      }
      this.activeChoreo = null, this.recompute(r, !0);
    }, s);
  }
  buildWorkingCursors(n) {
    const s = /* @__PURE__ */ new Map();
    for (const l of this.roomMessages)
      l.senderType === "bot" && s.set(l.senderId, l);
    const a = /* @__PURE__ */ new Map();
    for (const l of this.teamLiveStatus)
      a.set(l.botId, l);
    const r = new Map(
      this.discoveredBots.map((l) => [l.botId, l])
    ), i = [];
    for (const [l, d] of s.entries()) {
      const g = a.get(l);
      if (g && g.state !== "working") continue;
      const p = d.turnTrace?.state;
      if (p !== "working" && p !== "thinking") continue;
      const m = d.turnTrace?.activitySteps ?? [], h = d.turnTrace?.toolCalls ?? [], f = [...m].reverse().find((j) => j.kind === "tool" && j.state === "running"), v = [...h].reverse().find((j) => j.status === "running");
      if (!f && !v) continue;
      const y = f?.toolName ?? v?.toolName, k = f?.label ?? f?.detail ?? v?.outputSummary ?? v?.argsPreview, L = Vi(y, k);
      if (!L) continue;
      const H = Oi(d);
      if (H === void 0) continue;
      const C = Math.min(H, n);
      if (!g && n - C > $s) continue;
      const Z = r.get(l), _ = Z ? `${Z.role ?? ""} ${Z.displayName}` : void 0, I = zi(l, _), N = g?.state === "working";
      i.push({
        botId: l,
        role: I,
        displayNameZh: Fs(
          l,
          I,
          d.senderName,
          this.discoveredBots
        ),
        colorHex: Ds(l),
        status: "working",
        targetAnchor: L,
        relativeOffset: { x: 0.48, y: 0.52 },
        actionBubbleZh: qi(k, I, y),
        updatedAtIso: N ? new Date(n).toISOString() : new Date(C).toISOString(),
        ttlMs: N ? Rs : $s
      });
    }
    return i;
  }
  buildChoreographyCursors(n) {
    const s = this.activeChoreo;
    if (!s || s.steps.length === 0) return [];
    const a = s.steps[s.stepIndex], r = new Date(n).toISOString(), i = s.phase === "dwelling", l = s.actor?.botId, d = s.actor?.bots ?? this.discoveredBots, g = s.steps[0].role, p = /* @__PURE__ */ new Map();
    for (let h = 0; h <= s.stepIndex; h++) {
      const f = s.steps[h];
      p.set(f.role, f);
    }
    const m = [];
    for (const [h, f] of p.entries()) {
      const v = !!l && l !== "bot" && (h === g || p.size === 1), y = v ? l : h, k = Fs(
        y,
        h,
        v ? s.actor?.displayName : void 0,
        d
      );
      m.push({
        botId: y,
        role: h,
        displayNameZh: k,
        colorHex: Ds(y),
        status: "working",
        targetAnchor: f.targetAnchor,
        relativeOffset: f.role === a.role && f.targetAnchor === a.targetAnchor ? { x: 0.48, y: 0.52 } : { x: 0.35, y: 0.45 },
        actionBubbleZh: f.actionBubbleZh,
        updatedAtIso: r,
        ttlMs: i ? Es : Rs
      });
    }
    return m;
  }
  recompute(n, s) {
    const a = this.buildWorkingCursors(n), r = this.buildChoreographyCursors(n), i = /* @__PURE__ */ new Map();
    for (const p of a) i.set(p.botId, p);
    for (const p of r) i.set(p.botId, p);
    const l = ia(Array.from(i.values())), d = this.activeChoreo ? this.activeChoreo.enteringTargets : {}, g = JSON.stringify(this.cachedPresence) !== JSON.stringify(l) || JSON.stringify(this.cachedEnteringTargets) !== JSON.stringify(d);
    this.cachedPresence = l, this.cachedEnteringTargets = d, s && g && this.onChange();
  }
}
const br = "ovs.workbench.layout.v1", gr = 356, kn = 304, no = 580, vr = 312, wn = 240, ao = 540, xr = 260, Aa = 168, so = 52, oa = 8, yr = 42, ro = 360, io = 260, oo = 300, Nr = {
  compact: 38,
  standard: 52,
  wide: 74
};
function Tt(e, n, s) {
  const a = Math.max(n, s), r = Math.round(e);
  return Math.max(n, Math.min(a, r));
}
function Cr(e) {
  return e === "compact" || e === "standard" || e === "wide";
}
function co(e, n, s) {
  const a = (n ? oa : 0) + (s ? oa : 0), l = (n ? kn : 0) + (s ? wn : yr) + a, d = Math.min(
    ro,
    Math.max(io, e - l)
  );
  return e < 480 ? Math.min(d, Math.max(180, Math.floor(e * 0.45))) : d;
}
function Pa(e, n, s, a) {
  const r = Number.isFinite(e) && e > 0 ? e : 1440, i = Number.isFinite(n) && n > 0 ? n : 900, l = a?.leftHubActive ?? !0, d = a?.rightDrawerOpen ?? !0, g = (l ? oa : 0) + (d ? oa : 0), p = co(
    r,
    l,
    d
  ), m = Math.max(
    180,
    Math.min(no, Math.floor(r * 0.45))
  ), h = Math.max(
    180,
    Math.min(ao, Math.floor(r * 0.4))
  );
  let f, v, y, k, L, H;
  if (l && d) {
    const W = Math.max(
      0,
      Math.floor(r - g - p)
    ), q = Math.min(kn, m), S = Math.min(wn, h);
    f = Tt(s.leftHubWidth, q, m), v = Tt(
      s.rightDrawerWidth,
      S,
      h
    );
    let O = f + v - W;
    if (O > 0) {
      const z = Math.max(0, v - S), V = Math.min(O, z);
      v -= V, O -= V;
    }
    if (O > 0) {
      const z = Math.max(0, f - q), V = Math.min(O, z);
      f -= V, O -= V;
    }
    if (O > 0) {
      const z = Math.min(O, Math.max(0, v - 160));
      v -= z, O -= z;
    }
    if (O > 0) {
      const z = Math.min(O, Math.max(0, f - 180));
      f -= z, O -= z;
    }
    if (O > 0) {
      const z = Math.min(O, v);
      v -= z, O -= z, f = Math.max(0, f - O);
    }
    const E = Math.max(
      0,
      Math.floor(r - v - g - p)
    ), ce = Math.max(
      0,
      Math.floor(r - f - g - p)
    );
    k = Math.max(f, Math.min(m, E)), y = Math.min(kn, k), H = Math.max(v, Math.min(h, ce)), L = Math.min(wn, H);
  } else if (l) {
    const W = Math.max(
      0,
      Math.floor(
        r - yr - g - p
      )
    );
    k = Math.max(
      Math.min(kn, W),
      Math.min(m, W)
    ), y = Math.min(kn, k), f = Tt(s.leftHubWidth, y, k), H = h, L = Math.min(wn, H), v = Tt(s.rightDrawerWidth, L, H);
  } else if (d) {
    const W = Math.max(
      0,
      Math.floor(r - g - p)
    );
    H = Math.max(
      Math.min(wn, W),
      Math.min(h, W)
    ), L = Math.min(wn, H), v = Tt(s.rightDrawerWidth, L, H), k = m, y = Math.min(kn, k), f = Tt(s.leftHubWidth, y, k);
  } else
    k = m, y = Math.min(kn, k), f = Tt(s.leftHubWidth, y, k), H = h, L = Math.min(wn, H), v = Tt(s.rightDrawerWidth, L, H);
  const C = so + oa, Z = Math.max(
    0,
    Math.floor(i - C - Aa)
  ), _ = Math.min(
    oo,
    Z
  ), I = Math.max(
    Aa,
    Math.floor(i - C - _)
  ), N = Math.min(Aa, I), j = Tt(
    s.timelineHeight,
    N,
    I
  );
  return {
    leftHubWidth: f,
    rightDrawerWidth: v,
    timelineHeight: j,
    bounds: {
      leftMin: y,
      leftMax: k,
      rightMin: L,
      rightMax: H,
      timelineMin: N,
      timelineMax: I
    }
  };
}
function lo() {
  const e = {
    leftHubWidth: gr,
    rightDrawerWidth: vr,
    timelineHeight: xr,
    trackDensity: "standard"
  };
  if (typeof window > "u")
    return e;
  try {
    const n = window.localStorage.getItem(br);
    if (!n) return e;
    const s = JSON.parse(n);
    if (!s || typeof s != "object") return e;
    const a = s, r = typeof a.leftHubWidth == "number" && Number.isFinite(a.leftHubWidth) && a.leftHubWidth > 0 ? Math.round(a.leftHubWidth) : e.leftHubWidth, i = typeof a.rightDrawerWidth == "number" && Number.isFinite(a.rightDrawerWidth) && a.rightDrawerWidth > 0 ? Math.round(a.rightDrawerWidth) : e.rightDrawerWidth, l = typeof a.timelineHeight == "number" && Number.isFinite(a.timelineHeight) && a.timelineHeight > 0 ? Math.round(a.timelineHeight) : e.timelineHeight, d = Cr(a.trackDensity) ? a.trackDensity : e.trackDensity;
    return {
      leftHubWidth: r,
      rightDrawerWidth: i,
      timelineHeight: l,
      trackDensity: d
    };
  } catch {
    return e;
  }
}
function uo(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(
        br,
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
function As() {
  if (typeof window > "u")
    return { width: 1440, height: 900 };
  const e = Number.isFinite(window.innerWidth) && window.innerWidth > 0 ? window.innerWidth : 1440, n = Number.isFinite(window.innerHeight) && window.innerHeight > 0 ? window.innerHeight : 900;
  return { width: e, height: n };
}
function kc(e, n) {
  const s = n?.leftHubActive ?? !0, a = n?.rightDrawerOpen ?? !0, [r, i] = c.useState(
    () => lo()
  ), [l, d] = c.useState(() => As()), [g, p] = c.useState("none"), [m, h] = c.useState(!1);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const V = () => {
      const w = e.current?.getBoundingClientRect(), ae = As(), K = w && Number.isFinite(w.width) && w.width > 0 ? Math.round(w.width) : ae.width, te = w && Number.isFinite(w.height) && w.height > 0 ? Math.round(w.height) : ae.height;
      d(
        (de) => de.width === K && de.height === te ? de : { width: K, height: te }
      );
    };
    V(), window.addEventListener("resize", V);
    let R = null;
    return typeof ResizeObserver < "u" && e.current && (R = new ResizeObserver((G) => {
      const w = G[0];
      if (!w) return;
      const { width: ae, height: K } = w.contentRect;
      if (ae > 0 && K > 0) {
        const te = Math.round(ae), de = Math.round(K);
        d(
          (ie) => ie.width === te && ie.height === de ? ie : { width: te, height: de }
        );
      }
    }), R.observe(e.current)), () => {
      window.removeEventListener("resize", V), R?.disconnect();
    };
  }, [e]);
  const f = c.useMemo(
    () => Pa(
      l.width,
      l.height,
      {
        leftHubWidth: r.leftHubWidth,
        rightDrawerWidth: r.rightDrawerWidth,
        timelineHeight: r.timelineHeight
      },
      { leftHubActive: s, rightDrawerOpen: a }
    ),
    [
      l.width,
      l.height,
      r.leftHubWidth,
      r.rightDrawerWidth,
      r.timelineHeight,
      s,
      a
    ]
  ), { bounds: v, leftHubWidth: y, rightDrawerWidth: k, timelineHeight: L } = f, H = r.trackDensity, C = Nr[H], Z = c.useCallback(
    (V) => {
      i((R) => {
        const G = V(R);
        return uo(G), G;
      });
    },
    []
  ), _ = c.useCallback(
    (V) => {
      Number.isFinite(V) && Z((R) => {
        const G = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), w = Tt(
          V,
          G.bounds.leftMin,
          G.bounds.leftMax
        ), ae = s && a && R.rightDrawerWidth > G.rightDrawerWidth ? G.rightDrawerWidth : R.rightDrawerWidth;
        return R.leftHubWidth === w && R.rightDrawerWidth === ae ? R : { ...R, leftHubWidth: w, rightDrawerWidth: ae };
      });
    },
    [l.width, l.height, s, a, Z]
  ), I = c.useCallback(() => {
    _(gr);
  }, [_]), N = c.useCallback(
    (V) => {
      Number.isFinite(V) && Z((R) => {
        const G = Pa(
          l.width,
          l.height,
          {
            leftHubWidth: R.leftHubWidth,
            rightDrawerWidth: R.rightDrawerWidth,
            timelineHeight: R.timelineHeight
          },
          { leftHubActive: s, rightDrawerOpen: a }
        ), w = Tt(
          V,
          G.bounds.rightMin,
          G.bounds.rightMax
        ), ae = s && a && R.leftHubWidth > G.leftHubWidth ? G.leftHubWidth : R.leftHubWidth;
        return R.rightDrawerWidth === w && R.leftHubWidth === ae ? R : { ...R, leftHubWidth: ae, rightDrawerWidth: w };
      });
    },
    [l.width, l.height, s, a, Z]
  ), j = c.useCallback(() => {
    N(vr);
  }, [N]), W = c.useCallback(
    (V) => {
      if (!Number.isFinite(V)) return;
      const R = Tt(
        V,
        v.timelineMin,
        v.timelineMax
      );
      Z(
        (G) => G.timelineHeight === R ? G : { ...G, timelineHeight: R }
      );
    },
    [v.timelineMin, v.timelineMax, Z]
  ), q = c.useCallback(() => {
    const V = Tt(
      xr,
      v.timelineMin,
      v.timelineMax
    );
    Z((R) => ({ ...R, timelineHeight: V }));
  }, [v.timelineMin, v.timelineMax, Z]), S = c.useCallback(
    (V) => {
      Cr(V) && Z(
        (R) => R.trackDensity === V ? R : { ...R, trackDensity: V }
      );
    },
    [Z]
  ), O = c.useCallback(() => {
    p((V) => V === "preview" ? "none" : "preview");
  }, []), E = c.useCallback(() => {
    p((V) => V === "timeline" ? "none" : "timeline");
  }, []), ce = c.useCallback(() => {
    p("none");
  }, []), z = c.useMemo(
    () => ({
      "--aio-left-hub-width": `${y}px`,
      "--aio-right-drawer-width": `${k}px`,
      "--aio-timeline-height": `${L}px`,
      "--aio-track-row-height": `${C}px`
    }),
    [y, k, L, C]
  );
  return {
    leftHubWidth: y,
    rightDrawerWidth: k,
    timelineHeight: L,
    trackDensity: H,
    trackRowHeight: C,
    bounds: v,
    expandedZone: g,
    isResizing: m,
    layoutStyle: z,
    setLeftHubWidth: _,
    resetLeftHubWidth: I,
    setRightDrawerWidth: N,
    resetRightDrawerWidth: j,
    setTimelineHeight: W,
    resetTimelineHeight: q,
    setTrackDensity: S,
    toggleExpandPreview: O,
    toggleExpandTimeline: E,
    restoreExpandedZone: ce,
    setIsResizing: h
  };
}
const Ps = 8, Ls = 10, wa = "data-ovs-preview-media-host";
function mo() {
  if (typeof document > "u" || !document.body) return null;
  let e = document.body.querySelector(`[${wa}="true"]`);
  return e || (e = document.createElement("div"), e.setAttribute(wa, "true"), e.setAttribute("aria-hidden", "true"), e.style.position = "fixed", e.style.left = "-9999px", e.style.top = "-9999px", e.style.width = "1px", e.style.height = "1px", e.style.opacity = "0.001", e.style.pointerEvents = "none", document.body.appendChild(e)), e;
}
function Sn(e, n, s, a) {
  e.setAttribute(n === "video" ? "data-ovs-preview-video" : "data-ovs-preview-audio", "true"), s ? e.setAttribute("data-ovs-clip-id", s) : e.removeAttribute("data-ovs-clip-id"), a ? e.setAttribute("data-ovs-preview-role", a) : e.removeAttribute("data-ovs-preview-role"), e.controls = !0, e.tabIndex = -1, e.style.display = "block", e.style.width = "1px", e.style.height = "1px";
  const r = mo();
  r && e.parentElement !== r && r.appendChild(e);
}
function ho(e) {
  const n = e.parentElement;
  n && (e.remove(), n.getAttribute(wa) === "true" && n.childElementCount === 0 && n.remove());
}
function Ua(e) {
  e.onloadedmetadata = null, e.onloadeddata = null, e.oncanplay = null, e.onseeked = null, e.onerror = null, "ontimeupdate" in e && (e.ontimeupdate = null);
}
function Ln(e) {
  Ua(e);
  try {
    e.pause();
  } catch {
  }
  e.removeAttribute("src");
  try {
    e.load();
  } catch {
  }
  ho(e);
}
function Bs(e, n) {
  const s = Number.isFinite(n) ? Math.max(0, n) : 0;
  return Number.isFinite(e.duration) && e.duration > 0 ? Math.min(s, Math.max(0, e.duration - 1e-3)) : s;
}
class po {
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
    const r = this.entries.filter((i) => i.kind === n && i.ownerId === null && i.pinnedBy.size === 0).sort((i, l) => i.lastUsedSeq - l.lastUsedSeq)[0] ?? (s ? this.entries.filter((i) => i.kind === n && i.ownerId === null).sort((i, l) => i.lastUsedSeq - l.lastUsedSeq)[0] : void 0);
    return r ? (this.entries = this.entries.filter((i) => i.id !== r.id), Ln(r.element), !0) : !1;
  }
  acquire(n, s, a, r) {
    const i = this.entries.find((h) => h.ownerId === n);
    if (i && i.kind === a && i.url === s)
      if (i.element.error !== null)
        this.entries = this.entries.filter((h) => h.id !== i.id), Ln(i.element);
      else
        return i.element.playbackRate = 1, i.lastUsedSeq = ++this.seqCounter, Sn(i.element, a, r?.clipId, r?.role), { entry: i, hit: !0, reusedSameOwner: !0 };
    else i && this.release(n);
    const l = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq);
    for (const h of l)
      h.element.error !== null && (this.entries = this.entries.filter((f) => f.id !== h.id), Ln(h.element));
    const d = this.entries.filter((h) => h.ownerId === null && h.kind === a && h.url === s).sort((h, f) => f.lastUsedSeq - h.lastUsedSeq)[0];
    if (d)
      return this.poolHits += 1, d.ownerId = n, d.lastUsedSeq = ++this.seqCounter, Ua(d.element), d.element.playbackRate = 1, Sn(d.element, a, r?.clipId, r?.role), { entry: d, hit: !0, reusedSameOwner: !1 };
    this.poolMisses += 1;
    const g = a === "video" ? Ps : Ls;
    for (; this.countKind(a) >= g && this.evictOne(a, !0); )
      ;
    const p = document.createElement(a);
    p.crossOrigin = "anonymous", p.preload = "auto", p.playbackRate = 1, a === "video" && (p.playsInline = !0), Sn(p, a, r?.clipId, r?.role);
    const m = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: p,
      ownerId: n,
      pinnedBy: /* @__PURE__ */ new Set(),
      lastUsedSeq: ++this.seqCounter
    };
    return this.entries.push(m), p.src = s, { entry: m, hit: !1, reusedSameOwner: !1 };
  }
  release(n) {
    const s = this.entries.find((a) => a.ownerId === n);
    if (s) {
      Ua(s.element);
      try {
        s.element.pause();
      } catch {
      }
      s.element.muted = !0, s.ownerId = null, s.lastUsedSeq = ++this.seqCounter, Sn(
        s.element,
        s.kind,
        void 0,
        s.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
  }
  prewarmLookahead(n, s, a, r) {
    const i = this.entries.find((m) => m.kind === a && m.url === s);
    if (i)
      if (i.ownerId === null && i.element.error !== null)
        this.entries = this.entries.filter((m) => m.id !== i.id), Ln(i.element);
      else {
        if (i.pinnedBy.add(n), i.lastUsedSeq = ++this.seqCounter, i.ownerId === null && (i.element.muted = !0, i.element.preload = "auto", i.element.playbackRate = 1, i.element.readyState >= 1)) {
          const m = Bs(i.element, r);
          Math.abs(i.element.currentTime - m) > 0.05 && (i.element.currentTime = m);
        }
        return;
      }
    const l = a === "video" ? Ps : Ls;
    if (this.countKind(a) >= l && !this.evictOne(a, !1))
      return;
    const d = document.createElement(a);
    d.crossOrigin = "anonymous", d.preload = "auto", d.muted = !0, d.playbackRate = 1, a === "video" && (d.playsInline = !0), Sn(d, a, void 0, "lookahead");
    const g = {
      id: this.nextEntryId++,
      kind: a,
      url: s,
      element: d,
      ownerId: null,
      pinnedBy: /* @__PURE__ */ new Set([n]),
      lastUsedSeq: ++this.seqCounter
    };
    this.entries.push(g);
    const p = () => {
      if (g.ownerId === null && d.readyState >= 1) {
        const m = Bs(d, r);
        Math.abs(d.currentTime - m) > 2e-3 && (d.currentTime = m);
      }
    };
    d.onloadedmetadata = p, d.src = s, d.readyState >= 1 && p();
  }
  syncLookaheadPins(n) {
    const s = new Set(n.map((a) => a.pinId));
    for (const a of this.entries) {
      for (const r of a.pinnedBy)
        s.has(r) || a.pinnedBy.delete(r);
      a.ownerId === null && Sn(
        a.element,
        a.kind,
        void 0,
        a.pinnedBy.size > 0 ? "lookahead" : "idle"
      );
    }
    for (const a of n)
      this.prewarmLookahead(a.pinId, a.url, a.kind, a.seekTimeSec);
  }
  pruneUnusedUrls(n) {
    const s = [];
    for (const a of this.entries)
      a.ownerId === null && !n.has(a.url) ? Ln(a.element) : s.push(a);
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
      Ln(n.element);
    this.entries = [];
  }
  resetForTests() {
    this.disposeAll(), this.seqCounter = 0, this.nextEntryId = 1, this.poolHits = 0, this.poolMisses = 0, this.activeConsumers = 0, typeof document < "u" && document.body && document.body.querySelectorAll(`[${wa}="true"]`).forEach((n) => n.remove());
  }
}
const ke = new po();
function Ya(e) {
  return !!(e && e.mediaRef.kind !== "audio" && e.mediaRef.kind !== "missing" && /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(e.mediaRef.uri));
}
const ca = /^ovs-media:\/\/local\/[a-f0-9]+$/;
function Ja(e, n) {
  if (!e || e.mediaRef.kind === "missing") return;
  const s = e.mediaRef.uri;
  return n?.[s] || /^(?:\/|file:|[^:/\\]+(?:\/[^:/\\]+)*\.[^:/\\]+$)/i.test(s) ? s : void 0;
}
function Os(e) {
  const n = e?.name ?? "", s = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return n === "NotAllowedError" || s.includes("notallowed") || s.includes("user gesture") || s.includes("interact") ? { status: "blocked", message: "音频播放被浏览器限制，请点击启用声音" } : { status: "error", message: "音频加载或解码失败，请检查素材文件" };
}
function kr(e, n, s = !0) {
  try {
    Promise.resolve(e.play()).then(
      () => {
        s && n?.({ status: "playing" });
      },
      (a) => {
        s && n?.(Os(a));
      }
    );
  } catch (a) {
    s && n?.(Os(a));
  }
}
function Qa(e, n) {
  return e ? he(e.sourceRange.startTime) + Math.min(Math.max(0, he(e.sourceRange.duration) - 1e-3), Math.max(0, n)) : 0;
}
function zs(e, n, s, a, r, i, l, d, g, p = !1, m) {
  const h = `decoded_${c.useId()}`, f = Ya(e) ? e.mediaRef.uri : void 0, v = e?.mediaRef.kind === "image", y = f ? l?.[f] : void 0, [k, L] = c.useState(), H = y ?? (k?.uri === f && k?.projectFilePath === g ? k?.url : void 0), [C, Z] = c.useState(), _ = c.useRef(null), I = Qa(e, n), N = m?.volume ?? 1, j = m?.onAudioStatus, W = m?.retrySignal ?? 0, q = m?.zeroCopy === !0, S = c.useRef({
    sourceTime: I,
    playing: s,
    muted: a,
    volume: N,
    onAudioStatus: j,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  });
  return S.current = {
    sourceTime: I,
    playing: s,
    muted: a,
    volume: N,
    onAudioStatus: j,
    onReadyChange: m?.onReadyChange,
    onFrameAvailable: m?.onFrameAvailable,
    onError: m?.onError,
    onGetImageDataCall: m?.onGetImageDataCall,
    liveHandleRef: m?.liveHandleRef,
    clipId: e?.id
  }, c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []), c.useEffect(() => {
    if (!f || y || !d) return;
    let O = !0;
    return d(f).then((E) => {
      if (O) {
        if (!E || !ca.test(E)) {
          L(void 0), S.current.onReadyChange?.(!1), S.current.onError?.();
          return;
        }
        L({ uri: f, url: E, projectFilePath: g });
      }
    }).catch(() => {
      O && (L(void 0), S.current.onReadyChange?.(!1), S.current.onError?.());
    }), () => {
      O = !1;
    };
  }, [f, y, d, g]), c.useEffect(() => {
    if (!H || !ca.test(H)) {
      S.current.liveHandleRef && (S.current.liveHandleRef.current = null), S.current.onReadyChange?.(!1), S.current.onAudioStatus?.({ status: "idle" }), y !== void 0 && S.current.onError?.();
      return;
    }
    if (v) {
      S.current.onAudioStatus?.({ status: "idle" });
      const K = new Image();
      if (K.crossOrigin = "anonymous", q) {
        let ie = !1;
        const Ne = () => {
          ie || K.naturalWidth > 0 && K.naturalHeight > 0 && (ie = !0, S.current.liveHandleRef && (S.current.liveHandleRef.current = {
            clipId: S.current.clipId,
            url: H,
            kind: "image",
            element: K,
            ready: !0
          }), S.current.onReadyChange?.(!0), S.current.onFrameAvailable?.());
        };
        return S.current.liveHandleRef && (S.current.liveHandleRef.current = {
          clipId: S.current.clipId,
          url: H,
          kind: "image",
          element: K,
          ready: !1
        }), K.onload = Ne, K.onerror = () => {
          S.current.onReadyChange?.(!1), S.current.onError?.();
        }, S.current.onReadyChange?.(!1), K.src = H, K.complete && K.naturalWidth > 0 && Ne(), () => {
          K.onload = null, K.onerror = null, K.removeAttribute("src"), S.current.liveHandleRef?.current?.element === K && (S.current.liveHandleRef.current = null);
        };
      }
      const te = document.createElement("canvas");
      te.width = r, te.height = i;
      const de = te.getContext("2d", { willReadFrequently: !0 });
      return de ? (K.onload = () => {
        const ie = K.naturalWidth, Ne = K.naturalHeight;
        if (!ie || !Ne) return;
        const U = Math.min(r / ie, i / Ne);
        p ? de.clearRect(0, 0, r, i) : (de.fillStyle = "#000", de.fillRect(0, 0, r, i)), de.drawImage(K, (r - ie * U) / 2, (i - Ne * U) / 2, ie * U, Ne * U), S.current.onGetImageDataCall?.(), Z({ url: H, frame: de.getImageData(0, 0, r, i) });
      }, K.onerror = () => S.current.onError?.(), K.src = H, () => {
        K.onload = null, K.onerror = null, K.removeAttribute("src");
      }) : void 0;
    }
    const { entry: O } = ke.acquire(h, H, "video", {
      clipId: S.current.clipId,
      role: p ? "overlay" : "primary"
    }), E = O.element;
    if (_.current = E, q) {
      let K = !1;
      const te = (ie = !1) => {
        const Ne = E.readyState >= 2 && !E.seeking;
        S.current.liveHandleRef && (S.current.liveHandleRef.current = {
          clipId: S.current.clipId,
          url: H,
          kind: "video",
          element: E,
          ready: Ne
        }), Ne && !K && (K = !0, S.current.onReadyChange?.(!0)), ie && Ne && S.current.onFrameAvailable?.();
      }, de = () => {
        te(!0), S.current.playing && E.paused && Nt(E, S.current);
      };
      return E.onloadedmetadata = () => {
        Nt(E, S.current, !0), te(!1);
      }, E.onloadeddata = de, E.oncanplay = de, E.onseeked = () => te(!0), E.onerror = () => {
        K = !1, S.current.onReadyChange?.(!1), S.current.onError?.(), S.current.muted || S.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
      }, Nt(E, S.current, !0), te(!1), K || S.current.onReadyChange?.(!1), () => {
        _.current = null, S.current.liveHandleRef?.current?.element === E && (S.current.liveHandleRef.current = null), ke.release(h), S.current.onAudioStatus?.({ status: "idle" });
      };
    }
    const ce = document.createElement("canvas");
    ce.width = r, ce.height = i;
    const z = ce.getContext("2d", { willReadFrequently: !0 });
    if (!z) {
      ke.release(h);
      return;
    }
    const V = (K, te, de) => {
      if (!te || !de) return;
      const ie = Math.min(r / te, i / de);
      p ? z.clearRect(0, 0, r, i) : (z.fillStyle = "#000", z.fillRect(0, 0, r, i)), z.drawImage(K, (r - te * ie) / 2, (i - de * ie) / 2, te * ie, de * ie), S.current.onGetImageDataCall?.(), Z({ url: H, frame: z.getImageData(0, 0, r, i) });
    };
    let R;
    const G = () => {
      !E.seeking && E.readyState >= 2 && (V(E, E.videoWidth, E.videoHeight), S.current.onFrameAvailable?.());
    }, w = () => {
      _.current === E && (G(), R = E.requestVideoFrameCallback(w));
    }, ae = () => {
      S.current.playing && E.paused && Nt(E, S.current);
    };
    return E.onloadedmetadata = () => Nt(E, S.current, !0), E.onloadeddata = () => {
      G(), ae();
    }, E.oncanplay = () => {
      G(), ae();
    }, E.onseeked = G, E.onerror = () => {
      S.current.onError?.(), S.current.muted || S.current.onAudioStatus?.({ status: "error", message: "媒体加载或解码失败，请检查素材文件" });
    }, E.requestVideoFrameCallback ? R = E.requestVideoFrameCallback(w) : E.ontimeupdate = G, Nt(E, S.current, !0), E.readyState >= 2 && G(), () => {
      _.current = null, R !== void 0 && E.cancelVideoFrameCallback(R), ke.release(h), S.current.onAudioStatus?.({ status: "idle" });
    };
  }, [h, H, v, r, i, p, q]), c.useEffect(() => {
    _.current && (e?.id && Sn(_.current, "video", e.id, p ? "overlay" : "primary"), q && S.current.liveHandleRef?.current?.element === _.current && (S.current.liveHandleRef.current = {
      ...S.current.liveHandleRef.current,
      clipId: e?.id,
      ready: _.current.readyState >= 2
    }), Nt(_.current, S.current));
  }, [H, e?.id, I, s, a, N, W, p, q]), q ? void 0 : C?.url === H ? C?.frame : void 0;
}
function fo(e, n, s, a, r, i = !0, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), h = c.useRef([]), f = c.useRef(/* @__PURE__ */ new Map()), v = c.useRef({ playing: n, onAnyReady: l, onFrameAvailable: d });
  v.current = { playing: n, onAnyReady: l, onFrameAvailable: d }, c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const y = i ? e.map((C) => {
    const Z = Ya(C.clip) ? C.clip.mediaRef.uri : Ja(C.clip, s), _ = `${r ?? ""}::${Z ?? ""}`, I = Z ? s?.[Z] ?? p[_] : void 0, N = Qa(C.clip, C.sourceOffset);
    return { clip: C.clip, uri: Z, cacheKey: _, url: I, sourceTime: N };
  }) : [], k = y.filter((C) => C.uri && !C.url).map((C) => C.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !k) return;
    let C = !0;
    for (const Z of y) {
      if (!Z.uri || Z.url) continue;
      const { uri: _, cacheKey: I } = Z;
      a(_).then((N) => {
        !C || !N || m((j) => j[I] === N ? j : { ...j, [I]: N });
      }).catch(() => {
      });
    }
    return () => {
      C = !1;
    };
  }, [a, k]);
  const L = y.map((C) => `${C.clip.id}:${C.url ?? ""}:${C.clip.mediaRef.kind}`).join("|"), H = () => {
    const C = [];
    for (const Z of y) {
      const _ = f.current.get(Z.clip.id);
      _ && C.push({
        clipId: Z.clip.id,
        url: _.url,
        kind: _.kind,
        element: _.element,
        ready: _.ready
      });
    }
    h.current = C;
  };
  return c.useEffect(() => {
    const C = f.current, Z = /* @__PURE__ */ new Set();
    for (const _ of y) {
      if (!_.url || !ca.test(_.url)) continue;
      Z.add(_.clip.id);
      const I = C.get(_.clip.id);
      if (I && I.url === _.url) {
        I.sync(_.sourceTime, v.current.playing);
        continue;
      }
      I && (I.cleanup(), C.delete(_.clip.id));
      const { url: N, clip: j } = _, W = j.mediaRef.kind === "image", q = `overlay_zc_${g}_${j.id}`;
      if (W) {
        const S = new Image();
        S.crossOrigin = "anonymous";
        const O = {
          ownerId: q,
          url: N,
          kind: "image",
          element: S,
          ready: !1,
          sync: () => {
          },
          cleanup: () => {
            S.onload = null, S.onerror = null, S.removeAttribute("src");
          }
        };
        S.onload = () => {
          S.naturalWidth > 0 && S.naturalHeight > 0 && (O.ready = !0, H(), v.current.onAnyReady?.());
        }, C.set(j.id, O), S.src = N, S.complete && S.naturalWidth > 0 && (O.ready = !0, v.current.onAnyReady?.());
      } else {
        const { entry: S } = ke.acquire(q, N, "video", {
          clipId: j.id,
          role: "overlay"
        }), O = S.element;
        let E = { sourceTime: _.sourceTime, playing: v.current.playing, muted: !0 };
        const ce = {
          ownerId: q,
          url: N,
          kind: "video",
          element: O,
          ready: O.readyState >= 2,
          sync: (R, G) => {
            E = { sourceTime: R, playing: G, muted: !0 }, Nt(O, E);
          },
          cleanup: () => {
            ke.release(q);
          }
        }, z = (R = !1) => {
          const G = O.readyState >= 2 && !O.seeking, w = ce.ready;
          ce.ready = G, G && (H(), w || v.current.onAnyReady?.(), R && v.current.onFrameAvailable?.()), E.playing && O.paused && Nt(O, E);
        }, V = () => z(!0);
        O.onloadedmetadata = () => {
          Nt(O, E, !0), z(!1);
        }, O.onloadeddata = V, O.oncanplay = V, O.onseeked = V, C.set(j.id, ce), Nt(O, E, !0);
      }
    }
    for (const [_, I] of C.entries())
      Z.has(_) || (I.cleanup(), C.delete(_));
    H();
  }, [L, i]), c.useEffect(() => {
    for (const C of y)
      f.current.get(C.clip.id)?.sync(C.sourceTime, n);
    H();
  }, [n, e, L]), c.useEffect(() => () => {
    for (const C of f.current.values())
      C.cleanup();
    f.current.clear(), h.current = [];
  }, []), h;
}
function bo(e, n, s, a, r, i, l, d) {
  const g = c.useId(), [p, m] = c.useState({}), [h, f] = c.useState({}), v = c.useRef(/* @__PURE__ */ new Map()), y = c.useRef({ playing: n, width: s, height: a, onGetImageDataCall: d });
  y.current = { playing: n, width: s, height: a, onGetImageDataCall: d }, c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const k = e.map((C) => {
    const Z = Ya(C.clip) ? C.clip.mediaRef.uri : Ja(C.clip, r), _ = `${l ?? ""}::${Z ?? ""}`, I = Z ? r?.[Z] ?? p[_] : void 0, N = Qa(C.clip, C.sourceOffset);
    return { clip: C.clip, uri: Z, cacheKey: _, url: I, sourceTime: N };
  }), L = k.filter((C) => C.uri && !C.url).map((C) => C.cacheKey).join("|");
  c.useEffect(() => {
    if (!i || !L) return;
    let C = !0;
    for (const Z of k) {
      if (!Z.uri || Z.url) continue;
      const { uri: _, cacheKey: I } = Z;
      i(_).then((N) => {
        !C || !N || m((j) => j[I] === N ? j : { ...j, [I]: N });
      }).catch(() => {
      });
    }
    return () => {
      C = !1;
    };
  }, [i, L]);
  const H = k.map((C) => `${C.clip.id}:${C.url ?? ""}:${C.clip.mediaRef.kind}`).join("|");
  return c.useEffect(() => {
    const C = v.current, Z = /* @__PURE__ */ new Set();
    for (const _ of k) {
      if (!_.url || !ca.test(_.url)) continue;
      Z.add(_.clip.id);
      const I = C.get(_.clip.id);
      if (I && I.url === _.url) {
        I.sync(_.sourceTime, y.current.playing);
        continue;
      }
      I && (I.cleanup(), C.delete(_.clip.id));
      const { url: N, clip: j } = _, W = j.mediaRef.kind === "image", q = document.createElement("canvas");
      q.width = s, q.height = a;
      const S = q.getContext("2d", { willReadFrequently: !0 });
      if (!S) continue;
      const O = (E, ce, z) => {
        if (!ce || !z) return;
        const V = Math.min(s / ce, a / z);
        S.clearRect(0, 0, s, a), S.drawImage(E, (s - ce * V) / 2, (a - z * V) / 2, ce * V, z * V), y.current.onGetImageDataCall?.();
        const R = S.getImageData(0, 0, s, a);
        f((G) => ({ ...G, [j.id]: R }));
      };
      if (W) {
        const E = new Image();
        E.crossOrigin = "anonymous", E.onload = () => O(E, E.naturalWidth, E.naturalHeight), E.src = N, C.set(j.id, {
          url: N,
          sync: () => {
          },
          cleanup: () => {
            E.onload = null, E.removeAttribute("src");
          }
        });
      } else {
        const E = `overlay_rgba_${g}_${j.id}`, { entry: ce } = ke.acquire(E, N, "video", {
          clipId: j.id,
          role: "overlay"
        }), z = ce.element;
        let V = { sourceTime: _.sourceTime, playing: y.current.playing, muted: !0 }, R;
        const G = () => {
          !z.seeking && z.readyState >= 2 && O(z, z.videoWidth, z.videoHeight);
        }, w = () => {
          C.has(j.id) && (G(), R = z.requestVideoFrameCallback(w));
        };
        z.onloadedmetadata = () => Nt(z, V, !0), z.onloadeddata = G, z.oncanplay = G, z.onseeked = G, z.requestVideoFrameCallback ? R = z.requestVideoFrameCallback(w) : z.ontimeupdate = G, Nt(z, V, !0), z.readyState >= 2 && G(), C.set(j.id, {
          url: N,
          sync: (ae, K) => {
            V = { sourceTime: ae, playing: K, muted: !0 }, Nt(z, V);
          },
          cleanup: () => {
            R !== void 0 && z.cancelVideoFrameCallback(R), ke.release(E);
          }
        });
      }
    }
    for (const [_, I] of C.entries())
      Z.has(_) || (I.cleanup(), C.delete(_), f((N) => {
        if (!(_ in N)) return N;
        const j = { ...N };
        return delete j[_], j;
      }));
  }, [H, s, a]), c.useEffect(() => {
    for (const C of k)
      v.current.get(C.clip.id)?.sync(C.sourceTime, n);
  }, [n, e, H]), c.useEffect(() => () => {
    for (const C of v.current.values())
      C.cleanup();
    v.current.clear();
  }, []), h;
}
function go(e, n, s, a, r) {
  const i = c.useId(), [l, d] = c.useState({}), [g, p] = c.useState({}), m = c.useRef(/* @__PURE__ */ new Map()), h = c.useRef({ clips: [], playing: n });
  c.useEffect(() => (ke.retainConsumer(), () => {
    ke.releaseConsumer();
  }), []);
  const f = e.map((N) => {
    const j = Ja(N.clip, s), W = `${r ?? ""}::${j ?? ""}`, q = j ? s?.[j] ?? l[W] : void 0;
    return {
      clipId: N.clip.id,
      uri: j,
      cacheKey: W,
      url: q,
      sourceTimeSec: N.sourceTimeSec,
      elementVolume: N.elementVolume
    };
  });
  h.current = { clips: f, playing: n };
  const v = c.useCallback((N, j) => {
    p((W) => {
      const q = W[N];
      return q?.status === j.status && q?.message === j.message ? W : { ...W, [N]: j };
    });
  }, []), y = f.filter((N) => N.uri && !N.url).map((N) => N.cacheKey).join("|");
  c.useEffect(() => {
    if (!a || !y) return;
    let N = !0;
    for (const j of f) {
      if (!j.uri || j.url) continue;
      const { uri: W, cacheKey: q } = j;
      a(W).then((S) => {
        !N || !S || d((O) => O[q] === S ? O : { ...O, [q]: S });
      }).catch(() => {
      });
    }
    return () => {
      N = !1;
    };
  }, [a, y]);
  const k = f.map((N) => `${N.clipId}:${N.url ?? ""}`).join("|"), L = f.map((N) => `${N.clipId}:${N.sourceTimeSec.toFixed(3)}:${N.elementVolume.toFixed(4)}`).join("|");
  c.useEffect(() => {
    const N = m.current, j = /* @__PURE__ */ new Set();
    for (const W of h.current.clips) {
      if (!W.url || !ca.test(W.url)) continue;
      j.add(W.clipId);
      let q = N.get(W.clipId);
      if (q && q.url !== W.url && (ke.release(q.ownerId), N.delete(W.clipId), q = void 0), !q) {
        const S = `audio_${i}_${W.clipId}`, { entry: O } = ke.acquire(S, W.url, "audio", {
          clipId: W.clipId
        }), E = O.element, ce = W.clipId, z = (R) => {
          const G = h.current.clips.find((w) => w.clipId === ce);
          G && La(
            E,
            G.sourceTimeSec,
            G.elementVolume,
            h.current.playing,
            R,
            (w) => v(ce, w)
          );
        }, V = () => {
          h.current.playing && E.paused && z(!1);
        };
        E.onloadedmetadata = () => z(!0), E.onloadeddata = V, E.oncanplay = V, E.onerror = () => v(ce, { status: "error", message: "音频加载失败，请检查素材文件" }), z(!0), q = { url: W.url, ownerId: S, element: E }, N.set(W.clipId, q);
      }
    }
    for (const [W, q] of N.entries())
      j.has(W) || (ke.release(q.ownerId), N.delete(W));
    p((W) => {
      let q = !1;
      const S = {};
      for (const O of j)
        W[O] && (S[O] = W[O]);
      for (const O of Object.keys(W))
        j.has(O) || (q = !0);
      return q ? S : W;
    });
  }, [k, i, v]), c.useEffect(() => {
    for (const N of h.current.clips) {
      const j = m.current.get(N.clipId);
      j && La(
        j.element,
        N.sourceTimeSec,
        N.elementVolume,
        n,
        !1,
        (W) => v(N.clipId, W)
      );
    }
  }, [k, n, L, v]), c.useEffect(() => () => {
    for (const N of m.current.values())
      ke.release(N.ownerId);
    m.current.clear();
  }, []);
  const H = c.useCallback(() => {
    for (const [N, j] of m.current.entries()) {
      const W = h.current.clips.find((q) => q.clipId === N);
      W && La(
        j.element,
        W.sourceTimeSec,
        W.elementVolume,
        h.current.playing,
        !1,
        (q) => v(N, q)
      );
    }
  }, [v]), C = Object.values(g), Z = C.find((N) => N.status === "error");
  if (Z) return { ...Z, retryAudioPlayback: H };
  const _ = C.find((N) => N.status === "blocked");
  return _ ? { ..._, retryAudioPlayback: H } : {
    status: n && C.some((N) => N.status === "playing") ? "playing" : "idle",
    retryAudioPlayback: H
  };
}
function La(e, n, s, a, r = !1, i) {
  const l = Math.max(0, Math.min(1, Number.isFinite(s) ? s : 1));
  if (e.muted = l <= 0, e.volume = l, a || (e.pause(), i?.({ status: "idle" })), e.readyState >= 1) {
    const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
    Number.isFinite(g) && (!a || r || !e.seeking) && Math.abs(e.currentTime - g) > (a && !r ? 0.35 : 2e-3) && (e.currentTime = g);
  }
  a && e.paused ? kr(e, i, l > 0) : a && !e.paused && i?.({ status: "playing" });
}
function Nt(e, { sourceTime: n, playing: s, muted: a, volume: r = 1, onAudioStatus: i }, l = !1) {
  if (e.muted = a, e.volume = a ? 0 : Math.max(0, Math.min(1, Number.isFinite(r) ? r : 1)), s || (e.pause(), a || i?.({ status: "idle" })), !e.readyState) return;
  const d = Number.isFinite(e.duration) && e.duration > 0 ? Math.max(0, e.duration - 1e-3) : n, g = Math.min(Math.max(0, n), d);
  Number.isFinite(g) && (!s || l || !e.seeking) && Math.abs(e.currentTime - g) > (s && !l ? 0.35 : 2e-3) && (e.currentTime = g), s && e.paused ? kr(e, i, !a) : s && !e.paused && !a && i?.({ status: "playing" });
}
const vo = 16;
function wc({
  testId: e,
  orientation: n,
  ariaLabel: s,
  value: a,
  min: r,
  max: i,
  reverseDelta: l = !1,
  stepPx: d = vo,
  title: g,
  onResizeStart: p,
  onResize: m,
  onResizeEnd: h,
  onReset: f
}) {
  const [v, y] = c.useState(!1), k = c.useRef(null), L = c.useRef(null), H = c.useRef({
    min: r,
    max: i,
    reverseDelta: l,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  });
  H.current = {
    min: r,
    max: i,
    reverseDelta: l,
    orientation: n,
    onResize: m,
    onResizeEnd: h
  };
  const C = c.useCallback(() => {
    const I = k.current;
    if (I) {
      if (k.current = null, L.current = null, I.cleanup(), I.captureElement && typeof I.captureElement.releasePointerCapture == "function")
        try {
          I.captureElement.releasePointerCapture(I.pointerId);
        } catch {
        }
      y(!1), H.current.onResizeEnd?.();
    }
  }, []);
  c.useEffect(() => () => {
    C();
  }, [C]);
  const Z = (I) => {
    if (typeof I.button == "number" && I.button !== 0) return;
    I.preventDefault(), I.stopPropagation(), C();
    const N = I.currentTarget, j = I.pointerId;
    if (L.current = j, typeof N.setPointerCapture == "function")
      try {
        N.setPointerCapture(j);
      } catch {
      }
    const W = n === "vertical" ? I.clientX : I.clientY, q = a, S = (E) => {
      const ce = E;
      if (L.current !== null && typeof ce.pointerId == "number" && ce.pointerId !== L.current)
        return;
      const z = H.current, V = z.orientation === "vertical" ? ce.clientX : ce.clientY;
      if (!Number.isFinite(V)) return;
      const R = V - W, G = z.reverseDelta ? -R : R, w = Math.max(
        z.min,
        Math.min(Math.max(z.min, z.max), Math.round(q + G))
      );
      z.onResize(w);
    }, O = (E) => {
      E.type !== "blur" && L.current !== null && typeof E.pointerId == "number" && E.pointerId !== L.current || C();
    };
    typeof window < "u" && (window.addEventListener("pointermove", S), window.addEventListener("pointerup", O), window.addEventListener("pointercancel", O), window.addEventListener("blur", O)), k.current = {
      startPos: W,
      startValue: q,
      pointerId: I.pointerId,
      captureElement: N,
      cleanup: () => {
        typeof window < "u" && (window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", O), window.removeEventListener("pointercancel", O), window.removeEventListener("blur", O));
      }
    }, y(!0), p?.();
  }, _ = (I) => {
    let N = 0;
    if (n === "vertical" ? I.key === "ArrowRight" ? N = 1 : I.key === "ArrowLeft" && (N = -1) : I.key === "ArrowDown" ? N = 1 : I.key === "ArrowUp" && (N = -1), N === 0) return;
    I.preventDefault();
    const j = (l ? -N : N) * d, W = Math.max(
      r,
      Math.min(Math.max(r, i), Math.round(a + j))
    );
    m(W);
  };
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      role: "separator",
      "aria-orientation": n,
      "aria-label": s,
      "aria-valuemin": r,
      "aria-valuemax": Math.max(r, i),
      "aria-valuenow": Math.round(a),
      tabIndex: 0,
      title: g ?? s,
      "data-testid": e,
      "data-dragging": v ? "true" : "false",
      className: `aio-split-resize-handle ${n === "vertical" ? "aio-split-resize-handle-vertical" : "aio-split-resize-handle-horizontal"} ${v ? "aio-split-resize-handle-active" : ""}`,
      onPointerDown: Z,
      onKeyDown: _,
      onDoubleClick: (I) => {
        I.preventDefault(), I.stopPropagation(), f();
      }
    }
  );
}
function xo(e, n) {
  const s = n?.liveSyncPhase;
  return s === "sync_error" ? "dot-error" : s === "proposals_pending" || s === "bots_active" ? "dot-active" : s === "watching" || e?.status === "ready" ? "dot-ok" : e?.status === "plugin_missing" || e?.status === "installed_not_running" ? "dot-warn" : "dot-muted";
}
function yo(e, n, s, a, r, i) {
  if (i > 0)
    return `Orca Bots · Needs Me ${i}`;
  if (r > 0)
    return e === "zh-CN" ? `Orca Bots · ${r} 条待采纳` : `Orca Bots · ${r} pending`;
  const l = s?.liveSyncPhase;
  return l === "bots_active" || a > 0 ? e === "zh-CN" ? `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} 在线` : `Orca Bots · ${Math.max(a, s?.connectedBotNames.length ?? 0)} live` : l === "watching" ? e === "zh-CN" ? "Orca Bots · 同步中" : "Orca Bots · Watching" : l === "sync_error" ? e === "zh-CN" ? "Orca Bots · 同步异常" : "Orca Bots · Sync Error" : n?.status === "ready" ? e === "zh-CN" ? "Orca Bots · 已就绪" : "Orca Bots · Ready" : n?.status === "installed_not_running" ? e === "zh-CN" ? "Orca Bots · 未启动" : "Orca Bots · Offline" : n?.status === "plugin_missing" ? e === "zh-CN" ? "Orca Bots · 待装插件" : "Orca Bots · Plugin Needed" : "Orca Bots";
}
function No(e, n) {
  const s = n?.status ?? "not_connected", a = n?.branch ? ` · ${n.branch}` : "", r = n?.pendingChangeSummary?.length ?? 0;
  switch (s) {
    case "bound_clean":
      return {
        label: `GitHub${a || (e === "zh-CN" ? " · 已同步" : " · Clean")}`,
        dotClass: "dot-ok"
      };
    case "dirty_changes":
      return {
        label: r > 0 ? `GitHub${a} · ${r}` : `GitHub${a || (e === "zh-CN" ? " · 有改动" : " · Dirty")}`,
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
const Sc = c.memo(function({
  projectName: n,
  locale: s,
  carrierMode: a = "desktop-standalone",
  linkedGroupLabel: r = null,
  defaultResponderName: i = null,
  splitCompareOpen: l = !1,
  pluginProposalsOpen: d = !1,
  orcaConnection: g,
  orcaHostProbe: p,
  activeBotCount: m,
  pendingProposalCount: h,
  pendingNeedsMeCount: f = 0,
  githubBinding: v,
  orcaPopoverOpen: y,
  githubPopoverOpen: k,
  systemPopoverOpen: L,
  onRenameProject: H,
  onToggleOrcaPopover: C,
  onToggleGitHubPopover: Z,
  onToggleSplitCompare: _,
  onTogglePluginProposals: I,
  onOpenExportModal: N,
  onToggleLocale: j,
  onToggleSystemPopover: W
}) {
  const [q, S] = c.useState(!1), [O, E] = c.useState(n), ce = () => {
    S(!1);
    const w = O.trim();
    w && w !== n ? H(w) : E(n);
  }, z = xo(p, g), V = yo(
    s,
    p,
    g,
    m,
    h,
    f
  ), R = No(s, v), G = h + f;
  return /* @__PURE__ */ t.jsxs(
    "header",
    {
      className: "aio-topbar",
      "data-testid": "workspace-topbar",
      "data-carrier-mode": a,
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "aio-topbar-brand", "data-topbar-control": "project-title", children: [
          /* @__PURE__ */ t.jsx("span", { className: "brand-dot", "aria-hidden": "true" }),
          q ? /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-title-input",
              "data-testid": "topbar-project-title-input",
              value: O,
              "aria-label": s === "zh-CN" ? "编辑项目名称" : "Edit project title",
              onChange: (w) => E(w.target.value),
              onBlur: ce,
              onKeyDown: (w) => {
                w.key === "Enter" && ce(), w.key === "Escape" && (E(n), S(!1));
              },
              autoFocus: !0
            }
          ) : /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-title-btn",
              "data-testid": "topbar-project-title",
              title: s === "zh-CN" ? "点击修改项目名称" : "Click to rename project",
              onClick: () => {
                E(n), S(!0);
              },
              children: /* @__PURE__ */ t.jsx("span", { className: "aio-title-text", children: n })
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
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsxs("span", { children: [
                  r ?? "Orca 原生协作群",
                  i ? ` · ★ ${i}` : ""
                ] })
              ]
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${d ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "plugin-proposals",
              "data-testid": "topbar-plugin-proposals-btn",
              "aria-expanded": d,
              "aria-haspopup": "dialog",
              onClick: I,
              children: /* @__PURE__ */ t.jsx("span", { children: s === "zh-CN" ? `待采纳提案 / Needs Me (${G})` : `Proposals / Needs Me (${G})` })
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${l ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "split-compare",
              "data-testid": "topbar-plugin-split-compare-btn",
              "aria-pressed": l,
              onClick: _,
              children: s === "zh-CN" ? "分屏对比" : "Split Compare"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary aio-export-btn",
              "data-topbar-control": "export",
              "data-testid": "topbar-export-btn",
              onClick: N,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: W,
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
              className: `aio-pill-btn ${y ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "orca-bots",
              "data-testid": "topbar-orca-pill",
              "aria-expanded": y,
              "aria-haspopup": "dialog",
              onClick: C,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${z}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: V })
              ]
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-pill-btn ${k ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "github",
              "data-testid": "topbar-github-pill",
              "aria-expanded": k,
              "aria-haspopup": "dialog",
              onClick: Z,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: `aio-status-dot ${R.dotClass}`, "aria-hidden": "true" }),
                /* @__PURE__ */ t.jsx("span", { children: R.label })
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
              onClick: N,
              children: s === "zh-CN" ? "导出" : "Export"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "aio-pill-btn aio-locale-btn",
              "data-topbar-control": "locale",
              "data-testid": "topbar-locale-toggle",
              "aria-label": s === "zh-CN" ? "切换语言" : "Switch language",
              onClick: j,
              children: s === "zh-CN" ? "中文 / EN" : "EN / 中文"
            }
          ),
          /* @__PURE__ */ t.jsxs(
            "button",
            {
              type: "button",
              className: `aio-icon-btn ${L ? "aio-pill-btn-open" : ""}`,
              "data-topbar-control": "system-status",
              "data-testid": "topbar-system-status-btn",
              "aria-label": s === "zh-CN" ? "工程与状态" : "Project & Status",
              "aria-expanded": L,
              "aria-haspopup": "dialog",
              title: s === "zh-CN" ? "打开/保存工程与本地状态" : "Project files & local status",
              onClick: W,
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
});
function Mc({
  presence: e,
  containerRef: n,
  hidden: s = !1,
  nowMs: a,
  reducedMotion: r
}) {
  const [i, l] = c.useState(
    () => a ?? Date.now()
  ), [d, g] = c.useState(0), p = a ?? i, m = r ?? (typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  c.useEffect(() => {
    if (a !== void 0 || s || e.length === 0) return;
    l(Date.now());
    const f = setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => clearInterval(f);
  }, [a, s, e]), c.useEffect(() => {
    if (typeof window > "u" || s) return;
    const f = () => g((y) => y + 1);
    window.addEventListener("resize", f);
    const v = typeof requestAnimationFrame == "function" ? requestAnimationFrame(f) : null;
    return () => {
      window.removeEventListener("resize", f), v !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(v);
    };
  }, [e, s]);
  const h = c.useMemo(
    () => s ? [] : eo(e, n?.current, p),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [e, p, n, d, s]
  );
  return s || h.length === 0 ? null : /* @__PURE__ */ t.jsx(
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
const Co = 8, sa = 0.05, ko = 184;
function Hs(e) {
  let n = !0, s = !1;
  const a = () => {
    s || (s = !0, e.onEndTransaction?.());
  }, r = (g) => {
    n && e.onMove(g);
  }, i = () => {
    e.windowTarget.removeEventListener("pointermove", r), e.windowTarget.removeEventListener("pointerup", d), e.windowTarget.removeEventListener("pointercancel", l), e.windowTarget.removeEventListener("blur", l), e.windowTarget.removeEventListener("lostpointercapture", l), e.captureTarget?.removeEventListener("lostpointercapture", l);
  }, l = () => {
    if (n) {
      n = !1, i();
      try {
        e.onAbort();
      } finally {
        a();
      }
    }
  }, d = () => {
    if (n) {
      n = !1, i();
      try {
        e.onCommit();
      } catch (g) {
        e.onCommitError?.(g);
      } finally {
        a();
      }
    }
  };
  return e.onBeginTransaction?.(), e.windowTarget.addEventListener("pointermove", r), e.windowTarget.addEventListener("pointerup", d), e.windowTarget.addEventListener("pointercancel", l), e.windowTarget.addEventListener("blur", l), e.windowTarget.addEventListener("lostpointercapture", l), e.captureTarget?.addEventListener("lostpointercapture", l), {
    isActive: () => n,
    dispose: () => {
      l();
    }
  };
}
function wo() {
  let e = !1;
  return {
    open: () => {
      e = !1;
    },
    handleKeyDown: (n, s, a) => n === "Enter" ? e ? !1 : (e = !0, s(), !0) : n === "Escape" ? e ? !1 : (e = !0, a(), !0) : !1,
    handleExplicitSave: (n) => e ? !1 : (e = !0, n(), !0),
    handleBlur: (n, s) => e || n ? !1 : (e = !0, s(), !0)
  };
}
function So(e) {
  if (!e || typeof HTMLElement > "u" || !(e instanceof HTMLElement)) return !1;
  const n = e.tagName;
  return n === "INPUT" || n === "TEXTAREA" || n === "SELECT" || e.isContentEditable ? !0 : !!e.closest?.('[contenteditable="true"]');
}
function Mo(e, n) {
  const s = {
    video: 0,
    "take-candidates": 0,
    audio: 0,
    subtitle: 0
  }, a = /* @__PURE__ */ new Map();
  for (const r of e) {
    s[r.kind] += 1;
    const i = s[r.kind];
    if (r.kind === "video") {
      const l = `V${i}`;
      a.set(r.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? i === 1 ? "V1 主画面" : `${l} 叠加画面` : `${l} Video`
      });
    } else if (r.kind === "take-candidates") {
      const l = `T${i}`;
      a.set(r.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 候选镜头` : `${l} Takes`
      });
    } else if (r.kind === "audio") {
      const l = `A${i}`;
      a.set(r.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? i === 1 ? r.markers.some((d) => d.kind === "beat") ? "A1 音乐节拍" : "A1 音频" : `${l} 辅助音频` : `${l} Audio`
      });
    } else {
      const l = `S${i}`;
      a.set(r.id, {
        anchor: `track:${l}`,
        code: l,
        shortLabel: n === "zh-CN" ? `${l} 字幕` : `${l} Captions`
      });
    }
  }
  return a;
}
function Io(e) {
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
function jo(e, n) {
  const s = Math.max(1, mn(e, n)), r = Math.max(0, e.sourceRange.startTime.value) + s;
  if (e.mediaRef.availableRange) {
    const l = e.mediaRef.availableRange.startTime.value + e.mediaRef.availableRange.duration.value;
    return Math.max(r, l);
  }
  const i = e.metadata?.mediaDurationFrames;
  return typeof i == "number" && Number.isFinite(i) && i > 0 ? Math.max(r, Math.round(i)) : r;
}
function To(e, n) {
  const s = e >= 0 ? "+" : "", a = (e / Math.max(1, n)).toFixed(2);
  return `${s}${e}f / ${s}${a}s`;
}
function Ws(e) {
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
const Eo = (e) => () => {
};
function es(e, n, s) {
  const a = c.useCallback(
    () => s ? s() : e,
    [s, e]
  );
  return c.useSyncExternalStore(
    n ?? Eo,
    a,
    () => e
  );
}
const Ro = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  totalFrames: r,
  fps: i,
  onScrubPlayhead: l
}) {
  const d = es(n, s, a);
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(
      "span",
      {
        className: "aio-timecode-readout",
        "data-testid": "timeline-timecode",
        children: la(d)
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
        max: r,
        step: 1,
        value: d.value,
        onChange: (g) => l(Wt(Number(g.target.value), i))
      }
    )
  ] });
}), $o = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: r,
  rulerRef: i
}) {
  const l = es(n, s, a), d = Math.min(100, Math.max(0, l.value / Math.max(1, r) * 100));
  return c.useEffect(() => {
    i.current?.setAttribute("aria-valuenow", String(l.value));
  }, [l.value, i]), /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "aio-playhead-handle",
      "data-testid": "timeline-playhead-handle",
      style: { left: `${d}%` },
      title: la(l)
    }
  );
}), _o = c.memo(function({
  fallbackPlayhead: n,
  subscribePlayhead: s,
  getPlayhead: a,
  displayTotalFrames: r
}) {
  const i = es(n, s, a), l = Math.min(100, Math.max(0, i.value / Math.max(1, r) * 100));
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: "playhead-line",
      style: { left: `${l}%` },
      "aria-hidden": "true"
    }
  );
}), Ic = c.memo(function({
  onImportMedia: n,
  importingMedia: s,
  locale: a,
  project: r,
  tracks: i,
  playhead: l,
  subscribePlayhead: d,
  getPlayhead: g,
  selectedClipId: p,
  botPresence: m,
  botActions: h,
  choreoEnteringTargets: f,
  canUndo: v = !1,
  canRedo: y = !1,
  lastTimelineError: k = null,
  nowMs: L,
  onSelectClip: H,
  onScrubPlayhead: C,
  onSplitAtPlayhead: Z,
  onSplitClipAtFrame: _,
  onMoveClip: I,
  onTrimClip: N,
  onRippleDeleteClip: j,
  onCloseTrackGaps: W,
  onSnapCutsToBeats: q,
  onToggleTrackSolo: S,
  onToggleTrackMute: O,
  onToggleTrackLock: E,
  onAddVideoTrack: ce,
  onAddAudioTrack: z,
  onInsertMediaClip: V,
  onUpsertSubtitleCue: R,
  onUndo: G,
  onRedo: w,
  onBeginTimelineTransaction: ae,
  onEndTimelineTransaction: K,
  trackDensity: te,
  onChangeTrackDensity: de,
  isExpanded: ie = !1,
  onToggleExpand: Ne
}) {
  const [U, ge] = c.useState("select"), [we, Yt] = c.useState(!0), [ve, Zt] = c.useState(1), [hn, pn] = c.useState("standard"), Lt = te ?? hn, an = c.useCallback(
    (u) => {
      de ? de(u) : pn(u);
    },
    [de]
  ), Et = c.useCallback((u) => {
    if (!Number.isFinite(u)) return 1;
    const T = Math.max(Bn, Math.min(On, u)), M = Math.round(T / sa) * sa, F = Math.max(Bn, Math.min(On, M));
    return Number(F.toFixed(2));
  }, []), [Ct, Ut] = c.useState(!1), [Ke, Je] = c.useState(null), [ze, He] = c.useState(
    null
  ), [Qe, Rt] = c.useState(null), [Fe, kt] = c.useState(null), [Jt, In] = c.useState(null), [Wn, fn] = c.useState(
    () => L ?? Date.now()
  ), Re = c.useRef(null), Vt = c.useRef(null), sn = c.useRef(null), fe = c.useCallback(
    () => g ? g() : l,
    [g, l]
  ), bn = c.useRef({ zoom: 1, displayTotalFrames: 1 }), ht = c.useRef(null), wt = c.useRef(null), et = c.useRef(null);
  et.current = Qe;
  const tt = c.useRef(null);
  tt.current = Fe;
  const ot = c.useRef(
    wo()
  ), $e = c.useRef(null), pt = c.useRef(null), nt = L ?? Wn;
  c.useEffect(() => {
    if (L !== void 0 || m.length === 0) return;
    fn(Date.now());
    const u = setInterval(() => {
      fn(Date.now());
    }, 1e3);
    return () => clearInterval(u);
  }, [L, m]), c.useEffect(() => () => {
    $e.current?.dispose(), $e.current = null, ht.current && clearTimeout(ht.current), wt.current !== null && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(wt.current);
  }, []);
  const Ae = c.useCallback((u) => {
    In(u), ht.current && clearTimeout(ht.current), ht.current = setTimeout(() => {
      In(null);
    }, 3200);
  }, []);
  c.useEffect(() => {
    if (!k) {
      pt.current = null;
      return;
    }
    k !== pt.current && (pt.current = k, Ae(k));
  }, [k, Ae]);
  const me = r.settings.fps, St = Fi(r, 15), xe = ve < 1 ? Math.max(St, Math.round(St / ve)) : St, qt = c.useMemo(
    () => i.reduce((u, T) => u + T.clips.length, 0),
    [i]
  ) === 0, Qt = c.useMemo(
    () => Mo(i, a),
    [i, a]
  ), en = c.useMemo(() => Ai(r), [r]), gn = c.useMemo(
    () => en.filter((u) => u.isDownbeat).map((u) => u.frame),
    [en]
  ), at = c.useMemo(
    () => Vr(r),
    [r]
  ), Kt = c.useMemo(
    () => Pi(xe, me, ve),
    [xe, me, ve]
  );
  bn.current = { zoom: ve, displayTotalFrames: xe };
  const $t = c.useCallback(
    (u, T) => {
      const M = u.getBoundingClientRect(), F = Re.current?.getBoundingClientRect() ?? null, J = u.scrollLeft, ee = u.clientWidth > 0 ? u.clientWidth : M.width, B = F && F.width > 0 ? Math.max(0, F.left - M.left + J) : ko, D = F && F.width > 0 ? F.width : u.scrollWidth > B ? u.scrollWidth - B : ee > B ? Math.max(
        1,
        (T > 1 ? ee * T : ee) - B
      ) : 0, Y = u.scrollWidth > ee ? u.scrollWidth - ee : T > 1 && ee > 0 ? Math.max(0, Math.round(ee * T) - ee) : 0;
      return {
        scrollRect: M,
        rulerRect: F,
        oldScrollLeft: J,
        viewportWidth: ee,
        gutterWidth: B,
        trackWidth: D,
        maxScrollLeft: Y
      };
    },
    []
  ), Bt = c.useCallback(
    (u) => {
      const T = Vt.current;
      if (!T) return;
      const M = bn.current, F = $t(T, M.zoom);
      if (F.trackWidth <= 0) return;
      let J;
      if (typeof u == "number" && Number.isFinite(u))
        J = u;
      else {
        const Y = Math.min(
          100,
          Math.max(0, fe().value / Math.max(1, M.displayTotalFrames) * 100)
        ), ne = F.scrollRect.left + F.gutterWidth - F.oldScrollLeft + Y / 100 * F.trackWidth, _e = F.scrollRect.left + F.gutterWidth, st = F.scrollRect.left + F.viewportWidth;
        ne >= _e && ne <= st ? J = ne : J = _e + Math.max(0, st - _e) / 2;
      }
      const ee = J - F.scrollRect.left - F.gutterWidth, D = (F.oldScrollLeft + ee) / F.trackWidth * Math.max(1, M.displayTotalFrames);
      sn.current = {
        anchorFrame: D,
        anchorViewportOffset: ee,
        gutterWidth: F.gutterWidth
      };
    },
    [$t, fe]
  ), ft = c.useCallback(
    (u, T) => {
      sn.current || Bt(T), Zt((M) => {
        const F = typeof u == "function" ? u(M) : u;
        return Et(F);
      });
    },
    [Bt, Et]
  );
  c.useLayoutEffect(() => {
    const u = sn.current;
    if (!u) return;
    sn.current = null;
    const T = Vt.current;
    if (!T) return;
    const M = $t(T, ve);
    if (M.trackWidth <= 0) return;
    const J = u.anchorFrame / Math.max(1, xe) * M.trackWidth - u.anchorViewportOffset, ee = Math.max(
      0,
      Math.min(M.maxScrollLeft, Math.round(J))
    );
    T.scrollLeft = ee;
  }, [ve, xe, $t]), c.useEffect(() => {
    const u = Vt.current;
    if (!u) return;
    const T = (M) => {
      if (!(M.ctrlKey || M.metaKey)) return;
      M.preventDefault();
      const F = M.deltaY < 0, J = F ? 1.2 : 1 / 1.2;
      ft((ee) => {
        let B = Et(ee * J);
        return F && B <= ee && ee < On ? B = Et(ee + sa) : !F && B >= ee && ee > Bn && (B = Et(ee - sa)), B;
      }, M.clientX);
    };
    return u.addEventListener("wheel", T, { passive: !1 }), () => {
      u.removeEventListener("wheel", T);
    };
  }, [Et, ft]);
  const rn = c.useCallback(
    (u) => {
      const T = u && u > 0 ? u : Re.current?.getBoundingClientRect().width || 960, M = Math.max(1, xe / Math.max(1, me));
      return Math.max(10, T / M);
    },
    [xe, me]
  ), bt = c.useCallback(
    (u) => {
      const T = [];
      for (const M of i)
        for (const F of M.clips) {
          if (u && F.id === u) continue;
          const J = F.timelineStart.value, ee = J + mn(F, me);
          T.push(J, ee);
        }
      return T;
    },
    [i, me]
  ), We = c.useCallback(
    (u, T) => qr({
      rawFrame: u,
      snappingEnabled: we,
      snapTolerancePx: Co,
      zoomPxPerSec: rn(T?.laneWidthPx),
      fps: me,
      playheadFrame: T?.excludePlayhead ? -1 : fe().value,
      clipEdgeFrames: bt(T?.excludeClipId),
      downbeatFrames: gn
    }),
    [
      we,
      rn,
      me,
      fe,
      bt,
      gn
    ]
  ), gt = c.useCallback(
    (u) => u ? i.find((T) => T.clips.some((M) => M.id === u)) ?? null : null,
    [i]
  ), be = c.useCallback(
    (u) => {
      if (!u || !u.locked) return !1;
      const M = Qt.get(u.id)?.shortLabel ?? u.name;
      return Ae(
        a === "zh-CN" ? `「${M}」轨道已锁定，请先解锁后再编辑` : `Track "${M}" is locked. Unlock it before editing.`
      ), !0;
    },
    [Qt, Ae, a]
  ), Xt = c.useCallback(() => {
    if (!p) return;
    const u = gt(p);
    be(u) || Z(p);
  }, [p, gt, be, Z]), Ze = c.useCallback(() => {
    if (!p || !j) return;
    const u = gt(p);
    be(u) || (j(p), Ae(
      a === "zh-CN" ? "已波纹删除镜头，后续片段自动无缝衔接" : "Ripple deleted clip and closed gap"
    ));
  }, [
    p,
    j,
    gt,
    be,
    Ae,
    a
  ]), vn = c.useCallback(() => {
    const u = gt(p), T = u && u.kind === "video" ? u : i.find((M) => M.kind === "video") ?? i[0];
    T && (be(T) || W(T.id));
  }, [p, gt, i, be, W]);
  c.useEffect(() => {
    if (typeof window > "u") return;
    const u = (T) => {
      if (So(T.target)) return;
      const M = T.key.toLowerCase();
      if ((T.metaKey || T.ctrlKey) && M === "b") {
        T.preventDefault(), Xt();
        return;
      }
      if (!(T.metaKey || T.ctrlKey || T.altKey)) {
        if (T.shiftKey && M === "z") {
          T.preventDefault(), Zt(1);
          return;
        }
        if (M === "a" || M === "v") {
          T.preventDefault(), ge("select"), Je(null);
          return;
        }
        if (M === "b") {
          T.preventDefault(), ge("blade");
          return;
        }
        if (M === "n") {
          T.preventDefault(), Yt((F) => !F);
          return;
        }
        (T.key === "Delete" || T.key === "Backspace") && p && j && (T.preventDefault(), Ze());
      }
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [
    Xt,
    Ze,
    p,
    j
  ]);
  const tn = c.useCallback(
    (u, T) => {
      const M = Math.max(1, T.width), F = Math.min(1, Math.max(0, (u - T.left) / M)), J = Math.min(St, Math.round(F * xe)), ee = We(J, {
        excludePlayhead: !0,
        laneWidthPx: M
      });
      He(ee.guideFrame), C(Wt(ee.frame, me));
    },
    [St, xe, We, C, me]
  ), Un = (u) => {
    if (u.button !== 0) return;
    const T = Re.current;
    if (!T) return;
    u.preventDefault(), $e.current?.dispose(), $e.current = null;
    let M = null;
    const F = () => {
      wt.current !== null && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(wt.current), wt.current = null), M = null;
    }, J = () => {
      wt.current = null, !(M === null || !Re.current) && (tn(M, Re.current.getBoundingClientRect()), M = null);
    }, ee = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ae,
      onEndTransaction: () => {
        $e.current = null, K?.();
      },
      onMove: (B) => {
        M = B.clientX, typeof requestAnimationFrame == "function" ? wt.current === null && (wt.current = requestAnimationFrame(J)) : J();
      },
      onCommit: () => {
        const B = M;
        F(), B !== null && Re.current && tn(B, Re.current.getBoundingClientRect()), He(null);
      },
      onAbort: () => {
        F(), He(null);
      },
      onCommitError: (B) => {
        console.error("[AllInOneTimeline] ruler scrub commit failed:", B);
      }
    });
    $e.current = ee;
    try {
      const B = T.getBoundingClientRect();
      tn(u.clientX, B);
    } catch (B) {
      console.error("[AllInOneTimeline] ruler scrub init failed:", B), ee.dispose();
    }
  }, Ot = (u, T, M, F) => {
    if (u.button !== 0 || U === "blade" && T === "move" || (u.stopPropagation(), be(M))) return;
    $e.current?.dispose(), $e.current = null;
    const ee = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect(), B = Math.max(1, ee?.width ?? 960), D = F.timelineStart.value, Y = Math.max(1, mn(F, me)), ne = D + Y, _e = Math.max(0, F.sourceRange.startTime.value), st = jo(F, me);
    let rt = 0, Pe;
    if (M.kind === "video" || M.kind === "subtitle")
      for (const A of M.clips) {
        if (A.id === F.id) continue;
        const X = A.timelineStart.value, Se = X + mn(A, me);
        Se <= D && Se > rt && (rt = Se), X >= ne && (Pe === void 0 || X < Pe) && (Pe = X);
      }
    H(F.id);
    const je = {
      kind: T,
      clipId: F.id,
      sourceTrackId: M.id,
      sourceTrackKind: M.kind,
      startClientX: u.clientX,
      origStartFrame: D,
      origDurationFrames: Y,
      origSourceInFrame: _e,
      mediaDurationFrames: st,
      minNeighborStartFrame: rt,
      maxNeighborEndFrame: Pe,
      laneWidthPx: B,
      currentStartFrame: D,
      currentDurationFrames: Y,
      targetTrackId: M.id,
      targetTrackKind: M.kind,
      deltaFrames: 0
    };
    Rt(je), et.current = je;
    const Ue = (A) => {
      const X = et.current;
      if (!X) return;
      const Se = A.clientX - X.startClientX, Ve = Math.round(Se / X.laneWidthPx * xe);
      if (X.kind === "move") {
        const _t = Math.max(0, X.origStartFrame + Ve), xt = We(_t, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        });
        He(xt.guideFrame);
        let it = X.targetTrackId, Le = X.targetTrackKind;
        if (typeof document.elementsFromPoint == "function") {
          const Xe = document.elementsFromPoint(
            A.clientX,
            A.clientY
          );
          for (const zt of Xe) {
            const Me = zt.closest?.("[data-track-id]")?.getAttribute("data-track-id");
            if (Me) {
              const Ie = i.find((Be) => Be.id === Me);
              Ie && (it = Ie.id, Le = Ie.kind);
              break;
            }
          }
        }
        const jt = {
          ...X,
          currentStartFrame: xt.frame,
          targetTrackId: it,
          targetTrackKind: Le,
          deltaFrames: xt.frame - X.origStartFrame
        };
        et.current = jt, Rt(jt);
      } else if (X.kind === "trim-in") {
        const _t = X.origStartFrame + Ve, xt = We(_t, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        }), it = gs({
          edge: "in",
          currentStartFrame: X.origStartFrame,
          currentEndFrame: X.origStartFrame + X.origDurationFrames,
          currentSourceInFrame: X.origSourceInFrame,
          currentSourceOutFrame: X.origSourceInFrame + X.origDurationFrames,
          mediaDurationFrames: X.mediaDurationFrames,
          requestedFrame: xt.frame,
          fps: me,
          minStartFrame: X.minNeighborStartFrame
        });
        He(xt.snapped ? it.clampedFrame : null);
        const Le = {
          ...X,
          currentStartFrame: it.nextStartFrame,
          currentDurationFrames: it.nextEndFrame - it.nextStartFrame,
          deltaFrames: it.nextStartFrame - X.origStartFrame
        };
        et.current = Le, Rt(Le);
      } else {
        const _t = X.origStartFrame + X.origDurationFrames, xt = _t + Ve, it = We(xt, {
          excludeClipId: X.clipId,
          laneWidthPx: X.laneWidthPx
        }), Le = gs({
          edge: "out",
          currentStartFrame: X.origStartFrame,
          currentEndFrame: _t,
          currentSourceInFrame: X.origSourceInFrame,
          currentSourceOutFrame: X.origSourceInFrame + X.origDurationFrames,
          mediaDurationFrames: X.mediaDurationFrames,
          requestedFrame: it.frame,
          fps: me,
          maxEndFrame: X.maxNeighborEndFrame
        });
        He(it.snapped ? Le.clampedFrame : null);
        const jt = {
          ...X,
          currentDurationFrames: Le.nextEndFrame - Le.nextStartFrame,
          deltaFrames: Le.nextEndFrame - _t
        };
        et.current = jt, Rt(jt);
      }
    }, Te = Hs({
      windowTarget: window,
      captureTarget: u.currentTarget,
      onBeginTransaction: ae,
      onEndTransaction: () => {
        $e.current = null, K?.();
      },
      onMove: Ue,
      onAbort: () => {
        et.current = null, Rt(null), He(null);
      },
      onCommit: () => {
        const A = et.current;
        if (et.current = null, Rt(null), He(null), !!A)
          if (A.kind === "move") {
            const X = i.find(
              (Se) => Se.id === A.targetTrackId
            );
            X && X.kind !== A.sourceTrackKind ? Ae(
              a === "zh-CN" ? `「${Ws(A.sourceTrackKind)}」片段仅可拖放至同类型轨道，无法跨类型放置` : `Cannot drop ${A.sourceTrackKind} clip onto ${X.kind} track`
            ) : X && X.locked ? be(X) : I && (A.currentStartFrame !== A.origStartFrame || A.targetTrackId !== A.sourceTrackId) && I(
              A.clipId,
              A.targetTrackId,
              Wt(A.currentStartFrame, me)
            );
          } else A.kind === "trim-in" && N ? A.deltaFrames !== 0 && N(
            A.clipId,
            "in",
            Wt(A.deltaFrames, me)
          ) : A.kind === "trim-out" && N && A.deltaFrames !== 0 && N(
            A.clipId,
            "out",
            Wt(A.deltaFrames, me)
          );
      },
      onCommitError: (A) => {
        console.error("[AllInOneTimeline] drag/trim commit failed:", A), Ae(
          a === "zh-CN" ? "拖拽提交未完成，已自动恢复实时同步状态" : "Timeline drag commit failed; live sync restored"
        );
      }
    });
    $e.current = Te;
  }, jn = (u, T) => {
    const M = T.timelineStart.value, F = Math.max(1, mn(T, me)), J = M + F, B = u.currentTarget.closest(".aio-track-lane")?.getBoundingClientRect();
    let D;
    if (B && B.width > 0) {
      const _e = Math.min(
        1,
        Math.max(0, (u.clientX - B.left) / B.width)
      );
      D = Math.round(_e * xe);
    } else
      D = Math.round(M + F / 2);
    const Y = We(D, {
      excludeClipId: T.id,
      laneWidthPx: B?.width
    }), ne = bs(me);
    return F >= ne * 2 ? Math.min(J - ne, Math.max(M + ne, Y.frame)) : Math.min(J - 1, Math.max(M + 1, Y.frame));
  }, vt = (u, T, M) => {
    if (U === "blade") {
      if (u.stopPropagation(), be(T)) return;
      const F = M.timelineStart.value, J = Math.max(1, mn(M, me)), ee = F + J, B = bs(me), D = Ke && Ke.clipId === M.id ? Ke.frame : jn(u, M);
      if (J < B * 2 || D - F < B || ee - D < B) {
        Ae(
          a === "zh-CN" ? `无法切分：切分后每段时长均至少需保留 ${B} 帧` : `Cannot split: both resulting segments must be at least ${B} frames`
        ), Je(null);
        return;
      }
      _ ? _(M.id, D) : (C(Wt(D, me)), Z(M.id)), Je(null);
      return;
    }
    H(M.id);
  }, on = (u, T, M) => {
    if (!V) return;
    const F = u.kind === "audio" ? "audio" : "video", J = T ? i.find((B) => B.id === T) : (() => {
      const B = i.filter((Y) => Y.kind === F);
      return B.find((Y) => !Y.locked) ?? B[0];
    })();
    if (!J) return;
    if (J.kind !== F) {
      Ae(
        a === "zh-CN" ? `「${u.kind === "audio" ? "音频" : "画面"}」素材无法插入到「${Ws(J.kind)}」轨道` : `Incompatible track kind for ${u.label}`
      );
      return;
    }
    if (be(J)) return;
    V(J.id, {
      mediaAssetId: u.mediaAssetId,
      label: u.label,
      kind: u.kind,
      atFrame: M ?? fe().value,
      durationFrames: Math.min(u.durationFrames, Math.round(me * 4)),
      mode: "insert"
    });
    const ee = Qt.get(J.id);
    Ae(
      a === "zh-CN" ? `已将素材插入到 ${ee?.shortLabel ?? J.name}` : `Inserted media onto ${ee?.shortLabel ?? J.name}`
    );
  }, Tn = (u, T) => {
    u.preventDefault();
    const M = u.dataTransfer?.getData("application/x-ovs-media");
    if (M)
      try {
        const F = JSON.parse(M), J = u.currentTarget.getBoundingClientRect(), ee = J.width > 0 ? Math.min(1, Math.max(0, (u.clientX - J.left) / J.width)) : 0, B = Math.round(ee * xe);
        on(F, T.id, B);
      } catch {
      }
  }, ct = c.useCallback(() => {
    const u = tt.current;
    if (!u || !R) {
      tt.current = null, kt(null);
      return;
    }
    const T = u.text.trim();
    if (!T) {
      tt.current = null, kt(null);
      return;
    }
    const M = Math.max(0, Math.round(u.startFrame)), F = Math.max(M + 1, Math.round(u.endFrame));
    tt.current = null, kt(null), R(u.trackId, u.clipId, {
      id: u.cueId,
      range: fs(
        Wt(M, me),
        Wt(F - M, me)
      ),
      text: T
    });
  }, [R, me]), Q = c.useCallback(() => {
    tt.current = null, kt(null);
  }, []), Mt = (u) => {
    if (be(u) || !R) return;
    const T = u.clips[0];
    if (!T) return;
    const M = Math.max(0, fe().value), F = Math.max(12, Math.round(me * 2)), J = `cue_custom_${Date.now().toString(36).slice(-5)}`, ee = {
      id: J,
      range: fs(
        Wt(M, me),
        Wt(F, me)
      ),
      text: a === "zh-CN" ? "新建字幕内容" : "New Caption"
    };
    R(u.id, T.id, ee), ot.current.open();
    const B = {
      trackId: u.id,
      clipId: T.id,
      cueId: J,
      text: ee.text,
      startFrame: M,
      endFrame: M + F
    };
    tt.current = B, kt(B);
  }, En = m.filter(
    (u) => fr(u, nt)
  ), xn = h.slice(-3).reverse(), It = xn.length > 0 ? xn.map((u) => ({
    id: u.id,
    name: Mn[u.role].displayNameZh,
    color: Mn[u.role].colorHex,
    text: u.summaryZh
  })) : En.map((u) => ({
    id: u.botId,
    name: u.displayNameZh,
    color: u.colorHex,
    text: u.actionBubbleZh
  })), lt = (u) => En.find((T) => T.targetAnchor === u) ?? null, Ce = (u) => {
    const T = Li(u.id, 36), M = T.length * 4;
    return /* @__PURE__ */ t.jsx(
      "svg",
      {
        viewBox: `0 0 ${M} 14`,
        preserveAspectRatio: "none",
        className: "aio-waveform-svg",
        "aria-hidden": "true",
        children: T.map((F, J) => {
          const ee = Math.max(2, F * 12);
          return /* @__PURE__ */ t.jsx(
            "rect",
            {
              x: J * 4 + 0.5,
              y: (14 - ee) / 2,
              width: 2.5,
              height: ee,
              rx: 1,
              fill: "rgba(52, 211, 153, 0.8)"
            },
            J
          );
        })
      }
    );
  };
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: `aio-timeline-dock ${U === "blade" ? "aio-tool-blade-mode" : ""}`,
      "data-testid": "workspace-timeline",
      "data-active-tool": U,
      "data-snapping-enabled": we ? "true" : "false",
      "data-track-density": Lt,
      style: {
        "--aio-track-row-height": `${Nr[Lt]}px`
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
              /* @__PURE__ */ t.jsx("div", { className: "aio-ticker-items", children: It.length === 0 ? /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: a === "zh-CN" ? "暂无协作动态，可以直接开始剪辑" : "No collaboration activity yet. You can start editing." }) : It.map((u) => /* @__PURE__ */ t.jsxs("span", { className: "aio-ticker-chip", children: [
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
              Jt && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-timeline-toast",
                  "data-testid": "timeline-toast",
                  role: "status",
                  children: Jt
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar", "data-testid": "timeline-toolbar", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-left", children: [
            n && /* @__PURE__ */ t.jsx(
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
            /* @__PURE__ */ t.jsxs("div", { className: "aio-tool-segmented", role: "group", "aria-label": "剪辑工具", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${U === "select" ? "aio-tool-active" : ""}`,
                  "data-testid": "timeline-tool-select",
                  "aria-pressed": U === "select",
                  title: "选择工具 (A / V)",
                  onClick: () => {
                    ge("select"), Je(null);
                  },
                  children: a === "zh-CN" ? "A 选择" : "A Select"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `aio-tool-btn ${U === "blade" ? "aio-tool-active aio-tool-blade-active" : ""}`,
                  "data-testid": "timeline-tool-blade",
                  "aria-pressed": U === "blade",
                  title: "剃刀切分工具 (B)",
                  onClick: () => ge("blade"),
                  children: a === "zh-CN" ? "B 剃刀" : "B Blade"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `aio-tool-btn ${we ? "aio-snap-active" : ""}`,
                "data-testid": "timeline-snap-toggle",
                "aria-pressed": we,
                title: "磁吸对齐开关 (N)",
                onClick: () => Yt((u) => !u),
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
                disabled: qt || !p,
                title: "在播放头位置切分选中片段 (Cmd/Ctrl+B)",
                onClick: Xt,
                children: a === "zh-CN" ? "切分" : "Split"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-ripple-delete-btn",
                disabled: qt || !p || !j,
                title: "波纹删除并自动闭合空隙 (Delete)",
                onClick: Ze,
                children: a === "zh-CN" ? "波纹删除" : "Ripple Del"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-close-gaps-btn",
                disabled: qt,
                onClick: vn,
                children: a === "zh-CN" ? "闭合空隙" : "Close Gaps"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-beat-snap-btn",
                disabled: qt,
                onClick: q,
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
                disabled: !v || !G,
                title: "撤销 (Cmd/Ctrl+Z)",
                onClick: () => G?.(),
                children: a === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "timeline-redo-btn",
                disabled: !y || !w,
                title: "重做 (Cmd/Ctrl+Shift+Z)",
                onClick: () => w?.(),
                children: a === "zh-CN" ? "重做" : "Redo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Ct ? "aio-tool-active" : ""}`,
                "data-testid": "timeline-media-bin-toggle",
                "aria-expanded": Ct,
                onClick: () => Ut((u) => !u),
                children: a === "zh-CN" ? "+ 素材库" : "+ Media"
              }
            )
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-timeline-toolbar-right", children: [
            /* @__PURE__ */ t.jsx(
              Ro,
              {
                fallbackPlayhead: l,
                subscribePlayhead: d,
                getPlayhead: g,
                totalFrames: St,
                fps: me,
                onScrubPlayhead: C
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
                    className: `aio-density-btn ${Lt === u.id ? "aio-density-active" : ""}`,
                    "data-testid": `timeline-track-density-${u.id}`,
                    "aria-pressed": Lt === u.id,
                    title: `${a === "zh-CN" ? u.zh : u.en} (${u.px}px)`,
                    onClick: () => an(u.id),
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
                  disabled: ve <= Bn,
                  onClick: () => ft((u) => Ts(u, "out")),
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
                  min: Bn,
                  max: On,
                  step: sa,
                  value: ve,
                  onChange: (u) => ft(Number(u.target.value))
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
                  disabled: ve >= On,
                  onClick: () => ft((u) => Ts(u, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsxs("span", { className: "aio-zoom-label", children: [
                Math.round(ve * 100),
                "%"
              ] }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "timeline-zoom-fit-btn",
                  title: "缩放适应全片 (Shift+Z)",
                  onClick: () => Zt(1),
                  children: a === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${ie ? "aio-btn-active" : ""}`,
                "data-testid": "timeline-expand-toggle",
                "aria-pressed": ie,
                title: ie ? a === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline",
                onClick: () => Ne?.(),
                children: ie ? a === "zh-CN" ? "还原布局" : "Restore Layout" : a === "zh-CN" ? "放大时间轴" : "Expand Timeline"
              }
            )
          ] })
        ] }),
        Ct && /* @__PURE__ */ t.jsxs("div", { className: "aio-media-bin-strip", "data-testid": "timeline-media-bin", children: [
          /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-title", children: a === "zh-CN" ? "快速插入素材" : "Media Bin" }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-media-bin-list", children: at.map((u) => {
            const T = Ca(u.label), M = (u.durationFrames / Math.max(1, me)).toFixed(1);
            return /* @__PURE__ */ t.jsxs(
              "div",
              {
                className: "aio-media-bin-card",
                draggable: !0,
                onDragStart: (F) => {
                  F.dataTransfer?.setData(
                    "application/x-ovs-media",
                    JSON.stringify(u)
                  );
                },
                children: [
                  /* @__PURE__ */ t.jsx("span", { className: "aio-media-bin-name", children: T }),
                  /* @__PURE__ */ t.jsxs("span", { className: "aio-media-bin-dur", children: [
                    M,
                    "s"
                  ] }),
                  /* @__PURE__ */ t.jsx(
                    "button",
                    {
                      type: "button",
                      className: "btn btn-secondary btn-compact",
                      "data-testid": `media-bin-insert-${u.mediaAssetId}`,
                      onClick: () => on(u),
                      children: a === "zh-CN" ? "+ 插入" : "+ Insert"
                    }
                  )
                ]
              },
              u.mediaAssetId
            );
          }) })
        ] }),
        qt && /* @__PURE__ */ t.jsx("div", { className: "aio-empty-timeline-hint", "data-testid": "timeline-empty-hint", children: a === "zh-CN" ? "可从媒体库点击插入素材，或让 Bots 生成粗剪" : "Insert media from the Media Bin or let Bots build a rough cut" }),
        /* @__PURE__ */ t.jsx("div", { className: "aio-tracks-scroll", ref: Vt, children: /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "aio-tracks-inner",
            style: { width: ve > 1 ? `${Math.round(ve * 100)}%` : "100%" },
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
                      disabled: !ce,
                      onClick: () => ce?.(),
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
                      disabled: !z,
                      onClick: () => z?.(),
                      children: "+A"
                    }
                  )
                ] }),
                /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    ref: Re,
                    className: "aio-ruler-track",
                    "data-testid": "timeline-ruler",
                    role: "slider",
                    "aria-label": "时间码标尺",
                    "aria-valuemin": 0,
                    "aria-valuemax": St,
                    "aria-valuenow": l.value,
                    tabIndex: 0,
                    onPointerDown: Un,
                    children: [
                      Kt.map((u) => /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: `aio-ruler-tick ${u.isMajor ? "aio-ruler-tick-major" : ""}`,
                          style: { left: `${u.pct}%` },
                          children: u.isMajor && /* @__PURE__ */ t.jsx("span", { className: "aio-ruler-tick-label", children: u.label })
                        },
                        u.frame
                      )),
                      ze !== null && /* @__PURE__ */ t.jsx(
                        "div",
                        {
                          className: "aio-snap-guide-line",
                          "data-testid": "timeline-snap-guide",
                          style: {
                            left: `${Math.min(100, ze / Math.max(1, xe) * 100)}%`
                          }
                        }
                      ),
                      /* @__PURE__ */ t.jsx(
                        $o,
                        {
                          fallbackPlayhead: l,
                          subscribePlayhead: d,
                          getPlayhead: g,
                          displayTotalFrames: xe,
                          rulerRef: Re
                        }
                      )
                    ]
                  }
                )
              ] }),
              i.map((u) => {
                const T = Qt.get(u.id), M = T?.anchor ?? `track:${u.id}`, F = T?.shortLabel ?? u.name, J = lt(M), ee = Qe !== null && Qe.kind === "move" && Qe.targetTrackId === u.id && Qe.sourceTrackId !== u.id, B = f?.[u.id];
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: `aio-track-row ${u.locked ? "aio-track-locked" : ""} ${ee ? "aio-track-drop-target" : ""} ${B !== void 0 ? "ovs-choreo-enter" : ""}`,
                    "data-testid": `track-row-${u.id}`,
                    "data-track-id": u.id,
                    "data-track-kind": u.kind,
                    "data-track-locked": u.locked ? "true" : "false",
                    "data-ovs-target": M,
                    "data-ovs-choreo-entering": B !== void 0 ? "true" : void 0,
                    style: J || B !== void 0 ? {
                      ...J ? {
                        boxShadow: `inset 0 0 0 1.5px ${J.colorHex}`,
                        background: `${J.colorHex}12`
                      } : {},
                      ...B !== void 0 ? { "--stagger-index": B } : {}
                    } : void 0,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-track-header", children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-title-row", children: [
                          /* @__PURE__ */ t.jsx("span", { className: "aio-track-name", children: F }),
                          J && /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: "aio-track-bot-badge",
                              "data-testid": `track-bot-highlight-${M}`,
                              style: { background: J.colorHex },
                              children: J.displayNameZh.split(" ")[0]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ t.jsxs("div", { className: "aio-track-btns", children: [
                          u.kind === "subtitle" && R && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "aio-sub-add-btn",
                              "data-testid": "timeline-add-subtitle-btn",
                              title: "在当前播放头插入字幕",
                              onClick: () => Mt(u),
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
                              onClick: () => S?.(u.id),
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
                              onClick: () => O(u.id),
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
                              onClick: () => E(u.id),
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
                          onDragOver: (D) => D.preventDefault(),
                          onDrop: (D) => Tn(D, u),
                          onMouseLeave: () => {
                            Ke?.trackId === u.id && Je(null);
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
                            en.filter((D) => D.isDownbeat).map((D) => {
                              const Y = Math.min(
                                100,
                                D.frame / Math.max(1, xe) * 100
                              );
                              return /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: "aio-beat-line",
                                  style: { left: `${Y}%` },
                                  "aria-hidden": "true"
                                },
                                `${u.id}-${D.id}`
                              );
                            }),
                            ze !== null && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-snap-guide-line",
                                style: {
                                  left: `${Math.min(100, ze / Math.max(1, xe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            Ke && Ke.trackId === u.id && /* @__PURE__ */ t.jsx(
                              "div",
                              {
                                className: "aio-blade-guide",
                                "data-testid": "timeline-blade-guide",
                                style: {
                                  left: `${Math.min(100, Ke.frame / Math.max(1, xe) * 100)}%`
                                },
                                "aria-hidden": "true"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              _o,
                              {
                                fallbackPlayhead: l,
                                subscribePlayhead: d,
                                getPlayhead: g,
                                displayTotalFrames: xe
                              }
                            ),
                            u.kind === "subtitle" ? u.clips.flatMap(
                              (D) => D.subtitleCues.map((Y) => {
                                const ne = Y.range.startTime.value, _e = Math.max(1, Y.range.duration.value), st = ne / Math.max(1, xe) * 100, rt = Math.max(
                                  8,
                                  _e / Math.max(1, xe) * 100
                                ), Pe = Fe !== null && Fe.cueId === Y.id, je = f?.[Y.id], Ue = `clip:${Y.id}`, Te = lt(Ue);
                                return /* @__PURE__ */ t.jsx(
                                  "div",
                                  {
                                    className: `timeline-clip clip-subtitle aio-subtitle-cue-block ${Pe ? "aio-subtitle-editing" : ""} ${je !== void 0 ? "ovs-choreo-enter" : ""}`,
                                    "data-testid": `subtitle-cue-${Y.id}`,
                                    "data-ovs-target": Ue,
                                    "data-ovs-choreo-entering": je !== void 0 ? "true" : void 0,
                                    style: {
                                      left: `${st}%`,
                                      width: `${rt}%`,
                                      opacity: u.muted ? 0.45 : 1,
                                      ...Te ? {
                                        borderColor: Te.colorHex,
                                        boxShadow: `0 0 0 1.5px ${Te.colorHex}`
                                      } : {},
                                      ...je !== void 0 ? { "--stagger-index": je } : {}
                                    },
                                    onClick: () => H(D.id),
                                    onDoubleClick: (A) => {
                                      if (A.stopPropagation(), be(u)) return;
                                      ot.current.open();
                                      const X = {
                                        trackId: u.id,
                                        clipId: D.id,
                                        cueId: Y.id,
                                        text: Y.text,
                                        startFrame: ne,
                                        endFrame: ne + _e
                                      };
                                      tt.current = X, kt(X);
                                    },
                                    children: Pe ? /* @__PURE__ */ t.jsxs(
                                      "div",
                                      {
                                        className: "aio-subtitle-inline-editor",
                                        "data-testid": "subtitle-inline-editor",
                                        onClick: (A) => A.stopPropagation(),
                                        onPointerDown: (A) => A.stopPropagation(),
                                        onBlur: (A) => {
                                          const X = A.relatedTarget, Se = !!(X && A.currentTarget.contains(X));
                                          ot.current.handleBlur(
                                            Se,
                                            ct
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
                                              value: Fe.text,
                                              onChange: (A) => {
                                                const X = A.target.value;
                                                kt((Se) => {
                                                  const Ve = Se ? { ...Se, text: X } : null;
                                                  return tt.current = Ve, Ve;
                                                });
                                              },
                                              onKeyDown: (A) => {
                                                (A.key === "Enter" || A.key === "Escape") && (A.preventDefault(), ot.current.handleKeyDown(
                                                  A.key,
                                                  ct,
                                                  Q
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
                                              value: Fe.startFrame,
                                              onChange: (A) => {
                                                const X = Number(A.target.value);
                                                kt((Se) => {
                                                  const Ve = Se ? { ...Se, startFrame: X } : null;
                                                  return tt.current = Ve, Ve;
                                                });
                                              },
                                              onKeyDown: (A) => {
                                                (A.key === "Enter" || A.key === "Escape") && (A.preventDefault(), ot.current.handleKeyDown(
                                                  A.key,
                                                  ct,
                                                  Q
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
                                              value: Fe.endFrame,
                                              onChange: (A) => {
                                                const X = Number(A.target.value);
                                                kt((Se) => {
                                                  const Ve = Se ? { ...Se, endFrame: X } : null;
                                                  return tt.current = Ve, Ve;
                                                });
                                              },
                                              onKeyDown: (A) => {
                                                (A.key === "Enter" || A.key === "Escape") && (A.preventDefault(), ot.current.handleKeyDown(
                                                  A.key,
                                                  ct,
                                                  Q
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
                                                ot.current.handleExplicitSave(
                                                  ct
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
                                        children: Y.text
                                      }
                                    )
                                  },
                                  Y.id
                                );
                              })
                            ) : u.clips.map((D) => {
                              const Y = Qe?.clipId === D.id, ne = Y ? Qe.currentStartFrame : D.timelineStart.value, _e = Y ? Qe.currentDurationFrames : Math.max(1, mn(D, me)), st = ne / Math.max(1, xe) * 100, rt = Math.max(
                                4,
                                _e / Math.max(1, xe) * 100
                              ), Pe = D.id === p, je = `clip:${D.id}`, Ue = lt(je), Te = f?.[D.id];
                              return /* @__PURE__ */ t.jsxs(
                                "div",
                                {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-selected": Pe,
                                  "data-testid": `timeline-clip-${D.id}`,
                                  "data-clip-start-frame": ne,
                                  "data-clip-duration-frames": _e,
                                  "data-ovs-target": je,
                                  "data-ovs-choreo-entering": Te !== void 0 ? "true" : void 0,
                                  className: `timeline-clip ${Io(u.kind)} ${Pe ? "clip-selected" : ""} ${Y ? "clip-dragging" : ""} ${Te !== void 0 ? "ovs-choreo-enter" : ""}`,
                                  style: {
                                    left: `${st}%`,
                                    width: `${rt}%`,
                                    opacity: u.muted ? 0.45 : 1,
                                    ...Ue ? {
                                      borderColor: Ue.colorHex,
                                      boxShadow: `0 0 0 1.5px ${Ue.colorHex}`
                                    } : {},
                                    ...Te !== void 0 ? { "--stagger-index": Te } : {}
                                  },
                                  onPointerDown: (A) => Ot(A, "move", u, D),
                                  onMouseMove: (A) => {
                                    if (U !== "blade" || u.locked) return;
                                    const X = jn(A, D);
                                    Je({
                                      trackId: u.id,
                                      clipId: D.id,
                                      frame: X
                                    });
                                  },
                                  onClick: (A) => vt(A, u, D),
                                  onKeyDown: (A) => {
                                    (A.key === "Enter" || A.key === " ") && (A.preventDefault(), H(D.id));
                                  },
                                  children: [
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-in",
                                        "data-testid": `clip-trim-in-${D.id}`,
                                        title: "拖动左边缘调整入点",
                                        onPointerDown: (A) => Ot(A, "trim-in", u, D)
                                      }
                                    ),
                                    D.transitionIn && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-in",
                                        "data-testid": `clip-transition-in-badge-${D.id}`,
                                        title: `入场转场 · ${D.transitionIn.presetId} (${D.transitionIn.durationSec.toFixed(1)}s)`,
                                        children: [
                                          "◐ ",
                                          D.transitionIn.durationSec.toFixed(1),
                                          "s"
                                        ]
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsxs("div", { className: "clip-title-row", children: [
                                      /* @__PURE__ */ t.jsx("span", { className: "clip-name", children: D.name }),
                                      D.mathExplainer && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-math-badge",
                                          "data-testid": `clip-math-explainer-badge-${D.id}`,
                                          title: `公式与架构动效 · ${D.mathExplainer.templateId}`,
                                          children: "∑"
                                        }
                                      ),
                                      D.motion3D && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-3d-badge",
                                          "data-testid": `clip-3d-badge-${D.id}`,
                                          title: `3D 动效 · ${D.motion3D.presetId}`,
                                          children: "3D"
                                        }
                                      ),
                                      !!D.metadata?.programmaticMotion && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-phaseb-badge aio-clip-mc-badge",
                                          "data-testid": `clip-programmatic-badge-${D.id}`,
                                          title: "编程动效 (Motion Canvas)",
                                          children: "MC"
                                        }
                                      ),
                                      Ue && /* @__PURE__ */ t.jsx(
                                        "span",
                                        {
                                          className: "aio-clip-bot-pill",
                                          "data-testid": `clip-bot-highlight-${D.id}`,
                                          style: { background: Ue.colorHex },
                                          children: Ue.displayNameZh
                                        }
                                      )
                                    ] }),
                                    u.kind === "audio" && Ce(D),
                                    D.transitionOut && /* @__PURE__ */ t.jsxs(
                                      "span",
                                      {
                                        className: "aio-clip-transition-badge aio-clip-transition-out",
                                        "data-testid": `clip-transition-out-badge-${D.id}`,
                                        title: `出场转场 · ${D.transitionOut.presetId} (${D.transitionOut.durationSec.toFixed(1)}s)`,
                                        children: [
                                          D.transitionOut.durationSec.toFixed(1),
                                          "s ◑"
                                        ]
                                      }
                                    ),
                                    Y && /* @__PURE__ */ t.jsx(
                                      "span",
                                      {
                                        className: "aio-drag-delta-badge",
                                        "data-testid": "timeline-drag-delta-badge",
                                        children: To(Qe.deltaFrames, me)
                                      }
                                    ),
                                    /* @__PURE__ */ t.jsx(
                                      "div",
                                      {
                                        className: "timeline-trim-handle timeline-trim-handle-out",
                                        "data-testid": `clip-trim-out-${D.id}`,
                                        title: "拖动右边缘调整出点",
                                        onPointerDown: (A) => Ot(A, "trim-out", u, D)
                                      }
                                    )
                                  ]
                                },
                                D.id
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
}), Do = [0.5, 1, 1.5];
function Fo({
  locale: e,
  request: n,
  ceilingUsd: s,
  onChangeCeilingUsd: a
}) {
  const r = e === "zh-CN", i = n.recommendedCeilingUsd || 0.5, l = Number.isFinite(s) && s > 0 ? s : i, [d, g] = c.useState(() => l.toFixed(2)), [p, m] = c.useState(!1);
  return c.useEffect(() => {
    p || g(l.toFixed(2));
  }, [l, p]), /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "needs-me-plan-table provider-budget-card",
      "data-testid": "provider-budget-approval-card",
      children: [
        /* @__PURE__ */ t.jsxs("div", { className: "needs-me-plan-totals", children: [
          /* @__PURE__ */ t.jsxs("span", { "data-testid": "provider-budget-model-id", children: [
            r ? "目标模型：" : "Model: ",
            /* @__PURE__ */ t.jsx("strong", { children: n.modelId })
          ] }),
          /* @__PURE__ */ t.jsx("span", { className: "needs-route-pill needs-route-paid", "data-testid": "provider-budget-modality", children: n.modality })
        ] }),
        /* @__PURE__ */ t.jsx("div", { className: "provider-budget-price-row", children: n.pricingUnknown ? /* @__PURE__ */ t.jsx(
          "span",
          {
            className: "needs-route-pill needs-route-warn",
            "data-testid": "provider-pricing-unknown-warning",
            children: r ? "暂无官方实时单价" : "Official live pricing unavailable"
          }
        ) : /* @__PURE__ */ t.jsxs("span", { className: "provider-budget-estimate", "data-testid": "provider-budget-estimate", children: [
          r ? "预估单次花费：" : "Estimated cost: ",
          /* @__PURE__ */ t.jsxs("strong", { children: [
            "$",
            (n.estimatedCostUsd ?? 0).toFixed(2)
          ] })
        ] }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "provider-budget-ceiling-row", children: [
          /* @__PURE__ */ t.jsxs("label", { className: "provider-budget-ceiling-label", children: [
            /* @__PURE__ */ t.jsx("span", { children: r ? "单次预算上限 (USD)：" : "Per-call ceiling (USD):" }),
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
                  Number.isFinite(v) && v > 0 && a(v);
                },
                onBlur: () => {
                  m(!1);
                  const h = Number.parseFloat(d);
                  if (Number.isFinite(h) && h > 0) {
                    const f = Math.min(1e3, Math.max(0.01, h));
                    a(f), g(f.toFixed(2));
                  } else
                    g(l.toFixed(2));
                }
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "provider-budget-presets", children: Do.map((h) => {
            const f = Math.abs(l - h) < 1e-3, v = Math.abs(h - i) < 1e-3;
            return /* @__PURE__ */ t.jsxs(
              "button",
              {
                type: "button",
                className: `btn btn-compact ${f ? "btn-primary" : "btn-secondary"}`,
                "data-testid": `provider-budget-preset-${h.toFixed(2)}`,
                onClick: () => {
                  m(!1), g(h.toFixed(2)), a(h);
                },
                children: [
                  "$",
                  h.toFixed(2),
                  v ? r ? "（推荐）" : " (Rec)" : ""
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
const Ao = {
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
function Po(e, n) {
  return n ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.cacheHit || e.routeTier === "cached_reuse" ? { label: "CACHED $0.00", cls: "needs-route-cached" } : e.routeTier === "local_zero_cost" ? { label: "LOCAL $0.00", cls: "needs-route-local" } : e.offlineUnavailable ? { label: "离线不可用", cls: "needs-route-warn" } : e.priceUnknown ? { label: "外部按量计费（单价未知）", cls: "needs-route-warn" } : {
    label: `RE-RUN $${e.estimatedCostUsd.toFixed(2)}`,
    cls: "needs-route-paid"
  };
}
function Lo({
  locale: e,
  card: n,
  activePlan: s,
  conflictSession: a,
  autoApprovePolicy: r,
  conflictAuditLog: i,
  rolledBackAuditIds: l = [],
  activeCompareCandidateId: d,
  errorMessage: g,
  actionPending: p = !1,
  onSelectOption: m,
  onFreeformReply: h,
  onToggleSplitComparePatch: f,
  onToggleAutoApprovePolicy: v,
  onRollbackConflictAudit: y
}) {
  const [k, L] = c.useState(""), [H, C] = c.useState({}), [Z, _] = c.useState(
    n.providerBudgetRequest?.recommendedCeilingUsd ?? 0.5
  ), I = c.useRef(!0), N = c.useRef(!1), [j, W] = c.useState(!1);
  c.useEffect(() => (I.current = !0, () => {
    I.current = !1;
  }), []);
  const q = Ao[n.triggerKind], S = r ?? Kr, O = [...n.options].sort((w, ae) => w.recommended && !ae.recommended ? -1 : !w.recommended && ae.recommended ? 1 : 0), E = s ? Math.round(
    s.steps.reduce((w, ae) => {
      const K = H[ae.stepId], te = K?.enabledByUser ?? ae.enabledByUser, de = !!K?.downgradeToLocal;
      return !te || de || ae.routeTier !== "external_paid_hero" ? w : w + ae.estimatedCostUsd;
    }, 0) * 100
  ) / 100 : null, ce = (w) => {
    w.preventDefault();
    const ae = k.trim();
    ae && (h(n, ae), L(""));
  }, z = a?.candidates[0] ?? null, V = Ca(n.pausedNodeId), R = new Set(l), G = (i ?? []).filter(
    (w) => !R.has(w.auditId)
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
          /* @__PURE__ */ t.jsx("span", { className: "needs-me-paused-pill", title: "仅暂停当前节点，其余轨道仍可自由编辑", children: e === "zh-CN" ? `暂停节点：${V}` : `Paused: ${V}` })
        ] }),
        /* @__PURE__ */ t.jsx("p", { className: "needs-me-summary", "data-testid": "needs-me-context-summary", children: n.contextSummaryZh }),
        !n.providerBudgetRequest && n.triggerKind === "pre_generation_cost_approval" && s && /* @__PURE__ */ t.jsxs(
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
                    (E ?? s.totalEstimatedCostUsd).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "needs-me-saved-pill", children: [
                  "缓存与本地已省 $",
                  s.savedByCacheAndLocalUsd.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ t.jsx("ul", { className: "needs-me-step-list", children: s.steps.map((w) => {
                const ae = H[w.stepId], K = ae?.enabledByUser ?? w.enabledByUser, te = !!ae?.downgradeToLocal, de = Po(w, te);
                return /* @__PURE__ */ t.jsxs(
                  "li",
                  {
                    className: `needs-me-step-row ${K ? "" : "needs-me-step-muted"}`,
                    "data-testid": `plan-step-${w.stepId}`,
                    "data-route-tier": te ? "local_zero_cost" : w.routeTier,
                    children: [
                      /* @__PURE__ */ t.jsxs("label", { className: "needs-me-step-check", children: [
                        /* @__PURE__ */ t.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K,
                            onChange: (ie) => C((Ne) => ({
                              ...Ne,
                              [w.stepId]: {
                                ...Ne[w.stepId],
                                enabledByUser: ie.target.checked
                              }
                            }))
                          }
                        ),
                        /* @__PURE__ */ t.jsx("span", { className: "needs-me-step-label", children: w.labelZh })
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "needs-me-step-right", children: [
                        /* @__PURE__ */ t.jsx("span", { className: `needs-route-pill ${de.cls}`, children: de.label }),
                        w.routeTier === "external_paid_hero" && !te && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "needs-mini-link",
                            "data-testid": `step-downgrade-${w.stepId}`,
                            onClick: () => C((ie) => ({
                              ...ie,
                              [w.stepId]: {
                                ...ie[w.stepId],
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
          Fo,
          {
            locale: e,
            request: n.providerBudgetRequest,
            ceilingUsd: Z,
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
        n.triggerKind === "multi_bot_conflict_decision" && a && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "needs-me-conflict-box",
            "data-testid": "needs-me-conflict-breakdown",
            children: [
              a.cascadingConflict && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-cascade-pill", "data-testid": "conflict-cascading-badge", children: [
                "已合并级联冲突（共 ",
                a.sourcePatches.length,
                " 份 Bot 提案，0 丢失）"
              ] }),
              a.status === "all_fail_qc" && a.failingQcItemsZh && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-fail-qc", "data-testid": "conflict-all-fail-qc", children: [
                /* @__PURE__ */ t.jsx("strong", { children: "全部候选未通过质检红线（已拒绝自动合入）：" }),
                /* @__PURE__ */ t.jsx("ul", { children: a.failingQcItemsZh.map((w) => /* @__PURE__ */ t.jsx("li", { children: w }, w)) })
              ] }),
              z && a.status !== "all_fail_qc" && /* @__PURE__ */ t.jsxs("div", { className: "needs-me-top-score", children: [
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
              /* @__PURE__ */ t.jsx("div", { className: "needs-me-candidates-list", children: a.candidates.map((w, ae) => /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "needs-me-candidate-row",
                  "data-testid": `conflict-candidate-${w.origin}`,
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "needs-me-cand-title", children: [
                      "#",
                      ae + 1,
                      " ",
                      w.origin === "hybrid_merged" ? "融合最优" : w.authorBotIds.map((K) => Ca(K)).join(" + "),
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
                        checked: S.mode === "authorized_bot_auto",
                        onChange: (w) => v(w.target.checked)
                      }
                    ),
                    /* @__PURE__ */ t.jsxs("span", { children: [
                      "允许授权仲裁自动合入（当前：",
                      S.mode === "authorized_bot_auto" ? `开启 · >=${S.minOutcomeScore}分且领先+${S.minLeadMargin}` : "关闭 · 人工审批默认",
                      "）"
                    ] })
                  ] })
                }
              ),
              G.length > 0 && y && /* @__PURE__ */ t.jsx("div", { className: "needs-me-audit-mini", children: G.slice(-2).map((w, ae) => /* @__PURE__ */ t.jsxs("div", { className: "needs-me-audit-row", children: [
                /* @__PURE__ */ t.jsxs("span", { children: [
                  "仲裁记录 #",
                  ae + 1,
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
        /* @__PURE__ */ t.jsx("div", { className: "needs-me-options", children: O.map((w) => {
          const ae = n.providerBudgetRequest, te = !!ae && w.actionType === "approve_plan" ? ae?.pricingUnknown ? `允许并预留 $${Z.toFixed(2)} 上限${w.recommended ? "（推荐）" : ""}` : Math.abs(Z - (ae?.recommendedCeilingUsd ?? 0)) < 1e-3 ? w.labelZh : `确认生成（上限 $${Z.toFixed(2)}）${w.recommended ? "（推荐）" : ""}` : w.labelZh;
          return /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `btn btn-compact ${w.recommended ? "btn-primary" : "btn-secondary"}`,
              "data-testid": `needs-me-option-${w.optionId}`,
              "data-action-type": w.actionType,
              disabled: !!(p || j),
              "aria-busy": !!(p || j),
              onClick: () => {
                if (p || N.current) return;
                const de = n.providerBudgetRequest && w.actionType === "approve_plan" ? {
                  ...w,
                  payload: {
                    ...w.payload,
                    maxBudgetCeilingUsd: Z
                  }
                } : w;
                N.current = !0;
                const ie = m(
                  n,
                  de,
                  H
                );
                ie && typeof ie.then == "function" ? (W(!0), ie.finally(() => {
                  N.current = !1, I.current && W(!1);
                }).catch(() => {
                })) : N.current = !1;
              },
              children: te
            },
            w.optionId
          );
        }) }),
        n.allowFreeformReply && /* @__PURE__ */ t.jsxs("form", { className: "needs-me-reply-form", onSubmit: ce, children: [
          /* @__PURE__ */ t.jsx(
            "input",
            {
              type: "text",
              className: "aio-chat-input",
              "data-testid": `needs-me-freeform-${n.decisionId}`,
              placeholder: "输入中文指令，如：只跑本地免费通道",
              value: k,
              onChange: (w) => L(w.target.value)
            }
          ),
          /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-secondary btn-compact", children: "回复" })
        ] })
      ]
    }
  );
}
function Bo(e) {
  const n = e.replace(/[\s\u0000-\u001f\u007f]/gu, "");
  if (!(!/^(?:https?:\/\/[^/]|mailto:[^/])/i.test(n) || n !== e || e.includes("\\")))
    try {
      return new URL(e).href;
    } catch {
      return;
    }
}
function Hn(e, n = 0) {
  if (n >= 4 || !/[\\`*\[]/.test(e)) return [e];
  const s = new Uint8Array(e.length), a = new Int32Array(e.length), r = [];
  for (let m = 0; m < e.length; m++)
    e[m] === "\\" && /[\\`*_[\]()]/.test(e[m + 1] ?? "") ? s[++m] = 1 : e[m] === "(" ? r.push(m) : e[m] === ")" && r.length && (a[r.pop()] = m);
  const i = new Int32Array(e.length + 1), l = new Int32Array(e.length + 1), d = new Int32Array(e.length + 1);
  for (let m = e.length - 1; m >= 0; m--)
    i[m] = e[m] === "`" ? m : i[m + 1], l[m] = !s[m] && e[m] === "*" ? m : l[m + 1], d[m] = !s[m] && e[m] === "]" ? m : d[m + 1];
  const g = [];
  let p = 0;
  for (let m = 0; m < e.length; m++) {
    let h, f;
    if (s[m + 1])
      f = m + 1, h = e[f];
    else if (e[m] === "`" && i[m + 1] > m + 1)
      f = i[m + 1], h = /* @__PURE__ */ t.jsx("code", { children: e.slice(m + 1, f) }, m);
    else if (e[m] === "[") {
      const v = d[m + 1];
      if (v <= m + 1 || e[v + 1] !== "(" || (f = a[v + 1], f <= v + 2)) continue;
      const y = Bo(e.slice(v + 2, f)), k = Hn(e.slice(m + 1, v), n + 1);
      h = y ? /* @__PURE__ */ t.jsx("a", { href: y, target: "_blank", rel: "noopener noreferrer", children: k }, m) : /* @__PURE__ */ t.jsx(c.Fragment, { children: k }, m);
    } else if (e[m] === "*") {
      const v = e[m + 1] === "*", y = m + (v ? 2 : 1), k = l[y] ?? 0;
      if (k <= y || v && e[k + 1] !== "*") continue;
      const L = Hn(e.slice(y, k), n + 1);
      f = k + (v ? 1 : 0), h = v ? /* @__PURE__ */ t.jsx("strong", { children: L }, m) : /* @__PURE__ */ t.jsx("em", { children: L }, m);
    } else continue;
    g.push(e.slice(p, m), h), p = f + 1, m = f;
  }
  return g.push(e.slice(p)), g;
}
const wr = /^\s*```/, Sr = /^\s*(#{1,6})\s+(.+)$/, Va = /^\s*([-*]|(\d+)\.)\s+(.+)$/, ra = /^\s*>\s?/, Zs = (e) => wr.test(e) || Sr.test(e) || Va.test(e) || ra.test(e);
function qa(e) {
  const n = e.trim(), s = [];
  let a = 0;
  for (let r = 0; r < n.length; r++)
    n[r] === "\\" ? r++ : n[r] === "|" && (r > 0 && s.push(n.slice(a, r).trim()), a = r + 1);
  return a < n.length && s.push(n.slice(a).trim()), s;
}
function Oo(e, n) {
  if (!e.includes("|") || !n?.includes("-")) return;
  const s = qa(e), a = qa(n);
  if (!s.length || s.length !== a.length || !a.every((i) => /^:?-+:?$/.test(i))) return;
  const r = a.map((i) => i.endsWith(":") ? i.startsWith(":") ? "center" : "right" : i.startsWith(":") ? "left" : void 0);
  return { cells: s, align: r };
}
const Us = (e) => Hn(e.replace(/\\\\|\\\|/g, (n) => n === "\\|" ? "|" : n));
function Vs(e) {
  return e.map((n, s) => /* @__PURE__ */ t.jsxs(c.Fragment, { children: [
    s > 0 && /* @__PURE__ */ t.jsx("br", {}),
    Hn(n)
  ] }, s));
}
function zo({ text: e }) {
  const n = e.split(/\r\n?|\n/), s = [];
  let a = 0;
  for (; a < n.length; ) {
    const r = a, i = n[a++];
    if (!i.trim()) continue;
    const l = i.match(Sr), d = i.match(Va), g = Oo(i, n[a]);
    if (wr.test(i)) {
      const p = [];
      for (; a < n.length && !/^\s*```\s*$/.test(n[a]); ) p.push(n[a++]);
      a < n.length && a++, s.push(/* @__PURE__ */ t.jsx("pre", { children: /* @__PURE__ */ t.jsx("code", { children: p.join(`
`) }) }, r));
    } else if (l) {
      const p = l[1].length === 1 ? "h1" : l[1].length === 2 ? "h2" : "h3";
      s.push(/* @__PURE__ */ t.jsx(p, { children: Hn(l[2]) }, r));
    } else if (d) {
      const p = d[2] !== void 0, m = [d[3]];
      for (; ; ) {
        const f = n[a]?.match(Va);
        if (!f || p !== (f[2] !== void 0)) break;
        m.push(f[3]), a++;
      }
      const h = p ? "ol" : "ul";
      s.push(/* @__PURE__ */ t.jsx(h, { start: p ? Number(d[2]) : void 0, children: m.map((f, v) => /* @__PURE__ */ t.jsx("li", { children: Hn(f) }, v)) }, r));
    } else if (ra.test(i)) {
      const p = [i.replace(ra, "")];
      for (; a < n.length && ra.test(n[a]); ) p.push(n[a++].replace(ra, ""));
      s.push(/* @__PURE__ */ t.jsx("blockquote", { children: Vs(p) }, r));
    } else if (g) {
      a++;
      const p = [];
      for (; a < n.length && n[a].trim() && !Zs(n[a]); )
        p.push(qa(n[a++]));
      s.push(/* @__PURE__ */ t.jsx("div", { className: "ovs-chat-table-scroll", children: /* @__PURE__ */ t.jsxs("table", { children: [
        /* @__PURE__ */ t.jsx("thead", { children: /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((m, h) => /* @__PURE__ */ t.jsx("th", { scope: "col", style: { textAlign: g.align[h] }, children: Us(m) }, h)) }) }),
        /* @__PURE__ */ t.jsx("tbody", { children: p.map((m, h) => /* @__PURE__ */ t.jsx("tr", { children: g.cells.map((f, v) => /* @__PURE__ */ t.jsx("td", { style: { textAlign: g.align[v] }, children: Us(m[v] ?? "") }, v)) }, h)) })
      ] }) }, r));
    } else {
      const p = [i];
      for (; a < n.length && n[a].trim() && !Zs(n[a]); ) p.push(n[a++]);
      s.push(/* @__PURE__ */ t.jsx("p", { children: Vs(p) }, r));
    }
  }
  return /* @__PURE__ */ t.jsx("div", { className: "ovs-room-bubble-content ovs-chat-markdown", children: s });
}
function Ho({
  data: e,
  defaultScopeTag: n,
  onLoadContactSheetPreview: s,
  onSubmitTasteCorrection: a,
  onDirectExport: r
}) {
  const { report: i } = e, [l, d] = c.useState(!1), [g, p] = c.useState(!1), [m, h] = c.useState(
    e.contactSheetPreviewDataUrl
  ), [f, v] = c.useState(!1), [y, k] = c.useState(null), L = m ?? e.contactSheetPreviewDataUrl, H = async () => {
    const I = !l;
    if (d(I), k(null), I && !L && s && (e.videoPath || e.contactSheetPngPath)) {
      v(!0);
      try {
        const N = await s({
          videoPath: e.videoPath,
          contactSheetPngPath: e.contactSheetPngPath
        });
        N && N.startsWith("data:image/png;base64,") && h(N);
      } catch (N) {
        k(
          N instanceof Error ? N.message : "接触表预览加载失败。"
        );
      } finally {
        v(!1);
      }
    }
  }, C = i.gradeTier === "S" ? "ovs-tier-s" : i.gradeTier === "A" ? "ovs-tier-a" : i.gradeTier === "B" ? "ovs-tier-b" : "ovs-tier-reject", Z = i.purityHardGatePassed ? i.passedReleaseGate ? "已通过 85 分成片交付门禁" : `未达 85 分交付门禁（第 ${i.round + 1} 轮）` : "纯净度门禁否决（零缺陷未通过）", _ = e.contactSheetPngPath ? e.contactSheetPngPath.split(/[/\\]/).pop() : void 0;
  return /* @__PURE__ */ t.jsxs(
    "section",
    {
      className: "ovs-aesthetic-badge-card",
      "data-testid": "aesthetic-score-badge",
      "aria-label": `成片审美评分 ${i.totalScore} 分 ${i.gradeTier} 级`,
      children: [
        /* @__PURE__ */ t.jsxs("header", { className: "ovs-aesthetic-badge-head", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-score-cluster", children: [
            /* @__PURE__ */ t.jsx(
              "span",
              {
                className: `ovs-aesthetic-tier-pill ${C}`,
                "data-testid": "aesthetic-grade-tier",
                children: i.gradeTier
              }
            ),
            /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-total-score", "data-testid": "aesthetic-total-score", children: [
              i.totalScore,
              " / 100"
            ] }),
            /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-gate-label", children: Z })
          ] }),
          /* @__PURE__ */ t.jsxs("span", { className: "ovs-aesthetic-round-pill", children: [
            "Round ",
            i.round
          ] })
        ] }),
        i.summaryZh && /* @__PURE__ */ t.jsx("p", { className: "ovs-aesthetic-summary", children: i.summaryZh }),
        /* @__PURE__ */ t.jsx("div", { className: "ovs-aesthetic-dim-grid", children: Xr.map((I) => {
          const N = Gr[I], j = i.dimensions[I];
          return /* @__PURE__ */ t.jsxs(
            "div",
            {
              className: `ovs-aesthetic-dim-item ${j.passedFloor ? "ovs-aesthetic-dim-pass" : "ovs-aesthetic-dim-fail"}`,
              children: [
                /* @__PURE__ */ t.jsx("span", { className: "ovs-aesthetic-dim-name", children: N.labelZh }),
                /* @__PURE__ */ t.jsxs("strong", { className: "ovs-aesthetic-dim-val", children: [
                  j.earnedPoints,
                  "/",
                  j.maxPoints
                ] })
              ]
            },
            I
          );
        }) }),
        i.purityViolationReasonsZh.length > 0 && /* @__PURE__ */ t.jsx("ul", { className: "ovs-aesthetic-veto-list", role: "alert", children: i.purityViolationReasonsZh.map((I, N) => /* @__PURE__ */ t.jsx("li", { children: I }, N)) }),
        /* @__PURE__ */ t.jsxs("div", { className: "ovs-aesthetic-actions", children: [
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "toggle-contact-sheet-preview",
              "aria-expanded": l,
              onClick: () => void H(),
              children: l ? "收起接触表" : "查看接触表"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-secondary btn-compact",
              "data-testid": "open-taste-correction-btn",
              "aria-expanded": g,
              onClick: () => p((I) => !I),
              children: "✨ 品味纠偏并沉淀到团队经验"
            }
          ),
          /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: "btn btn-primary btn-compact",
              "data-testid": "aesthetic-direct-export-btn",
              onClick: () => r?.(i),
              children: "直接导出成片"
            }
          )
        ] }),
        l && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-contact-sheet-drawer",
            "data-testid": "contact-sheet-preview-drawer",
            children: [
              f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: "正在加载 12 宫格接触表预览…" }),
              y && /* @__PURE__ */ t.jsx("div", { className: "ovs-taste-error", role: "alert", children: y }),
              L ? /* @__PURE__ */ t.jsx(
                "img",
                {
                  className: "ovs-contact-sheet-img",
                  "data-testid": "contact-sheet-preview-img",
                  src: L,
                  alt: "12 宫格成片审美接触表"
                }
              ) : !f && /* @__PURE__ */ t.jsx("div", { className: "ovs-contact-sheet-status", children: _ ? `已生成本地 1920x1080 接触表（${_}），当前无内联缩略图数据。` : "暂无接触表图像数据。" })
            ]
          }
        ),
        a && /* @__PURE__ */ t.jsx(
          ui,
          {
            open: g,
            report: i,
            defaultScopeTag: e.scopeTag ?? n,
            onClose: () => p(!1),
            onSubmitTasteCorrection: a
          }
        )
      ]
    }
  );
}
function Wo({
  data: e,
  onStartShoot: n,
  onSwitchLook: s
}) {
  const a = e.lutLabel ?? e.lutId, r = [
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
        (a || r || e.budgetLabel) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-treatment-meta", children: [
          a && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-lut", children: [
            "影调：",
            a
          ] }),
          r && /* @__PURE__ */ t.jsxs("span", { className: "ovs-treatment-chip", "data-testid": "treatment-pacing", children: [
            "节奏：",
            r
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
          /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-beat-list", children: e.midBeats.map((i, l) => {
            const d = typeof i == "string" ? i : i.timecode ? `${i.timecode} · ${i.label}` : i.label;
            return /* @__PURE__ */ t.jsx("li", { children: d }, l);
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
              /* @__PURE__ */ t.jsx("ul", { className: "ovs-treatment-pref-list", children: e.activeSimPreferences.map((i, l) => /* @__PURE__ */ t.jsx("li", { children: i }, l)) })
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
              onClick: () => s?.(e),
              children: "换一套影调"
            }
          )
        ] })
      ]
    }
  );
}
function Zo(e) {
  return e.toolCalls.map((n) => ({
    stepId: n.callId,
    kind: "tool",
    label: n.toolName,
    toolName: n.toolName,
    state: n.status === "succeeded" ? "completed" : n.status === "running" ? "running" : n.status === "failed" ? "failed" : "info",
    detail: /^(running|completed|done|success|succeeded|failed|interrupted)$/i.test(n.outputSummary.trim()) ? void 0 : n.outputSummary.trim()
  }));
}
function Mr(e, n) {
  if (!(e === void 0 || n === void 0 || !Number.isFinite(e) || !Number.isFinite(n) || e < 0 || n < e))
    return Math.floor((n - e) / 1e3);
}
const Uo = c.memo(function({
  startedAtMs: n
}) {
  const [s, a] = c.useState(Date.now);
  c.useEffect(() => {
    a(Date.now());
    const i = setInterval(() => a(Date.now()), 1e3);
    return () => clearInterval(i);
  }, [n]);
  const r = Mr(n, Math.max(s, n));
  return r !== void 0 ? /* @__PURE__ */ t.jsx(t.Fragment, { children: ` · ${r}s` }) : null;
});
function Vo({ messageId: e, steps: n, live: s }) {
  const a = c.useRef(null);
  return c.useEffect(() => {
    s && a.current && (a.current.scrollTop = a.current.scrollHeight);
  }, [s, n]), /* @__PURE__ */ t.jsx("ul", { ref: a, className: "ovs-tool-calls-list", "data-testid": `turn-tool-calls-drawer-${e}`, children: n.map((r) => /* @__PURE__ */ t.jsxs("li", { className: "ovs-tool-call-row", children: [
    /* @__PURE__ */ t.jsx("span", { className: `ovs-step-icon ovs-step-${r.state ?? "info"}`, "aria-label": r.state === "running" ? "执行中" : r.state === "completed" ? "已完成" : r.state === "failed" ? "失败" : void 0, children: r.state === "completed" ? "✓" : r.state === "failed" ? "×" : r.state === "running" ? "" : "·" }),
    /* @__PURE__ */ t.jsxs("div", { children: [
      r.label,
      " ",
      r.toolName && r.toolName !== r.label && /* @__PURE__ */ t.jsx("code", { children: r.toolName }),
      r.detail && r.detail !== r.label && /* @__PURE__ */ t.jsx("div", { className: "ovs-tool-call-detail", children: r.detail })
    ] })
  ] }, r.stepId)) });
}
function qo(e, n) {
  const s = /* @__PURE__ */ new Map();
  for (const i of e)
    i.kind === "tool" && s.set(i.label, (s.get(i.label) ?? 0) + 1);
  const r = [Array.from(s, ([i, l]) => l > 1 ? `${i} ×${l}` : i).join("、"), n === void 0 ? "" : `耗时 ${n}s`].filter(Boolean).join(" · ");
  return `过程记录 · 共 ${e.length} 步${r ? `（${r}）` : ""}`;
}
const Ko = [
  "帮我规划一条产品宣传片脚本",
  "分析当前素材并给出剪辑方案",
  "设计片头标题与转场风格"
], qs = { working: "工作中", waiting: "等待确认", idle: "空闲", ready: "就绪", offline: "离线" }, Xo = {
  queued: "排队中",
  thinking: "思考中",
  working: "执行中",
  waiting: "等待确认",
  blocked: "已阻塞",
  done: "已完成",
  interrupted: "已中断"
};
function Go(e) {
  return Mn[e === "director-bot" || e === "visual-grade-bot" || e === "audio-beat-bot" || e === "edit-export-bot" ? e : "director-bot"];
}
function Yo(e) {
  return Number.isInteger(e) ? e.toFixed(0) : e.toFixed(2);
}
const jc = c.memo(function({
  locale: n,
  demoBusy: s,
  demoStatusMessage: a,
  pendingPatches: r,
  takeProposals: i,
  activeComparePatchId: l,
  activeCompareCandidateId: d = null,
  guardrailMessage: g,
  permissionMode: p = "ask_before_generating",
  budgetGuard: m = ti,
  costLedger: h = [],
  vaultRecords: f = [],
  onRefreshProviderBalance: v,
  activeExecutionPlan: y = null,
  pendingNeedsMeCards: k = [],
  conflictSessions: L = [],
  autoApprovePolicy: H,
  conflictAuditLog: C = [],
  rolledBackAuditIds: Z = [],
  initialCostLedgerOpen: _ = !1,
  roomTitle: I = null,
  roomMode: N = "local_builtin_studio",
  orcaGroupTitle: j,
  orcaConnected: W = !1,
  discoveredBots: q,
  defaultResponderBotId: S = "director-bot",
  roomMessages: O = [],
  harnessManifest: E,
  continueInOrcaNote: ce = null,
  orcaDispatchFeedback: z,
  projectName: V = "未命名工程",
  environments: R = [],
  activeEnvironmentId: G = "local",
  onSelectEnvironment: w,
  installedEngines: ae = [],
  loadingEngines: K = !1,
  engineModels: te = [],
  loadingModels: de = !1,
  selectedAgentId: ie = null,
  selectedModelId: Ne = null,
  selectedEffort: U = null,
  onSelectEngine: ge,
  onSelectModel: we,
  onSelectEffort: Yt,
  memberSessions: ve = [],
  activeSessionId: Zt = null,
  loadingSessions: hn = !1,
  onOpenSessionsPopover: pn,
  onSelectSession: Lt,
  onCreateNewSession: an,
  onRenameSession: Et,
  mentionOnlyMode: Ct = !1,
  onToggleMentionOnlyMode: Ut,
  onSteerNowMessage: Ke,
  onResolveRuntimeApproval: Je,
  onRecoverFailedMessage: ze,
  onOpenRoleSoulEditor: He,
  queuedFollowUps: Qe = [],
  nativeFollowUp: Rt = !1,
  canRetryOrcaReply: Fe,
  onRetryOrcaReply: kt,
  canUndoChatActions: Jt,
  onUndoChatActions: In,
  onAdoptChatActions: Wn,
  onConfirmChatMedia: fn,
  onConfirmAllChatMedia: Re,
  teamLiveStatus: Vt = [],
  initialTeamMenuOpen: sn = !1,
  initialMoreMenuOpen: fe = !1,
  initialMembersPopoverOpen: bn = !1,
  onSetDefaultResponderBotId: ht,
  onOpenManageBotsDrawer: wt,
  onOpenImportOrcaGroupWizard: et,
  onOpenCreateTeamTemplateWizard: tt,
  onRetryOrcaDispatch: ot,
  onPickAttachments: $e,
  onDropAttachments: pt,
  onSendRoomMessage: nt,
  onInterruptTurn: Ae,
  onQueueFollowUp: me,
  onRunFourBotDemo: St,
  onSendInstruction: xe,
  onAcceptPatch: Zn,
  onRetryPatch: qt,
  onRejectPatch: Qt,
  onToggleComparePatch: en,
  onPromoteTakeProposal: gn,
  onChangePermissionMode: at,
  onUpdateBudgetCap: Kt,
  onSelectNeedsMeOption: $t,
  onFreeformNeedsMeReply: Bt,
  onToggleSplitCompareCandidate: ft,
  onToggleAutoApprovePolicy: rn,
  onRollbackConflictAudit: bt,
  shotRoutingPreview: We = null,
  onOpenModelSettings: gt,
  virtualGroupRelayStatus: be = null,
  onStopTeamCollaboration: Xt,
  defaultAestheticScopeTag: Ze,
  onLoadContactSheetPreview: vn,
  onSubmitTasteCorrection: tn,
  onDirectExportFromAesthetic: Un,
  hostAdapter: Ot,
  onProviderNeedsMeCard: jn,
  onApproveUniversalProviderBudget: vt,
  onRejectUniversalProviderBudget: on,
  onUpsertNeedsMeCard: Tn,
  onDismissNeedsMeCard: ct,
  disableProviderNeedsMeSubscription: Q = !1,
  pendingNeedsMeDecisionIds: Mt,
  onResumeApprovedProviderTurn: En
}) {
  const xn = c.useRef(0);
  c.useEffect(() => {
    xn.current += 1, typeof window < "u" && (window.__OVS_CHAT_PANEL_RENDER_COUNT__ = xn.current);
  });
  const [It, lt] = c.useState(""), [Ce, u] = c.useState(sn), [T, M] = c.useState(fe), [F, J] = c.useState(
    bn
  ), [ee, B] = c.useState(_), [D, Y] = c.useState(!1), [ne, _e] = c.useState(!1), [st, rt] = c.useState(!1), [Pe, je] = c.useState(!1), [Ue, Te] = c.useState({}), [A, X] = c.useState([]), [Se, Ve] = c.useState(null), [_t, xt] = c.useState(!1), [it, Le] = c.useState(!1), [jt, Xe] = c.useState(!1), [zt, Dt] = c.useState(null), [Me, Ie] = c.useState(), [Be, Ft] = c.useState(-1), [yn, cn] = c.useState([]), Ht = c.useRef(), [Vn, da] = c.useState({}), [ua, qn] = c.useState([]), [ma, Rn] = c.useState(null), [Gt, ha] = c.useState({}), dt = c.useRef(/* @__PURE__ */ new Set()), [Sa, ln] = c.useState(() => /* @__PURE__ */ new Set()), b = c.useRef(Tn);
  b.current = Tn;
  const $ = Q ? void 0 : Ot?.onProviderNeedsMeCard ?? jn;
  c.useEffect(() => {
    if (!$) return;
    const o = $((x) => {
      if (b.current) {
        b.current(x);
        return;
      }
      qn((P) => {
        const oe = P.findIndex((pe) => pe.decisionId === x.decisionId);
        return oe >= 0 ? P.map((pe, ye) => ye === oe ? x : pe) : [...P, x];
      });
    });
    return () => {
      o?.();
    };
  }, [$]);
  const se = c.useMemo(() => {
    const o = /* @__PURE__ */ new Map();
    for (const x of k)
      o.set(x.decisionId, x);
    for (const x of ua)
      o.has(x.decisionId) || o.set(x.decisionId, x);
    return Array.from(o.values());
  }, [k, ua]), re = async (o, x, P) => {
    if (dt.current.has(o.decisionId))
      return;
    if (Rn(null), $t) {
      dt.current.add(o.decisionId), ln(new Set(dt.current));
      try {
        await $t(o, x, P);
      } finally {
        dt.current.delete(o.decisionId), ln(new Set(dt.current));
      }
      return;
    }
    if (!o.providerBudgetRequest) return;
    const oe = o.providerBudgetRequest;
    if (x.actionType === "cancel") {
      const pe = Ot?.rejectUniversalProviderBudget ?? on;
      dt.current.add(o.decisionId), ln(new Set(dt.current));
      try {
        pe && await Promise.resolve(pe({ decisionId: o.decisionId })).catch(
          () => {
          }
        );
      } finally {
        dt.current.delete(o.decisionId), ln(new Set(dt.current)), qn(
          (ye) => ye.filter((ut) => ut.decisionId !== o.decisionId)
        ), ct?.(o.decisionId);
      }
      return;
    }
    if (x.actionType === "approve_plan" || x.actionType === "raise_cap") {
      const pe = Ot?.approveUniversalProviderBudget ?? vt;
      if (!pe) {
        Rn(
          n === "zh-CN" ? "当前环境不支持外部模型预算授权，请检查宿主配置。" : "Universal provider budget approval is unavailable in this host."
        );
        return;
      }
      const ye = x.payload?.maxBudgetCeilingUsd, ut = typeof ye == "number" && Number.isFinite(ye) && ye > 0 ? ye : oe.recommendedCeilingUsd;
      dt.current.add(o.decisionId), ln(new Set(dt.current));
      try {
        const yt = await pe({
          projectId: oe.projectId,
          providerId: oe.providerId,
          modelId: oe.modelId,
          inputSha256: oe.inputSha256,
          maxBudgetCeilingUsd: ut,
          decisionId: o.decisionId
        });
        if (!yt.ok) {
          Rn(yt.messageZh);
          return;
        }
        qn((xa) => xa.filter((aa) => aa.decisionId !== o.decisionId)), ct?.(o.decisionId), En?.({
          card: o,
          approvalToken: yt.approvalToken,
          maxBudgetCeilingUsd: yt.maxBudgetCeilingUsd
        }), nt?.({
          content: `已批准 ${oe.modelId} 单次预算上限 $${yt.maxBudgetCeilingUsd.toFixed(2)}，请使用 approvalToken=${yt.approvalToken} 继续执行。`
        });
      } catch (yt) {
        Rn(
          yt instanceof Error ? yt.message : n === "zh-CN" ? "预算授权失败，请重试。" : "Budget approval failed."
        );
      } finally {
        dt.current.delete(o.decisionId), ln(new Set(dt.current));
      }
    }
  }, ue = c.useRef(null), Oe = c.useRef(null), qe = c.useRef(null), Ge = c.useRef(null), Ee = c.useRef(!0), At = c.useRef(0), De = c.useRef(null), nn = c.useRef(null), pa = Yr(h);
  c.useEffect(() => {
    const o = Ge.current;
    o && Ee.current && o.scrollTo({ top: o.scrollHeight, behavior: "smooth" });
  }, [O]), c.useEffect(() => {
    const o = Ge.current;
    if (!o || typeof ResizeObserver > "u") return;
    const x = new ResizeObserver(() => {
      Ee.current && (o.scrollTop = o.scrollHeight);
    });
    return x.observe(o), () => x.disconnect();
  }, []);
  const Kn = q?.filter((o) => o.origin === "orca_real_bot") ?? [], $n = N === "orca_linked_group" ? Kn.filter(vs) : [], _n = $n.length > 0 ? $n : Jr(S), as = Me?.query ?? "", ss = $n.filter(({ displayName: o }) => o.toLowerCase().includes(as)), rs = /* @__PURE__ */ new Set([...yn, ...[...O].reverse().flatMap((o) => o.senderType === "bot" ? [o.senderId] : o.mentions)]), is = [
    ...Qr.some((o) => o.includes(as)) ? [{ botId: "everyone", displayName: "everyone", paused: !1 }] : [],
    ...Array.from(rs).flatMap((o) => ss.filter(({ botId: x }) => x === o))
  ], os = ss.filter(({ botId: o }) => !rs.has(o)), Dn = [...is, ...os], Xn = !!(Me && Dn.length);
  c.useEffect(() => {
    if (Ht.current === void 0 || !De.current) return;
    const o = Ht.current;
    Ht.current = void 0, De.current.focus(), De.current.setSelectionRange(o, o);
  }, [It]);
  const Gn = $n.filter((o) => !o.paused).length, Fn = $n.length > 0 ? "orca_linked_group" : "local_builtin_studio", cs = Fn === "local_builtin_studio" && Kn.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-discovered-team-notice aio-muted-text", children: [
    "已发现 ",
    Kn.length,
    " 位真实 Orca 智能体（尚未绑定）",
    /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: et, children: "导入已有团队" })
  ] }), Yn = _n.find((o) => o.botId === S) ?? _n[0] ?? null, Jn = E ?? ei({
    roomMode: Fn,
    orcaConnected: W,
    linkedBotCount: Gn
  }), An = [...O].reverse().find(
    (o) => o.turnTrace && (o.turnTrace.state === "working" || o.turnTrace.state === "thinking" || o.turnTrace.state === "queued")
  ), Nn = () => {
    u(!1), M(!1), J(!1);
  }, Ye = () => {
    Ie(void 0), Le(!1), Xe(!1), B(!1), Y(!1), _e(!1), rt(!1), je(!1);
  }, ls = Ce || T || F || Xn || it || jt || ee || D || ne || st || Pe;
  c.useEffect(() => {
    if (!ls) return;
    const o = (P) => {
      P.key === "Escape" && (Nn(), Ye());
    }, x = (P) => {
      const oe = P.target;
      if (oe instanceof Node) {
        if (!ue.current?.contains(oe)) {
          Nn(), Ye();
          return;
        }
        Oe.current?.contains(oe) || Nn(), qe.current?.contains(oe) || Ye();
      }
    };
    return document.addEventListener("keydown", o), document.addEventListener("mousedown", x), () => {
      document.removeEventListener("keydown", o), document.removeEventListener("mousedown", x);
    };
  }, [ls]);
  const Rr = (o) => {
    o && (o.style.height = "auto", o.style.height = `${Math.min(120, Math.max(40, o.scrollHeight))}px`);
  }, Ma = (o, x) => {
    const P = o.slice(0, x), oe = /(?:^|[\s\p{P}])@([\p{L}\p{M}\p{N}_. -]*)$/u.exec(P), pe = oe?.[1]?.toLowerCase();
    if (pe === void 0 || pe.includes(" ") && !$n.some(({ displayName: yt }) => yt.toLowerCase().startsWith(pe))) {
      Ie(void 0);
      return;
    }
    const ye = x - (oe?.[1]?.length ?? 0) - 1, ut = o[ye - 1];
    if (ut && /[._%+@-]/.test(ut)) {
      Ie(void 0);
      return;
    }
    Me?.start === ye && Me.end === x && Me.query === pe || (Ie({ start: ye, end: x, query: pe }), Ft(-1), Xe(!1), B(!1));
  }, $r = (o, x) => {
    lt(o), o.startsWith("/") ? (Le(!0), Ie(void 0), Xe(!1), B(!1)) : (Le(!1), Ma(o, x));
  }, Ia = async (o) => {
    Ve(null);
    try {
      const x = await o();
      X((P) => [...new Map(
        [...P, ...x].map((oe) => [oe.filePath, oe])
      ).values()].slice(0, 16));
    } catch (x) {
      Ve(x instanceof Error ? x.message : String(x));
    }
  }, ds = (o) => Ia(
    async () => o.map((x) => ({
      attachmentId: `att_${crypto.randomUUID()}`,
      kind: ai(x.name),
      filePath: x.name,
      displayName: x.name,
      ...x.type ? { mimeType: x.type } : {},
      sizeBytes: x.size
    }))
  ), _r = (o) => {
    o.preventDefault(), xt(!1);
    const x = Array.from(o.dataTransfer.files);
    x.length && (pt ? Ia(() => pt(x)) : ds(x));
  }, fa = (o = "idle") => {
    const x = It.trim();
    if (!(!x && A.length === 0)) {
      if (o === "steer_now" && Ke) {
        Ke({
          content: x,
          ...A.length > 0 ? { attachments: A } : {},
          ...zt ? { selectedSkillId: zt } : {}
        }), lt(""), X([]), Dt(null), Ye(), De.current && (De.current.style.height = "auto");
        return;
      }
      if (o === "queue" && !Rt && me) {
        me(x), lt(""), Dt(null), De.current && (De.current.style.height = "auto");
        return;
      }
      nt ? nt({
        content: x,
        ...A.length > 0 ? { attachments: A } : {},
        ...zt ? { selectedSkillId: zt } : {}
      }) : xe(x), lt(""), X([]), Dt(null), Ye(), De.current && (De.current.style.height = "auto");
    }
  }, Dr = (o) => {
    o.preventDefault(), fa(An ? "queue" : "idle");
  }, Fr = (o) => {
    if (!o.nativeEvent.isComposing) {
      if (Xn) {
        if (o.key === "Escape") {
          o.preventDefault(), Ie(void 0);
          return;
        }
        if (o.key === "ArrowDown" || o.key === "ArrowUp") {
          o.preventDefault();
          const x = Dn.length, P = Be < 0 ? o.key === "ArrowDown" ? 0 : x - 1 : (Be + (o.key === "ArrowDown" ? 1 : -1) + x) % x;
          Ft(P), document.getElementById(`mention-option-${Dn[P]?.botId}`)?.scrollIntoView({ block: "nearest" });
          return;
        }
        if (o.key === "Enter" && !o.shiftKey || o.key === "Tab") {
          o.preventDefault();
          const x = Dn[Math.max(Be, 0)];
          x && us(x);
          return;
        }
      }
      o.key === "Enter" && !o.shiftKey && !o.nativeEvent.isComposing && (o.preventDefault(), fa(An ? "queue" : "idle"));
    }
  }, us = (o) => {
    if (!Me) return;
    const x = `@${o.displayName} `, P = It.slice(Me.end).replace(/^ +/, "");
    Ht.current = Me.start + x.length, lt(It.slice(0, Me.start) + x + P), o.botId !== "everyone" && cn((oe) => [o.botId, ...oe.filter((pe) => pe !== o.botId)]), Ie(void 0);
  }, Ar = (o) => {
    da((x) => ({
      ...x,
      [o]: !x[o]
    }));
  }, dn = Yn ? Yn.displayName : "分镜导演", ja = ae.find((o) => o.agentId === ie) ?? ae.find((o) => o.isDefault) ?? ae[0] ?? null, Cn = te.find((o) => o.modelId === Ne) ?? te.find((o) => o.isDefault) ?? te[0] ?? null, Pr = R.find((o) => o.id === G) ?? R[0] ?? { label: "本机" }, ba = ve.find((o) => o.sessionId === Zt) ?? null, ga = W && ae.length > 0, ms = ga ? [
    ja?.displayName ?? ja?.agentId,
    Cn?.label ?? Cn?.modelId,
    Cn && Cn.effortsKnown !== !1 && Cn.efforts.length > 0 ? U ?? Cn.defaultEffort ?? void 0 : void 0
  ].filter(Boolean).join(" · ") : "离线内置引擎（未连接 Orca）", hs = new Map(Vt.map((o) => [o.botId, o])), Lr = Vt.filter(({ state: o }) => o === "working").length, Qn = Jn.mcpServers[0], Ta = I?.trim() || (n === "zh-CN" ? "Orca 协作群聊" : "Orca Group Room"), ea = Fn === "orca_linked_group" ? `${Gn} 位真实 Bot 已连接 · ${Lr} 位工作中 · 默认负责人：${dn}` : `本地协作模式 · 默认负责人：${dn}（连接 Orca 后可切换真实团队）`, Br = new Set(Z), ta = [...C].reverse().find((o) => !Br.has(o.auditId)), Or = r.length > 0 || i.length > 0, ps = O.length > 0 || se.length > 0 || !!(We && We.length > 0) || !!(ta && bt), va = m.projectCostCapUsd <= 0 || m.runCostCapUsd <= 0, na = va ? n === "zh-CN" ? "$0 纯本地" : "$0 Local" : `$${pa.toFixed(2)}/$${Yo(
    m.projectCostCapUsd
  )}`;
  return /* @__PURE__ */ t.jsxs(
    "aside",
    {
      ref: ue,
      className: "aio-left-hub ovs-chat-hub",
      "data-testid": "zone-bots-team-hub",
      "data-room-mode": Fn,
      children: [
        /* @__PURE__ */ t.jsxs(
          "header",
          {
            ref: Oe,
            className: "ovs-chat-header",
            "data-testid": "room-chat-header",
            children: [
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-left", children: [
                /* @__PURE__ */ t.jsx(
                  "span",
                  {
                    className: `aio-status-dot ${Gn > 0 && W ? "dot-ok" : "dot-muted"}`,
                    "data-testid": "room-status-dot",
                    "data-online-dot": Gn > 0 && W ? "green" : "muted",
                    title: j ? `${j} · ${ea}` : ea,
                    "aria-label": j ? `${j} · ${ea}` : ea
                  }
                ),
                /* @__PURE__ */ t.jsx("h2", { className: "ovs-chat-header-title", "data-orca-group": j ? !0 : void 0, title: j ?? Ta, children: j ? `Orca Group · ${j}` : Ta }),
                /* @__PURE__ */ t.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "ovs-header-member-pill",
                    "data-testid": "room-members-popover-btn",
                    "aria-expanded": F,
                    "aria-haspopup": "dialog",
                    title: `查看成员并切换默认负责人（当前：${dn}）`,
                    onClick: () => {
                      const o = !F;
                      Nn(), J(o);
                    },
                    children: [
                      Fn === "local_builtin_studio" ? "内置预览 · " : "",
                      _n.length,
                      " 人"
                    ]
                  }
                ),
                se.length > 0 && /* @__PURE__ */ t.jsxs(
                  "span",
                  {
                    className: "aio-needs-me-pill",
                    "data-testid": "needs-me-counter-pill",
                    children: [
                      "Needs Me ",
                      se.length
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-header-right", children: [
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ${Ce ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-team-menu-btn",
                    "aria-expanded": Ce,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !Ce;
                      Nn(), u(o);
                    },
                    children: "团队 ▾"
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: `ovs-header-icon-btn ovs-header-more-btn ${T ? "ovs-header-icon-btn-active" : ""}`,
                    "data-testid": "room-more-menu-btn",
                    "aria-label": "更多操作",
                    "aria-expanded": T,
                    "aria-haspopup": "menu",
                    onClick: () => {
                      const o = !T;
                      Nn(), M(o);
                    },
                    children: "···"
                  }
                )
              ] }),
              F && /* @__PURE__ */ t.jsxs(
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
                        dn,
                        "）"
                      ] }),
                      /* @__PURE__ */ t.jsx("span", { className: "ovs-header-popover-sub", children: Fn === "orca_linked_group" ? `${Gn} 位真实 Bot 在线` : "本地视角" })
                    ] }),
                    _n.map((o) => {
                      const x = o.botId === Yn?.botId, P = W && o.origin === "orca_real_bot" && vs(o) && !o.paused, oe = hs.get(o.botId), pe = oe?.state === "waiting" ? "dot-warn" : oe?.state === "offline" ? "dot-muted" : P ? "dot-ok" : o.paused ? "dot-warn" : "dot-muted";
                      return /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: `ovs-member-popover-row ${x ? "ovs-member-popover-row-lead" : ""}`,
                          role: "listitem",
                          "data-testid": `room-member-${o.botId}`,
                          "data-origin": o.origin,
                          "data-link-state": o.linkState,
                          "data-default-lead": String(x),
                          "data-online-dot": P ? "green" : "muted",
                          children: [
                            /* @__PURE__ */ t.jsxs("div", { className: "ovs-member-popover-info", children: [
                              /* @__PURE__ */ t.jsx(
                                "span",
                                {
                                  className: `aio-status-dot ${pe}`,
                                  "data-testid": `member-dot-${o.botId}`,
                                  "aria-hidden": "true"
                                }
                              ),
                              /* @__PURE__ */ t.jsx("span", { className: "ovs-member-name", children: o.displayName }),
                              o.origin === "orca_real_bot" && /* @__PURE__ */ t.jsxs("small", { children: [
                                o.isRemoteHost ? `远端${o.hostLabel ? ` · ${o.hostLabel}` : ""}` : "本机",
                                " · ",
                                o.paused ? "暂停" : oe ? qs[oe.state] : P ? "在线" : "待命"
                              ] })
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `ovs-crown-btn ${x ? "ovs-crown-active" : ""}`,
                                "data-testid": `set-default-lead-${o.botId}`,
                                title: x ? "当前默认负责人（未 @ 时自动接单）" : `设为默认负责人（${o.displayName}）`,
                                "aria-label": `设 ${o.displayName} 为默认负责人`,
                                "aria-pressed": x,
                                onClick: () => {
                                  ht?.(o.botId), J(!1);
                                },
                                children: x ? "★ 默认" : "☆ 设为默认"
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
              Ce && /* @__PURE__ */ t.jsxs(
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
                          u(!1), et?.();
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
                          u(!1), tt?.();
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
                          u(!1), wt?.();
                        },
                        children: "管理可联动 Bots"
                      }
                    ),
                    He && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "open-role-soul-editor-btn",
                        onClick: () => {
                          u(!1), He(Yn?.botId, "soul");
                        },
                        children: "编辑角色 SOUL 与技能"
                      }
                    ),
                    Qn && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "ovs-header-menu-footer",
                        "data-testid": "harness-mcp-status-pill",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Qn.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { children: Qn.status === "ready" ? "视频工具服务已连接" : "本地视频引擎就绪" })
                        ]
                      }
                    )
                  ]
                }
              ),
              T && /* @__PURE__ */ t.jsxs(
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
                        disabled: s,
                        onClick: () => {
                          M(!1), St("brand-15s-flagship");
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
                        disabled: s,
                        onClick: () => {
                          M(!1), St("tech-unboxing-15s");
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
                        disabled: s,
                        onClick: () => {
                          M(!1), St("mood-color-demo");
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
                          M(!1), Ye(), B((o) => !o);
                        },
                        children: [
                          "费用账本（",
                          na,
                          "）"
                        ]
                      }
                    ),
                    gt && /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        role: "menuitem",
                        className: "ovs-header-menu-item",
                        "data-testid": "more-menu-model-settings-btn",
                        onClick: () => {
                          M(!1), gt();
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
        Vt.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-team-live-strip", "data-testid": "team-live-strip", "aria-label": "Orca 成员实时状态", children: _n.map(({ botId: o, displayName: x }) => {
          const P = hs.get(o);
          return P && /* @__PURE__ */ t.jsxs("div", { "data-state": P.state, "data-active-chat-id": P.activeChatId, title: P.lastActivityAtIso, children: [
            /* @__PURE__ */ t.jsxs("strong", { children: [
              x,
              " · ",
              qs[P.state]
            ] }),
            P.activeSummary && /* @__PURE__ */ t.jsx("small", { children: P.activeSummary })
          ] }, o);
        }) }),
        cs,
        be && !be.cancelled && (be.activeRelays.length > 0 || be.queuedTargets.length > 0) && /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "ovs-virtual-group-relay-bar",
            "data-testid": "virtual-group-relay-bar",
            role: "status",
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "ovs-virtual-group-relay-summary", children: [
                n === "zh-CN" ? `团队协作接力中（第 ${Math.max(1, be.hopCount)}/${be.maxHops} 跳）` : `Team relay active (hop ${Math.max(1, be.hopCount)}/${be.maxHops})`,
                be.queuedTargets.length > 0 && (n === "zh-CN" ? ` · 排队 ${be.queuedTargets.length} 项` : ` · ${be.queuedTargets.length} queued`)
              ] }),
              Xt && /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "virtual-group-stop-relay-btn",
                  onClick: Xt,
                  children: n === "zh-CN" ? "一键停止团队协作" : "Stop team collaboration"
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
            ref: Ge,
            onScroll: ({ currentTarget: o }) => {
              o.scrollHeight - o.scrollTop - o.clientHeight <= 64 ? Ee.current = !0 : o.scrollTop < At.current && (Ee.current = !1), At.current = o.scrollTop;
            },
            onClick: Nn,
            children: [
              j && /* @__PURE__ */ t.jsx("small", { role: "note", className: "ovs-group-boundary-note", "data-testid": "orca-group-boundary-note", children: n === "zh-CN" ? `已接入 Orca 协作群「${j}」：Video Studio 会同步同群侧聊实时进度；受限于 Orca CLI 边界，外部指令目前通过各成员直连会话下发，暂不支持从外部直接写入 Orca 原生群聊窗口。` : `Bound to Orca Group "${j}": Video Studio syncs live teammate progress from same-group side collaboration chats; due to Orca CLI boundaries, commands dispatch via member chats and cannot write directly into Orca's native Group room window from outside.` }),
              ce && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-hub-banner aio-hub-banner-info",
                  role: "status",
                  "data-testid": "continue-in-orca-feedback",
                  "data-banner-tone": "info",
                  children: ce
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
              g && !se.some(
                (o) => !!o.providerBudgetRequest
              ) && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "aio-guardrail-alert",
                  role: "alert",
                  "data-testid": "bot-guardrail-alert",
                  children: g
                }
              ),
              !ps && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-empty-state", "data-testid": "room-empty-state", children: [
                /* @__PURE__ */ t.jsx("strong", { className: "ovs-chat-empty-title", children: n === "zh-CN" ? "开始与团队协作" : "Start collaborating" }),
                /* @__PURE__ */ t.jsx("p", { className: "ovs-chat-empty-hint", children: "输入需求，或 @ 指定成员协作剪辑、调色与分镜" }),
                cs,
                /* @__PURE__ */ t.jsx("div", { className: "ovs-chat-empty-chips", children: Ko.map((o) => /* @__PURE__ */ t.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ovs-empty-suggestion-chip",
                    onClick: () => {
                      nt ? nt({ content: o }) : xe(o);
                    },
                    children: o
                  },
                  o
                )) })
              ] }),
              O.map((o) => {
                const x = o.turnTrace, P = x?.actionExecution, oe = z?.[o.messageId], pe = !!Vn[o.messageId], ye = x?.state === "working", ut = x?.activitySteps?.length ? x.activitySteps : x ? Zo(x) : [], yt = [...ut].reverse().find((le) => le.kind === "tool" && le.state === "running"), xa = [...ut].reverse().find((le) => le.kind === "assistant_note"), aa = ye && x.agentStatusDetail === "waiting_approval", zr = ye ? void 0 : Mr(x?.startedAtMs, x?.completedAtMs), Hr = aa ? "等待确认中" : yt ? `正在执行：${yt.label}` : "思考中", Wr = !ye || o.content !== xa?.label && o.content !== xa?.detail && !(x.orcaChatId && ut.length && o.content.startsWith("已发送给「"));
                return /* @__PURE__ */ t.jsxs(
                  "article",
                  {
                    className: `ovs-room-bubble ${o.senderType === "user" ? "ovs-room-bubble-user" : "ovs-room-bubble-bot"}`,
                    "data-testid": `room-msg-${o.messageId}`,
                    children: [
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-room-bubble-head", children: [
                        /* @__PURE__ */ t.jsx("strong", { children: o.senderName }),
                        x && /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: `ovs-turn-state-pill ovs-turn-state-${x.state}`,
                            "data-testid": `turn-state-pill-${o.messageId}`,
                            children: Xo[x.state]
                          }
                        )
                      ] }),
                      ye && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-live", "data-testid": `turn-thinking-${o.messageId}`, title: x.thinkingSummary, children: [
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-chat-live-dot", "aria-hidden": "true" }),
                        Hr,
                        ut.length > 0 && ` · ${ut.length} 步`,
                        x?.startedAtMs !== void 0 && /* @__PURE__ */ t.jsx(Uo, { startedAtMs: x.startedAtMs })
                      ] }),
                      ut.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-tool-calls-box", children: [
                        !ye && /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: "ovs-tool-calls-toggle",
                            "data-testid": `turn-tool-calls-toggle-${o.messageId}`,
                            "aria-expanded": pe,
                            onClick: () => Ar(o.messageId),
                            children: [
                              /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", children: pe ? "▾" : "▸" }),
                              /* @__PURE__ */ t.jsx("span", { children: qo(ut, zr) })
                            ]
                          }
                        ),
                        (ye || pe) && /* @__PURE__ */ t.jsx(Vo, { messageId: o.messageId, steps: ut, live: ye })
                      ] }),
                      Wr && (o.senderType === "bot" && (x?.state === "done" || !x) ? mi(o.content).map((le, mt) => {
                        if (le.kind === "treatment") {
                          const un = (Pn) => {
                            nt ? nt({ content: Pn }) : xe(Pn);
                          };
                          return /* @__PURE__ */ t.jsx(
                            Wo,
                            {
                              data: le.data,
                              onStartShoot: (Pn) => un(`按视觉方案「${Pn.title}」立即按此开拍执行`),
                              onSwitchLook: (Pn) => un(`保留「${Pn.title}」分镜节奏，请换一套电影感影调与 LUT`)
                            },
                            `${o.messageId}_t_${mt}`
                          );
                        }
                        return le.kind === "aesthetic-report" ? /* @__PURE__ */ t.jsx(
                          Ho,
                          {
                            data: le.data,
                            defaultScopeTag: Ze,
                            onLoadContactSheetPreview: vn,
                            onSubmitTasteCorrection: tn,
                            onDirectExport: Un
                          },
                          `${o.messageId}_r_${mt}`
                        ) : /* @__PURE__ */ t.jsx(zo, { text: le.text }, `${o.messageId}_m_${mt}`);
                      }) : /* @__PURE__ */ t.jsx("p", { className: "ovs-room-bubble-content", children: o.content })),
                      P && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls ovs-chat-action-receipt", "data-testid": "chat-action-execution", children: [
                        /* @__PURE__ */ t.jsx("span", { children: P.summaryZh }),
                        P.status === "applied" && Jt?.(P.batchKey) && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: () => In?.(o.messageId), children: "撤销" }),
                        P.pendingActions?.some((le) => le.type !== "propose_ai_generation") && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => Wn?.(o.messageId), children: "采纳到时间轴" }),
                        P.skippedCount > 0 && /* @__PURE__ */ t.jsxs("small", { className: "ovs-chat-action-warning", children: [
                          "已跳过 ",
                          P.skippedCount,
                          " 项：",
                          P.warnings?.at(-1)
                        ] }),
                        P.pendingMediaAuthorizations && P.pendingMediaAuthorizations.length >= 2 && /* @__PURE__ */ t.jsxs("div", { className: "ovs-chat-media-card ovs-chat-media-batch-bar", "data-testid": "pending-media-batch-bar", children: [
                          /* @__PURE__ */ t.jsxs("label", { children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!Gt[o.messageId],
                                onChange: (le) => {
                                  const mt = le.currentTarget.checked;
                                  ha((un) => ({ ...un, [o.messageId]: mt }));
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
                              disabled: !Re,
                              onClick: () => Re?.(o.messageId, !!Gt[o.messageId]),
                              children: `全部上轨（共 ${P.pendingMediaAuthorizations.length} 项）`
                            }
                          )
                        ] }),
                        P.pendingMediaAuthorizations?.map((le) => /* @__PURE__ */ t.jsxs(
                          "form",
                          {
                            className: "ovs-chat-media-card",
                            "data-testid": "pending-media-authorization",
                            onSubmit: (mt) => {
                              mt.preventDefault(), fn?.(o.messageId, le.requestId, new FormData(mt.currentTarget).has("directory"));
                            },
                            children: [
                              /* @__PURE__ */ t.jsx("strong", { children: le.title ?? le.fileName }),
                              /* @__PURE__ */ t.jsx("small", { title: le.filePath, children: le.filePath }),
                              /* @__PURE__ */ t.jsxs("small", { children: [
                                { video: "视频", audio: "音频", image: "图片" }[le.mediaKind],
                                " · ",
                                le.sizeBytes.toLocaleString(),
                                " B · ",
                                le.targetTrack ?? (le.mediaKind === "audio" ? "首条音轨" : "首条视频轨"),
                                " · ",
                                le.startFrame !== void 0 ? `${le.startFrame} 帧` : le.startSec !== void 0 ? `${le.startSec} 秒` : "轨道末尾"
                              ] }),
                              /* @__PURE__ */ t.jsxs("label", { children: [
                                /* @__PURE__ */ t.jsx("input", { type: "checkbox", name: "directory" }),
                                " 同时授权所在输出目录"
                              ] }),
                              /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn btn-primary btn-compact", disabled: !fn, children: "确认授权并导入时间轴" })
                            ]
                          },
                          le.requestId
                        )),
                        P.pendingActions?.map((le, mt) => le.type === "propose_ai_generation" && /* @__PURE__ */ t.jsxs("div", { className: "ovs-artifact-pill", "data-testid": "chat-paid-proposal", children: [
                          "待确认提案 · $0.00 · ",
                          le.prompt
                        ] }, mt))
                      ] }),
                      o.senderType === "system" && o.content === ni && /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": "unbound-chat-import",
                          onClick: et,
                          children: "导入已有团队"
                        }
                      ),
                      (o.orcaChatId ?? x?.orcaChatId) && (aa || x?.state === "blocked" && Fe?.(o.messageId)) && /* @__PURE__ */ t.jsxs("div", { className: "ovs-turn-inline-controls", children: [
                        aa && /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-card", "data-testid": "inline-runtime-approval-card", children: [
                          /* @__PURE__ */ t.jsx("span", { children: "等待确认：请直接在此回复以继续执行" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "ovs-inline-approval-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "input",
                              {
                                type: "text",
                                className: "aio-text-input",
                                "data-testid": `inline-approval-input-${o.messageId}`,
                                placeholder: "输入确认回复（如：同意继续）",
                                value: Ue[o.messageId] ?? "",
                                onChange: (le) => {
                                  const mt = le.target.value;
                                  Te((un) => ({ ...un, [o.messageId]: mt }));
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
                                  const le = o.orcaChatId ?? x?.orcaChatId ?? "", mt = (Ue[o.messageId] ?? "").trim() || "同意继续";
                                  Je && le ? Je({
                                    kind: "chat_waiting_reply",
                                    environmentId: x?.orcaChatEnvironment ?? G,
                                    sessionId: le,
                                    replyText: mt
                                  }) : nt && nt({ content: mt }), Te((un) => ({ ...un, [o.messageId]: "" }));
                                },
                                children: "回复并继续"
                              }
                            )
                          ] })
                        ] }),
                        x?.state === "blocked" && Fe?.(o.messageId) && /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            onClick: () => kt?.(o.messageId),
                            children: "重试获取回复"
                          }
                        )
                      ] }),
                      oe && /* @__PURE__ */ t.jsxs("div", { role: "error" in oe ? "alert" : "status", "data-testid": "orca-dispatch-feedback", children: [
                        "error" in oe ? `未能投递至执行引擎：${oe.error}` : `已投递 · 回执：${oe.messageId}`,
                        "error" in oe && /* @__PURE__ */ t.jsxs("div", { className: "ovs-recovery-bar", "data-testid": "orca-recovery-bar", children: [
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn btn-primary btn-compact",
                              "data-testid": "recovery-retry-btn",
                              onClick: () => {
                                ze ? ze(o, { kind: "retry", labelZh: "一键重试投递" }) : ot?.(o);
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
                                ze ? ze(o, { kind: "cold_launch", labelZh: "自动重启新会话并重发" }) : ot?.(o);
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
                                ze ? ze(o, { kind: "switch_fallback_model", labelZh: "切换同级备用模型重跑" }) : (Ye(), rt(!0));
                              },
                              children: "切换同级备用模型重跑"
                            }
                          )
                        ] })
                      ] }),
                      o.attachments && o.attachments.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "ovs-bubble-attachments", children: o.attachments.map((le) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-attachment-chip", children: [
                        "📎 ",
                        le.displayName
                      ] }, le.attachmentId)) }),
                      x?.thinkingSummary && !ye && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          className: "ovs-thinking-summary",
                          "data-testid": `turn-thinking-${o.messageId}`,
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
                          "data-testid": `turn-artifacts-${o.messageId}`,
                          children: x.artifactLinks.map((le) => /* @__PURE__ */ t.jsxs("span", { className: "ovs-artifact-pill", children: [
                            le.kind === "video_mp4" ? "▶ 播放成片：" : "🔍 评审：",
                            le.labelZh
                          ] }, le.artifactId))
                        }
                      ),
                      x && !x.orcaChatId && (x.state === "working" || x.state === "thinking" || x.state === "queued") && /* @__PURE__ */ t.jsx("div", { className: "ovs-turn-inline-controls", children: /* @__PURE__ */ t.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn btn-secondary btn-compact",
                          "data-testid": `turn-stop-btn-${o.messageId}`,
                          onClick: () => Ae?.(o.messageId),
                          children: "中断本次执行"
                        }
                      ) })
                    ]
                  },
                  o.messageId
                );
              }),
              We && We.length > 0 && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "ovs-shot-routing-card",
                  "data-testid": "shot-routing-preview-card",
                  children: [
                    /* @__PURE__ */ t.jsxs("div", { className: "ovs-shot-routing-head", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "智能镜头选模结果（本地动效 $0.00 优先）" }),
                      /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-total", children: [
                        "合计预估 $",
                        We.reduce((o, x) => o + x.estimatedCostUsd, 0).toFixed(2),
                        We.some((o) => o.pricingUnknown) && " · 已跳过报价未知的模型"
                      ] })
                    ] }),
                    /* @__PURE__ */ t.jsx("ul", { className: "ovs-shot-routing-list", children: We.map((o, x) => {
                      const P = o.chosenChannel === "local_motion_graphic_ae";
                      return /* @__PURE__ */ t.jsxs(
                        "li",
                        {
                          className: "ovs-shot-routing-row",
                          "data-testid": `shot-routing-row-${x + 1}`,
                          "data-channel": o.chosenChannel,
                          children: [
                            /* @__PURE__ */ t.jsxs("span", { className: "ovs-shot-routing-label", children: [
                              "第 ",
                              x + 1,
                              " 镜 ·",
                              " ",
                              o.shotSemanticClass === "title_typography" ? "标题字卡" : o.shotSemanticClass === "infographic_motion" ? "数据动效" : o.shotSemanticClass === "brand_endcard" ? "品牌落版" : o.shotSemanticClass === "still_reference" ? "写实静帧" : "实拍主镜"
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "span",
                              {
                                className: P ? "ovs-route-pill ovs-route-pill-local" : "ovs-route-pill ovs-route-pill-fal",
                                children: P ? "本地动效 / AE · $0.00" : `${o.selectedModelIds.map((oe) => Ca(oe)).join(" + ")} · $${o.estimatedCostUsd.toFixed(2)}`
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
              se.length > 0 && /* @__PURE__ */ t.jsx("div", { className: "aio-needs-me-stack", "data-testid": "needs-me-card-stack", children: se.map((o) => {
                const x = o.conflictId ? L.find(
                  (oe) => oe.conflictId === o.conflictId
                ) ?? null : null, P = (o.planId && y?.planId === o.planId, y);
                return /* @__PURE__ */ t.jsx(
                  Lo,
                  {
                    locale: n,
                    card: o,
                    activePlan: P,
                    conflictSession: x,
                    autoApprovePolicy: H,
                    conflictAuditLog: C,
                    rolledBackAuditIds: Z,
                    activeCompareCandidateId: d,
                    errorMessage: o.providerBudgetRequest ? ma ?? g : null,
                    actionPending: !!(Mt?.has(o.decisionId) || Sa.has(o.decisionId)),
                    onSelectOption: (oe, pe, ye) => re(oe, pe, ye),
                    onFreeformReply: (oe, pe) => Bt?.(oe, pe),
                    onToggleSplitComparePatch: ft,
                    onToggleAutoApprovePolicy: rn,
                    onRollbackConflictAudit: bt
                  },
                  o.decisionId
                );
              }) }),
              ta && bt && /* @__PURE__ */ t.jsxs(
                "div",
                {
                  className: "aio-audit-rollback-bar",
                  "data-testid": "conflict-audit-rollback-bar",
                  children: [
                    /* @__PURE__ */ t.jsxs("span", { className: "aio-audit-bar-text", children: [
                      "最近仲裁：",
                      ta.resolvedBy === "human_manual" ? "人工采纳" : "自动合入",
                      " ",
                      "(",
                      ta.scoreDeltaSummary,
                      ")"
                    ] }),
                    /* @__PURE__ */ t.jsx(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-secondary btn-compact",
                        "data-testid": "conflict-audit-rollback-btn",
                        onClick: () => bt(ta.auditId),
                        children: "一键撤销"
                      }
                    )
                  ]
                }
              ),
              ps && Or && /* @__PURE__ */ t.jsxs("div", { className: "aio-inbox-section", "data-testid": "proposal-inbox", children: [
                /* @__PURE__ */ t.jsxs("div", { className: "aio-section-head", children: [
                  /* @__PURE__ */ t.jsx("h3", { children: n === "zh-CN" ? "待确认提案" : "Pending Proposals" }),
                  /* @__PURE__ */ t.jsx("span", { className: "aio-soft-pill", "data-testid": "proposal-inbox-count", children: r.length + i.length })
                ] }),
                /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-list", children: [
                  r.map((o) => {
                    const x = Go(o.authorBotId), P = l === o.patchId;
                    return /* @__PURE__ */ t.jsxs(
                      "article",
                      {
                        className: "aio-proposal-card",
                        "data-testid": `proposal-card-${o.patchId}`,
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
                          /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: o.summaryZh ?? "Bot 参数调整提案" }),
                          /* @__PURE__ */ t.jsxs("div", { className: "aio-proposal-actions", children: [
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-primary btn-compact",
                                "data-testid": `proposal-accept-${o.patchId}`,
                                onClick: () => Zn(o.patchId),
                                children: "采纳"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: `btn btn-secondary btn-compact ${P ? "aio-btn-active" : ""}`,
                                "data-testid": `proposal-compare-${o.patchId}`,
                                onClick: () => en(o.patchId),
                                children: P ? "退出对比" : "分屏对比"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-retry-${o.patchId}`,
                                onClick: () => qt(o.patchId),
                                children: "重来"
                              }
                            ),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "btn btn-secondary btn-compact",
                                "data-testid": `proposal-reject-${o.patchId}`,
                                onClick: () => Qt(o.patchId),
                                children: "忽略"
                              }
                            )
                          ] })
                        ]
                      },
                      o.patchId
                    );
                  }),
                  i.slice(0, 3).map((o) => /* @__PURE__ */ t.jsxs(
                    "article",
                    {
                      className: "aio-proposal-card",
                      "data-testid": `take-proposal-card-${o.takeId}`,
                      style: {
                        borderLeftColor: Mn["director-bot"].colorHex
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
                              children: Mn["director-bot"].displayNameZh
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-proposal-mode", children: "候选镜头" })
                        ] }),
                        /* @__PURE__ */ t.jsx("p", { className: "aio-proposal-summary", children: o.label }),
                        /* @__PURE__ */ t.jsx("div", { className: "aio-proposal-actions", children: /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary btn-compact",
                            "data-testid": `take-proposal-accept-${o.takeId}`,
                            onClick: () => gn(o.clipId, o.takeId),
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
        /* @__PURE__ */ t.jsxs(
          "form",
          {
            ref: qe,
            className: `ovs-composer-dock${_t ? " ovs-composer-drop-active" : ""}`,
            "data-testid": "bot-chat-form",
            onSubmit: Dr,
            onDragOver: (o) => {
              o.dataTransfer.types.includes("Files") && (o.preventDefault(), xt(!0));
            },
            onDragLeave: (o) => {
              (!(o.relatedTarget instanceof Node) || !o.currentTarget.contains(o.relatedTarget)) && xt(!1);
            },
            onDrop: _r,
            children: [
              /* @__PURE__ */ t.jsx(
                hi,
                {
                  open: ee,
                  locale: n,
                  permissionMode: p,
                  budgetGuard: m,
                  projectSpentUsd: pa,
                  costLedger: h,
                  vaultRecords: f,
                  onRefreshProviderBalance: v,
                  onChangePermissionMode: at,
                  onUpdateBudgetCap: Kt,
                  onOpenModelSettings: gt
                }
              ),
              /* @__PURE__ */ t.jsx(
                pi,
                {
                  open: D,
                  locale: n,
                  onPickAttachment: () => {
                    Ye(), $e ? Ia($e) : nn.current?.click();
                  },
                  onTriggerMention: () => {
                    const o = De.current;
                    if (Ye(), !o) return;
                    o.focus();
                    const { selectionStart: x, selectionEnd: P } = o, oe = It.slice(0, x), pe = oe + (oe && !/[\s\p{P}]$/u.test(oe) ? " @" : "@"), ye = pe + It.slice(P);
                    Ht.current = pe.length, lt(ye), Ma(ye, pe.length);
                  },
                  onTriggerSlash: () => {
                    Ye(), Le(!0);
                  },
                  onTriggerSkills: () => {
                    Ye(), Xe(!0);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                fi,
                {
                  open: ne,
                  locale: n,
                  members: _n,
                  defaultResponderBotId: Yn?.botId ?? null,
                  mentionOnly: Ct,
                  onSelectResponder: (o) => {
                    Ut?.(!1), ht?.(o), _e(!1);
                  },
                  onSelectMentionOnly: () => {
                    Ut?.(!0), _e(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                bi,
                {
                  open: st,
                  locale: n,
                  orcaConnected: W,
                  loadingEngines: K,
                  loadingModels: de,
                  engines: ae,
                  models: te,
                  selectedAgentId: ja?.agentId ?? null,
                  selectedModelId: Cn?.modelId ?? null,
                  selectedEffort: U,
                  hasActiveSession: !!(Zt || O.some((o) => o.orcaChatId || o.turnTrace?.orcaChatId)),
                  onSelectEngine: (o) => ge?.(o),
                  onSelectModel: (o, x) => {
                    we?.(o, x), rt(!1);
                  },
                  onSelectEffort: (o) => {
                    Yt?.(o), rt(!1);
                  }
                }
              ),
              /* @__PURE__ */ t.jsx(
                gi,
                {
                  open: Pe,
                  locale: n,
                  memberName: dn,
                  environments: R,
                  activeEnvironmentId: G,
                  sessions: ve,
                  activeSessionId: Zt,
                  loading: hn,
                  onClose: () => je(!1),
                  onSelectEnvironment: w,
                  onSelectSession: (o) => {
                    Lt?.(o), je(!1);
                  },
                  onCreateNewSession: () => {
                    an?.(), je(!1);
                  },
                  onRenameSession: (o, x) => Et?.(o, x)
                }
              ),
              !$e && /* @__PURE__ */ t.jsx(
                "input",
                {
                  ref: nn,
                  type: "file",
                  hidden: !0,
                  multiple: !0,
                  "data-testid": "harness-attachment-file-input",
                  accept: "video/*,image/*,audio/*,.ovs,.json,.otio",
                  onChange: (o) => {
                    ds(Array.from(o.currentTarget.files ?? [])), o.currentTarget.value = "";
                  }
                }
              ),
              Se && /* @__PURE__ */ t.jsxs("div", { role: "alert", className: "aio-guardrail-alert", children: [
                "无法添加附件：",
                Se
              ] }),
              Xn && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover ovs-mention-popover",
                  "data-testid": "mention-autocomplete-popover",
                  id: "mention-autocomplete-popover",
                  role: "listbox",
                  "aria-label": "点名成员列表",
                  children: [["RECENT", is], ["BOTS", os]].map(([o, x]) => x.length > 0 && /* @__PURE__ */ t.jsxs("div", { role: "group", "aria-label": o, children: [
                    /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: o }),
                    x.map((P, oe) => /* @__PURE__ */ t.jsxs(
                      "button",
                      {
                        type: "button",
                        role: "option",
                        className: "ovs-mention-option",
                        id: `mention-option-${P.botId}`,
                        "data-testid": `mention-option-${P.botId}`,
                        "aria-selected": Dn[Math.max(Be, 0)]?.botId === P.botId,
                        onMouseDown: (pe) => pe.preventDefault(),
                        onClick: () => us(P),
                        children: [
                          /* @__PURE__ */ t.jsx("span", { "aria-hidden": "true", className: `ovs-mention-avatar ovs-mention-avatar-${oe % 3}`, children: P.botId === "everyone" ? "👥" : P.displayName.slice(0, 1).toUpperCase() }),
                          /* @__PURE__ */ t.jsx("span", { children: P.displayName }),
                          P.paused && /* @__PURE__ */ t.jsx("small", { children: "已暂停" })
                        ]
                      },
                      P.botId
                    ))
                  ] }, o))
                }
              ),
              it && /* @__PURE__ */ t.jsx(
                "div",
                {
                  className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                  "data-testid": "slash-command-popover",
                  role: "listbox",
                  "aria-label": "快捷指令列表",
                  children: Jn.slashCommands.map((o) => /* @__PURE__ */ t.jsxs(
                    "button",
                    {
                      type: "button",
                      className: `ovs-harness-menu-item ${o.available ? "" : "ovs-menu-item-disabled"}`,
                      "data-testid": `slash-cmd-${o.command.slice(1)}`,
                      disabled: !o.available,
                      onClick: () => {
                        lt(`${o.command} `), Le(!1);
                      },
                      children: [
                        /* @__PURE__ */ t.jsxs("div", { className: "ovs-menu-item-top", children: [
                          /* @__PURE__ */ t.jsx("strong", { children: o.command }),
                          /* @__PURE__ */ t.jsx("span", { children: o.labelZh })
                        ] }),
                        /* @__PURE__ */ t.jsx("span", { className: "ovs-menu-item-desc", children: o.available ? o.descriptionZh : o.unavailableReasonZh ?? "当前离线模式不可用" })
                      ]
                    },
                    o.command
                  ))
                }
              ),
              jt && (() => {
                const o = Jn.installedSkills.filter(
                  (P) => P.category !== "director" && !xs(P.skillId)
                ), x = Jn.installedSkills.filter(
                  (P) => P.category === "director" || xs(P.skillId)
                );
                return /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-harness-menu-popover ovs-composer-upward-popover",
                    "data-testid": "skills-picker-popover",
                    role: "listbox",
                    "aria-label": "快捷技能列表",
                    children: [
                      o.length > 0 && /* @__PURE__ */ t.jsxs(
                        "div",
                        {
                          role: "group",
                          "aria-label": "快捷指令",
                          "data-testid": "skills-group-quick",
                          children: [
                            /* @__PURE__ */ t.jsx("div", { className: "ovs-mention-heading", children: "快捷指令" }),
                            o.map((P) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${P.skillId}`,
                                onClick: () => {
                                  lt(P.triggerPromptZh), Dt(null), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: P.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: P.descriptionZh })
                                ]
                              },
                              P.skillId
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
                            x.map((P) => /* @__PURE__ */ t.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "ovs-harness-menu-item",
                                "data-testid": `skill-option-${P.skillId}`,
                                onClick: () => {
                                  lt(P.triggerPromptZh), Dt(P.skillId), Xe(!1);
                                },
                                children: [
                                  /* @__PURE__ */ t.jsx("strong", { children: P.labelZh }),
                                  /* @__PURE__ */ t.jsx("span", { children: P.descriptionZh })
                                ]
                              },
                              P.skillId
                            ))
                          ]
                        }
                      )
                    ]
                  }
                );
              })(),
              /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-card", children: [
                zt && (() => {
                  const o = Jn.installedSkills.find(
                    (x) => x.skillId === zt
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
                              o?.labelZh ?? zt
                            ] }),
                            /* @__PURE__ */ t.jsx(
                              "button",
                              {
                                type: "button",
                                className: "ovs-chip-remove-btn",
                                "data-testid": "composer-clear-skill-btn",
                                "aria-label": "取消已选技能",
                                onClick: () => Dt(null),
                                children: "×"
                              }
                            )
                          ]
                        }
                      )
                    }
                  );
                })(),
                A.length > 0 && /* @__PURE__ */ t.jsx(
                  "div",
                  {
                    className: "ovs-attachment-chip-row",
                    "data-testid": "room-attachments-bar",
                    children: A.map((o) => /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-attachment-chip",
                        "data-testid": `room-attachment-chip-${o.attachmentId}`,
                        children: [
                          /* @__PURE__ */ t.jsxs("span", { children: [
                            o.kind === "image" ? "🖼️" : o.kind === "video" ? "🎞️" : o.kind === "audio" ? "🎵" : "📄",
                            " ",
                            o.displayName
                          ] }),
                          /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-chip-remove-btn",
                              "aria-label": `移除附件 ${o.displayName}`,
                              onClick: () => X(
                                (x) => x.filter(
                                  (P) => P.attachmentId !== o.attachmentId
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
                Qe.length > 0 && /* @__PURE__ */ t.jsxs(
                  "div",
                  {
                    className: "ovs-queued-followups",
                    "data-testid": "harness-queued-followups",
                    children: [
                      "排队追问（",
                      Qe.length,
                      "）：",
                      Qe[0]
                    ]
                  }
                ),
                /* @__PURE__ */ t.jsx(
                  "textarea",
                  {
                    ref: De,
                    id: "ovs-bot-chat-input",
                    rows: 2,
                    className: "ovs-composer-textarea",
                    "data-testid": "bot-chat-input",
                    title: `默认负责人：${dn}（Enter 发送，Shift+Enter 换行）`,
                    placeholder: n === "zh-CN" ? "发消息给团队…（@ 点名成员，/ 使用技能）" : "Message the team... (@ mention, / skill)",
                    value: It,
                    "aria-autocomplete": "list",
                    "aria-controls": Xn ? "mention-autocomplete-popover" : void 0,
                    "aria-activedescendant": Xn && Be >= 0 ? `mention-option-${Dn[Be]?.botId}` : void 0,
                    onChange: (o) => {
                      $r(o.target.value, o.target.selectionStart), Rr(o.target);
                    },
                    onSelect: (o) => {
                      const x = o.currentTarget;
                      x.selectionStart === x.selectionEnd && !x.value.startsWith("/") ? Ma(x.value, x.selectionStart) : Ie(void 0);
                    },
                    onKeyDown: Fr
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
                            className: `ovs-composer-icon-btn ${D ? "ovs-composer-icon-btn-active" : ""}`,
                            "data-testid": "composer-plus-menu-btn",
                            "aria-label": "添加附件、@点名、/指令或技能",
                            "aria-expanded": D,
                            "aria-haspopup": "menu",
                            onClick: () => {
                              const o = !D;
                              Ye(), Y(o);
                            },
                            children: "+"
                          }
                        ),
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-replies-btn ${ne ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-replies-picker",
                            "aria-label": n === "zh-CN" ? "选择默认回复成员" : "Replies target",
                            "aria-expanded": ne,
                            "aria-haspopup": "listbox",
                            onClick: () => {
                              const o = !ne;
                              Ye(), _e(o);
                            },
                            children: n === "zh-CN" ? `回复：${Ct ? "仅 @" : dn} ▾` : `Replies: ${Ct ? "Mentions" : dn} ▾`
                          }
                        ),
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-budget-capsule ${va ? "ovs-composer-budget-local" : ""} ${ee ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-guardrail-btn",
                            "data-permission-mode": p,
                            "data-local-only": va ? "true" : "false",
                            "aria-label": n === "zh-CN" ? `执行护栏与预算：${na}` : `Guardrail & budget: ${na}`,
                            "aria-expanded": ee,
                            title: va ? n === "zh-CN" ? "当前为 $0 纯本地模式（禁付费外调）" : "$0 Local-Only Mode (paid external calls blocked)" : `执行护栏与预算（单次 $${m.runCostCapUsd.toFixed(2)} · 工程 ${na}）`,
                            onClick: () => {
                              const o = !ee;
                              Ye(), B(o);
                            },
                            children: [
                              "🛡 ",
                              na
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-toolbar-right", children: [
                        /* @__PURE__ */ t.jsxs(
                          "button",
                          {
                            type: "button",
                            className: `ovs-composer-pill-btn ovs-composer-model-btn ${st ? "ovs-composer-pill-active" : ""}`,
                            "data-testid": "composer-model-picker",
                            disabled: !ga,
                            "aria-label": "选择 Agent 引擎与模型",
                            "aria-expanded": st,
                            title: ms,
                            onClick: () => {
                              if (!ga) return;
                              const o = !st;
                              Ye(), rt(o);
                            },
                            children: [
                              ms,
                              ga ? " ▾" : ""
                            ]
                          }
                        ),
                        An ? /* @__PURE__ */ t.jsxs("div", { className: "ovs-composer-send-group", children: [
                          (!!An.turnTrace?.workerLinks?.length || !An.turnTrace?.orcaChatId) && /* @__PURE__ */ t.jsx(
                            "button",
                            {
                              type: "button",
                              className: "ovs-composer-stop-btn ovs-composer-circle-btn",
                              "data-testid": "harness-interrupt-btn",
                              "aria-label": "中断执行",
                              title: "中断当前执行",
                              onClick: () => Ae?.(An.messageId),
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
                              onClick: () => fa("queue"),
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
                              onClick: () => fa("steer_now"),
                              children: "⚡"
                            }
                          )
                        ] }) : /* @__PURE__ */ t.jsx(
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
                        "aria-expanded": Pe,
                        onClick: () => {
                          const o = !Pe;
                          Ye(), o && pn?.(), je(o);
                        },
                        children: [
                          "🖥 ",
                          Pr.label,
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
                        "aria-expanded": Pe,
                        onClick: () => {
                          const o = !Pe;
                          Ye(), o && pn?.(), je(o);
                        },
                        children: [
                          "👥 ",
                          j || V || Ta,
                          " ▾"
                        ]
                      }
                    ),
                    /* @__PURE__ */ t.jsxs(
                      "span",
                      {
                        className: "ovs-footer-status",
                        "data-testid": "footer-status-pill",
                        title: ba ? ba.title : ea,
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "span",
                            {
                              className: `aio-status-dot ${Qn?.status === "ready" ? "dot-ok" : "dot-muted"}`,
                              "aria-hidden": "true"
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "ovs-footer-status-text", children: ba ? ba.title : Qn?.status === "ready" ? "视频工具已连接" : "本地引擎" })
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
}), ts = 0.25, ns = 4, Ba = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], Ks = [0.5, 1, 1.5, 2, 3], Jo = 960, Qo = 540, Ir = 480, jr = 270, Xs = Ir, Gs = jr, Tr = 4;
function ec(e) {
  if (!e) return !0;
  if (e.domainMin[0] !== 0 || e.domainMin[1] !== 0 || e.domainMin[2] !== 0 || e.domainMax[0] !== 1 || e.domainMax[1] !== 1 || e.domainMax[2] !== 1)
    return !1;
  const n = e.size, s = Math.max(1, n - 1);
  let a = 0;
  for (let r = 0; r < n; r++)
    for (let i = 0; i < n; i++)
      for (let l = 0; l < n; l++)
        if (Math.abs((e.data[a++] ?? 0) - l / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - i / s) > 1e-4 || Math.abs((e.data[a++] ?? 0) - r / s) > 1e-4)
          return !1;
  return !0;
}
function tc(e, n) {
  if (!e) return !0;
  for (const s of e.nodes)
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
            const a = n.find((r) => r.id === s.params.lutId);
            if (!ec(a)) return !1;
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
function nc(e, n, s = Tr) {
  const a = [], r = n + Math.max(0, s);
  for (const i of e)
    if (!(i.kind !== "video" && i.kind !== "audio" || !Pt(i)))
      for (const l of i.clips) {
        if (!l.enabled || l.mediaRef.kind === "missing" || l.mediaRef.kind === "image" || l.metadata?.storyboard === !0)
          continue;
        const d = he(l.timelineStart);
        d > n && d <= r && a.push({
          pinId: `${i.id}:${l.id}`,
          uri: l.mediaRef.uri,
          kind: i.kind === "audio" ? "audio" : "video",
          sourceStartSec: Math.max(0, he(l.sourceRange.startTime)),
          timelineStartSec: d
        });
      }
  return a.sort((i, l) => i.timelineStartSec - l.timelineStartSec), a;
}
function ac(e, n, s, a, r) {
  const i = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoWidth : n.naturalWidth, l = typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? n.videoHeight : n.naturalHeight;
  if (!i || !l) return !1;
  const d = Math.min(s / i, a / l), g = i * d, p = l * d, m = (s - g) / 2, h = (a - p) / 2;
  return r ? e.clearRect(0, 0, s, a) : (e.fillStyle = "#000", e.fillRect(0, 0, s, a)), e.drawImage(n, m, h, g, p), !0;
}
function sc({
  subscribePlayhead: e,
  getPlayhead: n,
  fallbackPlayhead: s
}) {
  const a = c.useCallback((i) => () => {
  }, []), r = c.useSyncExternalStore(
    e ?? a,
    n ?? (() => s),
    () => s
  );
  return /* @__PURE__ */ t.jsx("span", { className: "aio-timecode-pill", "data-testid": "preview-timecode", children: la(e && n ? r : s) });
}
function Ys(e) {
  if (!Number.isFinite(e)) return 1;
  const n = Math.max(ts, Math.min(ns, e));
  return Math.round(n * 100) / 100;
}
function Js(e, n) {
  if (n === "in")
    return Ba.find((a) => a > e + 1e-4) ?? ns;
  for (let s = Ba.length - 1; s >= 0; s -= 1) {
    const a = Ba[s];
    if (a < e - 1e-4)
      return a;
  }
  return ts;
}
function rc(e) {
  switch (e) {
    case "9:16":
      return 9 / 16;
    case "1:1":
      return 1;
    default:
      return 16 / 9;
  }
}
function ic(e, n) {
  const s = Na(e.rate), a = Na(n);
  return s.num === a.num && s.den === a.den ? e.value : lr(e, n, "nearest").value;
}
function Qs(e, n, s) {
  const a = Number.isFinite(s) && s > 0 ? s : 24, r = Math.max(0, ic(n, a));
  return ii(e, a).filter((i) => i.start <= r && r < i.end).map((i) => i.cue);
}
function oc(e) {
  return !!(e.mediaRef.kind === "generated" && e.mediaRef.uri.startsWith("ovs://motion/") && (e.motion3D || e.mathExplainer || e.metadata?.commercialMotion || e.metadata?.programmaticMotion));
}
function er(e, n) {
  const s = Math.max(0, he(n)), a = e.tracks.filter(
    (d) => d.kind === "video" && Pt(d)
  ), r = a.some((d) => d.solo), i = a.filter((d) => !r || d.solo), l = [];
  for (const d of i) {
    const g = d.clips.find((p) => {
      if (!p.enabled || oc(p)) return !1;
      const m = s - he(p.timelineStart);
      return m >= 0 && m < he(p.sourceRange.duration);
    });
    g && l.push({
      track: d,
      clip: g,
      sourceOffset: s - he(g.timelineStart)
    });
  }
  return l;
}
function cc(e, n, s) {
  const a = s.filter((i) => !!(i && i.width === e && i.height === n));
  if (a.length === 0) return;
  const r = new Uint8ClampedArray(e * n * 4);
  for (const i of a) {
    const l = i.data;
    for (let d = 0; d < r.length; d += 4) {
      const g = l[d + 3] ?? 0;
      if (g === 0) continue;
      if (g === 255) {
        r[d] = l[d], r[d + 1] = l[d + 1], r[d + 2] = l[d + 2], r[d + 3] = 255;
        continue;
      }
      const p = g / 255, m = (r[d + 3] ?? 0) / 255, h = p + m * (1 - p);
      h <= 0 || (r[d] = Math.round((l[d] * p + r[d] * m * (1 - p)) / h), r[d + 1] = Math.round((l[d + 1] * p + r[d + 1] * m * (1 - p)) / h), r[d + 2] = Math.round((l[d + 2] * p + r[d + 2] * m * (1 - p)) / h), r[d + 3] = Math.round(h * 255));
    }
  }
  return { width: e, height: n, data: r };
}
function Er(e) {
  return e === -1 / 0 ? 0 : e === void 0 || !Number.isFinite(e) ? 1 : e <= -120 ? 0 : Math.pow(10, e / 20);
}
function tr(e, n) {
  const s = Math.max(0, he(n)), a = e.filter(
    (d) => d.kind === "audio" && Pt(d)
  ), r = a.some((d) => d.solo), i = a.filter((d) => !d.muted && (!r || d.solo)), l = [];
  for (const d of i) {
    const g = typeof d.volumeDb == "number" ? d.volumeDb : typeof d.metadata?.volumeDb == "number" ? d.metadata.volumeDb : void 0, p = Er(g), m = Math.max(0, Math.min(1, p));
    for (const h of d.clips) {
      if (!h.enabled || h.mediaRef.kind === "missing") continue;
      const f = he(h.timelineStart), v = he(h.sourceRange.duration), y = s - f;
      if (y < 0 || y >= v) continue;
      const k = he(h.sourceRange.startTime) + Math.min(Math.max(0, v - 1e-3), Math.max(0, y));
      l.push({
        track: d,
        clip: h,
        sourceTimeSec: k,
        gain: p,
        elementVolume: m
      });
    }
  }
  return l;
}
function nr(e, n, s) {
  const a = Math.max(0, he(s));
  let r = null;
  for (const v of e.tracks)
    if (!(v.kind !== "video" || !Pt(v))) {
      for (const y of v.clips) {
        if (!y.enabled) continue;
        const k = he(y.timelineStart), L = k + Math.max(0.04, he(y.sourceRange.duration));
        if (a >= k - 1e-4 && a <= L + 1e-4) {
          if (y.transitionIn || y.transitionOut) {
            r = y;
            break;
          }
          r || (r = y);
        }
      }
      if (r && (r.transitionIn || r.transitionOut))
        break;
    }
  if (r || (r = n), !r || !r.transitionIn && !r.transitionOut)
    return null;
  const i = he(r.timelineStart), l = Math.max(0.04, he(r.sourceRange.duration)), d = i + l;
  if (a < i - 1e-4 || a > d + 1e-4)
    return null;
  const g = e.tracks.find(
    (v) => v.clips.some((y) => y.id === r.id)
  ), p = g ? [...g.clips].sort(
    (v, y) => he(v.timelineStart) - he(y.timelineStart)
  ) : [], m = p.findIndex((v) => v.id === r.id), h = m > 0 ? p[m - 1] ?? null : null, f = m >= 0 && m < p.length - 1 ? p[m + 1] ?? null : null;
  if (r.transitionIn) {
    const v = r.transitionIn, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), k = a - i;
    if (k >= -1e-4 && k <= y + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, k / y)), H = ys(v.presetId);
      return {
        edge: "in",
        clipId: r.id,
        transition: v,
        progress: L,
        displayNameZh: H.displayNameZh,
        displayNameEn: H.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: L,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: h?.id,
          toSeed: r.id,
          fadeFromBlack: h === null
        }
      };
    }
  }
  if (r.transitionOut) {
    const v = r.transitionOut, y = Math.max(0.04, Math.min(v.durationSec, l * 0.5)), k = d - y;
    if (a >= k - 1e-4 && a <= d + 1e-4) {
      const L = Math.max(0.02, Math.min(0.98, (a - k) / y)), H = ys(v.presetId);
      return {
        edge: "out",
        clipId: r.id,
        transition: v,
        progress: L,
        displayNameZh: H.displayNameZh,
        displayNameEn: H.displayNameEn,
        blendOptions: {
          presetId: v.presetId,
          progress: L,
          easing: v.easing,
          smoothness: v.params?.smoothness,
          strength: v.params?.strength,
          squaresX: v.params?.squaresX,
          squaresY: v.params?.squaresY,
          fromSeed: r.id,
          toSeed: f?.id,
          fadeToBlack: f === null
        }
      };
    }
  }
  return null;
}
function ar(e) {
  const n = e?.metadata?.commercialMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = ji.safeParse(s.templateId);
  if (!a.success) return null;
  const r = Ti(a.data), i = Ei.safeParse({
    ...r.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: a.data,
    nameZh: r.nameZh,
    nameEn: r.nameEn,
    params: i.success ? i.data : r.defaultParams
  };
}
function sr(e, n, s, a) {
  const r = Math.max(0, he(s));
  let i = null, l = null;
  for (const p of e.tracks)
    if (!(p.kind !== "video" || !Pt(p))) {
      for (const m of p.clips) {
        if (!m.enabled) continue;
        const h = he(m.timelineStart), f = Math.max(0.04, he(m.sourceRange.duration)), v = h + f;
        if (r >= h - 1e-4 && r <= v + 1e-4) {
          const y = ar(m);
          if (y) {
            i = m, l = y;
            break;
          }
        }
      }
      if (i && l)
        break;
    }
  if (i && l) {
    const p = he(i.timelineStart), m = Math.max(0, r - p), h = Math.min(l.params.durationSec, m);
    return {
      ...l,
      clipId: i.id,
      mode: a ? "playback" : "scrub",
      localTimeSec: h
    };
  }
  if (a)
    return null;
  const d = ar(n);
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
function rr(e) {
  const n = e?.metadata?.programmaticMotion;
  if (!n || typeof n != "object" || Array.isArray(n))
    return null;
  const s = n, a = oi.safeParse(s.templateId);
  if (!a.success) return null;
  const r = Ri(a.data), i = ci.safeParse({
    ...r.defaultParams,
    ...typeof s.params == "object" && s.params !== null ? s.params : {}
  });
  return {
    templateId: a.data,
    titleZh: r.title,
    titleEn: r.titleEn,
    params: i.success ? i.data : r.defaultParams
  };
}
function ir(e, n, s, a) {
  const r = Math.max(0, he(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Pt(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.mathExplainer) continue;
        const g = he(d.timelineStart), p = Math.max(0.04, he(d.sourceRange.duration));
        if (r >= g - 1e-4 && r <= g + p + 1e-4) {
          const m = Ns(d.mathExplainer.templateId);
          return {
            clipId: d.id,
            scene: d.mathExplainer,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(
              d.mathExplainer.durationSec,
              Math.max(0, r - g)
            )
          };
        }
      }
  if (a || !n?.mathExplainer) return null;
  const i = Ns(n.mathExplainer.templateId);
  return {
    clipId: n.id,
    scene: n.mathExplainer,
    titleZh: i.title,
    titleEn: i.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.mathExplainer.durationSec,
      Math.max(0.45, n.mathExplainer.durationSec * 0.45)
    )
  };
}
function or(e, n, s, a) {
  const r = Math.max(0, he(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Pt(l)))
      for (const d of l.clips) {
        if (!d.enabled || !d.motion3D) continue;
        const g = he(d.timelineStart), p = Math.max(0.04, he(d.sourceRange.duration));
        if (r >= g - 1e-4 && r <= g + p + 1e-4) {
          const m = ws(d.motion3D.presetId);
          return {
            clipId: d.id,
            scene: d.motion3D,
            titleZh: m.title,
            titleEn: m.titleEn,
            mode: a ? "playback" : "scrub",
            localTimeSec: Math.min(d.motion3D.durationSec, Math.max(0, r - g))
          };
        }
      }
  if (a || !n?.motion3D) return null;
  const i = ws(n.motion3D.presetId);
  return {
    clipId: n.id,
    scene: n.motion3D,
    titleZh: i.title,
    titleEn: i.titleEn,
    mode: "audition",
    localTimeSec: Math.min(
      n.motion3D.durationSec,
      Math.max(0.4, n.motion3D.durationSec * 0.4)
    )
  };
}
function cr(e, n, s, a) {
  const r = Math.max(0, he(s));
  for (const l of e.tracks)
    if (!(l.kind !== "video" || !Pt(l)))
      for (const d of l.clips) {
        if (!d.enabled) continue;
        const g = he(d.timelineStart), p = Math.max(0.04, he(d.sourceRange.duration));
        if (r >= g - 1e-4 && r <= g + p + 1e-4) {
          const m = rr(d);
          if (m)
            return {
              clipId: d.id,
              ...m,
              mode: a ? "playback" : "scrub",
              localTimeSec: Math.min(m.params.durationSec, Math.max(0, r - g))
            };
        }
      }
  if (a) return null;
  const i = rr(n);
  return !n || !i ? null : {
    clipId: n.id,
    ...i,
    mode: "audition",
    localTimeSec: Math.min(
      i.params.durationSec,
      Math.max(0.45, i.params.durationSec * 0.45)
    )
  };
}
const Tc = c.memo(function({
  locale: n,
  embedBotChat: s = !0,
  project: a,
  activeClip: r,
  auditioning: i = !1,
  activeGraph: l,
  playbackUrls: d,
  resolveMediaPlaybackUrl: g,
  projectFilePath: p,
  luts: m,
  playhead: h,
  subscribePlayhead: f,
  getPlayhead: v,
  isPlaying: y,
  canUndo: k,
  canRedo: L,
  cursorsHidden: H,
  splitCompareOpen: C,
  splitPositionPct: Z,
  comparePatch: _,
  isExpanded: I = !1,
  onToggleExpand: N,
  onImportMedia: j,
  onOpenProject: W,
  onGenerateFirstShot: q,
  onTogglePlay: S,
  onUndo: O,
  onRedo: E,
  onToggleCursorsHidden: ce,
  onToggleSplitCompare: z,
  onChangeSplitPosition: V
}) {
  const R = r?.enabled && !a.tracks.some((b) => !Pt(b) && b.clips.some(($) => $.id === r.id)) ? r : null, [G, w] = c.useState("16:9"), [ae, K] = c.useState(!1), [te, de] = c.useState("fit"), [ie, Ne] = c.useState(1), [U, ge] = c.useState({
    x: 0,
    y: 0
  }), [we, Yt] = c.useState(!1), [ve, Zt] = c.useState({ width: 0, height: 0 }), hn = c.useRef(null), pn = c.useRef(null), Lt = c.useRef(null), an = c.useRef(null), Et = c.useRef(null), Ct = c.useRef(null), Ut = c.useRef(null), Ke = c.useRef(null), Je = c.useRef(null), ze = c.useRef(null), He = c.useRef(null), [Qe, Rt] = c.useState(!1), [Fe, kt] = c.useState(!1), [Jt, In] = c.useState({ status: "idle" }), [Wn, fn] = c.useState(0), Re = c.useRef({
    key: "",
    time: h
  }), Vt = c.useCallback((b) => () => {
  }, []), sn = c.useCallback(() => {
    const b = v ? v() : h;
    if (!y) {
      const Ee = `paused:${b.value}:${b.rate}`;
      return Re.current.key !== Ee && (Re.current = { key: Ee, time: b }), Re.current.time;
    }
    const $ = Math.max(0, he(b)), se = er(a, b).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), re = tr(a.tracks, b).map((Ee) => `${Ee.track.id}:${Ee.clip.id}`).join(","), ue = Qs(a.tracks, b, a.settings.fps).map((Ee) => Ee.id).join(","), Oe = nr(a, R, b), qe = !!(sr(a, R, b, !0) || or(a, R, b, !0) || ir(a, R, b, !0) || cr(a, R, b, !0)), Ge = Oe || qe ? `dyn:${b.value}:${b.rate}` : `play:${se}|${re}|${ue}|${Math.floor($)}`;
    return Re.current.key !== Ge && (Re.current = { key: Ge, time: b }), Re.current.time;
  }, [v, h, y, a, R]), fe = c.useSyncExternalStore(
    f ?? Vt,
    sn,
    () => h
  ), bn = c.useRef(fe);
  bn.current = v ? v() : h;
  const ht = c.useRef(null), [wt, et] = c.useState(!1), [tt, ot] = c.useState(null), $e = c.useRef(!1), pt = c.useRef(null), nt = c.useRef(void 0), Ae = `${a.id}\0${p ?? ""}`, me = c.useRef(Ae), [St, xe] = c.useState(0), Zn = c.useRef(y);
  Zn.current = y;
  const qt = c.useRef(() => {
  }), Qt = c.useRef(() => {
  }), en = c.useRef(!0), gn = c.useRef(!0);
  me.current !== Ae && (me.current = Ae, $e.current = !1, ht.current = null, pt.current = null, nt.current = void 0, Re.current = { key: "", time: h });
  const at = c.useRef({
    zeroCopyDrawCount: 0,
    rgbaFallbackDrawCount: 0,
    getImageDataCallCount: 0,
    overlayZeroCopyDrawCount: 0,
    notReadyFlashCount: 0,
    cutTransitionLatenciesMs: []
  });
  c.useEffect(() => {
    const b = hn.current;
    if (!b) return;
    (() => {
      const re = b.getBoundingClientRect();
      if (re.width > 0 && re.height > 0) {
        const ue = Math.floor(re.width), Oe = Math.floor(re.height);
        Zt(
          (qe) => qe.width === ue && qe.height === Oe ? qe : { width: ue, height: Oe }
        );
      }
    })();
    let se = null;
    return typeof ResizeObserver < "u" && (se = new ResizeObserver((re) => {
      const ue = re[0];
      if (!ue) return;
      const Oe = Math.floor(ue.contentRect.width), qe = Math.floor(ue.contentRect.height);
      Oe > 0 && qe > 0 && Zt(
        (Ge) => Ge.width === Oe && Ge.height === qe ? Ge : { width: Oe, height: qe }
      );
    }), se.observe(b)), () => {
      se?.disconnect();
    };
  }, []);
  const Kt = c.useMemo(() => {
    if (ve.width <= 0 || ve.height <= 0) return null;
    const b = rc(G), $ = Math.max(1, ve.width - 4), se = Math.max(1, ve.height - 4), re = Math.max(1, Math.floor(Math.min($, se * b))), ue = Math.max(1, Math.floor(re / b));
    return { width: re, height: ue };
  }, [ve.width, ve.height, G]), $t = te === "fit" ? 1 : ie, Bt = te === "custom" && ie > 1, ft = c.useMemo(() => {
    if (!Bt) return { maxX: 0, maxY: 0 };
    const b = Kt?.width ?? Xs, $ = Kt?.height ?? Gs, se = ve.width > 0 ? ve.width : b, re = ve.height > 0 ? ve.height : $;
    return {
      maxX: Math.max(0, Math.round((b * ie - se) / 2)),
      maxY: Math.max(0, Math.round(($ * ie - re) / 2))
    };
  }, [Bt, Kt, ve.width, ve.height, ie]), rn = c.useCallback(
    (b, $) => ({
      x: Math.max(-ft.maxX, Math.min(ft.maxX, Math.round(b))),
      y: Math.max(-ft.maxY, Math.min(ft.maxY, Math.round($)))
    }),
    [ft.maxX, ft.maxY]
  ), bt = c.useMemo(
    () => Bt ? rn(U.x, U.y) : { x: 0, y: 0 },
    [Bt, rn, U.x, U.y]
  ), We = c.useCallback(() => {
    de("fit"), Ne(1), ge({ x: 0, y: 0 });
  }, []), gt = c.useCallback((b) => {
    const $ = Ys(b);
    de("custom"), Ne($), $ <= 1 && ge({ x: 0, y: 0 });
  }, []);
  c.useEffect(() => {
    const b = hn.current;
    if (!b) return;
    const $ = (se) => {
      if (!(se.ctrlKey || se.metaKey)) return;
      se.preventDefault();
      const re = se.deltaY < 0 ? 1.2 : 1 / 1.2;
      de("custom"), Ne((ue) => {
        const Oe = Ys(ue * re);
        return Oe <= 1 && ge({ x: 0, y: 0 }), Oe;
      });
    };
    return b.addEventListener("wheel", $, { passive: !1 }), () => {
      b.removeEventListener("wheel", $);
    };
  }, []), c.useEffect(() => () => {
    Je.current?.(), Je.current = null;
  }, []);
  const be = c.useMemo(() => ka(m), [m]), Xt = c.useMemo(
    () => Qs(
      a.tracks,
      fe,
      a.settings.fps
    ),
    [a.tracks, fe, a.settings.fps]
  ), Ze = c.useMemo(
    () => nr(a, R, fe),
    [a, R, fe]
  ), vn = Math.max(2, Xt.reduce((b, $) => b + $.text.split(/\r?\n/).length, 0)), tn = he(fe), Un = (b) => b ? a.tracks.filter(Pt).flatMap(($) => $.clips).find(($) => $.id === b && $.enabled) : void 0, Ot = c.useMemo(
    () => er(a, fe),
    [a, fe]
  ), jn = Ot[0]?.clip, vt = c.useMemo(
    () => i && !y ? [] : Ot.slice(1),
    [i, y, Ot]
  ), on = c.useMemo(
    () => i && !y ? [] : tr(a.tracks, fe),
    [i, y, a.tracks, fe]
  ), Tn = c.useMemo(
    () => Fe ? on.map((b) => ({ ...b, elementVolume: 0 })) : on,
    [on, Fe]
  ), ct = go(
    Tn,
    y,
    d,
    g,
    p
  ), Q = i && !y ? R : jn, Mt = c.useMemo(
    () => Q ? a.tracks.find((b) => b.clips.some(($) => $.id === Q.id)) : void 0,
    [a.tracks, Q]
  ), En = c.useMemo(
    () => a.tracks.some((b) => b.kind === "audio" && Pt(b) && b.solo),
    [a.tracks]
  ), xn = Mt ? typeof Mt.volumeDb == "number" ? Mt.volumeDb : typeof Mt.metadata?.volumeDb == "number" ? Mt.metadata.volumeDb : void 0 : void 0, It = Math.max(0, Math.min(1, Er(xn))), lt = Fe || !Mt || Mt.muted || !Pt(Mt) || En && !Mt.solo || It <= 0, Ce = !!Q, u = !!(Q && !si(Q) && vt.length === 0), T = Ze?.blendOptions, M = Q && (Q.id === T?.fromSeed || Q.id === T?.toSeed) ? T : void 0, F = M ? Un(Q?.id === M.fromSeed ? M.toSeed : M.fromSeed) : void 0, J = c.useMemo(
    () => a.nodeGraphs.find((b) => b.id === Q?.nodeGraphId) ?? l,
    [a.nodeGraphs, Q?.nodeGraphId, l]
  ), ee = Q?.metadata?.storyboard === !0, B = !!(!C && !M && tc(J, be) && (!Q || !ee && Q.mediaRef.kind !== "missing")), D = !C;
  en.current = B, gn.current = D;
  const Y = B ? Jo : Ir, ne = B ? Qo : jr, _e = Q?.mediaRef.uri ? d?.[Q.mediaRef.uri] : void 0;
  c.useEffect(() => {
    $e.current = !1, ht.current = null, et(!1), ot(null);
    for (const b of [
      Lt.current,
      an.current,
      Et.current,
      Ct.current
    ]) {
      const $ = b?.getContext("2d");
      b && $ && $.clearRect(0, 0, b.width, b.height);
    }
    ke.syncLookaheadPins([]);
  }, [Ae]), c.useEffect(() => {
    ot(null);
  }, [Q?.id, _e]), nt.current !== Q?.id && (nt.current && Q?.id && Q.mediaRef.kind !== "missing" && !ee ? pt.current = {
    clipId: Q.id,
    startMs: typeof performance < "u" ? performance.now() : Date.now()
  } : pt.current = null, nt.current = Q?.id), (!Q || Q.mediaRef.kind === "missing" || tt === Q.id) && ($e.current = !1);
  const st = c.useCallback((b) => {
    et(b), b && ot(null);
  }, []), rt = c.useCallback(() => {
    Zn.current || ((en.current || gn.current) && qt.current(), en.current || Qt.current());
  }, []), Pe = c.useCallback(() => {
    Q?.id && ot(Q.id);
  }, [Q?.id]), je = c.useCallback(() => {
    at.current.getImageDataCallCount += 1;
  }, []), Ue = zs(
    Q,
    Q ? tn - he(Q.timelineStart) : 0,
    y,
    lt,
    Y,
    ne,
    d,
    g,
    p,
    u,
    {
      volume: It,
      onAudioStatus: In,
      retrySignal: Wn,
      zeroCopy: B,
      liveHandleRef: ht,
      onReadyChange: st,
      onFrameAvailable: rt,
      onError: Pe,
      onGetImageDataCall: je
    }
  ), Te = ct.status === "error" ? ct : Jt.status === "error" ? Jt : ct.status === "blocked" ? ct : Jt.status === "blocked" ? Jt : { status: "idle" }, A = c.useCallback(() => {
    ct.retryAudioPlayback(), fn((b) => b + 1);
  }, [ct.retryAudioPlayback]), X = c.useCallback(() => {
    xe((b) => b + 1);
  }, []), Se = fo(
    D ? vt : [],
    y,
    d,
    g,
    p,
    D,
    X,
    rt
  ), Ve = bo(
    D ? [] : vt,
    y,
    Y,
    ne,
    d,
    g,
    p,
    je
  ), _t = Ze?.transition.durationSec ?? 0, xt = F ? he(F.sourceRange.duration) : 0, it = (F?.id === M?.fromSeed ? xt - _t : 0) + _t * (M?.progress ?? 0), Le = zs(
    F?.id !== Q?.id ? F : null,
    it,
    !1,
    !0,
    Y,
    ne,
    d,
    g,
    p,
    !1,
    {
      onGetImageDataCall: je
    }
  ), jt = c.useMemo(() => ({
    ...Q && !B ? { [Q.id]: Ue ?? za(Q, Y, ne) } : {},
    ...F && !B ? { [F.id]: Le ?? za(F, Y, ne) } : {}
  }), [Q, Ue, F, Le, B, Y, ne]), Xe = B ? !!(Q && tt !== Q.id && (wt || $e.current)) : !!(ur(Q?.id, jt, M) || ee), zt = B ? Xe ? "true" : void 0 : Ue ? "true" : void 0;
  c.useEffect(() => {
    const b = B && !!ht.current?.ready;
    y && Ce && !Xe && !b && Q?.mediaRef.kind !== "missing" && (at.current.notReadyFlashCount += 1);
  }, [y, Ce, Xe, B, Q?.mediaRef.kind]), c.useEffect(() => {
    const b = /* @__PURE__ */ new Set();
    if (d)
      for (const $ of a.tracks)
        for (const se of $.clips) {
          const re = d[se.mediaRef.uri];
          re && b.add(re);
        }
    ke.pruneUnusedUrls(b);
  }, [a.tracks, d]);
  const Dt = c.useCallback(
    (b) => {
      if (!d) return;
      const $ = nc(a.tracks, b, Tr), se = [];
      for (const re of $) {
        const ue = d[re.uri];
        !ue || !/^ovs-media:\/\/local\/[a-f0-9]+$/.test(ue) || se.push({
          pinId: re.pinId,
          url: ue,
          kind: re.kind,
          seekTimeSec: re.sourceStartSec
        });
      }
      ke.syncLookaheadPins(se);
    },
    [a.tracks, d]
  );
  c.useEffect(() => {
    Dt(tn);
  }, [Dt, tn]);
  const Me = c.useMemo(
    () => sr(
      a,
      R,
      fe,
      y
    ),
    [a, R, fe, y]
  ), Ie = c.useMemo(
    () => or(a, R, fe, y),
    [a, R, fe, y]
  ), Be = c.useMemo(
    () => ir(
      a,
      R,
      fe,
      y
    ),
    [a, R, fe, y]
  ), Ft = c.useMemo(
    () => cr(
      a,
      R,
      fe,
      y
    ),
    [a, R, fe, y]
  ), yn = c.useMemo(() => {
    if (!C || !l)
      return null;
    const b = _ ?? {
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
      const $ = ri(a, {
        ...b,
        mode: "human_confirmed_apply",
        expectedRevision: a.revision
      });
      return {
        graph: $.nodeGraphs.find((re) => re.id === l.id) ?? $.nodeGraphs[0] ?? l,
        luts: ka($.luts),
        label: b.summaryZh ?? "Bot 新方案"
      };
    } catch {
      return {
        graph: l,
        luts: be,
        label: b.summaryZh ?? "Bot 新方案"
      };
    }
  }, [C, l, _, a, be]);
  c.useEffect(() => {
    if (B) {
      Rt(!1), Ut.current?.dispose(), Ke.current?.dispose(), Ut.current = null, Ke.current = null;
      return;
    }
    let b = !1;
    Rt(!1);
    const $ = Ms(), se = Ms();
    return Ut.current = $, Ke.current = se, Promise.all([
      $.initialize(Lt.current),
      se.initialize(Ct.current)
    ]).then(() => {
      b || Rt(!0);
    }), () => {
      b = !0, $.dispose(), se.dispose(), Ut.current = null, Ke.current = null;
    };
  }, [B]);
  const cn = c.useCallback(() => {
    if (typeof window > "u") return;
    const b = ke.getStats(), $ = {
      zeroCopyDrawCount: at.current.zeroCopyDrawCount,
      rgbaFallbackDrawCount: at.current.rgbaFallbackDrawCount,
      getImageDataCallCount: at.current.getImageDataCallCount,
      overlayZeroCopyDrawCount: at.current.overlayZeroCopyDrawCount,
      notReadyFlashCount: at.current.notReadyFlashCount,
      cutTransitionLatenciesMs: [...at.current.cutTransitionLatenciesMs],
      poolHits: b.hits,
      poolMisses: b.misses,
      videoPoolSize: b.videoPoolSize,
      audioPoolSize: b.audioPoolSize,
      canvasWidth: Y,
      canvasHeight: ne,
      zeroCopyActive: B
    };
    window.__OVS_PREVIEW_PERF__ = $;
  }, [Y, ne, B]), Ht = c.useCallback(() => {
    if (B && Q) {
      const b = Lt.current, $ = ht.current;
      if (b && $ && $.ready && ($.kind === "image" || $.element.readyState >= 2 && !$.element.seeking)) {
        const re = b.getContext("2d");
        if (re && ac(re, $.element, Y, ne, u) && ($e.current = !0, at.current.zeroCopyDrawCount += 1, pt.current && pt.current.clipId === Q.id)) {
          const ue = typeof performance < "u" ? performance.now() : Date.now();
          at.current.cutTransitionLatenciesMs.push(
            Number(Math.max(0, ue - pt.current.startMs).toFixed(2))
          ), pt.current = null;
        }
      }
    }
    if (D) {
      const b = an.current;
      if (b) {
        const $ = b.getContext("2d");
        if ($) {
          $.clearRect(0, 0, Y, ne);
          const se = Se.current;
          if (se.length > 0) {
            let re = !1;
            for (const ue of se) {
              if (!(ue.ready && (ue.kind === "image" || ue.element.readyState >= 2 && !ue.element.seeking))) continue;
              const qe = ue.kind === "video" ? ue.element.videoWidth : ue.element.naturalWidth, Ge = ue.kind === "video" ? ue.element.videoHeight : ue.element.naturalHeight;
              if (!qe || !Ge) continue;
              const Ee = Math.min(Y / qe, ne / Ge), At = qe * Ee, De = Ge * Ee;
              $.drawImage(
                ue.element,
                (Y - At) / 2,
                (ne - De) / 2,
                At,
                De
              ), re = !0;
            }
            re && (at.current.overlayZeroCopyDrawCount += 1);
          }
        }
      }
    }
    cn();
  }, [
    B,
    D,
    Q,
    Y,
    ne,
    u,
    cn
  ]);
  qt.current = Ht, c.useEffect(() => {
    if (!B && !D) {
      cn();
      return;
    }
    Ht();
  }, [
    B,
    D,
    wt,
    St,
    vt,
    Q?.id,
    fe,
    Ht,
    cn
  ]), c.useEffect(() => {
    if (!y || !B && !D) return;
    let b = !1, $ = 0, se = 0;
    const re = (ue) => {
      b || (Ht(), ue - se >= 250 && (se = ue, Dt(he(bn.current))), $ = requestAnimationFrame(re));
    };
    return $ = requestAnimationFrame(re), () => {
      b = !0, cancelAnimationFrame($);
    };
  }, [y, B, D, Ht, Dt]);
  const Vn = c.useCallback(() => {
    B || !Qe || !J || !Xe || !Ss(J)?.ok || (Is({
      graph: J,
      luts: be,
      activeClip: Q ?? null,
      width: Y,
      height: ne,
      renderer: Ut.current ?? void 0,
      transitionBlend: M,
      decodedFrames: jt
    }), at.current.rgbaFallbackDrawCount += 1, C && yn && Ct.current && (Ke.current?.attachFallbackCanvas(Ct.current), Ss(yn.graph)?.ok && Is({
      graph: yn.graph,
      luts: yn.luts,
      activeClip: Q ?? null,
      width: Y,
      height: ne,
      renderer: Ke.current ?? void 0,
      transitionBlend: M,
      decodedFrames: jt
    })), cn());
  }, [
    B,
    Qe,
    Xe,
    J,
    be,
    Q,
    jt,
    fe,
    Y,
    ne,
    C,
    yn,
    M,
    cn
  ]);
  Qt.current = Vn, c.useEffect(() => {
    Vn();
  }, [Vn]), c.useEffect(() => {
    if (D) return;
    const b = an.current;
    if (!b) return;
    const $ = b.getContext("2d");
    if (!$) return;
    if (vt.length === 0) {
      $.clearRect(0, 0, Y, ne);
      return;
    }
    const se = vt.map((Oe) => Ve[Oe.clip.id]), re = cc(Y, ne, se);
    if ($.clearRect(0, 0, Y, ne), !re) return;
    const ue = typeof $.createImageData == "function" ? $.createImageData(Y, ne) : new ImageData(Y, ne);
    ue.data.set(re.data), $.putImageData(ue, 0, 0);
  }, [D, vt, Ve, Y, ne]), c.useEffect(() => {
    const b = Et.current;
    if (!b) return;
    const $ = b.getContext("2d");
    if (!$) return;
    if (Be) {
      const re = wi({
        scene: Be.scene,
        timeSec: Be.localTimeSec,
        width: Y,
        height: ne
      });
      ya($, re);
      return;
    }
    if (Ie) {
      const re = Si({
        scene: Ie.scene,
        timeSec: Ie.localTimeSec,
        width: Y,
        height: ne
      });
      ya($, re);
      return;
    }
    if (Ft) {
      const re = Mi({
        templateId: Ft.templateId,
        timeSec: Ft.localTimeSec,
        params: Ft.params,
        width: Y,
        height: ne
      });
      ya($, re);
      return;
    }
    if (!Me) {
      $.clearRect(0, 0, Y, ne);
      return;
    }
    const se = Ii({
      templateId: Me.templateId,
      timeSec: Me.localTimeSec,
      params: Me.params,
      width: Y,
      height: ne
    });
    ya($, se);
  }, [Be, Ie, Ft, Me, Y, ne]);
  const da = (b) => {
    const $ = pn.current;
    if (!$) return;
    const se = $.getBoundingClientRect();
    if (se.width <= 0) return;
    const re = Math.round(
      Math.max(0, Math.min(100, (b - se.left) / se.width * 100))
    );
    V(re);
  }, ua = (b) => {
    if (b.stopPropagation(), b.preventDefault(), He.current = b.pointerId, K(!0), typeof b.currentTarget.setPointerCapture == "function")
      try {
        b.currentTarget.setPointerCapture(b.pointerId);
      } catch {
      }
    da(b.clientX);
  }, qn = (b) => {
    ae && (He.current !== null && typeof b.pointerId == "number" && b.pointerId !== He.current || (b.stopPropagation(), da(b.clientX)));
  }, ma = (b) => {
    if (ae && !(He.current !== null && typeof b.pointerId == "number" && b.pointerId !== He.current) && (b.stopPropagation(), He.current = null, K(!1), typeof b.currentTarget.releasePointerCapture == "function"))
      try {
        b.currentTarget.releasePointerCapture(b.pointerId);
      } catch {
      }
  }, Rn = (b) => {
    if (!Bt || typeof b.button == "number" && b.button !== 0 || b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]'))
      return;
    b.preventDefault(), Je.current?.(), Je.current = null;
    const $ = b.currentTarget, se = b.pointerId;
    if (ze.current = se, typeof $.setPointerCapture == "function")
      try {
        $.setPointerCapture(se);
      } catch {
      }
    const re = b.clientX, ue = b.clientY, Oe = bt.x, qe = bt.y, Ge = (De) => {
      const nn = De;
      if (ze.current !== null && typeof nn.pointerId == "number" && nn.pointerId !== ze.current || !Number.isFinite(nn.clientX) || !Number.isFinite(nn.clientY))
        return;
      const pa = nn.clientX - re, Kn = nn.clientY - ue;
      ge(rn(Oe + pa, qe + Kn));
    }, Ee = () => {
      if (ze.current = null, typeof window < "u" && (window.removeEventListener("pointermove", Ge), window.removeEventListener("pointerup", At), window.removeEventListener("pointercancel", At), window.removeEventListener("blur", At)), typeof $.releasePointerCapture == "function")
        try {
          $.releasePointerCapture(se);
        } catch {
        }
    }, At = (De) => {
      De.type !== "blur" && ze.current !== null && typeof De.pointerId == "number" && De.pointerId !== ze.current || (Je.current = null, Ee(), Yt(!1));
    };
    typeof window < "u" && (window.addEventListener("pointermove", Ge), window.addEventListener("pointerup", At), window.addEventListener("pointercancel", At), window.addEventListener("blur", At)), Je.current = Ee, Yt(!0);
  }, Gt = Math.max(0, Math.min(100, Z)), ha = mr(a).length, dt = te === "custom" && Ks.some((b) => Math.abs(b - ie) < 1e-4), Sa = te === "fit" ? "fit" : String(ie), ln = {
    ...Kt ? {
      width: `${Kt.width}px`,
      height: `${Kt.height}px`
    } : {},
    ...te === "custom" ? {
      transform: `translate3d(${bt.x}px, ${bt.y}px, 0) scale(${$t})`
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
          /* @__PURE__ */ t.jsx("div", { className: "aio-preview-head-left", children: /* @__PURE__ */ t.jsx("span", { className: "aio-preview-clip-name", children: R?.name ?? (n === "zh-CN" ? "主画面预览" : "Program Preview") }) }),
          /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-head-right", children: [
            /* @__PURE__ */ t.jsxs("div", { className: "aio-preview-zoom-controls", role: "group", "aria-label": n === "zh-CN" ? "预览缩放" : "Preview Zoom", children: [
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-out-btn",
                  "aria-label": n === "zh-CN" ? "缩小预览" : "Zoom out preview",
                  title: n === "zh-CN" ? "缩小预览 (Ctrl/Cmd+滚轮)" : "Zoom out (Ctrl/Cmd+Wheel)",
                  disabled: te === "custom" && ie <= ts,
                  onClick: () => gt(Js($t, "out")),
                  children: "-"
                }
              ),
              /* @__PURE__ */ t.jsxs(
                "select",
                {
                  className: "aio-preview-zoom-select",
                  "data-testid": "preview-zoom-select",
                  "aria-label": n === "zh-CN" ? "预览缩放比例" : "Preview zoom scale",
                  value: Sa,
                  onChange: (b) => {
                    const $ = b.target.value;
                    $ === "fit" ? We() : gt(Number($));
                  },
                  children: [
                    /* @__PURE__ */ t.jsx("option", { value: "fit", children: n === "zh-CN" ? "适应" : "Fit" }),
                    te === "custom" && !dt && /* @__PURE__ */ t.jsxs("option", { value: String(ie), children: [
                      Math.round(ie * 100),
                      "%"
                    ] }),
                    Ks.map((b) => /* @__PURE__ */ t.jsxs("option", { value: String(b), children: [
                      Math.round(b * 100),
                      "%"
                    ] }, b))
                  ]
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact aio-zoom-step-btn",
                  "data-testid": "preview-zoom-in-btn",
                  "aria-label": n === "zh-CN" ? "放大画面" : "Zoom in preview",
                  title: n === "zh-CN" ? "放大画面 (Ctrl/Cmd+滚轮)" : "Zoom in (Ctrl/Cmd+Wheel)",
                  disabled: te === "custom" && ie >= ns,
                  onClick: () => gt(Js($t, "in")),
                  children: "+"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: `btn btn-secondary btn-compact ${te === "fit" ? "aio-btn-active" : ""}`,
                  "data-testid": "preview-zoom-fit-btn",
                  title: n === "zh-CN" ? "适应窗口大小 (双击画面还原)" : "Fit to viewport (double-click to reset)",
                  onClick: We,
                  children: n === "zh-CN" ? "适应" : "Fit"
                }
              )
            ] }),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${C ? "aio-btn-active" : ""}`,
                "data-testid": "split-compare-toggle",
                "data-ovs-target": "zone:split_compare",
                "aria-pressed": C,
                onClick: z,
                children: n === "zh-CN" ? "分屏对比" : "Split Compare"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "toggle-bot-cursors-btn",
                "aria-pressed": !H,
                onClick: ce,
                children: H ? n === "zh-CN" ? "显示指针" : "Show Cursors" : n === "zh-CN" ? "隐藏指针" : "Hide Cursors"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${I ? "aio-btn-active" : ""}`,
                "data-testid": "preview-expand-toggle",
                "aria-pressed": I,
                title: I ? n === "zh-CN" ? "还原布局 (Esc)" : "Restore Layout (Esc)" : n === "zh-CN" ? "放大预览" : "Expand Preview",
                onClick: () => N?.(),
                children: I ? n === "zh-CN" ? "还原布局" : "Restore Layout" : n === "zh-CN" ? "放大预览" : "Expand Preview"
              }
            )
          ] })
        ] }),
        !!ha && /* @__PURE__ */ t.jsxs(
          "button",
          {
            type: "button",
            className: "aio-unbound-badge",
            "data-testid": "unbound-badge",
            onClick: () => j?.(),
            children: [
              "含未绑定占位分镜 (",
              ha,
              ") — 请导入实片后再导出"
            ]
          }
        ),
        /* @__PURE__ */ t.jsxs("div", { className: "aio-viewport-shell", children: [
          /* @__PURE__ */ t.jsx(
            "div",
            {
              ref: hn,
              className: `aio-viewport-stage-box ${Bt ? "aio-viewport-pannable" : ""} ${we ? "aio-viewport-panning" : ""}`,
              "data-testid": "preview-viewport-stage-box",
              children: /* @__PURE__ */ t.jsxs(
                "div",
                {
                  ref: pn,
                  className: `aio-viewport-frame aio-aspect-${G.replace(":", "-")}`,
                  "data-testid": "preview-viewport-frame",
                  "data-preview-zoom-mode": te,
                  "data-preview-zoom-scale": $t.toFixed(2),
                  "data-preview-pan-x": String(bt.x),
                  "data-preview-pan-y": String(bt.y),
                  style: ln,
                  onDragOver: (b) => {
                    !Ce && j && b.dataTransfer.types.includes("Files") && b.preventDefault();
                  },
                  onDrop: (b) => {
                    !Ce && j && b.dataTransfer.files.length && (b.preventDefault(), j(Array.from(b.dataTransfer.files)));
                  },
                  onPointerDown: Rn,
                  onDoubleClick: (b) => {
                    b.target instanceof Element && b.target.closest('[data-testid="split-compare-divider"]') || We();
                  },
                  children: [
                    !Ce && /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview", "data-testid": "blank-preview", children: [
                      /* @__PURE__ */ t.jsx("strong", { children: "从第一镜开始" }),
                      /* @__PURE__ */ t.jsxs("div", { className: "aio-blank-preview-actions", children: [
                        /* @__PURE__ */ t.jsx(
                          "button",
                          {
                            type: "button",
                            className: "btn btn-primary",
                            "data-testid": "blank-import-media",
                            disabled: !j,
                            onClick: () => j?.(),
                            children: "+ 导入本地素材"
                          }
                        ),
                        /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: q, children: "AI 生成首镜" }),
                        W && /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary", onClick: W, children: "打开工程" })
                      ] }),
                      /* @__PURE__ */ t.jsx("p", { children: s ? "拖拽视频、图片或音频到此处，或在左侧直接向协作团队描述你想做的成片" : "拖拽视频、图片或音频到此处，或在 Orca 团队会话中直接描述你想做的成片" })
                    ] }),
                    Ce && !Xe && /* @__PURE__ */ t.jsx("div", { className: "aio-preview-media-status", role: "status", "data-testid": "preview-media-status", children: Q?.mediaRef.kind === "missing" ? "媒体文件缺失，请重新导入" : "素材未就绪或待解码" }),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Lt,
                        width: Y,
                        height: ne,
                        className: "aio-preview-canvas",
                        "data-testid": "compositor-preview-canvas",
                        "data-storyboard": Q?.metadata?.storyboard === !0 ? Q.name : void 0,
                        "data-decoded-media": zt,
                        "data-active-transition-preset": Ze?.transition.presetId ?? "",
                        hidden: !Xe,
                        "aria-label": n === "zh-CN" ? "实时画面预览" : "Program preview canvas"
                      },
                      B ? "zero-copy-2d" : "rgba-compositor"
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: an,
                        width: Y,
                        height: ne,
                        className: "aio-preview-video-overlay-canvas",
                        "data-testid": "preview-video-overlay-canvas",
                        "data-overlay-count": vt.length,
                        "data-overlay-clip-ids": vt.map((b) => b.clip.id).join(","),
                        hidden: !Ce || vt.length === 0,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ t.jsx(
                      "canvas",
                      {
                        ref: Et,
                        width: Y,
                        height: ne,
                        className: "aio-preview-motion-canvas",
                        "data-testid": "preview-motion-overlay-canvas",
                        "data-motion-template": Me?.templateId ?? "",
                        "data-motion-window-mode": Me?.mode ?? "",
                        hidden: !Ce,
                        "aria-hidden": "true"
                      }
                    ),
                    Ce && Ze && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill",
                        "data-testid": "preview-live-transition-badge",
                        children: n === "zh-CN" ? `转场 · ${Ze.displayNameZh} ${Math.round(Ze.progress * 100)}%` : `Transition · ${Ze.displayNameEn} ${Math.round(Ze.progress * 100)}%`
                      }
                    ),
                    Ce && !Ze && Be && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-math-explainer-badge",
                        children: n === "zh-CN" ? `公式动效 · ${Be.titleZh}` : `Math Motion · ${Be.titleEn}`
                      }
                    ),
                    Ce && !Ze && !Be && Ie && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-3d-badge",
                        children: n === "zh-CN" ? `3D · ${Ie.titleZh}` : `3D · ${Ie.titleEn}`
                      }
                    ),
                    Ce && !Ze && !Be && !Ie && Ft && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-programmatic-badge",
                        children: n === "zh-CN" ? `编程动效 · ${Ft.titleZh}` : `Motion Canvas · ${Ft.titleEn}`
                      }
                    ),
                    Ce && !Ze && !Be && !Ie && !Ft && Me && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-transition-pill aio-preview-motion-pill",
                        "data-testid": "preview-live-motion-badge",
                        children: n === "zh-CN" ? `动效 · ${Me.nameZh}` : `Motion · ${Me.nameEn}`
                      }
                    ),
                    Ce && Xt.length > 0 && /* @__PURE__ */ t.jsx(
                      "div",
                      {
                        className: "aio-preview-subtitle-overlay",
                        "data-testid": "preview-subtitle-overlay",
                        "aria-live": "polite",
                        children: /* @__PURE__ */ t.jsx("div", { className: "aio-preview-subtitle-text", style: vn > 2 ? {
                          WebkitLineClamp: vn,
                          fontSize: `${10.5 / vn}cqh`
                        } : void 0, children: Xt.map((b, $) => /* @__PURE__ */ t.jsxs(
                          "span",
                          {
                            className: "aio-preview-subtitle-line",
                            style: { whiteSpace: "pre-line", color: b.style && /^#[0-9a-f]{6}$/i.test(b.style.color) ? b.style.color : void 0 },
                            "data-testid": `preview-subtitle-cue-${b.id}`,
                            children: [
                              $ > 0 && /* @__PURE__ */ t.jsx("br", {}),
                              b.text
                            ]
                          },
                          b.id
                        )) })
                      }
                    ),
                    Ce && C && /* @__PURE__ */ t.jsxs(
                      "div",
                      {
                        className: "aio-split-compare-overlay",
                        "data-testid": "split-compare-overlay",
                        children: [
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-after-clip",
                              style: { clipPath: `inset(0 0 0 ${Gt}%)` },
                              children: /* @__PURE__ */ t.jsx(
                                "canvas",
                                {
                                  ref: Ct,
                                  width: Xs,
                                  height: Gs,
                                  className: "aio-preview-canvas aio-preview-canvas-after",
                                  "data-testid": "split-compare-after-canvas",
                                  hidden: !Xe
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-left", children: n === "zh-CN" ? "修改前" : "Before" }),
                          /* @__PURE__ */ t.jsx("span", { className: "aio-split-badge aio-split-badge-right", children: n === "zh-CN" ? "Bot 新方案" : "Bot Proposal" }),
                          /* @__PURE__ */ t.jsx(
                            "div",
                            {
                              className: "aio-split-divider",
                              "data-testid": "split-compare-divider",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": n === "zh-CN" ? "拖动分屏对比线" : "Drag split compare divider",
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-valuenow": Gt,
                              tabIndex: 0,
                              style: { left: `${Gt}%` },
                              onMouseDown: (b) => b.stopPropagation(),
                              onDoubleClick: (b) => b.stopPropagation(),
                              onPointerDown: ua,
                              onPointerMove: qn,
                              onPointerUp: ma,
                              onPointerCancel: ma,
                              onKeyDown: (b) => {
                                b.key === "ArrowLeft" ? (b.preventDefault(), V(Math.max(0, Gt - 5))) : b.key === "ArrowRight" && (b.preventDefault(), V(Math.min(100, Gt + 5)));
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
          Ce && C && /* @__PURE__ */ t.jsxs("div", { className: "aio-split-range-bar", children: [
            /* @__PURE__ */ t.jsx("span", { className: "aio-muted-text", children: "修改前" }),
            /* @__PURE__ */ t.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 100,
                step: 1,
                value: Gt,
                "aria-label": "分屏对比位置",
                "data-testid": "split-compare-range",
                onChange: (b) => V(Number(b.target.value))
              }
            ),
            /* @__PURE__ */ t.jsxs("span", { className: "aio-muted-text", children: [
              "Bot 新方案（",
              Gt,
              "%）"
            ] })
          ] })
        ] }),
        !Fe && (Te.status === "blocked" || Te.status === "error") && /* @__PURE__ */ t.jsxs(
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
              background: Te.status === "blocked" ? "rgba(251, 191, 36, 0.14)" : "rgba(248, 113, 113, 0.15)",
              color: Te.status === "blocked" ? "#fbbf24" : "#f87171"
            },
            children: [
              /* @__PURE__ */ t.jsx("span", { children: Te.message ?? (Te.status === "blocked" ? "音频播放被浏览器限制，请点击启用声音" : "音频加载失败，请检查素材文件") }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  type: "button",
                  className: "btn btn-secondary btn-compact",
                  "data-testid": "preview-audio-retry-btn",
                  onClick: A,
                  children: Te.status === "blocked" ? "启用音频" : "重试音频"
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
                disabled: !k,
                title: "撤销 (Cmd+Z)",
                onClick: O,
                children: n === "zh-CN" ? "撤销" : "Undo"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: "btn btn-secondary btn-compact",
                "data-testid": "topbar-redo-btn",
                disabled: !L,
                title: "重做 (Cmd+Shift+Z)",
                onClick: E,
                children: n === "zh-CN" ? "重做" : "Redo"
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
                onClick: S,
                children: y ? n === "zh-CN" ? "⏸ 暂停" : "⏸ Pause" : n === "zh-CN" ? "▶ 播放" : "▶ Play"
              }
            ),
            /* @__PURE__ */ t.jsx(
              "button",
              {
                type: "button",
                className: `btn btn-secondary btn-compact ${Fe ? "aio-btn-active" : ""}`,
                "data-testid": "preview-mute-toggle",
                "aria-pressed": Fe,
                "aria-label": Fe ? n === "zh-CN" ? "取消静音" : "Unmute" : n === "zh-CN" ? "静音预览" : "Mute",
                title: Fe ? n === "zh-CN" ? "取消静音" : "Unmute preview" : n === "zh-CN" ? "静音预览" : "Mute preview",
                onClick: () => kt((b) => !b),
                children: Fe ? "🔇" : "🔊"
              }
            ),
            /* @__PURE__ */ t.jsx(
              sc,
              {
                subscribePlayhead: f,
                getPlayhead: v,
                fallbackPlayhead: fe
              }
            )
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: "aio-transport-right", children: ["16:9", "9:16", "1:1"].map((b) => /* @__PURE__ */ t.jsx(
            "button",
            {
              type: "button",
              className: `aio-ratio-btn ${G === b ? "aio-ratio-active" : ""}`,
              "data-testid": `aspect-btn-${b}`,
              onClick: () => w(b),
              children: b
            },
            b
          )) })
        ] })
      ]
    }
  );
}), lc = [
  ["startImageUrl", "首帧图片"],
  ["endImageUrl", "尾帧图片"],
  ["videoUrl", "源视频"],
  ["referenceImageUrls", "参考图片"],
  ["referenceVideoUrls", "参考视频"],
  ["referenceAudioUrls", "参考音频"]
];
function Ec({ project: e, clip: n, queueAvailable: s, ready: a, quote: r, run: i, adopt: l, audition: d, openSettings: g, focusPrompt: p }) {
  const [m, h] = c.useState(!1), [f, v] = c.useState([]), [y, k] = c.useState(""), L = c.useRef(null);
  c.useEffect(() => {
    p && L.current?.focus();
  }, [p]);
  const [H, C] = c.useState(5), [Z, _] = c.useState("480p"), [I, N] = c.useState("16:9"), [j, W] = c.useState(!1), [q, S] = c.useState({}), [O, E] = c.useState(), [ce, z] = c.useState(!1), [V, R] = c.useState(), G = e.modelPoolConfig ?? li, w = c.useMemo(() => di(G.customFalEndpoints).filter((U) => U.modality === "video" && G.enabledModelIds.includes(U.modelId)), [G]), ae = n?.id ?? "new-shot", K = c.useMemo(() => {
    const U = f.filter((we) => w.some((Yt) => Yt.modelId === we)), ge = (we) => q[we]?.trim().split(/\s+/).filter(Boolean);
    return {
      projectId: e.id,
      clipId: ae,
      prompt: y.trim(),
      endpointIds: (U.length ? U : w.slice(0, 1).map((we) => we.modelId)).slice(0, m ? 3 : 1),
      dispatchMode: m ? "multi_model" : "single",
      durationSec: H,
      resolution: Z,
      aspectRatio: I,
      audio: j,
      startImageUrl: q.startImageUrl?.trim() || void 0,
      endImageUrl: q.endImageUrl?.trim() || void 0,
      videoUrl: q.videoUrl?.trim() || void 0,
      referenceImageUrls: ge("referenceImageUrls"),
      referenceVideoUrls: ge("referenceVideoUrls"),
      referenceAudioUrls: ge("referenceAudioUrls")
    };
  }, [y, w, f, m, ae, e.id, H, Z, I, j, q]);
  c.useEffect(() => {
    if (!s || !a || !r || !K.prompt || !K.endpointIds.length || !K.durationSec || K.durationSec < 2 || K.durationSec > 45) return;
    let U = !0;
    const ge = setTimeout(() => {
      r(K).then((we) => {
        U && E({ request: K, quote: we });
      }).catch(() => {
        U && E({ request: K, quote: { ok: !1, code: "QUOTE_FAILED", messageZh: "无法报价，请检查素材链接与模型参数。" } });
      });
    }, 250);
    return () => {
      U = !1, clearTimeout(ge);
    };
  }, [s, a, r, K, e.costLedger, e.budgetGuard]);
  const te = O?.request === K ? O.quote : void 0, de = te?.ok ? te.reservedCostUsd : te?.estimatedCostUsd, ie = e.tracks.filter((U) => U.kind === "take-candidates").flatMap((U) => U.clips.flatMap((ge) => ge.takes.filter((we) => we.mediaRef.metadata?.gatewayProviderId === "fal").map((we) => ({ carrier: ge, take: we })))), Ne = async () => {
    if (!(ce || !te?.ok)) {
      z(!0), R(void 0);
      try {
        R(await i({ ...K, confirmedMaxCostUsd: te.reservedCostUsd }));
      } catch {
        R({ ok: !1, messageZh: "生成任务失败，请检查密钥和网络。" });
      } finally {
        z(!1);
      }
    }
  };
  return /* @__PURE__ */ t.jsxs("section", { className: "aio-pro-section aio-fal-generate-card", "data-testid": "pro-drawer-ai-generate", children: [
    /* @__PURE__ */ t.jsx("strong", { children: "AI 生成镜头" }),
    /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
      "画面描述",
      /* @__PURE__ */ t.jsx("textarea", { ref: L, value: y, maxLength: 4e3, disabled: ce, onChange: (U) => k(U.target.value) })
    ] }),
    s ? a ? /* @__PURE__ */ t.jsxs("fieldset", { disabled: ce, children: [
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: m, onChange: (U) => h(U.target.checked) }),
        "多模型对比"
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "模型",
        /* @__PURE__ */ t.jsxs(
          "select",
          {
            multiple: m,
            value: m ? [...K.endpointIds] : K.endpointIds[0] ?? "",
            onChange: (U) => v(Array.from(U.target.selectedOptions, (ge) => ge.value).slice(0, 3)),
            children: [
              !w.length && /* @__PURE__ */ t.jsx("option", { value: "", children: "未启用视频模型" }),
              w.map((U) => /* @__PURE__ */ t.jsx("option", { value: U.modelId, children: U.displayName }, U.modelId))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "搜索与启用模型" }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "时长（秒）",
        /* @__PURE__ */ t.jsx("input", { type: "number", min: 2, max: 45, value: H, onChange: (U) => C(Number(U.target.value)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "分辨率",
        /* @__PURE__ */ t.jsx("select", { value: Z, onChange: (U) => _(Cs.parse(U.target.value)), children: Cs.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
        "画面比例",
        /* @__PURE__ */ t.jsx("select", { value: I, onChange: (U) => N(ks.parse(U.target.value)), children: ks.options.map((U) => /* @__PURE__ */ t.jsx("option", { children: U }, U)) })
      ] }),
      /* @__PURE__ */ t.jsxs("label", { children: [
        /* @__PURE__ */ t.jsx("input", { type: "checkbox", checked: j, onChange: (U) => W(U.target.checked) }),
        "生成音频"
      ] }),
      /* @__PURE__ */ t.jsxs("details", { children: [
        /* @__PURE__ */ t.jsx("summary", { children: "参考素材（公开 HTTPS 链接）" }),
        lc.map(([U, ge]) => /* @__PURE__ */ t.jsxs("label", { className: "aio-inline-label", children: [
          ge,
          /* @__PURE__ */ t.jsx(
            "input",
            {
              value: q[U] ?? "",
              placeholder: U.endsWith("Urls") ? "多个链接以空格分隔" : "ovs-offline://",
              onChange: (we) => S({ ...q, [U]: we.target.value })
            }
          )
        ] }, U))
      ] }),
      /* @__PURE__ */ t.jsxs("p", { "aria-live": "polite", children: [
        de !== void 0 && `预占 $${de.toFixed(2)} · `,
        te?.ok ? "预算充足" : te?.messageZh ?? "填写生成参数后显示预算与费用。",
        te?.editReserves45Seconds && " · 视频编辑按 45 秒预占，按实际时长结算"
      ] }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-primary btn-compact", onClick: () => void Ne(), disabled: !te?.ok, children: "确认费用并生成" })
    ] }) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
      /* @__PURE__ */ t.jsx("p", { children: "配置密钥后可生成真实镜头。" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", className: "btn btn-secondary btn-compact", onClick: g, children: "配置 fal 密钥" })
    ] }) : /* @__PURE__ */ t.jsx("p", { children: "云端 AI 镜头生成仅在桌面端可用。" }),
    (ce || V) && /* @__PURE__ */ t.jsx("p", { role: "status", children: ce ? "正在生成并下载候选镜头…" : V?.messageZh }),
    V?.lanes?.filter((U) => !U.ok).map((U) => /* @__PURE__ */ t.jsxs("small", { children: [
      U.endpointId,
      "：",
      U.errorMessage ?? "生成失败"
    ] }, U.endpointId)),
    ie.map(({ carrier: U, take: ge }) => /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("span", { children: ge.label }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => d(U.id, ge.id), children: "预览" }),
      " ",
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => l(ge.id), children: "采用到主轨 V1" })
    ] }, ge.id))
  ] });
}
export {
  Sc as A,
  Cc as B,
  Ec as F,
  Mc as M,
  Lo as N,
  Tc as P,
  gc as S,
  Wo as V,
  vc as a,
  _a as b,
  $i as c,
  Nc as d,
  js as e,
  xc as f,
  ka as g,
  kc as h,
  fr as i,
  jc as j,
  wc as k,
  Ic as l,
  yc as m,
  Fi as n,
  Ho as o,
  fc as p,
  nr as q,
  Is as r,
  ar as s,
  bc as u
};
